import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import type { Dictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';

export interface ComplianceFooterProps {
  locale: Locale;
  dict: Dictionary;
  tier?: TierId;
  utm?: UtmParams;
}

export function ComplianceFooter({ locale, dict, tier, utm }: ComplianceFooterProps) {
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  const privacyHref = buildHrefWithParams('/privacy', { lang: locale, tier, utm });
  const complianceHref = buildHrefWithParams('/compliance', { lang: locale, tier, utm });

  return (
    <footer className="border-t border-[#7E8CA5]/25 bg-[#0E1117] py-14 text-[#C8D0E0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#6E63B5] to-[#C26D82]" />
              <span className="text-sm font-semibold tracking-wide text-white">
                {brandName}
              </span>
            </div>

            <div
              data-disclaimer="umao"
              className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-xs leading-relaxed text-[#E1E6F0]"
            >
              {dict.footer.umaoDisclaimer}
            </div>

            <p className="text-xs leading-relaxed text-[#A6B2C8]">
              {dict.footer.tdoDisclosure}
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col justify-between space-y-4 text-xs text-[#A6B2C8] md:items-end md:text-right">
            <div className="space-y-2">
              <p>{dict.footer.pdpoContact}</p>
              <p>{dict.footer.supportContact}</p>
              <div className="flex flex-wrap gap-2 pt-2 md:justify-end">
                <Link
                  href={privacyHref}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-[#E1E6F0] transition-colors hover:border-[#8A6FB8] hover:text-white"
                >
                  {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
                </Link>
                <Link
                  href={complianceHref}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-[#E1E6F0] transition-colors hover:border-[#8A6FB8] hover:text-white"
                >
                  {locale === 'zh-HK' ? '合規聲明與退款條款' : 'Compliance & Refunds'}
                </Link>
                <Link
                  href="/telemetry"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-[#E1E6F0] transition-colors hover:border-[#8A6FB8] hover:text-white"
                >
                  {dict.footer.telemetryLinkLabel}
                </Link>
              </div>
            </div>

            <p className="text-[#7E8CA5]">{dict.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
