'use client';

import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { DEPOSIT_AMOUNT_HKD } from '@/config/brand';
import { PLANS, formatHkd, getPlanById } from '@/config/plans';
import { getOrCreateSessionId, trackCheckoutInitiated } from '@/lib/analytics';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { PdpoPicsBox } from './PdpoPicsBox';

export interface ReservationCardProps {
  locale: Locale;
  dict: Dictionary;
  selectedTier: TierId;
  onSelectTier: (tierId: TierId) => void;
  utm?: UtmParams;
  stripeConfigured: boolean;
}

export function ReservationCard({
  locale,
  dict,
  selectedTier,
  onSelectTier,
  utm,
  stripeConfigured,
}: ReservationCardProps) {
  const [email, setEmail] = useState('');
  const [pdpoConsent, setPdpoConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedPlan = getPlanById(selectedTier);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!pdpoConsent) {
      setErrorMessage(dict.reservation.errorConsentRequired);
      return;
    }

    setSubmitting(true);
    try {
      const sessionId = getOrCreateSessionId();
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tier_id: selectedTier,
          email: email.trim(),
          locale,
          session_id: sessionId,
          pdpo_consent: true,
          utm,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        checkout_url?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.checkout_url) {
        if (data.error === 'PDPO_CONSENT_REQUIRED') {
          setErrorMessage(dict.reservation.errorConsentRequired);
        } else {
          setErrorMessage(dict.reservation.errorGeneric);
        }
        setSubmitting(false);
        return;
      }

      trackCheckoutInitiated({
        locale,
        tierId: selectedTier,
        depositAmountHkd: DEPOSIT_AMOUNT_HKD,
      });

      window.location.assign(data.checkout_url);
    } catch {
      setErrorMessage(dict.reservation.errorGeneric);
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reserve"
      aria-labelledby="reservation-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#7E8CA5]/30 bg-white/95 shadow-[0_28px_70px_-28px_rgba(20,25,35,0.28)]">
          <div className="grid lg:grid-cols-12">
            {/* Left disclosure & summary column */}
            <div className="relative flex flex-col justify-between bg-[#141923] p-7 text-[#F3F5F8] sm:p-10 lg:col-span-5">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#C8D0E0]">
                  <Lock className="h-3.5 w-3.5 text-[#8A6FB8]" aria-hidden="true" />
                  <span>{dict.reservation.eyebrow}</span>
                </p>

                <h2
                  id="reservation-heading"
                  className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {dict.reservation.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C8D0E0]">
                  {dict.reservation.subtitle}
                </p>

                <dl className="mt-7 space-y-3 rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#A6B2C8]">{dict.reservation.selectedTierLabel}</dt>
                    <dd className="font-semibold text-white">
                      {selectedPlan.name[locale]} ({formatHkd(selectedPlan.annualPriceHkd)})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3">
                    <dt className="text-[#A6B2C8]">{dict.reservation.depositAmountLabel}</dt>
                    <dd className="text-lg font-semibold text-[#E8B7C2]">
                      {formatHkd(DEPOSIT_AMOUNT_HKD)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs">
                    <dt className="text-[#A6B2C8]">
                      {dict.reservation.remainingBalanceLabel}
                    </dt>
                    <dd className="font-medium text-[#E1E6F0]">
                      {formatHkd(selectedPlan.remainingBalanceHkd)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C8D0E0]">
                  {dict.reservation.earlyAccessTitle}
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#C8D0E0]">
                  {dict.reservation.earlyAccessBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A6FB8]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right checkout initiation form */}
            <div className="p-7 sm:p-10 lg:col-span-7">
              {!stripeConfigured ? (
                <div
                  role="status"
                  data-testid="sandbox-mode-banner"
                  className="mb-6 rounded-2xl border border-[#C26D82]/35 bg-[#C26D82]/10 p-4 text-xs leading-relaxed text-[#5A2937]"
                >
                  <p className="font-semibold uppercase tracking-wide text-[#9D4A5E]">
                    {dict.reservation.sandboxBadge}
                  </p>
                  <p className="mt-1">{dict.reservation.sandboxNotice}</p>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="reservation-tier-select"
                    className="block text-sm font-medium text-[#141923]"
                  >
                    {dict.reservation.selectedTierLabel}
                    <span className="ml-1 text-[#C26D82]">*</span>
                  </label>
                  <select
                    id="reservation-tier-select"
                    name="tier_id"
                    value={selectedTier}
                    onChange={(e) => onSelectTier(e.target.value as TierId)}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923] shadow-2xs"
                  >
                    {PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name[locale]} — {formatHkd(plan.annualPriceHkd)} {dict.pricing.perYear}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reservation-email"
                    className="block text-sm font-medium text-[#141923]"
                  >
                    {dict.reservation.emailLabel}
                    <span className="ml-1 text-[#C26D82]">*</span>
                  </label>
                  <input
                    id="reservation-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.reservation.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
                  />
                </div>

                <PdpoPicsBox
                  dict={dict}
                  locale={locale}
                  tier={selectedTier}
                  utm={utm}
                  idPrefix="reservation"
                  pdpoConsent={pdpoConsent}
                  onPdpoConsentChange={setPdpoConsent}
                />

                {errorMessage ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#C26D82]/45 bg-[#C26D82]/10 p-3.5 text-xs text-[#8E354B]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5A589C] via-[#6E63B5] to-[#B56576] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(90,88,156,0.55)] transition-all duration-300 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {submitting ? dict.reservation.submittingCta : dict.reservation.submitCta}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
