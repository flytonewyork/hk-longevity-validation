'use client';

import { PLANS, formatHkd } from '@/config/plans';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId } from '@/lib/types';

export interface PricingTiersProps {
  locale: Locale;
  dict: Dictionary;
  selectedTier: TierId;
  onSelectTier: (tierId: TierId, annualPriceHkd: number) => void;
}

const COMPACT_SPECS: Record<
  TierId,
  {
    code: string;
    markers: Record<Locale, string>;
    scans: Record<Locale, string>;
    endpoints: Record<Locale, string>;
  }
> = {
  essential: {
    code: 'T01',
    markers: { en: '70+ markers · 1× / yr', 'zh-HK': '70+ 標記 · 每年 1 次' },
    scans: { en: 'Partner DEXA / VO₂ rates', 'zh-HK': '會員價加配 DEXA / VO₂' },
    endpoints: { en: 'Annual clinician roadmap', 'zh-HK': '年度臨床團隊優化方案' },
  },
  core: {
    code: 'T02',
    markers: { en: '100+ markers · 2× / yr', 'zh-HK': '100+ 標記 · 每年 2 次' },
    scans: { en: '1× DEXA + 1× VO₂ max', 'zh-HK': '1× DEXA + 1× VO₂ max' },
    endpoints: { en: 'Semi-annual plan + HK network', 'zh-HK': '每半年審閱 + 香港實體網絡' },
  },
  executive: {
    code: 'T03',
    markers: { en: '120+ markers · 4× / yr', 'zh-HK': '120+ 標記 · 每年 4 次' },
    scans: { en: '2× DEXA + 2× VO₂ max', 'zh-HK': '2× DEXA + 2× VO₂ max' },
    endpoints: { en: 'Quarterly plan + HK concierge', 'zh-HK': '每季審閱 + 香港專屬禮賓' },
  },
};

export function PricingTiers({
  locale,
  dict,
  selectedTier,
  onSelectTier,
}: PricingTiersProps) {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#CDD4DF] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#565892]">
              02 // {locale === 'zh-HK' ? '2027 創始年度計劃' : '2027 FOUNDING PLANS'}
            </p>
            <h2
              id="pricing-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#141923] sm:text-3xl"
            >
              {locale === 'zh-HK' ? '選擇您的追蹤深度' : 'Choose your protocol depth'}
            </h2>
          </div>
          <p className="font-mono text-xs text-[#4E596C]">
            {locale === 'zh-HK'
              ? '今日僅付 HK$500 可退還訂金 · 啟動時全額抵扣'
              : 'HK$500 refundable deposit today · Credited in full'}
          </p>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isSelected = selectedTier === plan.id;
            const spec = COMPACT_SPECS[plan.id];
            const badgeText = plan.badge ? plan.badge[locale] : null;

            return (
              <article
                key={plan.id}
                data-testid={`tier-card-${plan.id}`}
                data-selected={isSelected ? 'true' : 'false'}
                className={`vela-card-transition flex flex-col justify-between rounded-[20px] border p-5 sm:p-6 ${
                  isSelected
                    ? 'border-[#6A67B3] bg-[#10131A] text-[#F3F5F8] shadow-[0_24px_60px_-28px_rgba(16,19,26,0.7)]'
                    : 'border-[#CDD4DF] bg-[#F7F8FB] text-[#141923] hover:border-[#6A67B3]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#C96678] shadow-[0_0_8px_#C96678]' : 'bg-[#9CA7BA]'
                        }`}
                      />
                      <span className={isSelected ? 'text-[#9BA7BE]' : 'text-[#5A6578]'}>
                        {spec.code}
                      </span>
                    </span>
                    {badgeText ? (
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isSelected
                            ? 'bg-[#C96678]/20 text-[#F2B1BD] border border-[#C96678]/40'
                            : 'bg-[#565892]/10 text-[#565892]'
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-current/10 pb-4">
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name[locale]}</h3>
                    <div className="text-right font-mono tabular-nums">
                      <span className="text-2xl font-semibold">{formatHkd(plan.annualPriceHkd)}</span>
                      <span
                        className={`ml-1 text-[11px] ${
                          isSelected ? 'text-[#98A4BC]' : 'text-[#5A6578]'
                        }`}
                      >
                        {dict.pricing.perYear}
                      </span>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between gap-3 py-1">
                      <dt className={isSelected ? 'text-[#8B97AF]' : 'text-[#647084]'}>
                        {locale === 'zh-HK' ? '標記' : 'BLOOD'}
                      </dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.markers[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-current/8 py-1.5">
                      <dt className={isSelected ? 'text-[#8B97AF]' : 'text-[#647084]'}>
                        {locale === 'zh-HK' ? '掃描' : 'SCANS'}
                      </dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.scans[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-current/8 py-1.5">
                      <dt className={isSelected ? 'text-[#8B97AF]' : 'text-[#647084]'}>
                        {locale === 'zh-HK' ? '網絡' : 'ACCESS'}
                      </dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.endpoints[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-current/8 pt-1.5">
                      <dt className={isSelected ? 'text-[#8B97AF]' : 'text-[#647084]'}>
                        {locale === 'zh-HK' ? '啟動餘額' : 'BALANCE'}
                      </dt>
                      <dd className="text-right font-mono text-xs font-semibold">
                        {formatHkd(plan.remainingBalanceHkd)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                  aria-pressed={isSelected}
                  className={`mt-6 w-full cursor-pointer rounded-xl px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#6A67B3] text-white hover:bg-[#7A77C4]'
                      : 'border border-[#BFC7D4] bg-white text-[#141923] hover:border-[#565892] hover:bg-[#565892] hover:text-white'
                  }`}
                >
                  {isSelected ? dict.pricing.selectedLabel : dict.pricing.selectPlanCta}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
