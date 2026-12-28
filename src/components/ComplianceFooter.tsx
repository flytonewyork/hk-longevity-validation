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
  const biomarkersHref = buildHrefWithParams('/biomarkers', { lang: locale, tier, utm });

  return (
    <footer
      id="pdpo-disclaimer"
      className="border-t border-[#E5E3DC] bg-[#F3F2EE] py-12 text-[#525660]"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#E3E1DA] pb-7 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#181A1F]">
              <span className="h-2 w-2 rounded-full bg-[#181A1F]" />
              <span>{brandName}</span>
            </div>
            <div data-disclaimer="umao" className="text-sm leading-relaxed text-[#3C4049]">
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href={biomarkersHref}
              className="rounded-full border border-[#DCD9D0] bg-white px-3.5 py-1.5 font-medium text-[#181A1F] transition-colors hover:border-[#181A1F]"
            >
              {locale === 'zh-HK' ? '全部生物標記' : 'Biomarkers'}
            </Link>
            <Link
              href={privacyHref}
              className="rounded-full border border-[#DCD9D0] bg-white px-3.5 py-1.5 font-medium text-[#181A1F] transition-colors hover:border-[#181A1F]"
            >
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
            </Link>
            <Link
              href={complianceHref}
              className="rounded-full border border-[#DCD9D0] bg-white px-3.5 py-1.5 font-medium text-[#181A1F] transition-colors hover:border-[#181A1F]"
            >
              {locale === 'zh-HK' ? '合規與退款條款' : 'Compliance & Refunds'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-full border border-[#DCD9D0] bg-white px-3.5 py-1.5 font-medium text-[#181A1F] transition-colors hover:border-[#181A1F]"
            >
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Bottom Legal Disclaimers */}
        <div className="grid gap-6 text-xs leading-relaxed md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold text-[#181A1F]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[#525660]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#181A1F]">{dict.pdpo.title}</h3>
            <dl className="mt-2.5 space-y-1.5 text-[#525660]">
              <div>
                <dt className="inline font-medium text-[#181A1F]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#181A1F]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#181A1F]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#181A1F]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#E3E1DA] pt-5 text-xs text-[#767A84] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
