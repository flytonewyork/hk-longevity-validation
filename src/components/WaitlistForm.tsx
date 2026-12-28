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
  const [fullName, setFullName] = useState('');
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
          ...(fullName.trim() ? { full_name: fullName.trim() } : {}),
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
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#7E8CA5]/25 bg-white/90 p-7 shadow-[0_20px_55px_-28px_rgba(20,25,35,0.25)] backdrop-blur-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5A589C]">
              {dict.waitlist.eyebrow}
            </p>
            <h2
              id="waitlist-heading"
              className="mt-2.5 text-2xl font-semibold tracking-tight text-[#141923] sm:text-3xl"
            >
              {dict.waitlist.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {dict.waitlist.subtitle}
            </p>
          </div>

          {submittedLeadId ? (
            <div
              role="status"
              data-testid="waitlist-success"
              className="mt-8 rounded-2xl border border-[#5A589C]/35 bg-[#5A589C]/8 p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#5A589C]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[#141923]">
                    {dict.waitlist.successTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E4756]">
                    {dict.waitlist.successBody}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>
                      {dict.waitlist.emailLabel}
                      <span className="ml-1 text-[#C26D82]">*</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#5A589C]">
                      {dict.waitlist.mandatoryTag}
                    </span>
                  </label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.waitlist.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-tier"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>
                      {dict.waitlist.preferredTierLabel}
                      <span className="ml-1 text-[#C26D82]">*</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#5A589C]">
                      {dict.waitlist.mandatoryTag}
                    </span>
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
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923]"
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
                    htmlFor="waitlist-full-name"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>{dict.waitlist.fullNameLabel}</span>
                    <span className="text-[11px] text-[#64748B]">
                      {dict.waitlist.optionalTag}
                    </span>
                  </label>
                  <input
                    id="waitlist-full-name"
                    name="full_name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={dict.waitlist.fullNamePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-age-band"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>{dict.waitlist.ageBandLabel}</span>
                    <span className="text-[11px] text-[#64748B]">
                      {dict.waitlist.optionalTag}
                    </span>
                  </label>
                  <select
                    id="waitlist-age-band"
                    name="age_band"
                    value={ageBand}
                    onChange={(e) => setAgeBand(e.target.value as AgeBand | '')}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923]"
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
                    htmlFor="waitlist-district"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>{dict.waitlist.districtLabel}</span>
                    <span className="text-[11px] text-[#64748B]">
                      {dict.waitlist.optionalTag}
                    </span>
                  </label>
                  <select
                    id="waitlist-district"
                    name="district_hk"
                    value={districtHk}
                    onChange={(e) => setDistrictHk(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923]"
                  >
                    <option value="">{dict.waitlist.districtPlaceholder}</option>
                    {dict.waitlist.districtOptions.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="waitlist-goal"
                    className="flex items-center justify-between text-sm font-medium text-[#141923]"
                  >
                    <span>{dict.waitlist.wellnessGoalLabel}</span>
                    <span className="text-[11px] text-[#64748B]">
                      {dict.waitlist.optionalTag}
                    </span>
                  </label>
                  <input
                    id="waitlist-goal"
                    name="wellness_goal"
                    type="text"
                    value={wellnessGoal}
                    onChange={(e) => setWellnessGoal(e.target.value)}
                    placeholder={dict.waitlist.wellnessGoalPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#7E8CA5]/35 bg-white px-4 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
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
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141923] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#5A589C] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? dict.waitlist.submittingCta : dict.waitlist.submitCta}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
