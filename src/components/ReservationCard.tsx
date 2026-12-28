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
      className="flex h-full flex-col justify-between bg-[#0D1016] p-6 text-[#EEF1F7] sm:p-8 lg:p-10"
    >
      <div>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E99B0]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C85C6E] shadow-[0_0_8px_#C85C6E]" />
            <span>03 {'//'} {locale === 'zh-HK' ? '創始會員優先預留' : 'FOUNDING RESERVATION'}</span>
          </span>
          <span className="text-[#F0B2BD]">HK$500</span>
        </div>

        <h2
          id="reservation-heading"
          className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white"
        >
          {locale === 'zh-HK' ? '鎖定您的 2027 基準名額' : 'Lock in your 2027 baseline'}
        </h2>

        {/* Architectural Numeric Bar */}
        <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 border border-white/12 bg-[#131720] font-mono">
          <div className="p-3.5">
            <span className="block text-[9px] uppercase tracking-wider text-[#7D889F]">
              {locale === 'zh-HK' ? '今日支付' : 'DEPOSIT TODAY'}
            </span>
            <span className="mt-1 block text-lg font-medium text-[#F0B2BD]">
              {formatHkd(DEPOSIT_AMOUNT_HKD)}
            </span>
          </div>
          <div className="p-3.5">
            <span className="block text-[9px] uppercase tracking-wider text-[#7D889F]">
              {locale === 'zh-HK' ? '年度計劃' : 'SELECTED TIER'}
            </span>
            <span className="mt-1 block text-sm font-medium text-white">
              {formatHkd(selectedPlan.annualPriceHkd)} {dict.pricing.perYear}
            </span>
          </div>
          <div className="p-3.5">
            <span className="block text-[9px] uppercase tracking-wider text-[#7D889F]">
              {locale === 'zh-HK' ? '啟動時餘額' : 'ON ACTIVATION'}
            </span>
            <span className="mt-1 block text-sm font-medium text-[#C8D1E2]">
              {formatHkd(selectedPlan.remainingBalanceHkd)}
            </span>
          </div>
        </div>

        {!stripeConfigured ? (
          <div
            role="status"
            data-testid="sandbox-mode-banner"
            className="mt-4 border-l-2 border-[#C85C6E] bg-white/[0.03] px-3.5 py-2.5 font-mono text-[10px] text-[#D8B4BC]"
          >
            <span className="font-semibold uppercase text-[#F0B2BD]">
              {dict.reservation.sandboxBadge}
            </span>{' '}
            — {dict.reservation.sandboxNotice}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reservation-tier-select"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E99B0]"
              >
                {locale === 'zh-HK' ? '會籍計劃 *' : 'PLAN *'}
              </label>
              <select
                id="reservation-tier-select"
                name="tier_id"
                value={selectedTier}
                onChange={(e) => onSelectTier(e.target.value as TierId)}
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#141924] px-3.5 py-3 text-sm text-white"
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
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E99B0]"
              >
                {locale === 'zh-HK' ? '電郵地址 *' : 'EMAIL *'}
              </label>
              <input
                id="reservation-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.reservation.emailPlaceholder}
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#141924] px-3.5 py-3 text-sm text-white placeholder:text-[#657087]"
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
              className="flex items-start gap-2 rounded-md border border-[#C85C6E]/45 bg-[#C85C6E]/15 p-3 text-xs text-[#F5C6CE]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="te-key inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#F2F4F8] px-6 py-4 text-sm font-semibold text-[#0D1016] hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {submitting
                ? dict.reservation.submittingCta
                : locale === 'zh-HK'
                  ? '鎖定創始名額 — HK$500 可退還訂金'
                  : 'Reserve Founding Spot — HK$500 Refundable'}
            </span>
            <ArrowRight className="h-4 w-4 text-[#C85C6E]" aria-hidden="true" />
          </button>

          <p className="font-mono text-[10px] text-[#7D889F]">
            {locale === 'zh-HK'
              ? '預售訂金 · 7 個工作天內 100% 退款 · 絕不自動扣除餘額'
              : 'Pre-launch deposit · 100% refund within 7 business days · No automatic balance charge'}
          </p>
        </form>
      </div>
    </div>
  );
}
