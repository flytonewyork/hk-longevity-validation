import type { Locale, TierId } from '@/lib/types';

export type BiomarkerCategoryId =
  | 'heart'
  | 'metabolic'
  | 'liver'
  | 'kidney'
  | 'nutrients'
  | 'thyroid'
  | 'hormones'
  | 'fitness';

export interface BiomarkerCategory {
  id: BiomarkerCategoryId;
  label: Record<Locale, string>;
  shortLabel: Record<Locale, string>;
  organName: Record<Locale, string>;
  summary: Record<Locale, string>;
  /** 3D position on the normalized anatomical human body (height ~ -1.55 to +1.55) */
  hotspotPosition: [number, number, number];
  /** Ideal Y-axis rotation (radians) to inspect this organ clearly */
  focusYaw: number;
}

export interface HkBiomarker {
  slug: string;
  category: BiomarkerCategoryId;
  shortCode: string;
  technicalName: string;
  nameZh: string;
  plainExplainer: Record<Locale, string>;
  hkStandardRange: string;
  hkOptimalRange: string;
  unit: string;
  hkDemographicNote: Record<Locale, string>;
  sampleType: 'blood' | 'dexa' | 'cardio';
  includedFromTier: TierId;
  featured?: boolean;
}

export const BIOMARKER_CATEGORIES: BiomarkerCategory[] = [
  {
    id: 'heart',
    label: { en: 'Heart & Lipids', 'zh-HK': '心血管與血脂' },
    shortLabel: { en: 'Heart', 'zh-HK': '心血管' },
    organName: { en: 'Heart & Vessels', 'zh-HK': '心臟與血管' },
    summary: {
      en: 'Lipid particle count, lipoprotein balance, and vascular wellness markers beyond basic cholesterol.',
      'zh-HK': '超越基本總膽固醇的脂蛋白顆粒數量與血管健康指標。',
    },
    hotspotPosition: [0.07, 0.56, 0.16],
    focusYaw: -0.15,
  },
  {
    id: 'metabolic',
    label: { en: 'Metabolic & Blood Sugar', 'zh-HK': '代謝與血糖' },
    shortLabel: { en: 'Metabolic', 'zh-HK': '代謝' },
    organName: { en: 'Pancreas & Energy Axis', 'zh-HK': '胰臟與能量代謝' },
    summary: {
      en: 'Fasting glucose stability, 90-day HbA1c, insulin sensitivity, and uric acid dynamics.',
      'zh-HK': '空腹血糖穩定度、三個月糖化血色素、胰島素敏感度及尿酸水平。',
    },
    hotspotPosition: [0.02, 0.2, 0.16],
    focusYaw: 0,
  },
  {
    id: 'liver',
    label: { en: 'Liver & Detox', 'zh-HK': '肝臟與代謝酶' },
    shortLabel: { en: 'Liver', 'zh-HK': '肝臟' },
    organName: { en: 'Liver', 'zh-HK': '肝臟' },
    summary: {
      en: 'Enzyme balance, bilirubin clearance, and protein synthesis reflecting daily metabolic workload.',
      'zh-HK': '反映日常代謝負荷的肝臟酵素平衡、膽紅素代謝及蛋白質合成能力。',
    },
    hotspotPosition: [-0.14, 0.31, 0.14],
    focusYaw: 0.35,
  },
  {
    id: 'kidney',
    label: { en: 'Kidney & Electrolytes', 'zh-HK': '腎臟與電解質' },
    shortLabel: { en: 'Kidney', 'zh-HK': '腎臟' },
    organName: { en: 'Kidneys', 'zh-HK': '腎臟' },
    summary: {
      en: 'Filtration rate, hydration balance, and mineral regulation for long-term resilience.',
      'zh-HK': '腎小球過濾率、水份平衡及電解質調節，支援長期身體機能。',
    },
    hotspotPosition: [0.14, 0.17, -0.13],
    focusYaw: 2.55,
  },
  {
    id: 'nutrients',
    label: { en: 'Vitamins & Minerals', 'zh-HK': '維他命與礦物質' },
    shortLabel: { en: 'Nutrients', 'zh-HK': '營養素' },
    organName: { en: 'Bloodstream & Cellular Stores', 'zh-HK': '血液與細胞儲備' },
    summary: {
      en: 'Key micronutrients driving energy, bone strength, sleep quality, and immune balance.',
      'zh-HK': '影響日常精力、骨骼強健、睡眠質素與免疫平衡的關鍵微量營養素。',
    },
    hotspotPosition: [-0.28, 0.28, 0.08],
    focusYaw: 0.45,
  },
  {
    id: 'thyroid',
    label: { en: 'Thyroid & Energy Rate', 'zh-HK': '甲狀腺與代謝率' },
    shortLabel: { en: 'Thyroid', 'zh-HK': '甲狀腺' },
    organName: { en: 'Thyroid Gland', 'zh-HK': '甲狀腺' },
    summary: {
      en: 'Master metabolic tempo controlling energy expenditure, focus, and temperature regulation.',
      'zh-HK': '主導身體基礎代謝節奏、專注力與體溫調節的核心內分泌指標。',
    },
    hotspotPosition: [0, 0.9, 0.11],
    focusYaw: 0,
  },
  {
    id: 'hormones',
    label: { en: 'Hormones & Stress', 'zh-HK': '荷爾蒙與壓力節律' },
    shortLabel: { en: 'Hormones', 'zh-HK': '荷爾蒙' },
    organName: { en: 'Endocrine & Recovery Axis', 'zh-HK': '內分泌與恢復系統' },
    summary: {
      en: 'Vitality, recovery capacity, stress-rhythm cortisol, and reproductive hormone balance.',
      'zh-HK': '活力、運動恢復力、壓力節律皮質醇及性別荷爾蒙平衡狀態。',
    },
    hotspotPosition: [0, -0.05, 0.15],
    focusYaw: -0.1,
  },
  {
    id: 'fitness',
    label: { en: 'Body Composition & Fitness', 'zh-HK': '體脂組成與體能' },
    shortLabel: { en: 'Body & VO₂', 'zh-HK': '體脂體能' },
    organName: { en: 'Muscle, Bone & Aerobic Capacity', 'zh-HK': '肌肉、骨骼與心肺體能' },
    summary: {
      en: 'DEXA visceral fat, lean muscle index, bone mineral density, and VO₂ max benchmarks.',
      'zh-HK': 'DEXA 內臟脂肪、淨肌肉指數、骨質密度及 VO₂ max 有氧體能基準。',
    },
    hotspotPosition: [0.16, -0.58, 0.12],
    focusYaw: -0.25,
  },
];

