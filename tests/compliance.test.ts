import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BRAND_CONFIG, DEPOSIT_AMOUNT_HKD } from '@/config/brand';
import { PLANS, formatHkd } from '@/config/plans';
import {
  checkCompliance,
  findSimplifiedChineseChars,
  stripUmaoDisclaimer,
} from '@/lib/compliance';
import { getDictionary } from '@/lib/i18n';

const ROOT_DIR = process.cwd();

function listFilesRecursive(dir: string, predicate: (filePath: string) => boolean): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(fullPath, predicate));
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function collectStrings(value: unknown, prefix = '$'): Array<{ path: string; text: string }> {
  const out: Array<{ path: string; text: string }> = [];
  if (typeof value === 'string') {
    out.push({ path: prefix, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      out.push(...collectStrings(item, `${prefix}[${idx}]`));
    });
  } else if (value && typeof value === 'object') {
    for (const [key, val] of Object.entries(value)) {
      out.push(...collectStrings(val, `${prefix}.${key}`));
    }
  }
  return out;
}

describe('Hong Kong Regulatory Compliance (UMAO, MCHK, TDO, PDPO, zh-HK)', () => {
  it('enforces exact HKD tiered pricing and zero prohibited badge/scarcity terms in plans.ts', () => {
    expect(DEPOSIT_AMOUNT_HKD).toBe(500);
    expect(PLANS.map((p) => [p.id, p.annualPriceHkd, p.remainingBalanceHkd])).toEqual([
      ['essential', 2880, 2380],
      ['core', 7800, 7300],
      ['executive', 16800, 16300],
    ]);

    for (const plan of PLANS) {
      expect(formatHkd(plan.annualPriceHkd)).toMatch(/^HK\$[\d,]+$/);
      expect(plan.badge?.en ?? '').not.toMatch(/most popular/i);
      expect(plan.badge?.['zh-HK'] ?? '').not.toContain('最多人選擇');

      for (const item of collectStrings(plan.name.en, `${plan.id}.name.en`)) {
        expect(checkCompliance(item.text, { locale: 'en' })).toEqual({ ok: true, violations: [] });
      }
      for (const item of collectStrings(plan, plan.id)) {
        const isZh = item.path.includes('zh-HK');
        const result = checkCompliance(item.text, { locale: isZh ? 'zh-HK' : 'en' });
        expect(result.violations, `${item.path}: ${JSON.stringify(result.violations)}`).toEqual([]);
      }
    }
  });

  it('passes UMAO, MCHK, TDO, PDPO, and Traditional Chinese checks on en.ts and zh-HK.ts dictionaries', () => {
    const enDict = getDictionary('en');
    const zhDict = getDictionary('zh-HK');

    // Footer disclaimer is allowed inside data-disclaimer="umao" on the web page; check all other fields strictly
    for (const { path: fieldPath, text } of collectStrings(enDict, 'en')) {
      const isFooterUmao = fieldPath === 'en.footer.umaoDisclaimer';
      if (isFooterUmao) {
        const wrapped = `<div data-disclaimer="umao">${text}</div>`;
        expect(checkCompliance(wrapped, { allowUmaoDisclaimer: true, locale: 'en' })).toEqual({
          ok: true,
          violations: [],
        });
      } else {
        const res = checkCompliance(text, { locale: 'en' });
        expect(res.violations, `${fieldPath}: ${JSON.stringify(res.violations)}`).toEqual([]);
      }
    }

    for (const { path: fieldPath, text } of collectStrings(zhDict, 'zh-HK')) {
      const isFooterUmao = fieldPath === 'zh-HK.footer.umaoDisclaimer';
      if (isFooterUmao) {
        const wrapped = `<div data-disclaimer="umao">${text}</div>`;
        expect(checkCompliance(wrapped, { allowUmaoDisclaimer: true, locale: 'zh-HK' })).toEqual({
          ok: true,
          violations: [],
        });
      } else {
        const res = checkCompliance(text, { locale: 'zh-HK' });
        expect(res.violations, `${fieldPath}: ${JSON.stringify(res.violations)}`).toEqual([]);
      }
    }

    // Verify PDPO PICS elements & TDO refund/no-auto-charge disclosures exist in both languages
    for (const dict of [enDict, zhDict]) {
      expect(dict.pdpo.purposesBody.length).toBeGreaterThan(20);
      expect(dict.pdpo.transfereesBody).toContain('Stripe');
      expect(dict.pdpo.mandatoryVoluntaryBody.length).toBeGreaterThan(15);
      expect(dict.pdpo.accessRightsBody).toContain(BRAND_CONFIG.privacyEmail);
      expect(dict.pdpo.consentCheckboxLabel).toContain('486');
      expect(dict.pdpo.marketingCheckboxLabel).toContain('VIA');
      expect(dict.reservation.earlyAccessBullets.join(' ')).toContain('7');
      expect(dict.reservation.earlyAccessBullets.join(' ')).toContain('500');
      expect(dict.footer.umaoDisclaimer.length).toBeGreaterThan(10);
    }
  });

  it('passes UMAO (outside data-disclaimer="umao"), MCHK, TDO, and zero Simplified-only char checks across src/components/*.tsx and src/app/**/page.tsx', () => {
    const componentFiles = listFilesRecursive(path.join(ROOT_DIR, 'src/components'), (p) =>
      p.endsWith('.tsx')
    );
    const pageFiles = listFilesRecursive(path.join(ROOT_DIR, 'src/app'), (p) =>
      p.endsWith('page.tsx')
    );
    const allTsxFiles = [...componentFiles, ...pageFiles];

    expect(allTsxFiles.some((f) => f.endsWith('src/app/privacy/page.tsx'))).toBe(true);
    expect(allTsxFiles.some((f) => f.endsWith('src/app/compliance/page.tsx'))).toBe(true);
    expect(allTsxFiles.some((f) => f.endsWith('src/components/PrivacyPageClient.tsx'))).toBe(true);
    expect(allTsxFiles.some((f) => f.endsWith('src/components/CompliancePageClient.tsx'))).toBe(true);

    for (const filePath of allTsxFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      const stripped = stripUmaoDisclaimer(content);
      const res = checkCompliance(stripped, { allowUmaoDisclaimer: true, locale: 'both' });
      expect(
        res.violations,
        `Compliance violation in ${path.relative(ROOT_DIR, filePath)}: ${JSON.stringify(res.violations)}`
      ).toEqual([]);

      const simplified = findSimplifiedChineseChars(content);
      expect(
        simplified,
        `Simplified-only Chinese chars in ${path.relative(ROOT_DIR, filePath)}: ${simplified.join(', ')}`
      ).toEqual([]);
    }
  });

  it('confirms Meta and Google paid ad campaign directories are retired for Hong Kong and verifies zero Simplified-only chars in brand docs', () => {
    expect(fs.existsSync(path.join(ROOT_DIR, 'campaigns/meta'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT_DIR, 'campaigns/google'))).toBe(false);

    for (const docRel of ['docs/BRAND_STRATEGY.md', 'docs/BRAND_DESIGN_SYSTEM.md', 'docs/GTM_PLAYBOOK.md']) {
      const full = path.join(ROOT_DIR, docRel);
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, 'utf8');
        expect(
          findSimplifiedChineseChars(text),
          `Simplified-only chars found in ${docRel}`
        ).toEqual([]);
      }
    }
  });

  it('detects synthetic UMAO, MCHK, TDO, and Simplified Chinese violations via checkCompliance', () => {
    expect(checkCompliance('Our plan prevents cancer and treats diabetes.', { locale: 'en' }).ok).toBe(false);
    expect(checkCompliance('我們能治療糖尿病及進行癌症篩查', { locale: 'zh-HK' }).ok).toBe(false);
    expect(checkCompliance('Endorsed by Dr. Wong in Central', { locale: 'en' }).ok).toBe(false);
    expect(checkCompliance('由張醫生親自推薦', { locale: 'zh-HK' }).ok).toBe(false);
    expect(checkCompliance('Most Popular — Only 2 spots left!', { locale: 'en' }).ok).toBe(false);
    expect(checkCompliance('最多人選擇，僅餘 3 個名額', { locale: 'zh-HK' }).ok).toBe(false);
    expect(checkCompliance('全面优化生物标记追踪', { locale: 'zh-HK' }).violations.some((v) => v.rule === 'SIMPLIFIED_CHINESE')).toBe(true);
  });
});
