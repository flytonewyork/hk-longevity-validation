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
      className="border-t border-[#2A3142] bg-[#10131A] py-12 text-[#9BA7BC]"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand, UMAO Disclaimer & Links */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-center">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-white">
              <span className="inline-block h-2 w-2 rounded-full bg-[#C96678]" />
              <span>{brandName}</span>
            </div>
            <div
              data-disclaimer="umao"
              className="text-xs leading-relaxed text-[#D8DFEC]"
            >
              {dict.footer.umaoDisclaimer}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <Link
              href={privacyHref}
              className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[#D8DFEC] transition-colors hover:border-[#8A85D6] hover:text-white"
            >
              {locale === 'zh-HK' ? '私隱政策 (PDPO)' : 'Privacy & PDPO'}
            </Link>
            <Link
              href={complianceHref}
              className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[#D8DFEC] transition-colors hover:border-[#8A85D6] hover:text-white"
            >
              {locale === 'zh-HK' ? '合規與退款條款' : 'Compliance & Refunds'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[#D8DFEC] transition-colors hover:border-[#8A85D6] hover:text-white"
            >
              {dict.footer.telemetryLinkLabel}
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Legal Disclaimers (Early-Access + PDPO Cap. 486 PICS) */}
        <div className="grid gap-6 text-[11px] leading-relaxed md:grid-cols-2">
          {/* Early-Access & Refund Terms */}
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D8DFEC]">
              {dict.reservation.earlyAccessTitle}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[#9BA7BC]">
              {dict.reservation.earlyAccessBullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
          </div>

          {/* PDPO Personal Information Collection Statement */}
          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D8DFEC]">
              {dict.pdpo.title}
            </h3>
            <dl className="mt-2.5 space-y-1.5 text-[#9BA7BC]">
              <div>
                <dt className="inline font-semibold text-[#CBD4E4]">{dict.pdpo.purposesLabel}: </dt>
                <dd className="inline">{dict.pdpo.purposesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#CBD4E4]">{dict.pdpo.transfereesLabel}: </dt>
                <dd className="inline">{dict.pdpo.transfereesBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#CBD4E4]">
                  {dict.pdpo.mandatoryVoluntaryLabel}:{' '}
                </dt>
                <dd className="inline">{dict.pdpo.mandatoryVoluntaryBody}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#CBD4E4]">{dict.pdpo.accessRightsLabel}: </dt>
                <dd className="inline">{dict.pdpo.accessRightsBody}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/8 pt-5 font-mono text-[10px] text-[#6F7B91] sm:flex-row">
          <span>
            {dict.footer.pdpoContact} · {dict.footer.supportContact}
          </span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
