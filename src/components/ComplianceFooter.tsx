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
    <footer
      id="pdpo-disclaimer"
      className="border-t border-[#DDE2EA] bg-[#131720] py-12 text-[#98A4BC]"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#5A589C] to-[#BD6A7D]" />
              <span>{brandName}</span>
            </div>
            <div data-disclaimer="umao" className="text-xs leading-relaxed text-[#D4DCEB]">
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href={privacyHref}
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-[#D4DCEB] transition-colors hover:border-white/40 hover:text-white"
            >
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
            </Link>
            <Link
              href={complianceHref}
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-[#D4DCEB] transition-colors hover:border-white/40 hover:text-white"
            >
              {locale === 'zh-HK' ? '合規與退款條款' : 'Compliance & Refunds'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-[#D4DCEB] transition-colors hover:border-white/40 hover:text-white"
            >
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Quiet Legal Disclaimers tucked at bottom */}
        <div className="grid gap-6 text-[11px] leading-relaxed md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold text-[#D4DCEB]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2 space-y-1.5 text-[#8E99B0]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#D4DCEB]">{dict.pdpo.title}</h3>
            <dl className="mt-2 space-y-1.5 text-[#8E99B0]">
              <div>
                <dt className="inline font-semibold text-[#C2CCE0]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C2CCE0]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C2CCE0]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C2CCE0]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-[#6E7A91] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
