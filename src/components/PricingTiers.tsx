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

const PLAN_POINTS: Record<TierId, Record<Locale, string[]>> = {
  essential: {
    en: [
      '70+ blood & metabolic biomarkers (1× / yr)',
      'Biological age & longitudinal dashboard',
      'Annual clinician-reviewed wellness plan',
      'Partner rates for DEXA & VO₂ max in HK',
    ],
    'zh-HK': [
      '每年 1 次 70+ 項血液及代謝生物標記',
      '生物年齡及個人縱向數據儀表板',
      '每年 1 次臨床團隊審閱健康優化方案',
      '會員優惠價加配香港 DEXA 及 VO₂ max',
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
      '每年 2 次 100+ 項全面生物標記追蹤',
      '每年 1 次 DEXA 體脂及骨質密度掃描',
      '每年 1 次 VO₂ max 心肺適能基準測試',
      '每半年臨床審閱方案 + 香港實體據點網絡',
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
      '每年最多 4 次 120+ 項進階生物標記',
      '每年 2 次 DEXA 掃描 + 2 次 VO₂ max',
      '每季臨床策略審閱及個人指標微調',
      '香港及跨境合作據點優先禮賓預約',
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
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-y border-[#EDE4DA] bg-[#FAF4EC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#EA580C]">
              {locale === 'zh-HK' ? '2027 創始年度計劃' : '2027 Founding Plans'}
            </p>
            <h2
              id="pricing-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#1F1A17] sm:text-4xl"
            >
              {locale === 'zh-HK' ? '透明清晰的香港年度會籍' : 'Transparent annual membership'}
            </h2>
          </div>
          <p className="text-sm font-medium text-[#5C534C]">
            {locale === 'zh-HK'
              ? '今日只需 HK$500 可退還訂金 · 啟動時全額抵扣'
              : 'HK$500 refundable deposit today · Credited in full on activation'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isSelected = selectedTier === plan.id;
            const badgeText = plan.badge ? plan.badge[locale] : null;

            return (
              <article
                key={plan.id}
                data-testid={`tier-card-${plan.id}`}
                data-selected={isSelected ? 'true' : 'false'}
                className={`vela-ease flex flex-col justify-between rounded-3xl border p-7 ${
                  isSelected
                    ? 'border-2 border-[#EA580C] bg-white text-[#1F1A17] shadow-[0_24px_55px_-24px_rgba(234,88,12,0.28)]'
                    : 'border-[#E7DDD2] bg-[#FFFDF9] text-[#1F1A17] hover:border-[#EA580C]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-[#1F1A17]">
                      {plan.name[locale]}
                    </h3>
                    {badgeText ? (
                      <span className="rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-semibold text-[#C2410C]">
                        {badgeText}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5 border-b border-[#F1E8DF] pb-5">
                    <span className="text-4xl font-extrabold tracking-tight text-[#1F1A17]">
                      {formatHkd(plan.annualPriceHkd)}
                    </span>
                    <span className="text-sm font-medium text-[#6B625B]">
                      {dict.pricing.perYear}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3.5 text-sm">
                    {PLAN_POINTS[plan.id][locale].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span className="text-[#3D3530]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#F1E8DF] pt-5">
                  <p className="mb-4 text-sm text-[#6B625B]">
                    {locale === 'zh-HK' ? '正式啟動時餘額' : 'Balance on activation'}:{' '}
                    <span className="font-bold text-[#1F1A17]">
                      {formatHkd(plan.remainingBalanceHkd)}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                    aria-pressed={isSelected}
                    className={`vela-ease w-full cursor-pointer rounded-full px-5 py-3.5 text-sm font-semibold ${
                      isSelected
                        ? 'bg-[#EA580C] text-white hover:bg-[#D14D08]'
                        : 'border border-[#DDD0C3] bg-white text-[#1F1A17] hover:border-[#EA580C] hover:text-[#EA580C]'
                    }`}
                  >
                    {isSelected ? dict.pricing.selectedLabel : dict.pricing.selectPlanCta}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
