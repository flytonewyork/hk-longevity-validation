'use client';

import Link from 'next/link';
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
  variant?: 'dark' | 'light';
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
    <div className="space-y-3 rounded-2xl border border-[#EAE0D5] bg-[#FFFDF9] p-4 text-sm text-[#4A413B]">
      <label
        htmlFor={consentId}
        className="flex cursor-pointer items-start gap-2.5 leading-snug text-[#1F1A17]"
      >
        <input
          id={consentId}
          name="pdpo_consent"
          type="checkbox"
          checked={pdpoConsent}
          onChange={(e) => onPdpoConsentChange(e.target.checked)}
          aria-required="true"
          className="mt-1 h-4 w-4 shrink-0 rounded border-[#CFC4B8] accent-[#EA580C]"
        />
        <span>
          <span className="mr-1 font-bold text-[#EA580C]">*</span>
          {activeLocale === 'zh-HK'
            ? '本人同意頁尾之《收集個人資料聲明》（香港法例第 486 章）。'
            : 'I agree to the PDPO (Cap. 486) Privacy & Collection Notice below.'}{' '}
          <a
            href="#pdpo-disclaimer"
            className="font-medium text-[#EA580C] underline underline-offset-2 hover:text-[#C2410C]"
          >
            {activeLocale === 'zh-HK' ? '查看聲明' : 'Read notice'}
          </a>
          {' · '}
          <Link
            href={privacyHref}
            className="text-[#5C534C] underline underline-offset-2 hover:text-[#1F1A17]"
          >
            {activeLocale === 'zh-HK' ? '完整私隱政策' : 'Full PICS'}
          </Link>
        </span>
      </label>

      {showMarketingOptIn && onMarketingOptInChange ? (
        <label
          htmlFor={marketingId}
          className="flex cursor-pointer items-start gap-2.5 leading-snug text-[#5C534C]"
        >
          <input
            id={marketingId}
            name="marketing_opt_in"
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => onMarketingOptInChange(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[#CFC4B8] accent-[#EA580C]"
          />
          <span>
            {activeLocale === 'zh-HK'
              ? '（選填）同意接收創始會籍及先導更新電郵（PDPO 第 VIA 部）。'
              : '(Optional) Send me HK founding-cohort updates & offers (PDPO Part VIA).'}
          </span>
        </label>
      ) : null}
    </div>
  );
}
