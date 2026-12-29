'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { PLANS, formatHkd } from '@/config/plans';
import { getOrCreateSessionId, trackWaitlistSubmitted } from '@/lib/analytics';
import type { Dictionary } from '@/lib/i18n';
import type { AgeBand, Locale, TierId, UtmParams } from '@/lib/types';
import { PdpoPicsBox } from './PdpoPicsBox';

const AGE_BANDS: AgeBand[] = ['18-29', '30-39', '40-49', '50-59', '60+'];

export interface WaitlistFormProps {
  locale: Locale;
  dict: Dictionary;
  selectedTier: TierId;
  onSelectTier?: (tierId: TierId) => void;
  utm?: UtmParams;
}

export function WaitlistForm({
  locale,
  dict,
  selectedTier,
  onSelectTier,
  utm,
}: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [ageBand, setAgeBand] = useState<AgeBand | ''>('');
  const [preferredTier, setPreferredTier] = useState<TierId>(selectedTier);
  const [districtHk, setDistrictHk] = useState('');
  const [wellnessGoal, setWellnessGoal] = useState('');
  const [pdpoConsent, setPdpoConsent] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  useEffect(() => {
    setPreferredTier(selectedTier);
  }, [selectedTier]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!pdpoConsent) {
      setErrorMessage(dict.waitlist.errorConsentRequired);
      return;
    }

    setSubmitting(true);
    try {
      const sessionId = getOrCreateSessionId();
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          ...(ageBand ? { age_band: ageBand } : {}),
          preferred_tier: preferredTier,
          ...(districtHk.trim() ? { district_hk: districtHk.trim() } : {}),
          ...(wellnessGoal.trim() ? { wellness_goal: wellnessGoal.trim() } : {}),
          pdpo_consent: true,
          marketing_opt_in: marketingOptIn,
          locale,
          session_id: sessionId,
          utm,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        lead_id?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.error === 'PDPO_CONSENT_REQUIRED') {
          setErrorMessage(dict.waitlist.errorConsentRequired);
        } else {
          setErrorMessage(dict.waitlist.errorGeneric);
        }
        setSubmitting(false);
        return;
      }

      trackWaitlistSubmitted({
        locale,
        tierId: preferredTier,
      });

      setSubmittedLeadId(data.lead_id ?? 'recorded');
      setSubmitting(false);
    } catch {
      setErrorMessage(dict.waitlist.errorGeneric);
      setSubmitting(false);
    }
  };

  return (
    <div
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="flex h-full flex-col justify-between border border-[#DCDFD9] bg-white p-8 text-[#111213] sm:p-11"
    >
      <div>
        <p className="font-mono-tabular text-xs text-[#6B7075]">
          {dict.waitlist.eyebrow}
        </p>

        <h2
          id="waitlist-heading"
          className="mt-4 text-2xl font-normal leading-snug tracking-[-0.025em] text-[#111213]"
        >
          {dict.waitlist.title}
        </h2>

        {submittedLeadId ? (
          <div
            role="status"
            data-testid="waitlist-success"
            className="mt-7 border border-[#12805C]/35 bg-[#12805C]/8 p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#12805C]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111213]">
                  {dict.waitlist.successTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52565B]">
                  {dict.waitlist.successBody}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="waitlist-email"
                className="block text-xs font-normal text-[#52565B]"
              >
                {dict.waitlist.emailLabel} *
              </label>
              <input
                id="waitlist-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.waitlist.emailPlaceholder}
                className="mt-1.5 w-full border border-[#CFD3CD] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111213] placeholder:text-[#848A92]"
              />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="waitlist-tier"
                  className="block text-xs font-normal text-[#52565B]"
                >
                  {dict.waitlist.preferredTierLabel} *
                </label>
                <select
                  id="waitlist-tier"
                  name="preferred_tier"
                  value={preferredTier}
                  onChange={(e) => {
                    const next = e.target.value as TierId;
                    setPreferredTier(next);
                    onSelectTier?.(next);
                  }}
                  className="mt-1.5 w-full border border-[#CFD3CD] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111213]"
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
                  htmlFor="waitlist-district"
                  className="block text-xs font-normal text-[#52565B]"
                >
                  {dict.waitlist.districtLabel}
                </label>
                <select
                  id="waitlist-district"
                  name="district_hk"
                  value={districtHk}
                  onChange={(e) => setDistrictHk(e.target.value)}
                  className="mt-1.5 w-full border border-[#CFD3CD] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111213]"
                >
                  <option value="">{dict.waitlist.districtPlaceholder}</option>
                  {dict.waitlist.districtOptions.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="waitlist-age-band"
                  className="block text-xs font-normal text-[#52565B]"
                >
                  {dict.waitlist.ageBandLabel}
                </label>
                <select
                  id="waitlist-age-band"
                  name="age_band"
                  value={ageBand}
                  onChange={(e) => setAgeBand(e.target.value as AgeBand | '')}
                  className="mt-1.5 w-full border border-[#CFD3CD] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111213]"
                >
                  <option value="">{dict.waitlist.ageBandPlaceholder}</option>
                  {AGE_BANDS.map((band) => (
                    <option key={band} value={band}>
                      {band}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="waitlist-goal"
                  className="block text-xs font-normal text-[#52565B]"
                >
                  {dict.waitlist.wellnessGoalLabel}
                </label>
                <input
                  id="waitlist-goal"
                  name="wellness_goal"
                  type="text"
                  value={wellnessGoal}
                  onChange={(e) => setWellnessGoal(e.target.value)}
                  placeholder={dict.waitlist.wellnessGoalPlaceholder}
                  className="mt-1.5 w-full border border-[#CFD3CD] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111213] placeholder:text-[#848A92]"
                />
              </div>
            </div>

            <PdpoPicsBox
              dict={dict}
              locale={locale}
              tier={preferredTier}
              utm={utm}
              idPrefix="waitlist"
              pdpoConsent={pdpoConsent}
              onPdpoConsentChange={setPdpoConsent}
              showMarketingOptIn={true}
              marketingOptIn={marketingOptIn}
              onMarketingOptInChange={setMarketingOptIn}
              variant="light"
            />

            {errorMessage ? (
              <div
                role="alert"
                className="flex items-start gap-2 border border-[#E04F26]/45 bg-[#E04F26]/10 p-3.5 text-xs text-[#A33010]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E04F26]" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="rams-ease inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#111213] px-5 py-4 text-sm font-medium text-white hover:bg-[#26292E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitting ? dict.waitlist.submittingCta : dict.waitlist.submitCta}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
