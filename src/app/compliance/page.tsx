'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Scale, ShieldAlert } from 'lucide-react';
import { BRAND_CONFIG, DEPOSIT_AMOUNT_HKD } from '@/config/brand';
import { PLANS, formatHkd } from '@/config/plans';
import { getDictionary, resolveLocale } from '@/lib/i18n';
import type { Locale, TierId } from '@/lib/types';
import { buildHrefWithParams, extractUtmParams } from '@/lib/utm';
import { ComplianceFooter } from '@/components/ComplianceFooter';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

function ComplianceContent() {
  const searchParams = useSearchParams();
  const initialLocale = resolveLocale({
    searchParamLang: searchParams.get('lang'),
  });
  const [locale, setLocale] = useState<Locale>(initialLocale);

  const rawTier = searchParams.get('tier')?.trim();
  const tier: TierId | undefined =
    rawTier === 'essential' || rawTier === 'core' || rawTier === 'executive'
      ? rawTier
      : undefined;
  const utm = extractUtmParams(searchParams);

  const dict = getDictionary(locale);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
    document.title =
      locale === 'zh-HK'
        ? `監管合規聲明、先導範圍及退款條款 — ${brandName}`
        : `Regulatory Disclaimers, Early-Access & Refund Terms — ${brandName}`;
  }, [locale, brandName]);

  const homeHref = buildHrefWithParams('/', { lang: locale, tier, utm });
  const privacyHref = buildHrefWithParams('/privacy', { lang: locale, tier, utm });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-[#7E8CA5]/20 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A589C] hover:text-[#141923]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'zh-HK' ? '返回主頁' : 'Back to Overview'}</span>
            </Link>
            <Link
              href={privacyHref}
              className="hidden text-xs font-medium text-[#4A5568] hover:text-[#141923] sm:inline-block"
            >
              {locale === 'zh-HK'
                ? '私隱政策及 PDPO 聲明'
                : 'Privacy Policy & PDPO PICS'}
            </Link>
          </div>

          <LanguageSwitcher
            locale={locale}
            pathname="/compliance"
            tier={tier}
            utm={utm}
            labelEn={dict.nav.langSwitchEn}
            labelZh={dict.nav.langSwitchZh}
            variant="light"
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-[#7E8CA5]/25 bg-white/95 p-7 shadow-[0_24px_60px_-28px_rgba(20,25,35,0.2)] sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5A589C]/25 bg-[#5A589C]/8 px-3.5 py-1 text-xs font-semibold text-[#5A589C]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === 'zh-HK'
                  ? '香港合規及消費者保障披露'
                  : 'Hong Kong Regulatory & Consumer Disclosures'}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#141923] sm:text-4xl">
              {locale === 'zh-HK'
                ? '監管免責聲明、先導體驗範圍及退款條款'
                : 'Regulatory Disclaimers, Early-Access Scope & Refund Terms'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {locale === 'zh-HK'
                ? `以下條款適用於 ${brandName} 香港預售創始先導計劃之全部網頁內容、候補名單登記及 HK$${DEPOSIT_AMOUNT_HKD} 可退還預留訂金。`
                : `These disclosures govern all ${brandName} Hong Kong pre-launch founding-cohort materials, waitlist registrations, and HK$${DEPOSIT_AMOUNT_HKD} refundable reservation deposits.`}
            </p>

            <div className="mt-8 space-y-6">
              {/* UMAO Cap. 231 Non-Diagnostic Wellness Disclaimer inside data-disclaimer="umao" */}
              <section className="rounded-2xl border border-[#C26D82]/35 bg-[#C26D82]/8 p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#141923]">
                  <ShieldAlert className="h-4 w-4 text-[#C26D82]" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK'
                      ? '非醫療服務及《不良醫藥廣告條例》（第 231 章）免責聲明'
                      : 'Non-Clinical Wellness Scope & UMAO (Cap. 231) Disclaimer'}
                  </span>
                </h2>
                <div
                  data-disclaimer="umao"
                  className="mt-3 rounded-xl border border-[#C26D82]/25 bg-white/90 p-4 text-sm leading-relaxed text-[#141923]"
                >
                  {dict.footer.umaoDisclaimer}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4A5568]">
                  {locale === 'zh-HK'
                    ? '本平台提供生物標記趨勢追蹤、DEXA 身體組成及 VO₂ max 體適能參考指標與生活優化建議，不構成任何執業醫護轉介或個人執業推廣。'
                    : 'VelaHealth HK provides biomarker trend tracking, DEXA and VO₂ max fitness benchmarking, and evidence-informed lifestyle guidance reviewed by our institutional clinical wellness team—never naming or soliciting for any individual practitioner.'}
                </p>
              </section>

              {/* Early-Access Scope & 7-Day Refund Terms (TDO Cap. 362) */}
              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#141923]">
                  {dict.reservation.earlyAccessTitle}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {dict.reservation.earlyAccessBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#5A589C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Exact Annual Pricing Table (TDO Cap. 362) */}
              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#141923]">
                  {locale === 'zh-HK'
                    ? '《商品説明條例》（第 362 章）透明定價表'
                    : 'Transparent Annual Membership Pricing (TDO Cap. 362)'}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5568]">
                  {dict.footer.tdoDisclosure}
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#7E8CA5]/25 text-[#5A6578]">
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '計劃名稱' : 'Plan'}
                        </th>
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '年度會費' : 'Annual Fee'}
                        </th>
                        <th className="py-2 pr-4 font-semibold">
                          {locale === 'zh-HK' ? '今日可退還訂金' : 'Refundable Deposit'}
                        </th>
                        <th className="py-2 font-semibold">
                          {locale === 'zh-HK' ? '啟動後餘額' : 'Balance on Activation'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#7E8CA5]/15">
                      {PLANS.map((plan) => (
                        <tr key={plan.id}>
                          <td className="py-2.5 pr-4 font-medium text-[#141923]">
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
              <section className="rounded-2xl border border-[#5A589C]/25 bg-[#5A589C]/6 p-5 sm:p-6 text-sm text-[#3E4756]">
                <p className="font-semibold text-[#141923]">
                  {locale === 'zh-HK' ? '退款及合規查詢聯絡' : 'Refunds & Compliance Contact'}
                </p>
                <p className="mt-2">{dict.footer.supportContact}</p>
                <p className="mt-1">{dict.footer.pdpoContact}</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} />
    </div>
  );
}

export default function CompliancePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F3F5F8] text-sm text-[#4A5568]">
          Loading regulatory disclosures…
        </div>
      }
    >
      <ComplianceContent />
    </Suspense>
  );
}
