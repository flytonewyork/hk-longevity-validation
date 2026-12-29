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
  variant = 'light',
}: PdpoPicsBoxProps) {
  const consentId = `${idPrefix}-pdpo-consent`;
  const marketingId = `${idPrefix}-marketing-opt-in`;
  const activeLocale = locale ?? dict.locale;
  const privacyHref = buildHrefWithParams('/privacy', {
    lang: activeLocale,
    tier,
    utm,
  });

  const isDark = variant === 'dark';

  return (
    <div
      className={`space-y-2.5 rounded-sm border p-3.5 text-xs ${
        isDark
          ? 'border-[#2B313B] bg-[#161A20] text-[#B8C1CE]'
          : 'border-[#D0D4CE] bg-[#F6F7F5] text-[#4A4F55]'
      }`}
    >
      <label
        htmlFor={consentId}
        className={`flex cursor-pointer items-start gap-2.5 leading-snug ${
          isDark ? 'text-[#E6ECF5]' : 'text-[#111213]'
        }`}
      >
        <input
          id={consentId}
          name="pdpo_consent"
          type="checkbox"
          checked={pdpoConsent}
          onChange={(e) => onPdpoConsentChange(e.target.checked)}
          aria-required="true"
          className="mt-0.5 h-4 w-4 shrink-0 rounded-xs border-[#8E97A4] accent-[#E04F26]"
        />
        <span>
          <span className="mr-1 font-mono-tabular font-bold text-[#E04F26]">*</span>
          {activeLocale === 'zh-HK'
            ? '本人同意頁尾之《收集個人資料聲明》（香港法例第 486 章）。'
            : 'I agree to the PDPO (Cap. 486) Privacy & Collection Notice below.'}{' '}
          <a
            href="#pdpo-disclaimer"
            className={`underline underline-offset-2 ${
              isDark ? 'text-[#36D399] hover:text-white' : 'text-[#12805C] hover:text-[#111213]'
            }`}
          >
            {activeLocale === 'zh-HK' ? '查看聲明' : 'Read notice'}
          </a>
          {' · '}
          <Link
            href={privacyHref}
            className={`underline underline-offset-2 ${
              isDark ? 'text-[#9BA5B4] hover:text-white' : 'text-[#4A4F55] hover:text-[#111213]'
            }`}
          >
            {activeLocale === 'zh-HK' ? '完整私隱政策' : 'Full PICS'}
          </Link>
        </span>
      </label>

      {showMarketingOptIn && onMarketingOptInChange ? (
        <label
          htmlFor={marketingId}
          className={`flex cursor-pointer items-start gap-2.5 leading-snug ${
            isDark ? 'text-[#9BA5B4]' : 'text-[#4A4F55]'
          }`}
        >
          <input
            id={marketingId}
            name="marketing_opt_in"
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => onMarketingOptInChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded-xs border-[#8E97A4] accent-[#12805C]"
          />
          <span>
            {activeLocale === 'zh-HK'
              ? '（選填）同意接收 Batch 01 配額及生理遙測更新電郵（PDPO 第 VIA 部）。'
              : '(Optional) Send me HK Batch 01 allocation & telemetry updates (PDPO Part VIA).'}
          </span>
        </label>
      ) : null}
    </div>
  );
}
