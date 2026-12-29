'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Scale, ShieldAlert } from 'lucide-react';
import { BRAND_CONFIG, DEPOSIT_AMOUNT_HKD } from '@/config/brand';
import { PLANS, formatHkd } from '@/config/plans';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface CompliancePageClientProps {
  initialLocale: Locale;
  initialTier: TierId | null;
  initialUtm: UtmParams;
}

export function CompliancePageClient({
  initialLocale,
  initialTier,
  initialUtm,
}: CompliancePageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const tier = initialTier ?? undefined;
  const dict = getDictionary(locale);
  const brandName =
    locale === 'zh-HK'
      ? `${BRAND_CONFIG.nameEn} · ${BRAND_CONFIG.nameZh}`
      : BRAND_CONFIG.nameEn;

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
    document.title =
      locale === 'zh-HK'
        ? `監管合規聲明、先導範圍及退款條款 — ${brandName}`
        : `Regulatory Disclaimers, Early-Access & Refund Terms — ${brandName}`;
  }, [locale, brandName]);

  const homeHref = buildHrefWithParams('/', { lang: locale, tier, utm: initialUtm });
  const privacyHref = buildHrefWithParams('/privacy', { lang: locale, tier, utm: initialUtm });

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F3F1] text-[#111213]">
      <header className="sticky top-0 z-30 border-b border-[#D0D4CE] bg-[#EAECE8]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4 font-mono-tabular text-xs">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#111213] hover:text-[#E04F26]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'zh-HK' ? '返回系統主頁' : 'BACK TO OVERVIEW'}</span>
            </Link>
            <Link
              href={privacyHref}
              className="hidden font-medium text-[#4A4F55] hover:text-[#111213] sm:inline-block"
            >
              {locale === 'zh-HK'
                ? '私隱政策及 PDPO 聲明'
                : 'PRIVACY POLICY & PDPO PICS'}
            </Link>
          </div>

          <LanguageSwitcher
            locale={locale}
            pathname="/compliance"
            tier={tier}
            utm={initialUtm}
            labelEn={dict.nav.langSwitchEn}
            labelZh={dict.nav.langSwitchZh}
            variant="light"
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-md border border-[#D0D4CE] bg-white p-7 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-xs border border-[#12805C]/30 bg-[#12805C]/8 px-3 py-1 font-mono-tabular text-xs font-semibold text-[#12805C]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === 'zh-HK'
                  ? '香港合規及消費者保障披露'
                  : 'HONG KONG REGULATORY & CONSUMER DISCLOSURES'}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#111213] sm:text-4xl">
              {locale === 'zh-HK'
                ? '監管免責聲明、先導體驗範圍及退款條款'
                : 'Regulatory Disclaimers, Early-Access Scope & Refund Terms'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4F55] sm:text-base">
              {locale === 'zh-HK'
                ? `以下條款適用於 ${brandName} 香港 2027 Batch 01 預售創始配額之全部網頁內容、候補名單登記及 HK$${DEPOSIT_AMOUNT_HKD} 可退還預留訂金。`
                : `These disclosures govern all ${brandName} Hong Kong 2027 Batch 01 pre-launch founding materials, waitlist registrations, and HK$${DEPOSIT_AMOUNT_HKD} refundable reservation deposits.`}
            </p>

            <div className="mt-8 space-y-5">
              {/* UMAO Cap. 231 Non-Diagnostic Wellness Disclaimer inside data-disclaimer="umao" */}
              <section className="rounded-sm border border-[#E04F26]/35 bg-[#E04F26]/6 p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#111213]">
                  <ShieldAlert className="h-4 w-4 text-[#E04F26]" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK'
                      ? '非醫療服務及《不良醫藥廣告條例》（第 231 章）免責聲明'
                      : 'Non-Clinical Wellness Scope & UMAO (Cap. 231) Disclaimer'}
                  </span>
                </h2>
                <div
                  data-disclaimer="umao"
                  className="mt-3 rounded-xs border border-[#D0D4CE] bg-white p-4 text-sm leading-relaxed text-[#111213]"
                >
                  {dict.footer.umaoDisclaimer}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4A4F55]">
                  {locale === 'zh-HK'
                    ? `${brandName} 提供定量生物標記趨勢追蹤、雙能 DEXA 身體組成及 VO₂ max 體適能實測參考與一頁式《教練執行規格》，不構成任何個人執業醫護推廣或轉介。`
                    : `${BRAND_CONFIG.nameEn} provides quantitative biomarker trend tracking, Axial DEXA and VO₂ max benchmarking, and 180-day Execution Specs reviewed by our institutional clinical wellness team—never naming or soliciting for any individual practitioner.`}
                </p>
              </section>

              {/* Early-Access Scope & 7-Day Refund Terms (TDO Cap. 362) */}
              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#111213]">
                  {dict.reservation.earlyAccessTitle}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {dict.reservation.earlyAccessBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#12805C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Exact Annual Pricing Table (TDO Cap. 362) */}
              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#111213]">
                  {locale === 'zh-HK'
                    ? '《商品説明條例》（第 362 章）透明定價表'
                    : 'Transparent Annual System Pricing (TDO Cap. 362)'}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4F55]">
                  {dict.footer.tdoDisclosure}
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left font-mono-tabular text-xs">
                    <thead>
                      <tr className="border-b border-[#D0D4CE] text-[#50555B]">
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '系統型號' : 'MODEL'}
                        </th>
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '年度收費' : 'ANNUAL FEE'}
                        </th>
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '今日可退還訂金' : 'REFUNDABLE DEPOSIT'}
                        </th>
                        <th className="py-2 font-semibold">
                          {locale === 'zh-HK' ? '啟動後餘額' : 'ON ACTIVATION'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E7E2]">
                      {PLANS.map((plan) => (
                        <tr key={plan.id}>
                          <td className="py-2.5 pr-4 font-semibold text-[#111213]">
                            {plan.name[locale]}
                          </td>
                          <td className="py-2.5 pr-4">{formatHkd(plan.annualPriceHkd)}</td>
                          <td className="py-2.5 pr-4">{formatHkd(plan.depositAmountHkd)}</td>
                          <td className="py-2.5">{formatHkd(plan.remainingBalanceHkd)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Support & Refund Contact */}
              <section className="rounded-sm border border-[#12805C]/30 bg-[#12805C]/6 p-5 sm:p-6 font-mono-tabular text-xs text-[#4A4F55]">
                <p className="font-semibold text-[#111213]">
                  {locale === 'zh-HK' ? '退款及合規查詢聯絡' : 'REFUNDS & COMPLIANCE CONTACT'}
                </p>
                <p className="mt-2">{dict.footer.supportContact}</p>
                <p className="mt-1">{dict.footer.pdpoContact}</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={tier} utm={initialUtm} />
    </div>
  );
}