export const HK_BIOMARKERS: HkBiomarker[] = [
  // HEART & LIPIDS
  {
    slug: 'apob',
    category: 'heart',
    shortCode: 'ApoB',
    technicalName: 'Apolipoprotein B (ApoB)',
    nameZh: '載脂蛋白 B (ApoB)',
    plainExplainer: {
      en: 'Counts the actual number of cholesterol-carrying particles circulating in your bloodstream.',
      'zh-HK': '直接量度血液中攜帶膽固醇顆粒的實際數量，比單看膽固醇總量更精準。',
    },
    hkStandardRange: '< 1.00 g/L',
    hkOptimalRange: '< 0.80 g/L',
    unit: 'g/L',
    hkDemographicNote: {
      en: 'Hong Kong labs report ApoB in g/L (1.00 g/L = 100 mg/dL). Many East Asian adults with a normal BMI and normal LDL-C still show elevated particle counts due to refined-carb diets and genetics.',
      'zh-HK': '香港化驗所採用 g/L 單位（1.00 g/L = 100 mg/dL）。不少身形偏瘦或一般 LDL 正常的香港成年人，仍可能因飲食習慣或遺傳而有偏高的顆粒數目。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
    featured: true,
  },
  {
    slug: 'triglycerides',
    category: 'heart',
    shortCode: 'TG',
    technicalName: 'Triglycerides (Fasting)',
    nameZh: '空腹三酸甘油酯 (Triglycerides)',
    plainExplainer: {
      en: 'Measures stored energy fats in your blood—a clear reflection of how your body handles carbs, late dinners, and alcohol.',
      'zh-HK': '量度血液中儲存能量的脂肪，直接反映身體處理澱粉、宵夜及酒精的代謝效率。',
    },
    hkStandardRange: '< 1.70 mmol/L',
    hkOptimalRange: '< 1.10 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Reported in mmol/L across Hong Kong pathology labs (1.10 mmol/L ≈ 97 mg/dL). Responds rapidly within 6–8 weeks to post-meal walking, omega-3 intake, and moderating white rice, noodles, and sweetened drinks.',
      'zh-HK': '香港化驗所採用 mmol/L 單位（1.10 mmol/L 約等於 97 mg/dL）。配合飯後散步、補充 Omega-3 及減少精製澱粉與含糖飲品，通常於 6 至 8 週內可見明顯改善。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
    featured: true,
  },
  {
    slug: 'lpa',
    category: 'heart',
    shortCode: 'Lp(a)',
    technicalName: 'Lipoprotein(a)',
    nameZh: '脂蛋白(a) [Lp(a)]',
    plainExplainer: {
      en: 'A largely genetic cholesterol particle that standard annual checkups in Hong Kong almost never include.',
      'zh-HK': '主要由遺傳決定的特殊脂蛋白顆粒，香港一般年度體檢極少涵蓋。',
    },
    hkStandardRange: '< 75 nmol/L',
    hkOptimalRange: '< 50 nmol/L',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'Baseline levels stay relatively stable through adulthood, so measuring Lp(a) once gives lifelong context for how tightly you want to optimize ApoB and lifestyle habits.',
      'zh-HK': '成年後水平大致穩定，只需於基準評估量度一次，即可為長期血脂與生活優化目標提供清晰參考。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
    featured: true,
  },
  {
    slug: 'ldl-c',
    category: 'heart',
    shortCode: 'LDL-C',
    technicalName: 'LDL Cholesterol (Direct)',
    nameZh: '低密度脂蛋白膽固醇 (LDL-C)',
    plainExplainer: {
      en: 'Measures the cholesterol weight inside LDL particles; most informative when viewed alongside ApoB.',
      'zh-HK': '量度低密度脂蛋白內的膽固醇總量，配合 ApoB 一同檢視最具參考價值。',
    },
    hkStandardRange: '< 3.40 mmol/L',
    hkOptimalRange: '< 2.30 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Hong Kong labs use mmol/L (2.60 mmol/L ≈ 100 mg/dL). Direct LDL avoids estimation errors when triglycerides fluctuate after late-night dining.',
      'zh-HK': '香港採用 mmol/L 單位（2.60 mmol/L 約等於 100 mg/dL）。直接測定法可避免三酸甘油酯波動帶來的估算偏差。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'hdl-c',
    category: 'heart',
    shortCode: 'HDL-C',
    technicalName: 'HDL Cholesterol',
    nameZh: '高密度脂蛋白膽固醇 (HDL-C)',
    plainExplainer: {
      en: 'Tracks particles involved in transporting excess cholesterol away from tissues back to the liver.',
      'zh-HK': '追蹤負責將多餘膽固醇運回肝臟代謝的高密度脂蛋白水平。',
    },
    hkStandardRange: '> 1.00 mmol/L',
    hkOptimalRange: '1.40 – 2.20 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'The Triglycerides-to-HDL ratio in mmol/L (ideally under 0.9) is one of the strongest everyday indicators of metabolic efficiency in Hong Kong adults.',
      'zh-HK': '以 mmol/L 計算的三酸甘油酯與 HDL 比例（理想值低於 0.9），是反映香港成年人日常代謝效率的重要參考。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'non-hdl-c',
    category: 'heart',
    shortCode: 'Non-HDL',
    technicalName: 'Non-HDL Cholesterol',
    nameZh: '非高密度脂蛋白膽固醇',
    plainExplainer: {
      en: 'Captures all cholesterol carried across ApoB-containing lipoproteins in one simple calculation.',
      'zh-HK': '一次過涵蓋所有含 ApoB 脂蛋白所攜帶的膽固醇總和。',
    },
    hkStandardRange: '< 3.80 mmol/L',
    hkOptimalRange: '< 2.80 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Useful as a longitudinal companion marker to ApoB across semi-annual blood panels.',
      'zh-HK': '適合在每半年一次的血液追蹤中與 ApoB 互相對照變化趨勢。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'homocysteine',
    category: 'heart',
    shortCode: 'Hcy',
    technicalName: 'Homocysteine',
    nameZh: '同型半胱氨酸 (Homocysteine)',
    plainExplainer: {
      en: 'An amino acid tied to vascular comfort and how well your body uses folate and Vitamin B12.',
      'zh-HK': '反映血管狀態以及身體運用葉酸與維他命 B12 甲基化效率的胺基酸指標。',
    },
    hkStandardRange: '5.0 – 15.0 µmol/L',
    hkOptimalRange: '< 9.0 µmol/L',
    unit: 'µmol/L',
    hkDemographicNote: {
      en: 'Commonly elevated in busy urban adults with high coffee intake or lower methylated B-vitamin intake; easy to track and improve through nutrition.',
      'zh-HK': '常見於高壓都市上班族或維他命 B 群攝取不足人士，透過飲食及營養調整通常能有效優化。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'omega-3-index',
    category: 'heart',
    shortCode: 'Omega-3',
    technicalName: 'Omega-3 Index (EPA + DHA)',
    nameZh: 'Omega-3 指數 (EPA + DHA)',
    plainExplainer: {
      en: 'Measures the percentage of healthy marine fatty acids built into your red blood cell membranes.',
      'zh-HK': '量度紅血球細胞膜中 EPA 與 DHA 優質深海脂肪酸的實際佔比。',
    },
    hkStandardRange: '4.0 – 8.0 %',
    hkOptimalRange: '8.0 – 11.0 %',
    unit: '%',
    hkDemographicNote: {
      en: 'Even in Hong Kong where steamed fish is popular, dining out often increases omega-6 cooking oils—making direct membrane testing far more accurate than guessing.',
      'zh-HK': '即使香港人常吃蒸魚，外出用餐亦容易攝取較多植物油 Omega-6；直接檢測細胞膜比例比單靠估算更可靠。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },

  // METABOLIC & BLOOD SUGAR
  {
    slug: 'hba1c',
    category: 'metabolic',
    shortCode: 'HbA1c',
    technicalName: 'HbA1c (Glycated Haemoglobin)',
    nameZh: '糖化血色素 (HbA1c)',
    plainExplainer: {
      en: 'Shows your average blood sugar stability over the past 2 to 3 months—not just one fasting morning.',
      'zh-HK': '反映過去兩至三個月的平均血糖穩定程度，不受單日飲食波動影響。',
    },
    hkStandardRange: '4.0 – 5.6 %',
    hkOptimalRange: '4.6 – 5.2 %',
    unit: '%',
    hkDemographicNote: {
      en: 'East Asian adults frequently show steeper post-meal glucose spikes from white rice, dim sum, and iced milk tea even at lower body weights. Tracking HbA1c under 5.3% supports steady daytime energy.',
      'zh-HK': '東亞成年人即使體重標準，進食白飯、點心或凍奶茶後餐後血糖波幅亦較明顯。將 HbA1c 維持於 5.3% 以下有助保持全天穩定精力。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
    featured: true,
  },
  {
    slug: 'fasting-glucose',
    category: 'metabolic',
    shortCode: 'FPG',
    technicalName: 'Fasting Plasma Glucose',
    nameZh: '空腹血糖 (Fasting Glucose)',
    plainExplainer: {
      en: 'A snapshot of how cleanly your body regulates baseline blood sugar overnight.',
      'zh-HK': '反映身體於夜間禁食期間調節基礎血糖的穩定能力。',
    },
    hkStandardRange: '3.9 – 5.5 mmol/L',
    hkOptimalRange: '4.2 – 5.0 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Hong Kong uses mmol/L (5.0 mmol/L = 90 mg/dL). Poor sleep or late-night overtime stress can gently push morning readings higher even with balanced meals.',
      'zh-HK': '香港採用 mmol/L 單位（5.0 mmol/L = 90 mg/dL）。睡眠不足或深夜加班壓力亦會令翌日空腹讀數略為上升。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'fasting-insulin',
    category: 'metabolic',
    shortCode: 'Insulin',
    technicalName: 'Fasting Insulin',
    nameZh: '空腹胰島素 (Fasting Insulin)',
    plainExplainer: {
      en: 'Reveals how hard your pancreas is working behind the scenes to keep your blood sugar looking normal.',
      'zh-HK': '顯示身體需要分泌多少胰島素才能維持血糖正常，比單看空腹血糖更早反映代謝趨勢。',
    },
    hkStandardRange: '18 – 173 pmol/L',
    hkOptimalRange: '18 – 42 pmol/L',
    unit: 'pmol/L',
    hkDemographicNote: {
      en: 'Standard Hong Kong lab ranges are very wide (up to 173 pmol/L ≈ 25 µIU/mL). Optimal metabolic efficiency typically sits in the lower quarter, around 18–42 pmol/L (2.5–6 µIU/mL).',
      'zh-HK': '香港一般化驗參考區間非常寬闊；在健康優化角度，空腹胰島素處於 18–42 pmol/L 通常代表更佳的代謝靈活性。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
    featured: true,
  },
  {
    slug: 'homa-ir',
    category: 'metabolic',
    shortCode: 'HOMA-IR',
    technicalName: 'HOMA-IR Metabolic Sensitivity Index',
    nameZh: 'HOMA-IR 胰島素敏感指數',
    plainExplainer: {
      en: 'Combines fasting glucose and insulin into one easy score showing how efficiently cells take up fuel.',
      'zh-HK': '綜合空腹血糖與胰島素計算出單一分數，直觀呈現細胞吸收能量的效率。',
    },
    hkStandardRange: '< 2.5',
    hkOptimalRange: '< 1.2',
    unit: 'index',
    hkDemographicNote: {
      en: 'Strength training twice a week and eating protein/fibre before starches reliably improve HOMA-IR in Hong Kong desk-based professionals.',
      'zh-HK': '每週進行兩次阻力訓練，以及用餐時先吃蔬菜與蛋白質再吃澱粉，對改善此指數效果顯著。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'uric-acid',
    category: 'metabolic',
    shortCode: 'Urate',
    technicalName: 'Uric Acid (Serum Urate)',
    nameZh: '血清尿酸 (Uric Acid)',
    plainExplainer: {
      en: 'A metabolic byproduct linked to fructose, shellfish, rich broths, hydration, and joint comfort.',
      'zh-HK': '與果糖飲品、海鮮老火湯、水份攝取及關節舒適度密切相關的代謝產物。',
    },
    hkStandardRange: '0.20 – 0.42 mmol/L',
    hkOptimalRange: '0.21 – 0.33 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Very common elevation in Hong Kong due to rich Cantonese double-boiled soups, hotpot broths, craft beer, and sweetened tea drinks. Reported as mmol/L or µmol/L locally.',
      'zh-HK': '香港人常喝老火湯、打邊爐、海鮮及含糖茶飲，尿酸偏高相當普遍；充足飲水與調整飲食可清晰追蹤改善進度。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },

  // LIVER & DETOX
  {
    slug: 'alt',
    category: 'liver',
    shortCode: 'ALT',
    technicalName: 'Alanine Aminotransferase (ALT)',
    nameZh: '丙氨酸轉氨酶 (ALT)',
    plainExplainer: {
      en: 'The primary enzyme signal showing how comfortably your liver cells are handling daily fuel and recovery.',
      'zh-HK': '反映肝臟細胞日常代謝負荷與恢復狀態的最核心酵素指標。',
    },
    hkStandardRange: '< 41 U/L',
    hkOptimalRange: '10 – 25 U/L',
    unit: 'U/L',
    hkDemographicNote: {
      en: 'Even values near the top of the standard lab range (35–40 U/L) can reflect mild metabolic stress from visceral fat or frequent client dinners in Hong Kong.',
      'zh-HK': '即使數值仍在標準上限內（如 35–40 U/L），亦可能反映內臟脂肪或頻繁應酬帶來的代謝壓力。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'ast',
    category: 'liver',
    shortCode: 'AST',
    technicalName: 'Aspartate Aminotransferase (AST)',
    nameZh: '天冬氨酸轉氨酶 (AST)',
    plainExplainer: {
      en: 'An enzyme found in both liver and muscle tissue—helpful to read alongside ALT and recent workouts.',
      'zh-HK': '同時存在於肝臟與肌肉組織的酵素，需結合 ALT 及抽血前運動強度一同解讀。',
    },
    hkStandardRange: '< 40 U/L',
    hkOptimalRange: '12 – 26 U/L',
    unit: 'U/L',
    hkDemographicNote: {
      en: 'Heavy gym sessions or Hyrox training within 48 hours of a blood draw can temporarily lift AST; our prep checklist reminds you to schedule rest before fasting labs.',
      'zh-HK': '抽血前 48 小時進行高強度重量訓練或跑步，可能令 AST 短暫上升，因此我們會於預約前提供清晰備檢指引。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'ggt',
    category: 'liver',
    shortCode: 'GGT',
    technicalName: 'Gamma-Glutamyl Transferase (GGT)',
    nameZh: '丙種穀氨酰轉肽酶 (GGT)',
    plainExplainer: {
      en: 'Tracks liver oxidative workload, bile flow, and antioxidant demand (glutathione turnover).',
      'zh-HK': '反映肝臟氧化壓力、膽汁代謝及體內穀胱甘肽抗氧化需求的敏銳指標。',
    },
    hkStandardRange: '< 60 U/L',
    hkOptimalRange: '< 22 U/L',
    unit: 'U/L',
    hkDemographicNote: {
      en: 'Often the earliest liver marker to shift with evening alcohol habits or high-sugar diets—and one of the quickest to drop when habits reset.',
      'zh-HK': '往往是對飲酒習慣或高糖飲食最敏感的肝臟酵素，亦最能快速反映生活調整成果。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'bilirubin',
    category: 'liver',
    shortCode: 'Bili',
    technicalName: 'Total Bilirubin',
    nameZh: '總膽紅素 (Total Bilirubin)',
    plainExplainer: {
      en: 'Measures how smoothly your liver clears naturally recycled red blood cell pigments.',
      'zh-HK': '量度肝臟正常代謝紅血球更新產物的暢順程度。',
    },
    hkStandardRange: '< 21 µmol/L',
    hkOptimalRange: '5 – 17 µmol/L',
    unit: 'µmol/L',
    hkDemographicNote: {
      en: 'Mildly elevated unconjugated bilirubin in otherwise well adults is very common in East Asia and often acts as a natural endogenous antioxidant.',
      'zh-HK': '在東亞族群中，輕微偏高但其他指標正常的膽紅素相當常見，屬個人體質差異的一部分。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'albumin',
    category: 'liver',
    shortCode: 'Alb',
    technicalName: 'Serum Albumin',
    nameZh: '血清白蛋白 (Albumin)',
    plainExplainer: {
      en: 'A foundational blood protein reflecting protein nourishment, hydration, and healthy ageing.',
      'zh-HK': '反映蛋白質營養狀況、水份平衡與整體健康老化的基礎血液蛋白指標。',
    },
    hkStandardRange: '35 – 52 g/L',
    hkOptimalRange: '43 – 50 g/L',
    unit: 'g/L',
    hkDemographicNote: {
      en: 'Strong mid-to-upper albumin levels correlate with better nutrient transport and muscular resilience as we age.',
      'zh-HK': '維持中上水平的白蛋白，與良好的營養運送能力及長遠肌肉活力息息相關。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },

  // KIDNEY & ELECTROLYTES
  {
    slug: 'egfr',
    category: 'kidney',
    shortCode: 'eGFR',
    technicalName: 'Estimated Glomerular Filtration Rate (eGFR)',
    nameZh: '估算腎小球過濾率 (eGFR)',
    plainExplainer: {
      en: 'Estimates how effectively your kidneys filter waste from your blood every minute.',
      'zh-HK': '估算腎臟每分鐘過濾血液代謝廢物的整體效能。',
    },
    hkStandardRange: '> 60 mL/min',
    hkOptimalRange: '> 90 mL/min',
    unit: 'mL/min/1.73m²',
    hkDemographicNote: {
      en: 'Because creatinine-based eGFR can dip slightly in muscular athletes or creatine users, pairing eGFR with Cystatin C avoids unnecessary worry.',
      'zh-HK': '肌肉量較高或有補充肌酸的運動人士，單靠肌酸酐推算的 eGFR 可能偏低；配合胱抑素 C 檢視更準確。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'cystatin-c',
    category: 'kidney',
    shortCode: 'Cys-C',
    technicalName: 'Cystatin C',
    nameZh: '胱抑素 C (Cystatin C)',
    plainExplainer: {
      en: 'A muscle-independent filtration marker that gives a cleaner look at kidney efficiency for active adults.',
      'zh-HK': '不受肌肉量與飲食蛋白質影響的精準過濾指標，特別適合健身及運動人士。',
    },
    hkStandardRange: '0.61 – 0.95 mg/L',
    hkOptimalRange: '< 0.85 mg/L',
    unit: 'mg/L',
    hkDemographicNote: {
      en: 'Rarely included in standard Hong Kong corporate checkups, yet ideal for active professionals taking protein shakes or creatine.',
      'zh-HK': '香港一般企業體檢鮮有包含，對有重訓習慣或飲用蛋白粉的人士特別有價值。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'creatinine',
    category: 'kidney',
    shortCode: 'Cr',
    technicalName: 'Serum Creatinine',
    nameZh: '血清肌酸酐 (Creatinine)',
    plainExplainer: {
      en: 'A normal byproduct of muscle energy turnover cleared steadily by the kidneys.',
      'zh-HK': '肌肉日常能量代謝產生的正常物質，由腎臟穩定排出體外。',
    },
    hkStandardRange: '50 – 106 µmol/L',
    hkOptimalRange: '60 – 95 µmol/L',
    unit: 'µmol/L',
    hkDemographicNote: {
      en: 'Reported in µmol/L in Hong Kong (88 µmol/L ≈ 1.0 mg/dL). Evaluated alongside lean muscle mass from DEXA and hydration.',
      'zh-HK': '香港採用 µmol/L 單位（88 µmol/L 約等於 1.0 mg/dL），配合 DEXA 淨肌肉量一同解讀最具意義。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'potassium',
    category: 'kidney',
    shortCode: 'K+',
    technicalName: 'Potassium & Sodium Electrolytes',
    nameZh: '鉀與鈉電解質平衡',
    plainExplainer: {
      en: 'Essential electrical minerals regulating heartbeat rhythm, nerve signals, and fluid balance.',
      'zh-HK': '調節心跳節律、神經傳導與細胞內外水份平衡的關鍵電解質。',
    },
    hkStandardRange: '3.5 – 5.1 mmol/L',
    hkOptimalRange: '4.0 – 4.6 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'Hong Kong restaurant meals tend to run higher in sodium; balanced potassium intake from greens and fruit supports fluid and vascular comfort in humid summers.',
      'zh-HK': '香港外食鈉含量普遍較高，加上夏季濕熱易流汗，留意鉀鈉平衡對日常精神與體液調節十分重要。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },

  // VITAMINS & MINERALS
  {
    slug: 'vitamin-d',
    category: 'nutrients',
    shortCode: '25-OH Vit D',
    technicalName: '25-Hydroxy Vitamin D',
    nameZh: '25-羥基維他命 D (Vitamin D)',
    plainExplainer: {
      en: 'A sunlight hormone-vitamin supporting bone strength, mood steadiness, muscle recovery, and immune balance.',
      'zh-HK': '由陽光轉化的重要營養素，支援骨骼強健、情緒平穩、肌肉恢復及免疫平衡。',
    },
    hkStandardRange: '> 50 nmol/L',
    hkOptimalRange: '90 – 150 nmol/L',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'Over 60% of indoor Hong Kong office professionals test below optimal despite our subtropical latitude—due to Central/Admiralty air-conditioned commutes and UV protection. HK labs use nmol/L (100 nmol/L = 40 ng/mL).',
      'zh-HK': '儘管香港位處亞熱帶，但因長期身處室內冷氣寫字樓及注重防曬，逾六成香港上班族數值未達理想區間。香港採用 nmol/L（100 nmol/L = 40 ng/mL）。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
    featured: true,
  },
  {
    slug: 'ferritin',
    category: 'nutrients',
    shortCode: 'Ferritin',
    technicalName: 'Serum Ferritin (Iron Stores)',
    nameZh: '血清鐵蛋白 (Ferritin)',
    plainExplainer: {
      en: 'Shows your body’s stored iron reserves—vital for oxygen delivery, hair thickness, and steady energy.',
      'zh-HK': '反映體內鐵質儲備量，對血液攜氧能力、秀髮濃密與日常精力極為關鍵。',
    },
    hkStandardRange: '30 – 400 µg/L',
    hkOptimalRange: '60 – 150 µg/L',
    unit: 'µg/L',
    hkDemographicNote: {
      en: 'Many active women in Hong Kong sit near the bottom of the standard range (15–30 µg/L) and feel afternoon fatigue long before standard haemoglobin dips.',
      'zh-HK': '不少香港女性及長跑愛好者的鐵蛋白處於參考下限，在血紅素下降前已容易感到午後疲倦。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'vitamin-b12',
    category: 'nutrients',
    shortCode: 'Vit B12',
    technicalName: 'Vitamin B12 (Cobalamin)',
    nameZh: '維他命 B12',
    plainExplainer: {
      en: 'Supports nerve clarity, red blood cell formation, and steady cellular energy production.',
      'zh-HK': '支援神經系統清晰度、紅血球製造與穩定細胞能量代謝。',
    },
    hkStandardRange: '145 – 569 pmol/L',
    hkOptimalRange: '350 – 650 pmol/L',
    unit: 'pmol/L',
    hkDemographicNote: {
      en: 'Reported in pmol/L in Hong Kong (400 pmol/L ≈ 542 pg/mL). Especially important to track for plant-forward eaters and frequent travellers.',
      'zh-HK': '香港採用 pmol/L 單位（400 pmol/L 約等於 542 pg/mL），素食或較少進食紅肉人士尤其值得定期追蹤。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'folate',
    category: 'nutrients',
    shortCode: 'Folate',
    technicalName: 'Serum Folate (Vitamin B9)',
    nameZh: '血清葉酸 (Folate / 維他命 B9)',
    plainExplainer: {
      en: 'Works hand-in-hand with B12 for cellular renewal, DNA repair, and balanced homocysteine.',
      'zh-HK': '與維他命 B12 協同運作，支援細胞更新與維持同型半胱氨酸平衡。',
    },
    hkStandardRange: '> 8.8 nmol/L',
    hkOptimalRange: '22 – 45 nmol/L',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'Daily leafy greens (choi sum, gai lan) support folate, though busy takeaway weeks often leave levels lower than expected.',
      'zh-HK': '常吃深綠色蔬菜（如菜心、芥蘭）有助補充葉酸，但頻繁外賣的日子往往令儲備偏低。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'magnesium',
    category: 'nutrients',
    shortCode: 'Mg',
    technicalName: 'Magnesium (Serum / RBC)',
    nameZh: '鎂質 (Magnesium)',
    plainExplainer: {
      en: 'A calming mineral involved in over 300 reactions including deep sleep, muscle relaxation, and glucose balance.',
      'zh-HK': '參與超過 300 種體內反應的關鍵礦物質，與深度睡眠、肌肉放鬆及血糖平衡息息相關。',
    },
    hkStandardRange: '0.66 – 1.07 mmol/L',
    hkOptimalRange: '0.85 – 0.98 mmol/L',
    unit: 'mmol/L',
    hkDemographicNote: {
      en: 'High work stress, intense workouts, and high coffee intake increase magnesium turnover in Hong Kong professionals.',
      'zh-HK': '高壓工作、高強度運動及頻繁飲用咖啡均會加速體內鎂質消耗。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'zinc',
    category: 'nutrients',
    shortCode: 'Zn',
    technicalName: 'Serum Zinc',
    nameZh: '血清鋅質 (Zinc)',
    plainExplainer: {
      en: 'Supports skin repair, immune resilience, taste, and healthy hormone synthesis.',
      'zh-HK': '支援皮膚修復、免疫防禦與正常荷爾蒙合成的必需微量元素。',
    },
    hkStandardRange: '10.7 – 18.4 µmol/L',
    hkOptimalRange: '13.5 – 17.5 µmol/L',
    unit: 'µmol/L',
    hkDemographicNote: {
      en: 'Balanced zinc-to-copper intake supports recovery and sleep without over-supplementing.',
      'zh-HK': '透過定期檢測掌握鋅質水平，可避免盲目過量補充而影響其他礦物質吸收。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },

  // THYROID & ENERGY RATE
  {
    slug: 'tsh',
    category: 'thyroid',
    shortCode: 'TSH',
    technicalName: 'Thyroid-Stimulating Hormone (TSH)',
    nameZh: '促甲狀腺素 (TSH)',
    plainExplainer: {
      en: 'The brain’s thermostat signal telling your thyroid how fast to run your daily metabolic engine.',
      'zh-HK': '大腦向甲狀腺發出的「恆溫訊號」，調節身體每日基礎代謝引擎的運轉速度。',
    },
    hkStandardRange: '0.35 – 4.94 mIU/L',
    hkOptimalRange: '0.80 – 2.20 mIU/L',
    unit: 'mIU/L',
    hkDemographicNote: {
      en: 'Best drawn in the morning after an overnight fast, since TSH follows a natural circadian rhythm across the day.',
      'zh-HK': 'TSH 具日夜節律變化，於早上空腹時段抽血最能獲得可比較的長期基準數據。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'free-t4',
    category: 'thyroid',
    shortCode: 'fT4',
    technicalName: 'Free Thyroxine (Free T4)',
    nameZh: '游離甲狀腺素 (Free T4)',
    plainExplainer: {
      en: 'Measures the active storage thyroid hormone circulating and ready for your cells to convert.',
      'zh-HK': '量度血液中可供細胞隨時轉化運用的主要甲狀腺素儲備水平。',
    },
    hkStandardRange: '9.0 – 19.0 pmol/L',
    hkOptimalRange: '12.5 – 17.0 pmol/L',
    unit: 'pmol/L',
    hkDemographicNote: {
      en: 'Hong Kong labs report Free T4 in pmol/L. Viewing fT4 alongside TSH and Free T3 gives the complete energy picture.',
      'zh-HK': '香港化驗所採用 pmol/L 單位，配合 TSH 與 Free T3 一同檢視，能更立體地了解代謝節奏。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
  {
    slug: 'free-t3',
    category: 'thyroid',
    shortCode: 'fT3',
    technicalName: 'Free Triiodothyronine (Free T3)',
    nameZh: '游離三碘甲狀腺原氨酸 (Free T3)',
    plainExplainer: {
      en: 'The immediately active thyroid hormone powering mental alertness, warmth, and calorie burn.',
      'zh-HK': '直接推動思維敏銳度、體溫維持與日常能量消耗的活性甲狀腺荷爾蒙。',
    },
    hkStandardRange: '2.6 – 5.7 pmol/L',
    hkOptimalRange: '4.2 – 5.4 pmol/L',
    unit: 'pmol/L',
    hkDemographicNote: {
      en: 'Over-dieting, chronic sleep debt, or prolonged work stress in Hong Kong often suppresses T4-to-T3 conversion even when TSH looks completely normal.',
      'zh-HK': '過度節食、長期睡眠不足或工作壓力過大，容易影響 T4 轉化為活性 T3，即使 TSH 正常仍會感到精力不足。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },

  // HORMONES & STRESS
  {
    slug: 'testosterone-total',
    category: 'hormones',
    shortCode: 'Total T',
    technicalName: 'Total & Free Testosterone',
    nameZh: '總睪固酮與游離睪固酮',
    plainExplainer: {
      en: 'Key vitality hormone supporting lean muscle maintenance, bone density, drive, and recovery in both men and women.',
      'zh-HK': '對男女均重要的活力荷爾蒙，支援淨肌肉維持、骨骼強健、專注動力與運動恢復。',
    },
    hkStandardRange: '8.6 – 29.0 nmol/L (M) · 0.3 – 1.7 nmol/L (F)',
    hkOptimalRange: '17.0 – 26.0 nmol/L (M) · 0.7 – 1.5 nmol/L (F)',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'Hong Kong labs use nmol/L (20 nmol/L ≈ 577 ng/dL). Always tested between 7:30–10:00 AM for accurate circadian peak readings.',
      'zh-HK': '香港採用 nmol/L 單位（20 nmol/L 約等於 577 ng/dL），建議於早上 7:30 至 10:00 抽血以準確捕捉每日高峰值。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'shbg',
    category: 'hormones',
    shortCode: 'SHBG',
    technicalName: 'Sex Hormone-Binding Globulin (SHBG)',
    nameZh: '性荷爾蒙結合球蛋白 (SHBG)',
    plainExplainer: {
      en: 'The carrier protein that determines how much of your circulating hormones are freely available to your cells.',
      'zh-HK': '決定血液中有多少荷爾蒙處於「游離可用」狀態的關鍵運輸蛋白。',
    },
    hkStandardRange: '18 – 54 nmol/L (M) · 32 – 128 nmol/L (F)',
    hkOptimalRange: '25 – 45 nmol/L (M) · 45 – 95 nmol/L (F)',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'SHBG also doubles as a useful metabolic clue—very low levels often pair with elevated fasting insulin.',
      'zh-HK': 'SHBG 同時能反映代謝狀態；數值過低時往往與空腹胰島素偏高同步出現。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'cortisol-am',
    category: 'hormones',
    shortCode: 'Cortisol',
    technicalName: 'Morning Cortisol (8–9 AM)',
    nameZh: '早晨皮質醇 (Morning Cortisol)',
    plainExplainer: {
      en: 'Your body’s wake-up and stress-response rhythm hormone—ideal when brisk in the morning and calm at night.',
      'zh-HK': '主導早晨清醒度與壓力調節的節律荷爾蒙，理想狀態為早上充足、晚間平穩回落。',
    },
    hkStandardRange: '133 – 537 nmol/L',
    hkOptimalRange: '280 – 450 nmol/L',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'High-pace Hong Kong finance, legal, and founder schedules commonly flatten or spike morning cortisol; pairing with HRV and sleep habits makes recovery tangible.',
      'zh-HK': '香港金融、法律及創業人士節奏緊湊，容易影響皮質醇節律；結合睡眠與心率變異度（HRV）追蹤可令恢復管理更具體。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'dhea-s',
    category: 'hormones',
    shortCode: 'DHEA-S',
    technicalName: 'DHEA-Sulfate',
    nameZh: '硫酸脫氫表雄酮 (DHEA-S)',
    plainExplainer: {
      en: 'A youth-associated adrenal precursor hormone that buffers daily stress and supports healthy ageing.',
      'zh-HK': '隨年齡自然變化的腎上腺前驅荷爾蒙，有助緩衝日常壓力並反映整體恢復儲備。',
    },
    hkStandardRange: '2.4 – 11.6 µmol/L',
    hkOptimalRange: 'Upper half for age & sex',
    unit: 'µmol/L',
    hkDemographicNote: {
      en: 'Tracked over years alongside morning cortisol to monitor long-term stress resilience.',
      'zh-HK': '適合與早晨皮質醇作跨年度追蹤，觀察身體長期的抗壓與恢復能力。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'estradiol',
    category: 'hormones',
    shortCode: 'E2',
    technicalName: 'Estradiol (E2)',
    nameZh: '雌二醇 (Estradiol)',
    plainExplainer: {
      en: 'Supports bone strength, vascular elasticity, skin collagen, sleep, and mood balance across life stages.',
      'zh-HK': '支援骨骼強健、血管彈性、肌膚膠原、睡眠及情緒平衡的重要荷爾蒙。',
    },
    hkStandardRange: 'Cycle & sex specific (pmol/L)',
    hkOptimalRange: 'Individualized by cycle & life stage',
    unit: 'pmol/L',
    hkDemographicNote: {
      en: 'For cycling women, our onboarding team helps time draws cleanly to early follicular or mid-luteal windows.',
      'zh-HK': '針對不同年齡與週期階段，我們的協調團隊會協助安排合適的抽血時間點，令數據更具可比性。',
    },
    sampleType: 'blood',
    includedFromTier: 'core',
  },
  {
    slug: 'igf-1',
    category: 'hormones',
    shortCode: 'IGF-1',
    technicalName: 'Insulin-Like Growth Factor 1 (IGF-1)',
    nameZh: '類胰島素生長因子-1 (IGF-1)',
    plainExplainer: {
      en: 'Reflects tissue repair, muscle recovery, and sleep-driven growth hormone signalling.',
      'zh-HK': '反映深度睡眠期間的組織修復、肌肉合成與生長訊號平衡。',
    },
    hkStandardRange: '10.0 – 32.0 nmol/L',
    hkOptimalRange: '16.0 – 24.0 nmol/L',
    unit: 'nmol/L',
    hkDemographicNote: {
      en: 'Balanced mid-range IGF-1 supports strong lean muscle and recovery while aligning with healthy longevity targets.',
      'zh-HK': '維持於適中區間有助平衡肌肉修復活力與長遠健康老化目標。',
    },
    sampleType: 'blood',
    includedFromTier: 'executive',
  },

  // BODY COMPOSITION & FITNESS
  {
    slug: 'dexa-visceral',
    category: 'fitness',
    shortCode: 'VAT',
    technicalName: 'DEXA Visceral Adipose Tissue (VAT)',
    nameZh: 'DEXA 內臟脂肪評估 (VAT)',
    plainExplainer: {
      en: 'Measures hidden fat stored around abdominal organs—far more meaningful than bathroom-scale weight or BMI.',
      'zh-HK': '精準量度腹腔器官周圍的深層脂肪，比一般體重秤或 BMI 更能反映真實代謝狀態。',
    },
    hkStandardRange: '< 100 cm²',
    hkOptimalRange: '< 60 cm²',
    unit: 'cm²',
    hkDemographicNote: {
      en: 'Crucial for Hong Kong & East Asian adults, who can carry elevated visceral fat at a lean BMI of 21–23 (“slim on the outside, higher metabolic load inside”).',
      'zh-HK': '對香港及東亞成年人極具意義——即使 BMI 僅為 21–23 的「偏瘦體型」，仍可能積聚較高內臟脂肪。',
    },
    sampleType: 'dexa',
    includedFromTier: 'core',
    featured: true,
  },
  {
    slug: 'dexa-almi',
    category: 'fitness',
    shortCode: 'ALMI',
    technicalName: 'DEXA Appendicular Lean Muscle Index',
    nameZh: 'DEXA 四肢淨肌肉指數 (ALMI)',
    plainExplainer: {
      en: 'Quantifies functional skeletal muscle in your arms and legs—the foundation of lifelong mobility and metabolic health.',
      'zh-HK': '量化四肢功能性骨骼肌儲備，是維持長遠行動力與高基礎代謝的核心資本。',
    },
    hkStandardRange: '> 7.0 kg/m² (M) · > 5.4 kg/m² (F)',
    hkOptimalRange: 'Top 25% for HK age & sex',
    unit: 'kg/m²',
    hkDemographicNote: {
      en: 'Benchmarked against Asian Working Group reference thresholds so Hong Kong members get realistic, height-adjusted strength targets.',
      'zh-HK': '參考亞洲族群肌肉標準訂立目標，為香港會員提供切合身形比例的增肌與力量指標。',
    },
    sampleType: 'dexa',
    includedFromTier: 'core',
  },
  {
    slug: 'dexa-bmd',
    category: 'fitness',
    shortCode: 'BMD',
    technicalName: 'DEXA Bone Mineral Density (Hip & Spine)',
    nameZh: 'DEXA 骨質密度 (髖部及脊柱)',
    plainExplainer: {
      en: 'Measures structural bone strength decades before age-related bone loss becomes noticeable.',
      'zh-HK': '提早數十年掌握骨骼結構強度，為阻力訓練與鈣質維他命 D 補充提供客觀基準。',
    },
    hkStandardRange: 'T-score > -1.0',
    hkOptimalRange: 'T-score ≥ 0.0',
    unit: 'T-score',
    hkDemographicNote: {
      en: 'Especially valuable in Hong Kong where petite frames, indoor careers, and lower Vitamin D make proactive strength & load-bearing training high-impact.',
      'zh-HK': '香港都市人骨架偏小加上長期室內工作，提早追蹤骨質密度並配合負重訓練具極高長遠價值。',
    },
    sampleType: 'dexa',
    includedFromTier: 'core',
  },
  {
    slug: 'vo2-max',
    category: 'fitness',
    shortCode: 'VO₂ Max',
    technicalName: 'Cardiopulmonary VO₂ Max',
    nameZh: '最大攝氧量 (VO₂ Max)',
    plainExplainer: {
      en: 'Measures the maximum oxygen your heart, lungs, and muscles can use during peak effort—the #1 fitness longevity metric.',
      'zh-HK': '量度心肺與肌肉於運動時運用氧氣的最高效能，是最具代表性的長壽體能核心指標。',
    },
    hkStandardRange: 'Age & sex percentile (mL/kg/min)',
    hkOptimalRange: 'Top 15% for age & sex',
    unit: 'mL/kg/min',
    hkDemographicNote: {
      en: 'Conducted at partner Hong Kong sports-science studios with exact Zone 2 and Zone 5 heart-rate targets tailored to your schedule.',
      'zh-HK': '於香港合作運動科學中心進行實測，即時得出專屬於您的 Zone 2 與 Zone 5 心率訓練區間。',
    },
    sampleType: 'cardio',
    includedFromTier: 'core',
    featured: true,
  },
  {
    slug: 'grip-strength',
    category: 'fitness',
    shortCode: 'Grip',
    technicalName: 'Isometric Grip Strength',
    nameZh: '等長握力測試 (Grip Strength)',
    plainExplainer: {
      en: 'A simple, fast benchmark of upper-body neuromuscular strength strongly tied to healthy ageing.',
      'zh-HK': '簡單快捷的上肢神經肌肉力量指標，與長遠活力及健康壽命高度相關。',
    },
    hkStandardRange: '> 28 kg (M) · > 18 kg (F)',
    hkOptimalRange: '> 44 kg (M) · > 28 kg (F)',
    unit: 'kg',
    hkDemographicNote: {
      en: 'Measured dynamically at partner performance labs in Central and Tsim Sha Tsui alongside DEXA assessments.',
      'zh-HK': '於中環及尖沙咀合作體能中心配合 DEXA 評估一併進行量度。',
    },
    sampleType: 'cardio',
    includedFromTier: 'core',
  },
  {
    slug: 'cbc-rdw',
    category: 'nutrients',
    shortCode: 'RDW',
    technicalName: 'Red Cell Distribution Width (RDW) & Complete Blood Count',
    nameZh: '紅血球分佈寬度 (RDW) 與全血球計數',
    plainExplainer: {
      en: 'Tracks how uniform and healthy your red and white blood cells are—a key input into biological-age models.',
      'zh-HK': '追蹤紅血球體積均勻度與整體血球狀態，是計算生物年齡模型的重要基礎參數。',
    },
    hkStandardRange: '11.5 – 14.5 %',
    hkOptimalRange: '11.5 – 12.8 %',
    unit: '%',
    hkDemographicNote: {
      en: 'Included automatically in every Hong Kong baseline panel and combined with ferritin, folate, and B12 to spot subtle nutrient gaps early.',
      'zh-HK': '每次香港基準血檢均自動涵蓋，配合鐵蛋白、葉酸與 B12 一同分析，有助及早發現細微營養缺口。',
    },
    sampleType: 'blood',
    includedFromTier: 'essential',
  },
];

export function getCategoryById(id: BiomarkerCategoryId): BiomarkerCategory {
  return BIOMARKER_CATEGORIES.find((cat) => cat.id === id) ?? BIOMARKER_CATEGORIES[0];
}

export function getBiomarkerBySlug(slug?: string | null): HkBiomarker | undefined {
  if (!slug) return undefined;
  return HK_BIOMARKERS.find((b) => b.slug === slug);
}
