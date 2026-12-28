'use client';

import Link from 'next/link';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';

export interface PdpoPicsBoxProps {
  idPrefix: string;
  locale: Locale;
  dict: Dictionary;
  tier?: TierId;
  utm?: UtmParams;
  pdpoConsent: boolean;
  onPdpoConsentChange: (checked: boolean) => void;
  showMarketingOptIn?: boolean;
  marketingOptIn?: boolean;
  onMarketingOptInChange?: (checked: boolean) => void;
}

export function PdpoPicsBox({
  idPrefix,
  locale,
  tier,
  utm,
  pdpoConsent,
  onPdpoConsentChange,
  showMarketingOptIn = false,
  marketingOptIn = false,
  onMarketingOptInChange,
}: PdpoPicsBoxProps) {
  const privacyHref = buildHrefWithParams('/privacy', { lang: locale, tier, utm });

  return (
    <div className="space-y-2.5 rounded-xl border border-[#E5E3DC] bg-[#FAF9F6] p-4 text-xs text-[#525660]">
      <label
        htmlFor={`${idPrefix}-pdpo-consent`}
        className="flex cursor-pointer items-start gap-2.5 leading-relaxed text-[#181A1F]"
      >
        <input
          id={`${idPrefix}-pdpo-consent`}
          name="pdpo_consent"
          type="checkbox"
          checked={pdpoConsent}
          onChange={(e) => onPdpoConsentChange(e.target.checked)}
          aria-required="true"
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#C8C5BC] accent-[#181A1F]"
        />
        <span>
          <span className="mr-1 font-semibold text-[#181A1F]">*</span>
          {locale === 'zh-HK'
            ? '本人同意頁面底部之香港《個人資料（私隱）條例》（第486章）收集個人資料聲明。'
            : 'I agree to the PDPO (Cap. 486) Privacy & Collection Notice below.'}{' '}
          <a
            href="#pdpo-disclaimer"
            className="font-medium text-[#181A1F] underline decoration-[#C8C5BC] underline-offset-2 hover:decoration-[#181A1F]"
          >
            {locale === 'zh-HK' ? '查閱聲明' : 'Read notice'}
          </a>
          {' · '}
          <Link
            href={privacyHref}
            className="text-[#525660] underline decoration-[#D8D5CD] underline-offset-2 hover:text-[#181A1F]"
          >
            {locale === 'zh-HK' ? '完整私隱條款' : 'Full PICS'}
          </Link>
        </span>
      </label>

      {showMarketingOptIn && onMarketingOptInChange && (
        <label
          htmlFor={`${idPrefix}-marketing-opt-in`}
          className="flex cursor-pointer items-start gap-2.5 leading-relaxed text-[#525660]"
        >
          <input
            id={`${idPrefix}-marketing-opt-in`}
            name="marketing_opt_in"
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => onMarketingOptInChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#C8C5BC] accent-[#181A1F]"
          />
          <span>
            {locale === 'zh-HK'
              ? '（選填）本人同意接收維康長壽之香港創始會員更新及活動資訊（PDPO 第 VIA 部）。'
              : '(Optional) Send me HK founding-cohort updates & offers (PDPO Part VIA).'}
          </span>
        </label>
      )}
    </div>
  );
}
