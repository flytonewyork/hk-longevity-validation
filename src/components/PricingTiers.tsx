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
      className="border-y border-[#DCDFD9] bg-white py-24 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-sm text-[#6B7075]">
              {dict.pricing.eyebrow}
            </p>
            <h2
              id="pricing-heading"
              className="mt-4 text-3xl font-normal leading-[1.1] tracking-[-0.032em] text-[#111213] sm:text-5xl"
            >
              {dict.pricing.title}
            </h2>
          </div>
          <p className="font-mono-tabular text-xs text-[#6B7075]">
            {locale === 'zh-HK'
              ? '今日僅付 HK$500 可退還訂金 · 啟動時全額抵扣'
              : 'HK$500 refundable deposit today · Credited in full on activation'}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isSelected = selectedTier === plan.id;
            const badgeText = plan.badge ? plan.badge[locale] : null;

            return (
              <article
                key={plan.id}
                data-testid={`tier-card-${plan.id}`}
                data-selected={isSelected ? 'true' : 'false'}
                className={`rams-ease flex flex-col justify-between border p-8 sm:p-10 ${
                  isSelected
                    ? 'border-[#262E3A] bg-[#07090C] text-[#F4F7FA]'
                    : 'border-[#DCDFD9] bg-[#F8F9F7] text-[#111213] hover:border-[#111213]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-current/15 pb-4 font-mono-tabular text-xs sm:text-sm">
                    <span className={isSelected ? 'text-[#36D399]' : 'text-[#6B7075]'}>
                      {plan.cycleCode}
                    </span>
                    {badgeText ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-current">
                        <span className="h-2 w-2 rounded-full bg-[#E04F26]" aria-hidden="true" />
                        <span>{badgeText}</span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-6 text-xl font-normal tracking-[-0.02em]">
                    {plan.name[locale]}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2 border-b border-current/15 pb-7">
                    <span className="text-4xl font-normal tracking-[-0.035em] tabular-nums sm:text-[42px]">
                      {formatHkd(plan.annualPriceHkd)}
                    </span>
                    <span
                      className={`font-mono-tabular text-xs sm:text-sm ${
                        isSelected ? 'text-[#B8C4D0]' : 'text-[#7A7F85]'
                      }`}
                    >
                      {dict.pricing.perYear}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3.5 text-sm leading-relaxed">
                    {plan.highlights[locale].map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#36D399]' : 'text-[#12805C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isSelected ? 'text-[#E3EAF2]' : 'text-[#45494E]'}>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 border-t border-current/15 pt-6">
                  <p
                    className={`mb-5 font-mono-tabular text-xs sm:text-sm ${
                      isSelected ? 'text-[#B8C4D0]' : 'text-[#7A7F85]'
                    }`}
                  >
                    {locale === 'zh-HK' ? '正式啟動時餘額' : 'Balance on activation'}:{' '}
                    <span className="text-current">
                      {formatHkd(plan.remainingBalanceHkd)}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                    aria-pressed={isSelected}
                    className={`rams-ease w-full cursor-pointer px-5 py-3.5 text-sm font-medium ${
                      isSelected
                        ? 'bg-[#F2F3F1] text-[#111213] hover:bg-white'
                        : 'border border-[#C4C8C1] bg-white text-[#111213] hover:border-[#111213] hover:bg-[#111213] hover:text-white'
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
