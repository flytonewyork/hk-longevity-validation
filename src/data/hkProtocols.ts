import type { BiomarkerCategoryId } from './hkBiomarkers';
import type { Locale } from '@/lib/types';

export type ProtocolId =
  | 'metabolic_health'
  | 'strength_protocol'
  | 'heart_vascular'
  | 'hormones_stress'
  | 'energy_nutrients'
  | 'full_baseline';

export interface LongevityProtocol {
  id: ProtocolId;
  categories: BiomarkerCategoryId[] | 'all';
  defaultExpandedSlug: string;
  accentHex: string;
  title: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  headlineMarkers: Record<Locale, string>;
  sampleNote: Record<Locale, string>;
  prepNote: Record<Locale, string>;
  linkedGuideSlug: string;
  atlasTitle: Record<Locale, string>;
  atlasSubtitle: Record<Locale, string>;
}

export const LONGEVITY_PROTOCOLS: LongevityProtocol[] = [
  {
    id: 'metabolic_health',
    categories: ['metabolic', 'liver', 'kidney'],
    defaultExpandedSlug: 'fasting-insulin',
    accentHex: '#C26B38',
    title: {
      en: 'Metabolic Health',
      'zh-HK': '代謝與血糖健康',
    },
    shortDesc: {
      en: 'Blood sugar stability, early insulin sensitivity, liver workload & kidney filtration.',
      'zh-HK': '血糖穩定度、早期胰島素敏感度、肝臟代謝負荷及腎臟過濾效能。',
    },
    headlineMarkers: {
      en: 'HbA1c · Fasting Insulin · HOMA-IR · ALT/GGT · Cystatin C',
      'zh-HK': 'HbA1c · 空腹胰島素 · HOMA-IR · ALT/GGT · 胱抑素 C',
    },
    sampleNote: {
      en: 'Single morning fasting blood draw (HK SI units)',
      'zh-HK': '單次早上空腹抽血（香港 SI 單位）',
    },
    prepNote: {
      en: 'Fast 8–10 hours overnight; avoid heavy training 48h prior for clean AST/ALT.',
      'zh-HK': '抽血前空腹 8–10 小時；前 48 小時避免高強度重訓以確保酵素準確。',
    },
    linkedGuideSlug: 'hk-annual-checkup-gaps',
    atlasTitle: {
      en: 'Metabolic Core — Liver, Pancreas & Kidneys',
      'zh-HK': '代謝核心——肝臟、胰臟與腎臟',
    },
    atlasSubtitle: {
      en: 'Tracks how cleanly your body processes carbohydrates, stores energy, and filters metabolic byproducts.',
      'zh-HK': '追蹤身體處理碳水化合物、儲存能量及代謝過濾的長期效率。',
    },
  },
  {
    id: 'strength_protocol',
    categories: ['fitness'],
    defaultExpandedSlug: 'vo2-max',
    accentHex: '#2A725C',
    title: {
      en: 'Strength & Longevity',
      'zh-HK': '肌力與心肺長壽方案',
    },
    shortDesc: {
      en: 'Muscle reserve, visceral fat, bone architecture & VO₂ max aerobic ceiling.',
      'zh-HK': '淨肌肉儲備、內臟脂肪、骨骼結構及 VO₂ max 有氧心肺上限。',
    },
    headlineMarkers: {
      en: 'VO₂ Max · Visceral Fat · Lean Mass Index · Bone Density · RMR',
      'zh-HK': 'VO₂ Max · 內臟脂肪 · 淨肌肉指數 · 骨質密度 · RMR',
    },
    sampleNote: {
      en: 'Body composition scan + VO₂ max metabolic cart',
      'zh-HK': '身體組成掃描 ＋ VO₂ max 心肺代謝實測',
    },
    prepNote: {
      en: 'Standardised morning hydration & fasting prep for accurate 6-month lean-mass trends.',
      'zh-HK': '建議於早上相同空腹及飲水狀態下測試，確保半年對比準確。',
    },
    linkedGuideSlug: 'body-composition-beyond-bmi',
    atlasTitle: {
      en: 'Performance Reserve — Lungs, Muscle & Bone',
      'zh-HK': '體能儲備——心肺、骨骼肌與骨結構',
    },
    atlasSubtitle: {
      en: 'Quantifies cardiorespiratory ceiling, lower-body lean mass, and skeletal resilience beyond BMI.',
      'zh-HK': '超越單純體重，量化心肺攝氧能力、下肢淨肌肉量與骨骼儲備。',
    },
  },
  {
    id: 'heart_vascular',
    categories: ['heart'],
    defaultExpandedSlug: 'apob',
    accentHex: '#B63248',
    title: {
      en: 'Heart & Vascular',
      'zh-HK': '心血管與血脂防線',
    },
    shortDesc: {
      en: 'Atherogenic lipid particle count (ApoB) & inherited Lp(a) beyond standard cholesterol.',
      'zh-HK': '載脂蛋白顆粒數（ApoB）及遺傳脂蛋白(a)，超越基本總膽固醇。',
    },
    headlineMarkers: {
      en: 'ApoB · Lp(a) · Direct LDL-C · TG/HDL · Homocysteine · Omega-3',
      'zh-HK': 'ApoB · Lp(a) · 直接 LDL · 三酸甘油酯 · 同型半胱氨酸 · Omega-3',
    },
    sampleNote: {
      en: 'Morning fasting lipid & particle panel (g/L, nmol/L, mmol/L)',
      'zh-HK': '早上空腹進階血脂及顆粒檢測（g/L、nmol/L、mmol/L）',
    },
    prepNote: {
      en: 'Lp(a) is measured once as a lifelong baseline; ApoB & TG track 8–12 week lifestyle shifts.',
      'zh-HK': 'Lp(a) 只需基準量度一次；ApoB 與三酸甘油酯可追蹤 8–12 週調整成效。',
    },
    linkedGuideSlug: 'apob-and-lpa-vs-ldl',
    atlasTitle: {
      en: 'Cardiovascular Tree — Heart & Great Vessels',
      'zh-HK': '心血管主幹——心臟與大血管',
    },
    atlasSubtitle: {
      en: 'Directly counts circulating lipid particles and vascular recovery signals missed by basic LDL tests.',
      'zh-HK': '直接評估血液脂蛋白顆粒負荷與血管指標，補足傳統 LDL 的盲點。',
    },
  },
  {
    id: 'hormones_stress',
    categories: ['hormones', 'thyroid'],
    defaultExpandedSlug: 'testosterone-total',
    accentHex: '#5A589C',
    title: {
      en: 'Hormones & Stress',
      'zh-HK': '荷爾蒙、甲狀腺與壓力',
    },
    shortDesc: {
      en: 'Vitality hormones, circadian cortisol rhythm, thyroid tempo & recovery capacity.',
      'zh-HK': '活力荷爾蒙、日夜皮質醇節律、甲狀腺代謝速度與運動恢復力。',
    },
    headlineMarkers: {
      en: 'Total/Free T · SHBG · Morning Cortisol · DHEA-S · TSH · Free T3/T4',
      'zh-HK': '總／游離睪固酮 · SHBG · 早晨皮質醇 · DHEA-S · TSH · Free T3/T4',
    },
    sampleNote: {
      en: '7:30–10:00 AM fasting endocrine draw (peak circadian window)',
      'zh-HK': '早上 7:30–10:00 空腹內分泌抽血（捕捉每日高峰節律）',
    },
    prepNote: {
      en: 'Morning draw timing is essential for consistent testosterone, cortisol, and TSH baselines.',
      'zh-HK': '早上固定時段抽血對準確對比睪固酮、皮質醇與 TSH 相當關鍵。',
    },
    linkedGuideSlug: 'hk-annual-checkup-gaps',
    atlasTitle: {
      en: 'Neuro-Endocrine Axis — Brain, Thyroid & Adrenals',
      'zh-HK': '神經內分泌軸——腦下垂體、甲狀腺與腎上腺',
    },
    atlasSubtitle: {
      en: 'Maps the endocrine signalling loop governing daytime focus, sleep depth, and stress resilience.',
      'zh-HK': '全面檢視主導專注力、深度睡眠與抗壓恢復的內分泌調節系統。',
    },
  },
  {
    id: 'energy_nutrients',
    categories: ['nutrients'],
    defaultExpandedSlug: 'vitamin-d',
    accentHex: '#A64662',
    title: {
      en: 'Energy & Micronutrients',
      'zh-HK': '精力與微量營養儲備',
    },
    shortDesc: {
      en: 'Oxygen delivery (ferritin), indoor HK Vitamin D stores & cellular recovery minerals.',
      'zh-HK': '攜氧鐵蛋白儲備、香港室內上班族常見維他命 D 及睡眠礦物質。',
    },
    headlineMarkers: {
      en: '25-OH Vitamin D · Ferritin · Vitamin B12 · Folate · Magnesium · Zinc',
      'zh-HK': '25-OH 維他命 D · 鐵蛋白 · 維他命 B12 · 葉酸 · 鎂質 · 鋅質',
    },
    sampleNote: {
      en: 'Morning fasting micronutrient blood panel (HK SI units)',
      'zh-HK': '早上空腹微量營養素血液分析（香港 SI 單位）',
    },
    prepNote: {
      en: 'Pause high-dose biotin/B-complex supplements 48h before draw to avoid assay interference.',
      'zh-HK': '抽血前 48 小時建議暫停高劑量生物素或維他命 B 補充劑以避免數值干擾。',
    },
    linkedGuideSlug: 'hk-annual-checkup-gaps',
    atlasTitle: {
      en: 'Systemic Circulation — Cellular Nutrient Stores',
      'zh-HK': '全身血液循環——細胞營養儲備',
    },
    atlasSubtitle: {
      en: 'Delivers iron, Vitamin D, B-vitamins, and calming minerals to muscle, brain, and immune cells.',
      'zh-HK': '追蹤輸送至肌肉、大腦與免疫系統的關鍵維他命與礦物質儲備。',
    },
  },
  {
    id: 'full_baseline',
    categories: 'all',
    defaultExpandedSlug: 'apob',
    accentHex: '#3D4663',
    title: {
      en: 'Full Baseline (All 43)',
      'zh-HK': '完整基準（全部 43 項）',
    },
    shortDesc: {
      en: 'Inspect and search every Hong Kong SI-unit marker across all 8 physiological systems.',
      'zh-HK': '瀏覽並搜尋涵蓋全部 8 大生理系統的香港 SI 單位完整指標清單。',
    },
    headlineMarkers: {
      en: 'All 8 Body Systems · Instant Search · HK SI Ranges',
      'zh-HK': '全 8 大生理系統 · 即時搜尋 · 香港 SI 理想區間',
    },
    sampleNote: {
      en: 'Comprehensive annual blood panel + body composition & VO₂ max',
      'zh-HK': '全面年度血液分析 ＋ 身體組成與 VO₂ max 評估',
    },
    prepNote: {
      en: 'Use the search bar below to jump straight to any specific biomarker or HK SI target range.',
      'zh-HK': '使用下方搜尋欄快速定位任何特定生物標記或香港理想區間。',
    },
    linkedGuideSlug: 'whole-body-mri-honest-math',
    atlasTitle: {
      en: 'Full Body Systems Overview',
      'zh-HK': '全身生理系統總覽',
    },
    atlasSubtitle: {
      en: 'Architectural anatomical overview showing every major physiological system tested across the protocol.',
      'zh-HK': '全景呈現年度基準方案所涵蓋的主要器官與生理系統。',
    },
  },
];

export function getProtocolById(id: ProtocolId): LongevityProtocol {
  return LONGEVITY_PROTOCOLS.find((p) => p.id === id) ?? LONGEVITY_PROTOCOLS[0];
}

export function resolveProtocolFromCategory(
  category: BiomarkerCategoryId | 'all' | undefined
): ProtocolId {
  if (!category) return 'metabolic_health';
  if (category === 'all') return 'full_baseline';
  const match = LONGEVITY_PROTOCOLS.find(
    (p) => Array.isArray(p.categories) && p.categories.includes(category)
  );
  return match ? match.id : 'metabolic_health';
}
