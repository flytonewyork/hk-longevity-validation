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
    endpoints: { en: 'Semi-annual + HK network', 'zh-HK': '每半年審閱 + 香港網絡' },
  },
  executive: {
    code: 'T03',
    markers: { en: '120+ markers · 4× / yr', 'zh-HK': '120+ 標記 · 每年 4 次' },
    scans: { en: '2× DEXA + 2× VO₂ max', 'zh-HK': '2× DEXA + 2× VO₂ max' },
    endpoints: { en: 'Quarterly + HK concierge', 'zh-HK': '每季審閱 + 香港禮賓' },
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
      className="border-b border-[#D3D7DF] bg-[#ECEEF1]"
    >
      <div className="mx-auto max-w-7xl border-x border-[#D3D7DF]">
        <div className="flex flex-col justify-between gap-2 border-b border-[#D3D7DF] px-5 py-6 sm:flex-row sm:items-end sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#585CA6]">
              02 {'//'} {locale === 'zh-HK' ? '2027 年度會籍規格' : '2027 ANNUAL MEMBERSHIP SPECS'}
            </p>
            <h2
              id="pricing-heading"
              className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[#111318] sm:text-3xl"
            >
              {locale === 'zh-HK' ? '選擇您的追蹤深度' : 'Select your protocol tier'}
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#555E70]">
            {locale === 'zh-HK'
              ? '今日 HK$500 可退還訂金 · 啟動時全額抵扣'
              : 'HK$500 REFUNDABLE TODAY · CREDITED IN FULL'}
          </p>
        </div>

        {/* Full-Bleed Architectural 3-Column Spec Grid */}
        <div className="grid divide-y divide-[#D3D7DF] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PLANS.map((plan) => {
            const isSelected = selectedTier === plan.id;
            const spec = COMPACT_SPECS[plan.id];
            const badgeText = plan.badge ? plan.badge[locale] : null;

            return (
              <article
                key={plan.id}
                data-testid={`tier-card-${plan.id}`}
                data-selected={isSelected ? 'true' : 'false'}
                className={`flex flex-col justify-between p-6 transition-colors duration-200 sm:p-8 ${
                  isSelected ? 'bg-[#0D1016] text-[#EEF1F7]' : 'bg-[#F5F6F8] text-[#111318]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#C85C6E] shadow-[0_0_8px_#C85C6E]' : 'bg-[#B3BAC9]'
                        }`}
                      />
                      <span className={isSelected ? 'text-[#8E99B0]' : 'text-[#667084]'}>
                        {spec.code}
                      </span>
                    </span>
                    {badgeText ? (
                      <span
                        className={`rounded-sm px-2 py-0.5 text-[9px] font-semibold ${
                          isSelected
                            ? 'border border-[#C85C6E]/40 bg-[#C85C6E]/15 text-[#F0B2BD]'
                            : 'border border-[#585CA6]/30 bg-[#585CA6]/10 text-[#585CA6]'
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 border-b border-current/10 pb-5">
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name[locale]}</h3>
                    <div className="mt-2 flex items-baseline gap-1.5 font-mono tabular-nums">
                      <span className="text-3xl font-medium tracking-tight sm:text-4xl">
                        {formatHkd(plan.annualPriceHkd)}
                      </span>
                      <span
                        className={`text-xs ${
                          isSelected ? 'text-[#8E99B0]' : 'text-[#667084]'
                        }`}
                      >
                        {dict.pricing.perYear}
                      </span>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 font-mono text-xs">
                    <div className="flex items-center justify-between gap-4">
                      <dt className={isSelected ? 'text-[#7D889F]' : 'text-[#667084]'}>BLOOD</dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.markers[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-current/8 pt-2.5">
                      <dt className={isSelected ? 'text-[#7D889F]' : 'text-[#667084]'}>SCANS</dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.scans[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-current/8 pt-2.5">
                      <dt className={isSelected ? 'text-[#7D889F]' : 'text-[#667084]'}>ACCESS</dt>
                      <dd className="text-right font-sans text-xs font-medium">
                        {spec.endpoints[locale]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-current/8 pt-2.5">
                      <dt className={isSelected ? 'text-[#7D889F]' : 'text-[#667084]'}>BALANCE</dt>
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
                  className={`te-key mt-8 w-full cursor-pointer rounded-md px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    isSelected
                      ? 'bg-[#F2F4F8] text-[#0D1016] hover:bg-white'
                      : 'border border-[#BFC6D4] bg-white text-[#111318] hover:border-[#0D1016] hover:bg-[#0D1016] hover:text-white'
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
