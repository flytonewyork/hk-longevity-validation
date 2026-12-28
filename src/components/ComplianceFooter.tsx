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
      className="border-t border-[#E6DCD1] bg-[#F5EFE8] py-12 text-[#5C534C]"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#E3D8CC] pb-7 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-base font-bold text-[#1F1A17]">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#FB923C]" />
              <span>{brandName}</span>
            </div>
            <div data-disclaimer="umao" className="text-sm leading-relaxed text-[#3D3530]">
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              href={biomarkersHref}
              className="rounded-full border border-[#DFD2C5] bg-white px-4 py-1.5 font-medium text-[#1F1A17] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              {locale === 'zh-HK' ? '全部生物標記' : 'All Biomarkers'}
            </Link>
            <Link
              href={privacyHref}
              className="rounded-full border border-[#DFD2C5] bg-white px-4 py-1.5 font-medium text-[#1F1A17] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
            </Link>
            <Link
              href={complianceHref}
              className="rounded-full border border-[#DFD2C5] bg-white px-4 py-1.5 font-medium text-[#1F1A17] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              {locale === 'zh-HK' ? '合規與退款條款' : 'Compliance & Refunds'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-full border border-[#DFD2C5] bg-white px-4 py-1.5 font-medium text-[#1F1A17] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Bottom Legal Disclaimers */}
        <div className="grid gap-6 text-xs leading-relaxed md:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-[#1F1A17]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[#5C534C]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#1F1A17]">{dict.pdpo.title}</h3>
            <dl className="mt-2.5 space-y-1.5 text-[#5C534C]">
              <div>
                <dt className="inline font-semibold text-[#2E2723]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#2E2723]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#2E2723]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#2E2723]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#E3D8CC] pt-5 text-xs text-[#756A61] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
