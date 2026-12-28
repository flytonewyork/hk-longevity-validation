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
      className="flex flex-col justify-between rounded-[22px] border border-[#CDD4DF] bg-[#F7F8FB] p-6 text-[#141923] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#565892]">
          <span>{locale === 'zh-HK' ? '02 // 免費優先候補' : '02 // FREE WAITLIST'}</span>
          <span className="text-[#5A6578]">HK$0</span>
        </div>

        <h2
          id="waitlist-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-[#141923]"
        >
          {locale === 'zh-HK' ? '暫不付訂？先留名額' : 'Not ready for a deposit?'}
        </h2>

        {submittedLeadId ? (
          <div
            role="status"
            data-testid="waitlist-success"
            className="mt-6 rounded-xl border border-[#565892]/30 bg-[#565892]/8 p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#565892]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#141923]">
                  {dict.waitlist.successTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4E596C]">
                  {dict.waitlist.successBody}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#5A6578]"
                >
                  {locale === 'zh-HK' ? '電郵 *' : 'EMAIL *'}
                </label>
                <input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.waitlist.emailPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#CDD4DF] bg-white px-3.5 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
                />
              </div>

              <div>
                <label
                  htmlFor="waitlist-tier"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#5A6578]"
                >
                  {locale === 'zh-HK' ? '偏好計劃 *' : 'TIER *'}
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
                  className="mt-1.5 w-full rounded-xl border border-[#CDD4DF] bg-white px-3.5 py-2.5 text-sm text-[#141923]"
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
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#5A6578]"
                >
                  {locale === 'zh-HK' ? '地區（選填）' : 'HK DISTRICT (OPT)'}
                </label>
                <select
                  id="waitlist-district"
                  name="district_hk"
                  value={districtHk}
                  onChange={(e) => setDistrictHk(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#CDD4DF] bg-white px-3.5 py-2.5 text-sm text-[#141923]"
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
                  htmlFor="waitlist-age-band"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#5A6578]"
                >
                  {locale === 'zh-HK' ? '年齡組別（選填）' : 'AGE BAND (OPT)'}
                </label>
                <select
                  id="waitlist-age-band"
                  name="age_band"
                  value={ageBand}
                  onChange={(e) => setAgeBand(e.target.value as AgeBand | '')}
                  className="mt-1.5 w-full rounded-xl border border-[#CDD4DF] bg-white px-3.5 py-2.5 text-sm text-[#141923]"
                >
                  <option value="">{dict.waitlist.ageBandPlaceholder}</option>
                  {AGE_BANDS.map((band) => (
                    <option key={band} value={band}>
                      {band}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="waitlist-goal"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#5A6578]"
              >
                {locale === 'zh-HK' ? '2027 目標（選填）' : '2027 FOCUS (OPT)'}
              </label>
              <input
                id="waitlist-goal"
                name="wellness_goal"
                type="text"
                value={wellnessGoal}
                onChange={(e) => setWellnessGoal(e.target.value)}
                placeholder={dict.waitlist.wellnessGoalPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#CDD4DF] bg-white px-3.5 py-2.5 text-sm text-[#141923] placeholder:text-[#8E99AD]"
              />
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
                className="flex items-start gap-2 rounded-xl border border-[#C96678]/45 bg-[#C96678]/10 p-3 text-xs text-[#8E354B]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#141923] bg-[#141923] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#565892] hover:border-[#565892] disabled:cursor-not-allowed disabled:opacity-60"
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
