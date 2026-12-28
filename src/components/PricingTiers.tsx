'use client';

import { Check, Sparkles } from 'lucide-react';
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
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#5A589C]/25 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#5A589C] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C26D82]" aria-hidden="true" />
            <span>{dict.pricing.eyebrow}</span>
          </p>
          <h2
            id="pricing-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[#141923] sm:text-4xl"
          >
            {dict.pricing.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A5568] sm:text-lg">
            {dict.pricing.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan) => {
            const isSelected = selectedTier === plan.id;
            const badgeText = plan.badge ? plan.badge[locale] : null;

            return (
              <article
                key={plan.id}
                data-testid={`tier-card-${plan.id}`}
                data-selected={isSelected ? 'true' : 'false'}
                className={`vela-card-transition relative flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                  isSelected
                    ? 'border-[#6E63B5] bg-[#141923] text-[#F3F5F8] shadow-[0_24px_60px_-20px_rgba(90,88,156,0.45)]'
                    : 'border-[#7E8CA5]/25 bg-white/85 text-[#141923] shadow-[0_12px_36px_-22px_rgba(20,25,35,0.22)] hover:border-[#6E63B5]/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {plan.name[locale]}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isSelected ? 'text-[#C8D0E0]' : 'text-[#4A5568]'
                        }`}
                      >
                        {plan.tagline[locale]}
                      </p>
                    </div>
                    {badgeText ? (
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#6E63B5] to-[#C26D82] text-white'
                            : 'border border-[#6E63B5]/30 bg-[#5A589C]/10 text-[#5A589C]'
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2 border-b border-current/10 pb-6">
                    <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      {formatHkd(plan.annualPriceHkd)}
                    </span>
                    <span
                      className={`text-sm ${
                        isSelected ? 'text-[#A6B2C8]' : 'text-[#5A6578]'
                      }`}
                    >
                      {dict.pricing.perYear}
                    </span>
                  </div>

                  <dl className="mt-5 space-y-3 text-xs">
                    <div className="rounded-xl border border-current/10 bg-current/[0.03] px-3.5 py-2.5">
                      <dt
                        className={`font-medium ${
                          isSelected ? 'text-[#A6B2C8]' : 'text-[#5A6578]'
                        }`}
                      >
                        {dict.pricing.biomarkersLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium">
                        {plan.biomarkerSummary[locale]}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-current/10 bg-current/[0.03] px-3.5 py-2.5">
                      <dt
                        className={`font-medium ${
                          isSelected ? 'text-[#A6B2C8]' : 'text-[#5A6578]'
                        }`}
                      >
                        {dict.pricing.functionalLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium">
                        {plan.functionalTesting[locale]}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-current/10 bg-current/[0.03] px-3.5 py-2.5">
                      <dt
                        className={`font-medium ${
                          isSelected ? 'text-[#A6B2C8]' : 'text-[#5A6578]'
                        }`}
                      >
                        {dict.pricing.actionPlanLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium">
                        {plan.actionPlanCadence[locale]}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    {plan.highlights[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#C26D82]' : 'text-[#5A589C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`leading-relaxed ${
                            isSelected ? 'text-[#E1E6F0]' : 'text-[#374151]'
                          }`}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-current/10 pt-5">
                  <p
                    className={`mb-4 text-xs ${
                      isSelected ? 'text-[#A6B2C8]' : 'text-[#5A6578]'
                    }`}
                  >
                    {dict.pricing.remainingAfterDepositLabel}:{' '}
                    <span className="font-semibold text-current">
                      {formatHkd(plan.remainingBalanceHkd)}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTier(plan.id, plan.annualPriceHkd)}
                    aria-pressed={isSelected}
                    className={`w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#6E63B5] to-[#C26D82] text-white shadow-md hover:opacity-95'
                        : 'border border-[#5A589C]/35 bg-[#5A589C]/8 text-[#5A589C] hover:bg-[#5A589C] hover:text-white'
                    }`}
                  >
                    {isSelected ? dict.pricing.selectedLabel : dict.pricing.selectPlanCta}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-[#4A5568]">
          {dict.pricing.depositNote}
        </p>
      </div>
    </section>
  );
}
