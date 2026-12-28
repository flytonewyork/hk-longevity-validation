import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const DEFAULT_ROOT_DIR = path.resolve(__dirname, '..');

export const EXPECTED_CSV_HEADER =
  'Campaign,Ad Group,Keyword,Criterion Type,Headline 1,Headline 2,Headline 3,Headline 4,Headline 5,Description 1,Description 2,Final URL,Status';

// Strictly Simplified-only characters (never valid in standard HK Traditional Chinese copy)
const SIMPLIFIED_ONLY_CHARS = new Set([
  ...'体优长寿计标记评专业临审阅预约创会员数据动态个断诊询药处风龄岁万亿价费选择详报隐声条湾环铜锣医疗肿压脏肾脑节爱郁筛检测试验营养运锻炼饮达进这为与对关从发现实际证网页链点击广户账号码邮电区龙肠质适谢稳'
]);

const EN_UMAO_PROHIBITED_TERMS = [
  'cancer',
  'carcinoma',
  'tumour',
  'tumor',
  'diabetes',
  'hypertension',
  'high blood pressure',
  'heart disease',
  'cardiovascular disease',
  'coronary',
  'stroke',
  'kidney disease',
  'renal failure',
  'liver disease',
  'cirrhosis',
  'hepatitis',
  'dementia',
  'alzheimer',
  'osteoporosis',
  'arthritis',
  'asthma',
  'tuberculosis',
  'hiv',
  'aids',
  'std',
  'sti',
  'depression',
  'anxiety disorder',
  'infertility',
  'impotence',
  'erectile dysfunction',
  'diagnose',
  'diagnosis',
  'prevent disease',
  'disease prevention',
  'treat',
  'treatment',
  'cure',
  'heal',
  'mitigate',
  'detect cancer',
  'cancer screening',
  'screen for',
  'medical advice',
  'prescribe',
  'clinical diagnosis'
];

const ZH_UMAO_PROHIBITED_TERMS = [
  '癌症',
  '腫瘤',
  '惡性腫瘤',
  '糖尿病',
  '高血壓',
  '心臟病',
  '心血管疾病',
  '冠心病',
  '中風',
  '腎病',
  '肝病',
  '肝炎',
  '肝硬化',
  '腦退化',
  '阿茲海默',
  '骨質疏鬆症',
  '關節炎',
  '哮喘',
  '肺結核',
  '愛滋病',
  '性病',
  '抑鬱症',
  '焦慮症',
  '不育',
  '陽痿',
  '病變',
  '慢性病',
  '高膽固醇血症',
  '診斷',
  '確診',
  '預防疾病',
  '預防慢性病',
  '治癒',
  '治療',
  '醫治',
  '根治',
  '緩解病症',
  '抗衰老治療',
  '癌症篩查',
  '疾病篩檢',
  '篩查',
  '篩檢',
  '處方',
  '醫療意見'
];

const MCHK_PROHIBITED_PATTERNS = [
  /\bdr\.?\s+[a-z]{2,}/i,
  /醫生/,
  /醫師/
];

const TDO_URGENCY_PATTERNS = [
  /\bmost popular\b/i,
  /\bonly\s+\d+\s+left\b/i,
  /\blimited spots?\b/i,
  /\blast chance\b/i,
  /最受歡迎/,
  /名額有限/,
  /最後\s*\d+\s*名/
];

export function weightedLength(str) {
  let total = 0;
  for (const ch of String(str)) {
    const cp = ch.codePointAt(0);
    total += cp !== undefined && cp > 0xff ? 2 : 1;
  }
  return total;
}

export function findSimplifiedChars(text) {
  const found = [];
  for (const ch of String(text)) {
    if (SIMPLIFIED_ONLY_CHARS.has(ch) && !found.includes(ch)) {
      found.push(ch);
    }
  }
  return found;
}

