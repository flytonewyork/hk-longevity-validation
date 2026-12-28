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
      className="border-y border-[#DDE2EA] bg-[#EEF1F6]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A589C]">
              {locale === 'zh-HK' ? '2027 創始年度計劃' : '2027 Founding Plans'}
            </p>
            <h2
              id="pricing-heading"
              className="font-editorial mt-2 text-4xl font-normal tracking-[-0.02em] text-[#161922] sm:text-5xl"
            >
              {locale === 'zh-HK' ? '透明清晰的香港年度會籍' : 'Transparent annual membership'}
            </h2>
          </div>
          <p className="text-sm text-[#525B6D]">
            {locale === 'zh-HK'
              ? '今日只需 HK$500 可退還訂金 · 啟動時全額抵扣'
              : 'HK$500 refundable deposit today · Credited in full on activation'}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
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
                    ? 'border-[#5A589C] bg-[#131720] text-white shadow-[0_24px_60px_-28px_rgba(19,23,32,0.55)]'
                    : 'border-[#DCE2EC] bg-white text-[#161922] hover:border-[#5A589C]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name[locale]}</h3>
                    {badgeText ? (
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                          isSelected
                            ? 'bg-[#BD6A7D]/25 text-[#F1BBC6]'
                            : 'bg-[#5A589C]/10 text-[#5A589C]'
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5 border-b border-current/10 pb-5">
                    <span className="font-editorial text-4xl font-normal tracking-tight sm:text-5xl">
                      {formatHkd(plan.annualPriceHkd)}
                    </span>
                    <span
                      className={`text-sm ${
                        isSelected ? 'text-[#9CA7BC]' : 'text-[#525B6D]'
                      }`}
                    >
                      {dict.pricing.perYear}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm">
                    {PLAN_POINTS[plan.id][locale].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#E3A0AF]' : 'text-[#5A589C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isSelected ? 'text-[#DCE2EE]' : 'text-[#3F4859]'}>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-current/10 pt-5">
                  <p
                    className={`mb-4 text-xs ${
                      isSelected ? 'text-[#9CA7BC]' : 'text-[#646F82]'
                    }`}
                  >
                    {locale === 'zh-HK' ? '正式啟動時餘額' : 'Balance on activation'}:{' '}
                    <span className="font-semibold text-current">
                      {formatHkd(plan.remainingBalanceHkd)}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                    aria-pressed={isSelected}
                    className={`vela-ease w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold ${
                      isSelected
                        ? 'bg-white text-[#131720] hover:bg-[#F1F3F7]'
                        : 'border border-[#CFD6E2] bg-[#F5F6F8] text-[#161922] hover:border-[#161922] hover:bg-[#161922] hover:text-white'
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
