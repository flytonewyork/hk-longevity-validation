'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';

export interface PdpoPicsBoxProps {
  dict: Dictionary;
  locale?: Locale;
  tier?: TierId;
  utm?: UtmParams;
  idPrefix: string;
  pdpoConsent: boolean;
  onPdpoConsentChange: (checked: boolean) => void;
  showMarketingOptIn?: boolean;
  marketingOptIn?: boolean;
  onMarketingOptInChange?: (checked: boolean) => void;
}

export function PdpoPicsBox({
  dict,
  locale,
  tier,
  utm,
  idPrefix,
  pdpoConsent,
  onPdpoConsentChange,
  showMarketingOptIn = false,
  marketingOptIn = false,
  onMarketingOptInChange,
}: PdpoPicsBoxProps) {
  const consentId = `${idPrefix}-pdpo-consent`;
  const marketingId = `${idPrefix}-marketing-opt-in`;
  const activeLocale = locale ?? dict.locale;
  const privacyHref = buildHrefWithParams('/privacy', {
    lang: activeLocale,
    tier,
    utm,
  });

  return (
    <div className="rounded-2xl border border-[#7E8CA5]/25 bg-[#F7F9FC] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A589C]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#6E63B5]" aria-hidden="true" />
          <span>{dict.pdpo.title}</span>
        </div>
        <Link
          href={privacyHref}
          className="text-[11px] font-semibold text-[#5A589C] underline decoration-[#5A589C]/40 underline-offset-2 hover:text-[#141923]"
        >
          {activeLocale === 'zh-HK' ? '完整私隱政策及 PICS' : 'Full Privacy Policy & PICS'}
        </Link>
      </div>

      <dl className="mt-3 space-y-2 text-xs leading-relaxed text-[#3E4756]">
        <div>
          <dt className="inline font-semibold text-[#141923]">{dict.pdpo.purposesLabel}: </dt>
          <dd className="inline">{dict.pdpo.purposesBody}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#141923]">{dict.pdpo.transfereesLabel}: </dt>
          <dd className="inline">{dict.pdpo.transfereesBody}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#141923]">
            {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
          </dt>
          <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#141923]">{dict.pdpo.accessRightsLabel}: </dt>
          <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
        </div>
      </dl>

      <div className="mt-4 space-y-3 border-t border-[#7E8CA5]/20 pt-3.5">
        <label
          htmlFor={consentId}
          className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#141923]"
        >
          <input
            id={consentId}
            name="pdpo_consent"
            type="checkbox"
            checked={pdpoConsent}
            onChange={(e) => onPdpoConsentChange(e.target.checked)}
            aria-required="true"
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#7E8CA5]/50 accent-[#5A589C]"
          />
          <span>
            <span className="mr-1.5 inline-block rounded bg-[#5A589C]/12 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#5A589C]">
              *
            </span>
            {dict.pdpo.consentCheckboxLabel}
          </span>
        </label>

        {showMarketingOptIn && onMarketingOptInChange ? (
          <label
            htmlFor={marketingId}
            className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#4A5568]"
          >
            <input
              id={marketingId}
              name="marketing_opt_in"
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => onMarketingOptInChange(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#7E8CA5]/50 accent-[#C26D82]"
            />
            <span>{dict.pdpo.marketingCheckboxLabel}</span>
          </label>
        ) : null}
      </div>
    </div>
  );
}
