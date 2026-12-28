import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { DEFAULT_ROOT_DIR, validateMetaCampaigns } from './validate_campaigns.mjs';

const __filename = fileURLToPath(import.meta.url);
const GRAPH_VERSION = 'v21.0';
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;
const REQUIRED_LIVE_ENVS = [
  'META_ACCESS_TOKEN',
  'META_AD_ACCOUNT_ID',
  'META_PAGE_ID',
  'META_PIXEL_ID'
];

function parseMode(argv) {
  if (argv.includes('--live') && argv.includes('--dry-run')) {
    throw new Error('Cannot specify both --live and --dry-run.');
  }
  return argv.includes('--live') ? 'live' : 'dry-run';
}

function normalizeAdAccountId(rawId) {
  return rawId.startsWith('act_') ? rawId : `act_${rawId}`;
}

export function buildMetaPayloads(spec, { adAccountId, pageId, pixelId }) {
  const campaignPayload = {
    name: spec.campaign.name,
    objective: spec.campaign.objective,
    status: 'PAUSED',
    special_ad_categories: spec.campaign.special_ad_categories ?? [],
    buying_type: spec.campaign.buying_type ?? 'AUCTION'
  };

  const adSetPayload = {
    name: spec.ad_set.name,
    campaign_id: '<CAMPAIGN_ID>',
    status: 'PAUSED',
    daily_budget: spec.ad_set.daily_budget,
    billing_event: spec.ad_set.billing_event,
    optimization_goal: spec.ad_set.optimization_goal,
    bid_strategy: spec.ad_set.bid_strategy,
    promoted_object: {
      pixel_id: pixelId,
      custom_event_type: spec.ad_set.promoted_object?.custom_event_type ?? 'LEAD'
    },
    targeting: {
      geo_locations: spec.ad_set.targeting.geo_locations,
      age_min: spec.ad_set.targeting.age_min,
      age_max: spec.ad_set.targeting.age_max,
      locales: spec.ad_set.targeting.locales,
      publisher_platforms: spec.ad_set.targeting.publisher_platforms,
      facebook_positions: spec.ad_set.targeting.facebook_positions,
      instagram_positions: spec.ad_set.targeting.instagram_positions
    }
  };

  const adsPayloads = spec.ads.map((ad) => ({
    ad_name: ad.name,
    creative_payload: {
      name: `${ad.name}_creative`,
      object_story_spec: {
        page_id: pageId,
        link_data: {
          message: ad.creative.primary_text,
          link: ad.creative.link_url,
          name: ad.creative.headline,
          description: ad.creative.description,
          call_to_action: {
            type: ad.creative.call_to_action,
            value: {
              link: ad.creative.link_url
            }
          }
        }
      }
    },
    ad_payload: {
      name: ad.name,
      adset_id: '<ADSET_ID>',
      creative: {
        creative_id: '<CREATIVE_ID>'
      },
      status: 'PAUSED'
    }
  }));

  return {
    locale: spec.locale,
    ad_account: adAccountId,
    endpoints: {
      campaigns: `${GRAPH_BASE}/${adAccountId}/campaigns`,
      adsets: `${GRAPH_BASE}/${adAccountId}/adsets`,
      adcreatives: `${GRAPH_BASE}/${adAccountId}/adcreatives`,
      ads: `${GRAPH_BASE}/${adAccountId}/ads`
    },
    campaign_payload: campaignPayload,
    ad_set_payload: adSetPayload,
    ads: adsPayloads
  };
}

async function graphRequest(url, { method = 'GET', token, body } = {}) {
  const headers = {
    Authorization: `Bearer ${token}`
  };
  let payload;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(url, { method, headers, body: payload });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(`Meta Graph API error on ${method} ${url}: ${errMsg}`);
  }
  return data;
}

