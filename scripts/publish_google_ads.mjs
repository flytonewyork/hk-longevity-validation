import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { DEFAULT_ROOT_DIR, validateGoogleCampaigns } from './validate_campaigns.mjs';

const __filename = fileURLToPath(import.meta.url);
const GOOGLE_ADS_API_VERSION = 'v18';
const GOOGLE_ADS_BASE = `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}`;
const REQUIRED_LIVE_ENVS = [
  'GOOGLE_ADS_DEVELOPER_TOKEN',
  'GOOGLE_ADS_CLIENT_ID',
  'GOOGLE_ADS_CLIENT_SECRET',
  'GOOGLE_ADS_REFRESH_TOKEN',
  'GOOGLE_ADS_CUSTOMER_ID'
];

function parseMode(argv) {
  if (argv.includes('--live') && argv.includes('--dry-run')) {
    throw new Error('Cannot specify both --live and --dry-run.');
  }
  return argv.includes('--live') ? 'live' : 'dry-run';
}

function normalizeCustomerId(rawId) {
  return rawId.replace(/-/g, '').trim();
}

export function buildGoogleAdsMutatePlan(spec, negativeKeywords, customerId) {
  const budgetTempId = `-1`;
  const campaignTempId = `-2`;
  const budgetResource = `customers/${customerId}/campaignBudgets/${budgetTempId}`;
  const campaignResource = `customers/${customerId}/campaigns/${campaignTempId}`;

  const operations = [
    {
      campaignBudgetOperation: {
        create: {
          resourceName: budgetResource,
          name: spec.campaign.budget.name,
          amountMicros: String(spec.campaign.budget.amount_micros),
          deliveryMethod: spec.campaign.budget.delivery_method ?? 'STANDARD',
          explicitlyShared: false
        }
      }
    },
    {
      campaignOperation: {
        create: {
          resourceName: campaignResource,
          name: spec.campaign.name,
          advertisingChannelType: 'SEARCH',
          status: 'PAUSED',
          campaignBudget: budgetResource,
          manualCpc: { enhancedCpcEnabled: false },
          networkSettings: {
            targetGoogleSearch: spec.campaign.targeting.network_settings?.target_google_search ?? true,
            targetSearchNetwork: spec.campaign.targeting.network_settings?.target_search_network ?? false,
            targetContentNetwork: spec.campaign.targeting.network_settings?.target_content_network ?? false
          }
        }
      }
    }
  ];

  for (const geoConstant of spec.campaign.targeting.geo_target_constants) {
    operations.push({
      campaignCriterionOperation: {
        create: {
          campaign: campaignResource,
          location: { geoTargetConstant: geoConstant }
        }
      }
    });
  }

  for (const langConstant of spec.campaign.targeting.language_constants) {
    operations.push({
      campaignCriterionOperation: {
        create: {
          campaign: campaignResource,
          language: { languageConstant: langConstant }
        }
      }
    });
  }

  for (const negKw of negativeKeywords) {
    operations.push({
      campaignCriterionOperation: {
        create: {
          campaign: campaignResource,
          negative: true,
          keyword: {
            text: negKw,
            matchType: 'PHRASE'
          }
        }
      }
    });
  }

  let nextTempId = -3;
  for (const ag of spec.ad_groups) {
    const agResource = `customers/${customerId}/adGroups/${nextTempId--}`;
    operations.push({
      adGroupOperation: {
        create: {
          resourceName: agResource,
          name: ag.name,
          campaign: campaignResource,
          status: 'PAUSED',
          type: 'SEARCH_STANDARD',
          cpcBidMicros: String(ag.cpc_bid_micros)
        }
      }
    });

    for (const kw of ag.keywords) {
      operations.push({
        adGroupCriterionOperation: {
          create: {
            adGroup: agResource,
            status: 'ENABLED',
            keyword: {
              text: kw.text,
              matchType: kw.match_type
            }
          }
        }
      });
    }

    operations.push({
      adGroupAdOperation: {
        create: {
          adGroup: agResource,
          status: 'PAUSED',
          ad: {
            finalUrls: [ag.final_url],
            responsiveSearchAd: {
              headlines: ag.responsive_search_ad.headlines.map((text) => ({ text })),
              descriptions: ag.responsive_search_ad.descriptions.map((text) => ({ text }))
            }
          }
        }
      }
    });
  }

  return {
    locale: spec.locale,
    customer_id: customerId,
    campaign_name: spec.campaign.name,
    endpoint: `${GOOGLE_ADS_BASE}/customers/${customerId}/googleAds:mutate`,
    negative_keywords_attached: negativeKeywords.length,
    mutate_operations_count: operations.length,
    mutateOperations: operations
  };
}

