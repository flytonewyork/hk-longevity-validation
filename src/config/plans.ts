import { DEPOSIT_AMOUNT_HKD } from './brand';
import type { Locale, TierId } from '../lib/types';

export interface PlanDefinition {
  id: TierId;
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
    name: {
      en: 'Foundation',
      'zh-HK': '基礎優化計劃',
    },
    tagline: {
      en: 'Annual baseline biomarker intelligence & longevity roadmap',
      'zh-HK': '年度基礎生物標記追蹤及長壽優化路線圖',
    },
    annualPriceHkd: 2880,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 2380,
    biomarkerSummary: {
      en: '70+ core biomarkers (1× / yr)',
      'zh-HK': '70+ 項核心生物標記（每年 1 次）',
    },
    functionalTesting: {
      en: 'Optional DEXA & VO₂ max add-on pricing',
      'zh-HK': '可按會員優惠價加配 DEXA 及 VO₂ max 效能測試',
    },
    actionPlanCadence: {
      en: 'Annual clinician-reviewed wellness plan',
      'zh-HK': '每年 1 次由專業臨床團隊審閱的個人健康優化方案',
    },
    highlights: {
      en: [
        '70+ blood, metabolic, lipid & micronutrient markers once per year',
        'Biological age & longitudinal baseline tracking dashboard',
        'Annual clinician-reviewed lifestyle, sleep & nutrition action plan',
        'Preferred partner rates for DEXA & VO₂ max testing in Hong Kong',
      ],
      'zh-HK': [
        '每年 1 次 70+ 項血液、代謝、血脂及微量營養素生物標記分析',
        '生物年齡評估及個人化縱向指標追蹤儀表板',
        '每年 1 次由專業臨床團隊審閱的飲食、睡眠及運動優化方案',
        '專享香港合作中心 DEXA 及 VO₂ max 測試會員優惠價',
      ],
    },
    badge: null,
  },
  {
    id: 'core',
    name: {
      en: 'Core Longevity',
      'zh-HK': '核心長壽計劃',
    },
    tagline: {
      en: 'Comprehensive biomarker tracking paired with DEXA & VO₂ max',
      'zh-HK': '全面生物標記追蹤配合 DEXA 及 VO₂ max 心肺適能評估',
    },
    annualPriceHkd: 7800,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 7300,
    biomarkerSummary: {
      en: '100+ comprehensive biomarkers (2× / yr)',
      'zh-HK': '100+ 項全面生物標記（每年 2 次）',
    },
    functionalTesting: {
      en: '1× DEXA + 1× VO₂ max / yr',
      'zh-HK': '每年 1 次 DEXA 身體組成掃描 + 1 次 VO₂ max 心肺測試',
    },
    actionPlanCadence: {
      en: 'Semi-annual clinician-reviewed plan + longitudinal trends',
      'zh-HK': '每半年由專業臨床團隊審閱健康方案及縱向趨勢分析',
    },
    highlights: {
      en: [
        '100+ comprehensive biomarkers including hormone & recovery panels (2× / yr)',
        '1× DEXA body composition & bone density assessment per year',
        '1× VO₂ max cardiorespiratory fitness benchmark per year',
        'Semi-annual clinician-reviewed wellness action plan with trend adjustments',
      ],
      'zh-HK': [
        '每年 2 次 100+ 項全面生物標記（涵蓋荷爾蒙、代謝及恢復指標）',
        '每年 1 次 DEXA 身體組成、內臟脂肪分佈及骨質密度掃描',
        '每年 1 次 VO₂ max 最大攝氧量心肺適能測試',
        '每半年由專業臨床團隊審閱個人健康優化方案及追蹤進度',
      ],
    },
    badge: {
      en: 'Recommended',
      'zh-HK': '建議之選',
    },
  },
  {
    id: 'executive',
    name: {
      en: 'Executive',
      'zh-HK': '尊尚全方位計劃',
    },
    tagline: {
      en: 'High-frequency biomarker cadence & quarterly longevity optimization',
      'zh-HK': '高頻率生物標記追蹤及每季專業長壽優化策略',
    },
    annualPriceHkd: 16800,
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    remainingBalanceHkd: 16300,
    biomarkerSummary: {
      en: '120+ comprehensive & specialty biomarkers (up to 4× / yr)',
      'zh-HK': '120+ 項全面及進階生物標記（每年最多 4 次）',
    },
    functionalTesting: {
      en: '2× DEXA + 2× VO₂ max / yr',
      'zh-HK': '每年 2 次 DEXA 身體組成掃描 + 2 次 VO₂ max 心肺測試',
    },
    actionPlanCadence: {
      en: 'Quarterly clinician-reviewed strategy + priority scheduling',
      'zh-HK': '每季由專業臨床團隊審閱長壽優化策略及優先預約安排',
    },
    highlights: {
      en: [
        '120+ comprehensive & specialty biomarkers up to 4× per year',
        '2× DEXA body composition & 2× VO₂ max assessments per year',
        'Quarterly clinician-reviewed wellness strategy & re-testing calibration',
        'Priority booking concierge across Hong Kong partner centres',
      ],
      'zh-HK': [
        '每年最多 4 次 120+ 項全面及進階生物標記分析',
        '每年 2 次 DEXA 身體組成掃描及 2 次 VO₂ max 心肺適能測試',
        '每季由專業臨床團隊審閱健康策略並微調優化指標',
        '尊享香港合作檢測中心優先預約及專屬禮賓協調服務',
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
