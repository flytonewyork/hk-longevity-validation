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
      className={`space-y-2.5 rounded-xl border p-3.5 text-xs ${
        isDark
          ? 'border-white/12 bg-white/[0.03] text-[#C8D1E2]'
          : 'border-[#CDD4DF] bg-[#F4F6F9] text-[#3E4756]'
      }`}
    >
      <label
        htmlFor={consentId}
        className={`flex cursor-pointer items-start gap-2.5 leading-snug ${
          isDark ? 'text-[#E3E8F2]' : 'text-[#141923]'
        }`}
      >
        <input
          id={consentId}
          name="pdpo_consent"
          type="checkbox"
          checked={pdpoConsent}
          onChange={(e) => onPdpoConsentChange(e.target.checked)}
          aria-required="true"
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#7E8CA5]/50 accent-[#6A67B3]"
        />
        <span>
          <span className="mr-1 font-mono text-[10px] font-semibold text-[#C96678]">*</span>
          {activeLocale === 'zh-HK'
            ? '本人同意下方之《收集個人資料聲明》（香港法例第 486 章）。'
            : 'I agree to the PDPO (Cap. 486) Privacy & Collection Notice below.'}{' '}
          <a
            href="#pdpo-disclaimer"
            className={`underline underline-offset-2 ${
              isDark ? 'text-[#B5B0EC] hover:text-white' : 'text-[#565892] hover:text-[#141923]'
            }`}
          >
            {activeLocale === 'zh-HK' ? '查看聲明' : 'Read notice'}
          </a>
          {' · '}
          <Link
            href={privacyHref}
            className={`underline underline-offset-2 ${
              isDark ? 'text-[#9CA8BF] hover:text-white' : 'text-[#5A6578] hover:text-[#141923]'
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
            isDark ? 'text-[#9FAAC0]' : 'text-[#4E596C]'
          }`}
        >
          <input
            id={marketingId}
            name="marketing_opt_in"
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => onMarketingOptInChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#7E8CA5]/50 accent-[#C96678]"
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