export function checkComplianceText(text, context, errors) {
  const str = String(text ?? '');
  for (const term of EN_UMAO_PROHIBITED_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'i');
    if (re.test(str)) {
      errors.push(`[UMAO-EN] ${context}: prohibited term "${term}" found in "${str}"`);
    }
  }
  for (const term of ZH_UMAO_PROHIBITED_TERMS) {
    if (str.includes(term)) {
      errors.push(`[UMAO-ZH] ${context}: prohibited term "${term}" found in "${str}"`);
    }
  }
  for (const pattern of MCHK_PROHIBITED_PATTERNS) {
    if (pattern.test(str)) {
      errors.push(`[MCHK] ${context}: prohibited practitioner reference (${pattern}) in "${str}"`);
    }
  }
  for (const pattern of TDO_URGENCY_PATTERNS) {
    if (pattern.test(str)) {
      errors.push(`[TDO] ${context}: prohibited urgency/scarcity pattern (${pattern}) in "${str}"`);
    }
  }
}

function collectStrings(value, prefix = '$') {
  const out = [];
  if (typeof value === 'string') {
    out.push({ path: prefix, value });
  } else if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      out.push(...collectStrings(item, `${prefix}[${idx}]`));
    });
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      out.push(...collectStrings(v, `${prefix}.${k}`));
    }
  }
  return out;
}

function validateUtmUrl(urlString, expectedSource, expectedMedium, expectedLang, context, errors) {
  let parsed;
  try {
    parsed = new URL(urlString);
  } catch {
    errors.push(`[UTM] ${context}: invalid URL "${urlString}"`);
    return;
  }
  const params = parsed.searchParams;
  for (const key of ['lang', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    if (!params.get(key)) {
      errors.push(`[UTM] ${context}: missing "${key}" in URL "${urlString}"`);
    }
  }
  if (expectedSource && params.get('utm_source') !== expectedSource) {
    errors.push(`[UTM] ${context}: expected utm_source="${expectedSource}", got "${params.get('utm_source')}"`);
  }
  if (expectedMedium && params.get('utm_medium') !== expectedMedium) {
    errors.push(`[UTM] ${context}: expected utm_medium="${expectedMedium}", got "${params.get('utm_medium')}"`);
  }
  if (expectedLang && params.get('lang') !== expectedLang) {
    errors.push(`[UTM] ${context}: expected lang="${expectedLang}", got "${params.get('lang')}"`);
  }
}

export function parseCsv(rawText) {
  const text = rawText.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function readJson(filePath, errors) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    errors.push(`[JSON] Failed to read/parse ${filePath}: ${err.message}`);
    return null;
  }
}

