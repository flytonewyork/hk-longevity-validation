import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  EXPECTED_CSV_HEADER,
  parseCsv,
  validateAllCampaigns,
  weightedLength,
} from '../scripts/validate_campaigns.mjs';

const ROOT_DIR = process.cwd();

function runNodeScript(scriptRelPath: string, args: string[], envOverrides: Record<string, string | undefined> = {}) {
  const cleanEnv: NodeJS.ProcessEnv = { ...process.env };
  for (const [k, v] of Object.entries(envOverrides)) {
    if (v === undefined) {
      delete cleanEnv[k];
    } else {
      cleanEnv[k] = v;
    }
  }

  return execFileSync(process.execPath, [path.join(ROOT_DIR, scriptRelPath), ...args], {
    cwd: ROOT_DIR,
    env: cleanEnv,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

describe('Ad Campaign Validation & Fail-Closed Publishing Automation', () => {
  it('passes validateAllCampaigns() and scripts/validate_campaigns.mjs', () => {
    const result = validateAllCampaigns(ROOT_DIR);
    expect(result.ok, `Campaign errors: ${result.errors.join('\n')}`).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.meta.metaAdsCount).toBe(6);
    expect(result.google.rsaHeadlinesChecked).toBeGreaterThanOrEqual(40);
    expect(result.google.rsaDescriptionsChecked).toBeGreaterThanOrEqual(16);

    const cliOut = runNodeScript('scripts/validate_campaigns.mjs', []);
    expect(cliOut).toContain('Campaign validation PASSED');
  });

  it('runs publish_meta_ads.mjs --dry-run and fails closed with exit code 2 on --live when credentials are missing', () => {
    const dryOut = runNodeScript('scripts/publish_meta_ads.mjs', ['--dry-run']);
    const parsed = JSON.parse(dryOut) as {
      mode: string;
      graph_api_version: string;
      plans: Array<{
        locale: string;
        campaign_payload: { status: string; objective: string };
        ad_set_payload: { status: string; daily_budget: number };
        ads: Array<{
          ad_name: string;
          creative_payload: { object_story_spec: { link_data: { link: string } } };
          ad_payload: { status: string };
        }>;
      }>;
    };

    expect(parsed.mode).toBe('dry-run');
    expect(parsed.graph_api_version).toBe('v21.0');
    expect(parsed.plans).toHaveLength(2);
    for (const plan of parsed.plans) {
      expect(plan.campaign_payload.status).toBe('PAUSED');
      expect(plan.ad_set_payload.status).toBe('PAUSED');
      expect(plan.ads).toHaveLength(3);
      for (const ad of plan.ads) {
        expect(ad.ad_payload.status).toBe('PAUSED');
        const link = ad.creative_payload.object_story_spec.link_data.link;
        expect(link).toContain('utm_source=meta');
        expect(link).toContain('utm_medium=paid_social');
        expect(link).toContain('utm_campaign=');
        expect(link).toContain(`lang=${plan.locale}`);
      }
    }

    let exitStatus: number | undefined;
    let stderr = '';
    try {
      runNodeScript('scripts/publish_meta_ads.mjs', ['--live'], {
        META_ACCESS_TOKEN: undefined,
        META_AD_ACCOUNT_ID: undefined,
        META_PAGE_ID: undefined,
        META_PIXEL_ID: undefined,
      });
    } catch (err) {
      const e = err as { status?: number; stderr?: string };
      exitStatus = e.status;
      stderr = e.stderr ?? '';
    }

    expect(exitStatus).toBe(2);
    expect(stderr).toContain('META_ACCESS_TOKEN');
    expect(stderr).toContain('META_AD_ACCOUNT_ID');
    expect(stderr).toContain('META_PAGE_ID');
    expect(stderr).toContain('META_PIXEL_ID');
  });

  it('runs publish_google_ads.mjs --dry-run and fails closed with exit code 2 on --live when credentials are missing', () => {
    const dryOut = runNodeScript('scripts/publish_google_ads.mjs', ['--dry-run']);
    const parsed = JSON.parse(dryOut) as {
      mode: string;
      plans: Array<{
        locale: string;
        negative_keywords_attached: number;
        mutate_operations_count: number;
      }>;
    };

    expect(parsed.mode).toBe('dry-run');
    expect(parsed.plans).toHaveLength(2);
    for (const plan of parsed.plans) {
      expect(plan.negative_keywords_attached).toBeGreaterThanOrEqual(40);
      expect(plan.mutate_operations_count).toBeGreaterThan(50);
    }

    let exitStatus: number | undefined;
    let stderr = '';
    try {
      runNodeScript('scripts/publish_google_ads.mjs', ['--live'], {
        GOOGLE_ADS_DEVELOPER_TOKEN: undefined,
        GOOGLE_ADS_CLIENT_ID: undefined,
        GOOGLE_ADS_CLIENT_SECRET: undefined,
        GOOGLE_ADS_REFRESH_TOKEN: undefined,
        GOOGLE_ADS_CUSTOMER_ID: undefined,
      });
    } catch (err) {
      const e = err as { status?: number; stderr?: string };
      exitStatus = e.status;
      stderr = e.stderr ?? '';
    }

    expect(exitStatus).toBe(2);
    expect(stderr).toContain('GOOGLE_ADS_DEVELOPER_TOKEN');
    expect(stderr).toContain('GOOGLE_ADS_CUSTOMER_ID');
  });

  it('verifies weightedLength RSA bounds, negative keyword coverage, UTM params, and UTF-8 BOM CSV schema', () => {
    expect(weightedLength('VelaHealth HK')).toBe(13);
    expect(weightedLength('維康長壽')).toBe(8);
    expect(weightedLength('香港 VO2 max')).toBe(12);
    expect(weightedLength('香港 VO₂ max')).toBe(13);

    for (const rel of [
      'campaigns/google/search_campaigns.en.json',
      'campaigns/google/search_campaigns.zh-HK.json',
    ]) {
      const spec = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8')) as {
        locale: string;
        ad_groups: Array<{
          final_url: string;
          responsive_search_ad: { headlines: string[]; descriptions: string[] };
        }>;
      };
      for (const ag of spec.ad_groups) {
        const url = new URL(ag.final_url);
        expect(url.searchParams.get('lang')).toBe(spec.locale);
        expect(url.searchParams.get('utm_source')).toBe('google');
        expect(url.searchParams.get('utm_medium')).toBe('cpc');
        expect(url.searchParams.get('utm_campaign')).toBeTruthy();
        expect(url.searchParams.get('utm_content')).toBeTruthy();

        for (const h of ag.responsive_search_ad.headlines) {
          expect(weightedLength(h), `Headline too long: ${h}`).toBeLessThanOrEqual(30);
        }
        for (const d of ag.responsive_search_ad.descriptions) {
          expect(weightedLength(d), `Description too long: ${d}`).toBeLessThanOrEqual(90);
        }
      }
    }

    const negKeywords = JSON.parse(
      fs.readFileSync(path.join(ROOT_DIR, 'campaigns/google/negative_keywords.json'), 'utf8')
    ) as { en: string[]; zh_hk: string[] };
    expect(negKeywords.en).toContain('cancer screening');
    expect(negKeywords.en).toContain('diabetes');
    expect(negKeywords.en).toContain('cure');
    expect(negKeywords.zh_hk).toContain('癌症篩查');
    expect(negKeywords.zh_hk).toContain('治療');
    expect(negKeywords.zh_hk).toContain('診斷');

    for (const csvRel of [
      'campaigns/google/google_ads_editor_en.csv',
      'campaigns/google/google_ads_editor_zh_hk.csv',
    ]) {
      const buf = fs.readFileSync(path.join(ROOT_DIR, csvRel));
      expect(buf[0]).toBe(0xef);
      expect(buf[1]).toBe(0xbb);
      expect(buf[2]).toBe(0xbf);

      const rows = parseCsv(buf.toString('utf8'));
      expect(rows[0].join(',')).toBe(EXPECTED_CSV_HEADER);
      expect(rows.length).toBeGreaterThan(5);
    }
  });
});
