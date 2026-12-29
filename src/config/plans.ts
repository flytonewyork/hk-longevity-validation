import { DEPOSIT_AMOUNT_HKD } from './brand';
import type { Locale, TierId } from '../lib/types';

export interface PlanDefinition {
  id: TierId;
  modelCode: string;
  cycleCode: string;
  name: Record<Locale, string>;
  tagline: Record<Locale, string>;
  annualPriceHkd: number;
  depositAmountHkd: number;
  remainingBalanceHkd: number;
  biomarkerSummary: Record<Locale, string>;
  functionalTesting: Record<Locale, string>;
  actionPlanCadence: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  badge: Record<Locale, string> | null;
}

export const PLANS: PlanDefinition[] = [
  {
    id: 'essential',
    modelCode: 'Assay 01',
    cycleCode: '365-day cadence',
    name: {
      en: 'Assay 01 · Annual',
      'zh-HK': 'Assay 01 · 年度基準',
    },
    tagline: {
      en: 'Annual 70+ venous blood assay and longitudinal baseline readout in Hong Kong.',
      'zh-HK': '每年一次香港 70+ 項靜脈血液檢定及縱向生理基準讀數。',
    },
    annualPriceHkd: 2880,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 2380,
    biomarkerSummary: {
      en: '70+ venous markers · 1× per year',
      'zh-HK': '70+ 項靜脈血液指標 · 每年 1 次',
    },
    functionalTesting: {
      en: 'Member access rates for HK DEXA & VO₂ max',
      'zh-HK': '專享香港雙能 DEXA 及 VO₂ max 會員加配價',
    },
    actionPlanCadence: {
      en: 'Annual one-page plan for training & nutrition',
      'zh-HK': '每年一份濃縮一頁式訓練與營養執行方案',
    },
    highlights: {
      en: [
        '70+ lipid, metabolic, hormonal, and micronutrient markers once a year',
        'Onshore Hong Kong longitudinal readout with age-adjusted percentiles',
        'Clinician-reviewed one-page plan distilled for how you train and eat',
        'Preferred member rates on Hong Kong axial DEXA and VO₂ max sessions',
      ],
      'zh-HK': [
        '每年 1 次 70+ 項血脂、代謝、荷爾蒙及微量營養素靜脈檢定',
        '香港本地縱向生理數據介面及同齡百分位指標參照',
        '專業臨床健康團隊審閱之一頁式訓練與營養執行方案',
        '專享香港合作中心雙能 DEXA 及 VO₂ max 實測會員價',
      ],
    },
    badge: null,
  },
  {
    id: 'core',
    modelCode: 'Assay 02',
    cycleCode: '180-day cadence',
    name: {
      en: 'Assay 02 · 180-Day',
      'zh-HK': 'Assay 02 · 雙週期基準',
    },
    tagline: {
      en: 'Biannual 100+ blood assays, axial DEXA, and VO₂ max—distilled into one page for you and your coach.',
      'zh-HK': '每 180 天完成 100+ 項血液檢定、DEXA 及 VO₂ max，濃縮成一頁你與教練的執行方案。',
    },
    annualPriceHkd: 7800,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 7300,
    biomarkerSummary: {
      en: '100+ venous markers · every 180 days',
      'zh-HK': '100+ 項全面靜脈指標 · 每 180 天',
    },
    functionalTesting: {
      en: '1× Axial DEXA + 1× VO₂ max test / yr',
      'zh-HK': '每年 1 次雙能 DEXA + 1 次 VO₂ max 實測',
    },
    actionPlanCadence: {
      en: 'Biannual one-page coach plan + 180-day delta review',
      'zh-HK': '每半年一頁式教練執行方案及 180 天進幅校準',
    },
    highlights: {
      en: [
        '100+ venous markers including ApoB, Lp(a), fasting insulin, and ferritin twice a year',
        'Axial DEXA scan quantifying visceral adipose mass in grams and bone mineral density',
        'Breath-by-breath VO₂ max test setting your true Zone 2 wattage and heart-rate ceiling',
        'Biannual clinician-reviewed one-page plan built to hand directly to your HK coach',
      ],
      'zh-HK': [
        '每年 2 次 100+ 項靜脈血液檢定（涵蓋 ApoB、Lp(a)、空腹胰島素及鐵蛋白）',
        '雙能 DEXA 掃描精準量化內臟脂肪克數、左右肌力對稱度及骨質密度',
        '呼吸氣體代謝 VO₂ max 實測，校準真實 Zone 2 輸出功率與心率上限',
        '每半年由專業臨床健康團隊審閱一頁清晰方案，直接對接香港教練與訓練週期',
      ],
    },
    badge: {
      en: '180-day cadence',
      'zh-HK': '180 天核心週期',
    },
  },
  {
    id: 'executive',
    modelCode: 'Assay 04',
    cycleCode: '90-day cadence',
    name: {
      en: 'Assay 04 · 90-Day',
      'zh-HK': 'Assay 04 · 四週期系統',
    },
    tagline: {
      en: 'Quarterly 120+ assays, morning home blood draws, and turnkey 14-minute cross-border 3T MRI routing.',
      'zh-HK': '每 90 天進階檢定、晨間上門採血，並支援西九十四分鐘跨境 JCI 重型影像專線。',
    },
    annualPriceHkd: 16800,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 16300,
    biomarkerSummary: {
      en: '120+ specialty markers · up to 4× per year',
      'zh-HK': '120+ 項進階靜脈指標 · 每年最多 4 次',
    },
    functionalTesting: {
      en: '2× Axial DEXA + 2× VO₂ max tests / yr',
      'zh-HK': '每年 2 次雙能 DEXA + 2 次 VO₂ max 實測',
    },
    actionPlanCadence: {
      en: 'Quarterly coach plan + West Kowloon 14-min 3T MRI routing',
      'zh-HK': '每季教練方案校準 + 西九十四分鐘 3T 影像專線排程',
    },
    highlights: {
      en: [
        '120+ specialty venous markers sampled on a 90-day quarterly cadence',
        '2× axial DEXA body composition scans and 2× VO₂ max tests across the year',
        'Morning at-home or in-office registered-nurse venous blood collection in Hong Kong',
        'Optional 14-minute West Kowloon routing to JCI-standard 3T MRI and full-day thermal recovery',
      ],
      'zh-HK': [
        '按 90 天季度節奏完成每年最多 4 次 120+ 項全面及進階靜脈檢定',
        '全年包含 2 次雙能 DEXA 身體組成掃描及 2 次 VO₂ max 心肺實測',
        '香港註冊護士晨間上門或辦公室靜脈採血安排，省卻往返等候',
        '按需啟動西九十四分鐘跨境專線，單一週六完成 JCI 標準 3T 磁力共振及全日熱療復原',
      ],
    },
    badge: null,
  },
];

export const PLANS_BY_ID: Record<TierId, PlanDefinition> = {
  essential: PLANS[0],
  core: PLANS[1],
  executive: PLANS[2],
};

export function getPlanById(tierId: TierId): PlanDefinition {
  return PLANS_BY_ID[tierId];
}

export function formatHkd(amount: number): string {
  return `HK$${amount.toLocaleString('en-US')}`;
}