export function validateMetaCampaigns(rootDir = DEFAULT_ROOT_DIR) {
  const errors = [];
  const summary = { filesChecked: 0, metaAdsCount: 0 };

  const enPath = path.join(rootDir, 'campaigns/meta/campaigns.en.json');
  const zhPath = path.join(rootDir, 'campaigns/meta/campaigns.zh-HK.json');
  const capiPath = path.join(rootDir, 'campaigns/meta/pixel_capi_mapping.json');
  const utmPath = path.join(rootDir, 'campaigns/meta/utm_templates.json');

  for (const [filePath, expectedLocale] of [
    [enPath, 'en'],
    [zhPath, 'zh-HK']
  ]) {
    const data = readJson(filePath, errors);
    if (!data) continue;
    summary.filesChecked++;

    if (data.locale !== expectedLocale) {
      errors.push(`[META] ${filePath}: expected locale "${expectedLocale}", got "${data.locale}"`);
    }
    if (!data.campaign || data.campaign.status !== 'PAUSED') {
      errors.push(`[META] ${filePath}: campaign.status must be "PAUSED"`);
    }
    if (!['OUTCOME_LEADS', 'OUTCOME_SALES'].includes(data.campaign?.objective)) {
      errors.push(`[META] ${filePath}: campaign.objective must be OUTCOME_LEADS or OUTCOME_SALES`);
    }
    const adSet = data.ad_set;
    if (!adSet || adSet.status !== 'PAUSED') {
      errors.push(`[META] ${filePath}: ad_set.status must be "PAUSED"`);
    }
    if (adSet?.currency !== 'HKD') {
      errors.push(`[META] ${filePath}: ad_set.currency must be "HKD"`);
    }
    if (typeof adSet?.daily_budget_hkd !== 'number' || adSet.daily_budget_hkd <= 0) {
      errors.push(`[META] ${filePath}: ad_set.daily_budget_hkd must be > 0`);
    }
    if (adSet?.daily_budget !== adSet?.daily_budget_hkd * 100) {
      errors.push(`[META] ${filePath}: ad_set.daily_budget must equal daily_budget_hkd * 100`);
    }
    const countries = adSet?.targeting?.geo_locations?.countries;
    if (!Array.isArray(countries) || !countries.includes('HK')) {
      errors.push(`[META] ${filePath}: targeting must include country "HK"`);
    }
    if (adSet?.targeting?.age_min !== 28 || adSet?.targeting?.age_max !== 60) {
      errors.push(`[META] ${filePath}: targeting age must be 28–60`);
    }
    if (!Array.isArray(data.ads) || data.ads.length !== 3) {
      errors.push(`[META] ${filePath}: must define exactly 3 ad copy variants`);
    } else {
      const seenNames = new Set();
      data.ads.forEach((ad, idx) => {
        summary.metaAdsCount++;
        const ctx = `${path.basename(filePath)} ads[${idx}] (${ad.name})`;
        if (!ad.name || seenNames.has(ad.name)) {
          errors.push(`[META] ${ctx}: duplicate or empty ad name`);
        }
        seenNames.add(ad.name);
        if (ad.status !== 'PAUSED') {
          errors.push(`[META] ${ctx}: status must be "PAUSED"`);
        }
        const c = ad.creative ?? {};
        for (const field of ['primary_text', 'headline', 'description', 'call_to_action', 'link_url']) {
          if (!c[field] || typeof c[field] !== 'string') {
            errors.push(`[META] ${ctx}: missing creative.${field}`);
          }
        }
        if (c.link_url) {
          validateUtmUrl(c.link_url, 'meta', 'paid_social', expectedLocale, ctx, errors);
        }
      });
    }

    for (const { path: strPath, value } of collectStrings(data, path.basename(filePath))) {
      checkComplianceText(value, strPath, errors);
      if (expectedLocale === 'zh-HK') {
        const simp = findSimplifiedChars(value);
        if (simp.length > 0) {
          errors.push(`[ZH-HK] ${strPath}: Simplified-only chars [${simp.join(', ')}] in "${value}"`);
        }
      }
    }
  }

  const capiData = readJson(capiPath, errors);
  if (capiData) {
    summary.filesChecked++;
    if (capiData.currency !== 'HKD') {
      errors.push(`[META-CAPI] ${capiPath}: currency must be HKD`);
    }
    if (
      capiData.sandbox_guardrail?.forward_to_meta_capi !== false ||
      capiData.sandbox_guardrail?.forward_to_meta_pixel !== false
    ) {
      errors.push(`[META-CAPI] ${capiPath}: sandbox_guardrail must disable Meta forwarding`);
    }
    for (const { path: strPath, value } of collectStrings(capiData, 'pixel_capi_mapping.json')) {
      checkComplianceText(value, strPath, errors);
    }
  }

  const utmData = readJson(utmPath, errors);
  if (utmData) {
    summary.filesChecked++;
    for (const param of ['lang', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      if (!utmData.required_params?.includes(param)) {
        errors.push(`[UTM-TPL] ${utmPath}: required_params missing "${param}"`);
      }
    }
    for (const { path: strPath, value } of collectStrings(utmData, 'utm_templates.json')) {
      checkComplianceText(value, strPath, errors);
    }
  }

  return { ok: errors.length === 0, errors, summary };
}

export function validateGoogleCampaigns(rootDir = DEFAULT_ROOT_DIR) {
  const errors = [];
  const summary = { filesChecked: 0, rsaHeadlinesChecked: 0, rsaDescriptionsChecked: 0, csvRowsChecked: 0 };

  const enPath = path.join(rootDir, 'campaigns/google/search_campaigns.en.json');
  const zhPath = path.join(rootDir, 'campaigns/google/search_campaigns.zh-HK.json');
  const negPath = path.join(rootDir, 'campaigns/google/negative_keywords.json');
  const enCsvPath = path.join(rootDir, 'campaigns/google/google_ads_editor_en.csv');
  const zhCsvPath = path.join(rootDir, 'campaigns/google/google_ads_editor_zh_hk.csv');

  for (const [filePath, expectedLocale] of [
    [enPath, 'en'],
    [zhPath, 'zh-HK']
  ]) {
    const data = readJson(filePath, errors);
    if (!data) continue;
    summary.filesChecked++;

    if (data.locale !== expectedLocale) {
      errors.push(`[GOOGLE] ${filePath}: expected locale "${expectedLocale}", got "${data.locale}"`);
    }
    if (data.campaign?.status !== 'PAUSED') {
      errors.push(`[GOOGLE] ${filePath}: campaign.status must be "PAUSED"`);
    }
    if (data.campaign?.advertising_channel_type !== 'SEARCH') {
      errors.push(`[GOOGLE] ${filePath}: advertising_channel_type must be "SEARCH"`);
    }
    if (data.campaign?.budget?.currency !== 'HKD' || !(data.campaign?.budget?.daily_budget_hkd > 0)) {
      errors.push(`[GOOGLE] ${filePath}: budget must be HKD > 0`);
    }
    if (!data.campaign?.targeting?.geo_target_constants?.includes('geoTargetConstants/2344')) {
      errors.push(`[GOOGLE] ${filePath}: must target Hong Kong (geoTargetConstants/2344)`);
    }
    if (!Array.isArray(data.ad_groups) || data.ad_groups.length === 0) {
      errors.push(`[GOOGLE] ${filePath}: must define at least 1 ad group`);
    } else {
      data.ad_groups.forEach((ag, agIdx) => {
        const ctx = `${path.basename(filePath)} ad_groups[${agIdx}] (${ag.name})`;
        if (ag.status !== 'PAUSED') {
          errors.push(`[GOOGLE] ${ctx}: ad_group status must be "PAUSED"`);
        }
        validateUtmUrl(ag.final_url, 'google', 'cpc', expectedLocale, ctx, errors);
        if (!Array.isArray(ag.keywords) || ag.keywords.length === 0) {
          errors.push(`[GOOGLE] ${ctx}: must define keywords`);
        }
        const rsa = ag.responsive_search_ad;
        if (!rsa || rsa.status !== 'PAUSED') {
          errors.push(`[GOOGLE] ${ctx}: responsive_search_ad.status must be "PAUSED"`);
        }
        const headlines = rsa?.headlines ?? [];
        const descriptions = rsa?.descriptions ?? [];
        if (headlines.length < 3 || headlines.length > 15) {
          errors.push(`[GOOGLE] ${ctx}: RSA headlines count (${headlines.length}) must be 3..15`);
        }
        if (descriptions.length < 2 || descriptions.length > 4) {
          errors.push(`[GOOGLE] ${ctx}: RSA descriptions count (${descriptions.length}) must be 2..4`);
        }
        headlines.forEach((h, hIdx) => {
          summary.rsaHeadlinesChecked++;
          const w = weightedLength(h);
          if (w < 1 || w > 30) {
            errors.push(`[RSA-LEN] ${ctx} headline[${hIdx}] weightedLength=${w} > 30: "${h}"`);
          }
        });
        descriptions.forEach((d, dIdx) => {
          summary.rsaDescriptionsChecked++;
          const w = weightedLength(d);
          if (w < 1 || w > 90) {
            errors.push(`[RSA-LEN] ${ctx} description[${dIdx}] weightedLength=${w} > 90: "${d}"`);
          }
        });
      });
    }

    for (const { path: strPath, value } of collectStrings(data, path.basename(filePath))) {
      checkComplianceText(value, strPath, errors);
      if (expectedLocale === 'zh-HK') {
        const simp = findSimplifiedChars(value);
        if (simp.length > 0) {
          errors.push(`[ZH-HK] ${strPath}: Simplified-only chars [${simp.join(', ')}] in "${value}"`);
        }
      }
    }
  }

  // Negative keywords validation (intentional UMAO exclusion terms)
  const negData = readJson(negPath, errors);
  if (negData) {
    summary.filesChecked++;
    if (!Array.isArray(negData.en) || negData.en.length < 20) {
      errors.push(`[NEG-KW] ${negPath}: "en" must have >= 20 negative keywords`);
    } else {
      for (const required of ['cancer screening', 'diabetes', 'cure', 'diagnose']) {
        if (!negData.en.some((k) => k.toLowerCase().includes(required))) {
          errors.push(`[NEG-KW] ${negPath}: missing EN UMAO exclusion covering "${required}"`);
        }
      }
    }
    if (!Array.isArray(negData.zh_hk) || negData.zh_hk.length < 20) {
      errors.push(`[NEG-KW] ${negPath}: "zh_hk" must have >= 20 negative keywords`);
    } else {
      for (const required of ['癌症篩查', '糖尿病', '治療', '診斷']) {
        if (!negData.zh_hk.some((k) => k.includes(required))) {
          errors.push(`[NEG-KW] ${negPath}: missing zh-HK UMAO exclusion covering "${required}"`);
        }
      }
      negData.zh_hk.forEach((kw, idx) => {
        const simp = findSimplifiedChars(kw);
        if (simp.length > 0) {
          errors.push(`[ZH-HK] negative_keywords.zh_hk[${idx}]: Simplified-only chars [${simp.join(', ')}] in "${kw}"`);
        }
      });
    }
  }

  // CSV validation
  for (const [csvPath, expectedLocale] of [
    [enCsvPath, 'en'],
    [zhCsvPath, 'zh-HK']
  ]) {
    let rawBuf;
    try {
      rawBuf = fs.readFileSync(csvPath);
    } catch (err) {
      errors.push(`[CSV] Failed to read ${csvPath}: ${err.message}`);
      continue;
    }
    summary.filesChecked++;

    if (rawBuf.length < 3 || rawBuf[0] !== 0xef || rawBuf[1] !== 0xbb || rawBuf[2] !== 0xbf) {
      errors.push(`[CSV-BOM] ${csvPath}: missing UTF-8 BOM (EF BB BF)`);
    }
    const text = rawBuf.toString('utf8');
    const rows = parseCsv(text);
    if (rows.length < 2) {
      errors.push(`[CSV] ${csvPath}: expected header + data rows`);
      continue;
    }
    const headerLine = rows[0].join(',');
    if (headerLine !== EXPECTED_CSV_HEADER) {
      errors.push(`[CSV-HDR] ${csvPath}: header mismatch.\n  Expected: ${EXPECTED_CSV_HEADER}\n  Actual:   ${headerLine}`);
      continue;
    }

    const colIdx = Object.fromEntries(rows[0].map((col, idx) => [col, idx]));
    let keywordRows = 0;
    let rsaRows = 0;

    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      if (cols.length === 1 && cols[0] === '') continue;
      summary.csvRowsChecked++;
      const rowCtx = `${path.basename(csvPath)} row ${r + 1}`;
      if (cols.length !== 13) {
        errors.push(`[CSV-COL] ${rowCtx}: expected 13 columns, got ${cols.length}`);
        continue;
      }

      const status = cols[colIdx['Status']];
      if (status !== 'Paused') {
        errors.push(`[CSV-STATUS] ${rowCtx}: Status must be "Paused", got "${status}"`);
      }

      const finalUrl = cols[colIdx['Final URL']];
      validateUtmUrl(finalUrl, 'google', 'cpc', expectedLocale, rowCtx, errors);

      const kw = cols[colIdx['Keyword']];
      const crit = cols[colIdx['Criterion Type']];
      if (kw) {
        keywordRows++;
        if (!['Exact', 'Phrase'].includes(crit)) {
          errors.push(`[CSV-KW] ${rowCtx}: Criterion Type must be Exact or Phrase, got "${crit}"`);
        }
      }

      let hasHeadline = false;
      for (let h = 1; h <= 5; h++) {
        const val = cols[colIdx[`Headline ${h}`]];
        if (val) {
          hasHeadline = true;
          summary.rsaHeadlinesChecked++;
          const w = weightedLength(val);
          if (w > 30) {
            errors.push(`[CSV-RSA-LEN] ${rowCtx} Headline ${h} weightedLength=${w} > 30: "${val}"`);
          }
        }
      }
      if (hasHeadline) rsaRows++;

      for (let d = 1; d <= 2; d++) {
        const val = cols[colIdx[`Description ${d}`]];
        if (val) {
          summary.rsaDescriptionsChecked++;
          const w = weightedLength(val);
          if (w > 90) {
            errors.push(`[CSV-RSA-LEN] ${rowCtx} Description ${d} weightedLength=${w} > 90: "${val}"`);
          }
        }
      }

      cols.forEach((cell, cIdx) => {
        if (!cell) return;
        checkComplianceText(cell, `${rowCtx} col=${rows[0][cIdx]}`, errors);
        if (expectedLocale === 'zh-HK') {
          const simp = findSimplifiedChars(cell);
          if (simp.length > 0) {
            errors.push(`[ZH-HK] ${rowCtx} col=${rows[0][cIdx]}: Simplified-only chars [${simp.join(', ')}] in "${cell}"`);
          }
        }
      });
    }

    if (keywordRows === 0 || rsaRows === 0) {
      errors.push(`[CSV] ${csvPath}: must contain both keyword rows (${keywordRows}) and RSA rows (${rsaRows})`);
    }
  }

  return { ok: errors.length === 0, errors, summary };
}

