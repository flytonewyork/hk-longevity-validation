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
      className="flex h-full flex-col justify-between rounded-3xl border-2 border-[#EA580C]/35 bg-white p-7 text-[#1F1A17] shadow-[0_24px_60px_-28px_rgba(234,88,12,0.2)] sm:p-9"
    >
      <div>
        <span className="inline-block rounded-full bg-[#FFF1E8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
          {locale === 'zh-HK' ? '創始會員 · 2027 優先預留' : 'Founding Cohort · Priority Reserve'}
        </span>

        <h2
          id="reservation-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-[#1F1A17]"
        >
          {locale === 'zh-HK'
            ? '以 HK$500 可退還訂金鎖定名額'
            : 'Reserve your place with a HK$500 refundable deposit'}
        </h2>

        {/* Bright Warm Apricot Summary Row */}
        <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#F3D5BF] bg-[#FFF8F2] p-4 text-sm">
          <div>
            <span className="block text-xs font-medium text-[#6B625B]">
              {locale === 'zh-HK' ? '今日支付' : 'Due Today'}
            </span>
            <span className="mt-1 block text-xl font-extrabold text-[#EA580C]">
              {formatHkd(DEPOSIT_AMOUNT_HKD)}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#6B625B]">
              {locale === 'zh-HK' ? '所選年度計劃' : 'Selected Plan'}
            </span>
            <span className="mt-1 block text-sm font-bold text-[#1F1A17]">
              {formatHkd(selectedPlan.annualPriceHkd)} {dict.pricing.perYear}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#6B625B]">
              {locale === 'zh-HK' ? '啟動時餘額' : 'On Activation'}
            </span>
            <span className="mt-1 block text-sm font-bold text-[#1F1A17]">
              {formatHkd(selectedPlan.remainingBalanceHkd)}
            </span>
          </div>
        </div>

        {!stripeConfigured ? (
          <div
            role="status"
            data-testid="sandbox-mode-banner"
            className="mt-4 rounded-2xl border border-[#F5CBAF] bg-[#FFF4EC] px-4 py-3 text-sm text-[#9A3412]"
          >
            <span className="font-semibold">{dict.reservation.sandboxBadge}</span> —{' '}
            {dict.reservation.sandboxNotice}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reservation-tier-select"
                className="block text-sm font-semibold text-[#3D3530]"
              >
                {dict.reservation.selectedTierLabel} *
              </label>
              <select
                id="reservation-tier-select"
                name="tier_id"
                value={selectedTier}
                onChange={(e) => onSelectTier(e.target.value as TierId)}
                className="mt-1.5 w-full rounded-xl border border-[#DFD4C8] bg-[#FFFDF9] px-3.5 py-3 text-sm text-[#1F1A17]"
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
                className="block text-sm font-semibold text-[#3D3530]"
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
                className="mt-1.5 w-full rounded-xl border border-[#DFD4C8] bg-[#FFFDF9] px-3.5 py-3 text-sm text-[#1F1A17] placeholder:text-[#9A8F86]"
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
            variant="light"
          />

          {errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#EA580C]/40 bg-[#FFF1E8] p-3.5 text-sm text-[#9A3412]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="vela-ease inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(234,88,12,0.45)] hover:bg-[#D14D08] disabled:cursor-not-allowed disabled:opacity-60"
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

          <p className="text-center text-sm text-[#6B625B]">
            {locale === 'zh-HK'
              ? '預售訂金 · 7 個工作天內 100% 退款 · 絕不自動扣除餘額'
              : 'Pre-launch deposit · 100% refund within 7 business days · No automatic balance charge'}
          </p>
        </form>
      </div>
    </div>
  );
}