async function publishLiveSpec(plan, token) {
  const existingCampaigns = await graphRequest(
    `${plan.endpoints.campaigns}?fields=id,name,status&limit=200`,
    { token }
  );
  let campaign = (existingCampaigns.data ?? []).find(
    (c) => c.name === plan.campaign_payload.name
  );
  if (!campaign) {
    campaign = await graphRequest(plan.endpoints.campaigns, {
      method: 'POST',
      token,
      body: plan.campaign_payload
    });
    console.log(`[LIVE] Created Meta campaign "${plan.campaign_payload.name}" (id=${campaign.id}, status=PAUSED)`);
  } else {
    console.log(`[LIVE] Found existing Meta campaign "${campaign.name}" (id=${campaign.id}, status=${campaign.status})`);
  }

  const existingAdSets = await graphRequest(
    `${GRAPH_BASE}/${campaign.id}/adsets?fields=id,name,status&limit=200`,
    { token }
  );
  let adSet = (existingAdSets.data ?? []).find(
    (s) => s.name === plan.ad_set_payload.name
  );
  if (!adSet) {
    adSet = await graphRequest(plan.endpoints.adsets, {
      method: 'POST',
      token,
      body: {
        ...plan.ad_set_payload,
        campaign_id: campaign.id
      }
    });
    console.log(`[LIVE] Created Meta ad set "${plan.ad_set_payload.name}" (id=${adSet.id}, status=PAUSED)`);
  } else {
    console.log(`[LIVE] Found existing Meta ad set "${adSet.name}" (id=${adSet.id}, status=${adSet.status})`);
  }

  const existingAds = await graphRequest(
    `${GRAPH_BASE}/${adSet.id}/ads?fields=id,name,status&limit=200`,
    { token }
  );
  const existingAdByName = new Map((existingAds.data ?? []).map((a) => [a.name, a]));

  for (const item of plan.ads) {
    const existingAd = existingAdByName.get(item.ad_name);
    if (existingAd) {
      console.log(`[LIVE] Found existing Meta ad "${existingAd.name}" (id=${existingAd.id}, status=${existingAd.status})`);
      continue;
    }
    const creative = await graphRequest(plan.endpoints.adcreatives, {
      method: 'POST',
      token,
      body: item.creative_payload
    });
    const ad = await graphRequest(plan.endpoints.ads, {
      method: 'POST',
      token,
      body: {
        ...item.ad_payload,
        adset_id: adSet.id,
        creative: { creative_id: creative.id }
      }
    });
    console.log(`[LIVE] Created Meta ad "${item.ad_name}" (id=${ad.id}, creative=${creative.id}, status=PAUSED)`);
  }
}

async function main() {
  let mode;
  try {
    mode = parseMode(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }

  const validation = validateMetaCampaigns(DEFAULT_ROOT_DIR);
  if (!validation.ok) {
    console.error(`Meta campaign validation FAILED (${validation.errors.length} error(s)):`);
    for (const err of validation.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const specs = ['campaigns/meta/campaigns.en.json', 'campaigns/meta/campaigns.zh-HK.json'].map(
    (rel) => JSON.parse(fs.readFileSync(path.join(DEFAULT_ROOT_DIR, rel), 'utf8'))
  );

  if (mode === 'live') {
    const missing = REQUIRED_LIVE_ENVS.filter((k) => !process.env[k]?.trim());
    if (missing.length > 0) {
      console.error(
        `FAIL-CLOSED: Missing required Meta live publishing environment variable(s): ${missing.join(', ')}`
      );
      process.exit(2);
    }

    const adAccountId = normalizeAdAccountId(process.env.META_AD_ACCOUNT_ID.trim());
    const pageId = process.env.META_PAGE_ID.trim();
    const pixelId = process.env.META_PIXEL_ID.trim();
    const token = process.env.META_ACCESS_TOKEN.trim();

    for (const spec of specs) {
      const plan = buildMetaPayloads(spec, { adAccountId, pageId, pixelId });
      await publishLiveSpec(plan, token);
    }
    return;
  }

  const dryAdAccount = process.env.META_AD_ACCOUNT_ID?.trim()
    ? normalizeAdAccountId(process.env.META_AD_ACCOUNT_ID.trim())
    : 'act_<META_AD_ACCOUNT_ID>';
  const dryPageId = process.env.META_PAGE_ID?.trim() || '<META_PAGE_ID>';
  const dryPixelId = process.env.META_PIXEL_ID?.trim() || '<META_PIXEL_ID>';

  const plans = specs.map((spec) =>
    buildMetaPayloads(spec, {
      adAccountId: dryAdAccount,
      pageId: dryPageId,
      pixelId: dryPixelId
    })
  );

  console.log(
    JSON.stringify(
      {
        mode: 'dry-run',
        graph_api_version: GRAPH_VERSION,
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
