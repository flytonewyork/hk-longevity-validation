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
      className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E3DC] bg-white p-7 text-[#181A1F] sm:p-9"
    >
      <div>
        <p className="text-xs font-medium tracking-wide text-[#767A84]">
          {locale === 'zh-HK' ? '創始會員 · 2027 優先預留' : 'Founding Cohort · Priority Reserve'}
        </p>

        <h2
          id="reservation-heading"
          className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-3xl"
        >
          {locale === 'zh-HK'
            ? '以 HK$500 可退還訂金鎖定名額'
            : 'Reserve your place with a HK$500 refundable deposit'}
        </h2>

        {/* Precision Summary Strip */}
        <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-[#EFEDE7] bg-[#FAF9F6] p-4 tabular-nums">
          <div>
            <span className="block text-xs text-[#767A84]">
              {locale === 'zh-HK' ? '今日訂金' : 'Due Today'}
            </span>
            <span className="mt-1 block text-lg font-semibold text-[#181A1F]">
              {formatHkd(DEPOSIT_AMOUNT_HKD)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-[#767A84]">
              {locale === 'zh-HK' ? '所選年度計劃' : 'Selected Plan'}
            </span>
            <span className="mt-1 block text-sm font-semibold text-[#181A1F]">
              {formatHkd(selectedPlan.annualPriceHkd)} {dict.pricing.perYear}
            </span>
          </div>
          <div>
            <span className="block text-xs text-[#767A84]">
              {locale === 'zh-HK' ? '啟動時餘額' : 'On Activation'}
            </span>
            <span className="mt-1 block text-sm font-semibold text-[#181A1F]">
              {formatHkd(selectedPlan.remainingBalanceHkd)}
            </span>
          </div>
        </div>

        {!stripeConfigured ? (
          <div
            role="status"
            data-testid="sandbox-mode-banner"
            className="mt-4 rounded-xl border border-[#E5E3DC] bg-[#F3F2EE] px-4 py-3 text-xs leading-relaxed text-[#525660]"
          >
            <span className="font-semibold text-[#181A1F]">{dict.reservation.sandboxBadge}</span> —{' '}
            {dict.reservation.sandboxNotice}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reservation-tier-select"
                className="block text-sm font-medium text-[#3C4049]"
              >
                {dict.reservation.selectedTierLabel} *
              </label>
              <select
                id="reservation-tier-select"
                name="tier_id"
                value={selectedTier}
                onChange={(e) => onSelectTier(e.target.value as TierId)}
                className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-white px-3.5 py-2.5 text-sm text-[#181A1F]"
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
                className="block text-sm font-medium text-[#3C4049]"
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
                className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-white px-3.5 py-2.5 text-sm text-[#181A1F] placeholder:text-[#969AA3]"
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
          />

          {errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="vela-ease inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#181A1F] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#2C3038] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {submitting
                ? dict.reservation.submittingCta
                : locale === 'zh-HK'
                  ? '鎖定創始名額 — HK$500 可退還訂金'
                  : 'Reserve Founding Spot — HK$500 Refundable'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="text-center text-xs text-[#767A84]">
            {locale === 'zh-HK'
              ? '預售訂金 · 7 個工作天內 100% 退款 · 絕不自動扣除餘額'
              : 'Pre-launch deposit · 100% refund within 7 business days · No automatic balance charge'}
          </p>
        </form>
      </div>
    </div>
  );
}
