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
      className="flex flex-col justify-between rounded-[22px] border border-[#2A3142] bg-[#10131A] p-6 text-[#F3F5F8] shadow-[0_28px_70px_-34px_rgba(16,19,26,0.75)] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA6BC]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C96678] shadow-[0_0_8px_#C96678]" />
            <span>{locale === 'zh-HK' ? '優先鎖定 · 2027' : '01 // PRIORITY RESERVE'}</span>
          </span>
          <span className="text-[#E8B7C2]">HK$500</span>
        </div>

        <h2
          id="reservation-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-white"
        >
          {locale === 'zh-HK'
            ? '預留 2027 創始名額'
            : 'Reserve your 2027 founding spot'}
        </h2>

        {/* Compact numeric summary bar */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono text-xs">
          <div>
            <span className="block text-[9px] uppercase text-[#8C98B0]">
              {locale === 'zh-HK' ? '今日支付' : 'TODAY'}
            </span>
            <span className="mt-0.5 block text-base font-semibold text-[#F0B0BC]">
              {formatHkd(DEPOSIT_AMOUNT_HKD)}
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase text-[#8C98B0]">
              {locale === 'zh-HK' ? '計劃年費' : 'PLAN'}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-white">
              {formatHkd(selectedPlan.annualPriceHkd)} {dict.pricing.perYear}
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase text-[#8C98B0]">
              {locale === 'zh-HK' ? '啟動餘額' : 'ON LAUNCH'}
            </span>
            <span className="mt-0.5 block text-sm font-medium text-[#C8D1E2]">
              {formatHkd(selectedPlan.remainingBalanceHkd)}
            </span>
          </div>
        </div>

        {!stripeConfigured ? (
          <div
            role="status"
            data-testid="sandbox-mode-banner"
            className="mt-4 rounded-xl border border-[#C96678]/35 bg-[#C96678]/12 px-3.5 py-2.5 font-mono text-[11px] text-[#F1C4CD]"
          >
            <span className="font-semibold uppercase">{dict.reservation.sandboxBadge}</span>
            <span className="ml-1.5 font-sans text-[#D8B4BC]">— {dict.reservation.sandboxNotice}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reservation-tier-select"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#9BA7BE]"
              >
                {locale === 'zh-HK' ? '計劃 *' : 'PLAN *'}
              </label>
              <select
                id="reservation-tier-select"
                name="tier_id"
                value={selectedTier}
                onChange={(e) => onSelectTier(e.target.value as TierId)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171C27] px-3.5 py-2.5 text-sm text-white"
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
                className="block font-mono text-[10px] uppercase tracking-wider text-[#9BA7BE]"
              >
                {locale === 'zh-HK' ? '電郵 *' : 'EMAIL *'}
              </label>
              <input
                id="reservation-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.reservation.emailPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171C27] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E7A91]"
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
              className="flex items-start gap-2 rounded-xl border border-[#C96678]/45 bg-[#C96678]/15 p-3 text-xs text-[#F5C6CE]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5E5BA6] via-[#6F68BC] to-[#C26578] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(111,104,188,0.65)] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {submitting
                ? dict.reservation.submittingCta
                : locale === 'zh-HK'
                  ? '鎖定創始名額 — 支付 HK$500 可退還訂金'
                  : 'Reserve Founding Spot — HK$500 Refundable'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="text-center font-mono text-[10px] text-[#98A4BC]">
            {locale === 'zh-HK'
              ? '預售訂金 · 7 個工作天內 100% 退款 · 絕不自動扣除餘額'
              : 'Pre-launch deposit · 100% refund within 7 business days · No automatic balance charge'}
          </p>
        </form>
      </div>
    </div>
  );
}