export function validateAllCampaigns(rootDir = DEFAULT_ROOT_DIR) {
  const meta = validateMetaCampaigns(rootDir);
  const google = validateGoogleCampaigns(rootDir);
  const readmeErrors = [];
  const readmePath = path.join(rootDir, 'campaigns/README.md');
  try {
    const readmeText = fs.readFileSync(readmePath, 'utf8');
    checkComplianceText(readmeText, 'campaigns/README.md', readmeErrors);
  } catch (err) {
    readmeErrors.push(`[README] Failed to read ${readmePath}: ${err.message}`);
  }

  const errors = [...meta.errors, ...google.errors, ...readmeErrors];
  return {
    ok: errors.length === 0,
    errors,
    meta: meta.summary,
    google: google.summary
  };
}

function main() {
  const result = validateAllCampaigns(DEFAULT_ROOT_DIR);
  if (!result.ok) {
    console.error(`Campaign validation FAILED (${result.errors.length} error(s)):`);
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  console.log('Campaign validation PASSED:');
  console.log(`  Meta files checked: ${result.meta.filesChecked}, ad variants: ${result.meta.metaAdsCount}`);
  console.log(
    `  Google files checked: ${result.google.filesChecked}, RSA headlines checked: ${result.google.rsaHeadlinesChecked}, RSA descriptions checked: ${result.google.rsaDescriptionsChecked}, CSV rows: ${result.google.csvRowsChecked}`
  );
  console.log('  Compliance: 0 UMAO/MCHK/TDO violations, 0 Simplified-only chars in zh-HK, UTF-8 BOM + RSA bounds verified.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}
