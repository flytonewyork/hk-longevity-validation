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
  const privacyHref = buildHrefWithParams('/privacy', { lang: locale, tier, utm });
  const complianceHref = buildHrefWithParams('/compliance', { lang: locale, tier, utm });

  return (
    <footer
      id="pdpo-disclaimer"
      className="border-t border-[#242932] bg-[#111317] py-16 text-[#9BA3B0]"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#242932] pb-8 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E04F26]" aria-hidden="true" />
              <span className="text-lg font-medium tracking-[-0.035em]">
                {BRAND_CONFIG.nameEn}
              </span>
              <span className="border-l border-[#2C323D] pl-3 text-xs font-normal tracking-[0.08em] text-[#A8B0BC]">
                {BRAND_CONFIG.nameZh}
              </span>
            </div>
            <div data-disclaimer="umao" className="text-xs leading-relaxed text-[#C9D1DC]">
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-[#C9D1DC]">
            <Link href={privacyHref} className="transition-colors hover:text-white">
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
            </Link>
            <Link href={complianceHref} className="transition-colors hover:text-white">
              {locale === 'zh-HK' ? '合規與退款條款' : 'Compliance & refunds'}
            </Link>
            <Link href="/telemetry" className="text-[#8D95A2] transition-colors hover:text-white">
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Statutory Specification Matrix (TDO Cap. 362 & PDPO Cap. 486) */}
        <div className="grid gap-6 text-[11px] leading-relaxed md:grid-cols-2">
          <div>
            <h3 className="font-mono-tabular text-xs font-semibold text-[#E2E7EE]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2 space-y-1.5 text-[#8E97A4]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tabular text-xs font-semibold text-[#E2E7EE]">
              {dict.pdpo.title}
            </h3>
            <dl className="mt-2 space-y-1.5 text-[#8E97A4]">
              <div>
                <dt className="inline font-semibold text-[#C6CFDC]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C6CFDC]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C6CFDC]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#C6CFDC]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#262C35] pt-5 font-mono-tabular text-[11px] text-[#6E7785] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
