'use client';

import { useState } from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';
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
    <div
      id="reserve"
      aria-labelledby="reservation-heading"
      className="flex h-full flex-col justify-between bg-[#111317] p-8 text-[#F2F3F1] sm:p-11"
    >
      <div>
        <div className="flex items-center gap-2.5 font-mono-tabular text-xs text-[#8D95A2]">
          <span className="h-2 w-2 rounded-full bg-[#E04F26]" aria-hidden="true" />
          <span>{dict.reservation.eyebrow}</span>
        </div>

        <h2
          id="reservation-heading"
          className="mt-4 text-2xl font-normal leading-snug tracking-[-0.025em] text-white sm:text-3xl"
        >
          {dict.reservation.title}
        </h2>

        <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#242932] py-5 text-xs">
          <div>
            <span className="block font-mono-tabular text-[#8D95A2]">
              {locale === 'zh-HK' ? '今日支付' : 'Due today'}
            </span>
            <span className="mt-1.5 block text-xl font-normal tracking-[-0.02em] text-[#36D399] tabular-nums">
              {formatHkd(DEPOSIT_AMOUNT_HKD)}
            </span>
          </div>
          <div>
            <span className="block font-mono-tabular text-[#8D95A2]">
              {locale === 'zh-HK' ? '所選檢定週期' : 'Selected cadence'}
            </span>
            <span className="mt-1.5 block text-base font-normal text-white tabular-nums">
              {formatHkd(selectedPlan.annualPriceHkd)} {dict.pricing.perYear}
            </span>
          </div>
          <div>
            <span className="block font-mono-tabular text-[#8D95A2]">
              {locale === 'zh-HK' ? '啟動時餘額' : 'On activation'}
            </span>
            <span className="mt-1.5 block text-base font-normal text-[#C8D0DC] tabular-nums">
              {formatHkd(selectedPlan.remainingBalanceHkd)}
            </span>
          </div>
        </div>

        {!stripeConfigured ? (
          <div
            role="status"
            data-testid="sandbox-mode-banner"
            className="mt-6 border border-[#E04F26]/35 bg-[#E04F26]/10 px-4 py-3 text-xs text-[#FFC7B6]"
          >
            <span className="font-medium text-white">{dict.reservation.sandboxBadge}</span> —{' '}
            {dict.reservation.sandboxNotice}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reservation-tier-select"
                className="block text-xs font-normal text-[#B6BECA]"
              >
                {dict.reservation.selectedTierLabel} *
              </label>
              <select
                id="reservation-tier-select"
                name="tier_id"
                value={selectedTier}
                onChange={(e) => onSelectTier(e.target.value as TierId)}
                className="mt-2 w-full border border-[#2A303B] bg-[#171B22] px-3.5 py-3 text-sm text-white"
              >
                {PLANS.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name[locale]} — {formatHkd(plan.annualPriceHkd)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reservation-email"
                className="block text-xs font-normal text-[#B6BECA]"
              >
                {dict.reservation.emailLabel} *
              </label>
              <input
                id="reservation-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.reservation.emailPlaceholder}
                className="mt-2 w-full border border-[#2A303B] bg-[#171B22] px-3.5 py-3 text-sm text-white placeholder:text-[#68707D]"
              />
            </div>
          </div>

          <PdpoPicsBox
            dict={dict}
            locale={locale}
            tier={selectedTier}
            utm={utm}
            idPrefix="reservation"
            pdpoConsent={pdpoConsent}
            onPdpoConsentChange={setPdpoConsent}
            variant="dark"
          />

          {errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2 border border-[#E04F26]/50 bg-[#E04F26]/15 p-3.5 text-xs text-[#FFC2B0]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E04F26]" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="rams-ease inline-flex w-full cursor-pointer items-center justify-center gap-3 bg-[#F2F3F1] px-6 py-4 text-sm font-medium text-[#111213] hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="h-2 w-2 rounded-full bg-[#E04F26]" aria-hidden="true" />
            <span>
              {submitting ? dict.reservation.submittingCta : dict.reservation.submitCta}
            </span>
            <ArrowRight className="h-4 w-4 text-[#111213]" aria-hidden="true" />
          </button>

          <p className="text-center font-mono-tabular text-xs text-[#8D95A2]">
            {locale === 'zh-HK'
              ? '預售訂金 · 7 個工作天內 100% 原路退款 · 絕無自動扣款'
              : 'Pre-launch deposit · 100% refund within 7 business days · No automatic balance charge'}
          </p>
        </form>
      </div>
    </div>
  );
}
