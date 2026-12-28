'use client';

import { Check } from 'lucide-react';
import { PLANS, formatHkd } from '@/config/plans';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId } from '@/lib/types';

export interface PricingTiersProps {
  locale: Locale;
  dict: Dictionary;
  selectedTier: TierId;
  onSelectTier: (tierId: TierId, annualPriceHkd: number) => void;
}

const COMPACT_FEATURES: Record<TierId, Record<Locale, string[]>> = {
  essential: {
    en: [
      '70+ blood & metabolic biomarkers (1× / yr)',
      'Biological age & longitudinal dashboard',
      'Annual clinician-reviewed wellness plan',
      'Partner rates for DEXA & VO₂ max in HK',
    ],
    'zh-HK': [
      '70+ 項血液與代謝生物標記（每年 1 次）',
      '生物年齡與縱向趨勢儀表板',
      '每年 1 次臨床健康團隊審閱方案',
      '香港合作中心 DEXA 及 VO₂ max 優惠',
    ],
  },
  core: {
    en: [
      '100+ comprehensive biomarkers (2× / yr)',
      '1× DEXA body composition & bone density',
      '1× VO₂ max cardiorespiratory benchmark',
      'Semi-annual clinician plan + HK partner access',
    ],
    'zh-HK': [
      '100+ 項全面生物標記（每年 2 次）',
      '1 次 DEXA 體脂及骨質密度評估',
      '1 次 VO₂ max 心肺適能基準測試',
      '每半年臨床方案檢討＋香港合作中心通道',
    ],
  },
  executive: {
    en: [
      '120+ comprehensive biomarkers (up to 4× / yr)',
      '2× DEXA scans + 2× VO₂ max assessments',
      'Quarterly clinician strategy & calibration',
      'Priority HK & cross-border concierge booking',
    ],
    'zh-HK': [
      '120+ 項深度生物標記（每年最多 4 次）',
      '2 次 DEXA 掃描＋2 次 VO₂ max 測試',
      '每季臨床策略與個人指標校準',
      '優先香港及跨境合作中心預約協調',
    ],
  },
};

export function PricingTiers({
  locale,
  dict,
  selectedTier,
  onSelectTier,
}: PricingTiersProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((plan) => {
        const isSelected = plan.id === selectedTier;
        const features = COMPACT_FEATURES[plan.id][locale];

        return (
          <article
            key={plan.id}
            data-testid={`tier-card-${plan.id}`}
            data-selected={isSelected ? 'true' : 'false'}
            className={`vela-ease flex flex-col justify-between rounded-2xl border p-7 ${
              isSelected
                ? 'border-[#181A1F] bg-white text-[#181A1F] shadow-[0_24px_48px_-30px_rgba(24,26,31,0.18)]'
                : 'border-[#E5E3DC] bg-[#FAF9F6] text-[#181A1F] hover:border-[#BFC3CC] hover:bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#181A1F]">
                  {plan.name[locale]}
                </h3>
                {plan.badge && (
                  <span className="rounded-full border border-[#DFDDD6] bg-[#F3F2EE] px-2.5 py-0.5 text-xs font-medium text-[#525660]">
                    {plan.badge[locale]}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-1.5 border-b border-[#EFEDE7] pb-5 tabular-nums">
                <span className="text-3xl font-semibold tracking-[-0.025em] text-[#181A1F]">
                  {formatHkd(plan.annualPriceHkd)}
                </span>
                <span className="text-sm text-[#767A84]">{dict.pricing.perYear}</span>
              </div>

              <ul className="mt-5 space-y-3 text-sm">
                {features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#24614A]"
                      aria-hidden="true"
                    />
                    <span className="text-[#3C4049]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#EFEDE7] pt-5">
              <p className="mb-4 text-sm text-[#767A84] tabular-nums">
                {dict.pricing.remainingAfterDepositLabel}:{' '}
                <span className="font-semibold text-[#181A1F]">
                  {formatHkd(plan.remainingBalanceHkd)}
                </span>
              </p>
              <button
                type="button"
                onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                aria-pressed={isSelected}
                className={`vela-ease w-full cursor-pointer rounded-full px-5 py-3 text-sm font-medium ${
                  isSelected
                    ? 'bg-[#181A1F] text-white hover:bg-[#2C3038]'
                    : 'border border-[#D5D2CA] bg-white text-[#181A1F] hover:border-[#181A1F]'
                }`}
              >
                {isSelected ? dict.pricing.selectedLabel : dict.pricing.selectPlanCta}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