async function fetchOAuthAccessToken({ clientId, clientSecret, refreshToken }) {
  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: 'refresh_token'
  });
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(`Google OAuth token exchange failed: ${data.error_description || data.error || res.status}`);
  }
  return data.access_token;
}

async function findExistingCampaign({ customerId, campaignName, accessToken, developerToken }) {
  const escapedName = campaignName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const query = `SELECT campaign.id, campaign.name, campaign.status FROM campaign WHERE campaign.name = '${escapedName}' LIMIT 1`;
  const res = await fetch(`${GOOGLE_ADS_BASE}/customers/${customerId}/googleAds:searchStream`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'developer-token': developerToken,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query })
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) {
    throw new Error(`Google Ads searchStream failed: HTTP ${res.status} ${JSON.stringify(data)}`);
  }
  const chunks = Array.isArray(data) ? data : [data];
  for (const chunk of chunks) {
    const first = chunk?.results?.[0]?.campaign;
    if (first) return first;
  }
  return null;
}

async function publishLivePlan(plan, { accessToken, developerToken }) {
  const existing = await findExistingCampaign({
    customerId: plan.customer_id,
    campaignName: plan.campaign_name,
    accessToken,
    developerToken
  });
  if (existing) {
    console.log(
      `[LIVE] Found existing Google Ads campaign "${existing.name}" (id=${existing.id}, status=${existing.status})`
    );
    return;
  }

  const res = await fetch(plan.endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'developer-token': developerToken,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      mutateOperations: plan.mutateOperations,
      partialFailure: false,
      validateOnly: false
    })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Google Ads mutate failed for ${plan.campaign_name}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }
  console.log(
    `[LIVE] Created Google Ads campaign "${plan.campaign_name}" (${plan.mutate_operations_count} mutate operations, status=PAUSED)`
  );
}

async function main() {
  let mode;
  try {
    mode = parseMode(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }

  const validation = validateGoogleCampaigns(DEFAULT_ROOT_DIR);
  if (!validation.ok) {
    console.error(`Google Ads campaign validation FAILED (${validation.errors.length} error(s)):`);
    for (const err of validation.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const enSpec = JSON.parse(
    fs.readFileSync(path.join(DEFAULT_ROOT_DIR, 'campaigns/google/search_campaigns.en.json'), 'utf8')
  );
  const zhSpec = JSON.parse(
    fs.readFileSync(path.join(DEFAULT_ROOT_DIR, 'campaigns/google/search_campaigns.zh-HK.json'), 'utf8')
  );
  const negKeywords = JSON.parse(
    fs.readFileSync(path.join(DEFAULT_ROOT_DIR, 'campaigns/google/negative_keywords.json'), 'utf8')
  );

  if (mode === 'live') {
    const missing = REQUIRED_LIVE_ENVS.filter((k) => !process.env[k]?.trim());
    if (missing.length > 0) {
      console.error(
        `FAIL-CLOSED: Missing required Google Ads live publishing environment variable(s): ${missing.join(', ')}`
      );
      process.exit(2);
    }

    const customerId = normalizeCustomerId(process.env.GOOGLE_ADS_CUSTOMER_ID);
    const developerToken = process.env.GOOGLE_ADS_DEVELOPER_TOKEN.trim();
    const accessToken = await fetchOAuthAccessToken({
      clientId: process.env.GOOGLE_ADS_CLIENT_ID.trim(),
      clientSecret: process.env.GOOGLE_ADS_CLIENT_SECRET.trim(),
      refreshToken: process.env.GOOGLE_ADS_REFRESH_TOKEN.trim()
    });

    const plans = [
      buildGoogleAdsMutatePlan(enSpec, negKeywords.en, customerId),
      buildGoogleAdsMutatePlan(zhSpec, negKeywords.zh_hk, customerId)
    ];

    for (const plan of plans) {
      await publishLivePlan(plan, { accessToken, developerToken });
    }
    return;
  }

  const dryCustomerId = process.env.GOOGLE_ADS_CUSTOMER_ID?.trim()
    ? normalizeCustomerId(process.env.GOOGLE_ADS_CUSTOMER_ID)
    : '<GOOGLE_ADS_CUSTOMER_ID>';

  const plans = [
    buildGoogleAdsMutatePlan(enSpec, negKeywords.en, dryCustomerId),
    buildGoogleAdsMutatePlan(zhSpec, negKeywords.zh_hk, dryCustomerId)
  ];

  console.log(
    JSON.stringify(
      {
        mode: 'dry-run',
        google_ads_api_version: GOOGLE_ADS_API_VERSION,
        validation_summary: validation.summary,
        plans
      },
      null,
      2
    )
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
