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
      className="bg-[#0D1016] text-[#7D889F]"
    >
      <div className="mx-auto max-w-7xl border-x border-white/[0.06] px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C85C6E]" />
              <span>{brandName}</span>
            </div>
            <div data-disclaimer="umao" className="text-[11px] leading-relaxed text-[#B8C2D6]">
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
            <Link
              href={privacyHref}
              className="rounded-sm border border-white/12 px-3 py-1.5 text-[#CBD3E3] transition-colors hover:border-white/35 hover:text-white"
            >
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'PRIVACY / PDPO'}
            </Link>
            <Link
              href={complianceHref}
              className="rounded-sm border border-white/12 px-3 py-1.5 text-[#CBD3E3] transition-colors hover:border-white/35 hover:text-white"
            >
              {locale === 'zh-HK' ? '合規與退款' : 'COMPLIANCE & REFUNDS'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-sm border border-white/12 px-3 py-1.5 text-[#CBD3E3] transition-colors hover:border-white/35 hover:text-white"
            >
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Quiet Low-Contrast Legal Disclaimers Grid */}
        <div className="mt-6 grid gap-6 text-[10px] leading-relaxed md:grid-cols-2">
          <div>
            <h3 className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A8B2C8]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2 space-y-1 text-[#7D889F]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>— {bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A8B2C8]">
              {dict.pdpo.title}
            </h3>
            <dl className="mt-2 space-y-1 text-[#7D889F]">
              <div>
                <dt className="inline font-semibold text-[#A8B2C8]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#A8B2C8]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#A8B2C8]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#A8B2C8]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-wider text-[#5B657A] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
