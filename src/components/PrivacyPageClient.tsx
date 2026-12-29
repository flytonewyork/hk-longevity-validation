'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Database, FileText, Lock, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface PrivacyPageClientProps {
  initialLocale: Locale;
  initialTier: TierId | null;
  initialUtm: UtmParams;
}

export function PrivacyPageClient({
  initialLocale,
  initialTier,
  initialUtm,
}: PrivacyPageClientProps) {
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
        ? `私隱政策及收集個人資料聲明 — ${brandName}`
        : `Privacy Policy & PDPO PICS — ${brandName}`;
  }, [locale, brandName]);

  const homeHref = buildHrefWithParams('/', { lang: locale, tier, utm: initialUtm });
  const complianceHref = buildHrefWithParams('/compliance', {
    lang: locale,
    tier,
    utm: initialUtm,
  });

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
              href={complianceHref}
              className="hidden font-medium text-[#4A4F55] hover:text-[#111213] sm:inline-block"
            >
              {locale === 'zh-HK'
                ? '監管免責聲明與退款條款'
                : 'REGULATORY & REFUND TERMS'}
            </Link>
          </div>

          <LanguageSwitcher
            locale={locale}
            pathname="/privacy"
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
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === 'zh-HK'
                  ? `香港《個人資料（私隱）條例》（第 486 章）• 版本 ${BRAND_CONFIG.pdpoPolicyVersion}`
                  : `HONG KONG PDPO (CAP. 486) • POLICY ${BRAND_CONFIG.pdpoPolicyVersion}`}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#111213] sm:text-4xl">
              {locale === 'zh-HK'
                ? '私隱政策及收集個人資料聲明 (PICS)'
                : 'Privacy Policy & Personal Information Collection Statement (PICS)'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4F55] sm:text-base">
              {locale === 'zh-HK'
                ? `${brandName} 嚴格按照香港法例第 486 章《個人資料（私隱）條例》（PDPO）的六項保障資料原則及第 VIA 部直接促銷規定，於香港本地透明及安全地託管您的個人資料。`
                : `${brandName} governs personal data onshore in accordance with the six Data Protection Principles and Part VIA direct marketing rules of the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486).`}
            </p>

            <div className="mt-8 space-y-5">
              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#111213]">
                  <FileText className="h-4 w-4 text-[#12805C]" aria-hidden="true" />
                  <span>{dict.pdpo.purposesLabel}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {dict.pdpo.purposesBody}
                </p>
              </section>

              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#111213]">
                  <Database className="h-4 w-4 text-[#12805C]" aria-hidden="true" />
                  <span>{dict.pdpo.transfereesLabel}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {dict.pdpo.transfereesBody}
                </p>
              </section>

              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#111213]">
                  {dict.pdpo.mandatoryVoluntaryLabel}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {dict.pdpo.mandatoryVoluntaryBody}
                </p>
              </section>

              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#111213]">
                  {locale === 'zh-HK'
                    ? '直接促銷選擇加入機制（PDPO 第 VIA 部）'
                    : 'Direct Marketing Opt-In & Opt-Out (PDPO Part VIA)'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {locale === 'zh-HK'
                    ? `直接促銷同意選項預設為未勾選，純屬自願。除非您明確勾選同意接收來自 ${brandName} 的 Batch 01 配額更新及生理遙測會籍資訊，否則我們不會向您發送促銷訊息。您可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 免費撤回同意或取消訂閱。`
                    : `Direct marketing consent is strictly optional and unchecked by default. We only send Batch 01 allocation updates and physiological telemetry membership offers from ${brandName} if you affirmatively opt in. You may withdraw consent or unsubscribe at no cost anytime via ${BRAND_CONFIG.privacyEmail}.`}
                </p>
              </section>

              <section className="rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#111213]">
                  <Lock className="h-4 w-4 text-[#12805C]" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK'
                      ? 'Cookie、工作階段遙測及資料保留'
                      : 'Cookies, Session Telemetry & Data Retention'}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {locale === 'zh-HK'
                    ? '我們使用必要的工作階段識別碼及語言偏好 Cookie 維持雙語體驗及漏斗統計，亦僅在設定相應環境憑證後啟用第三方分析像素。內部遙測報告（/telemetry）嚴格排除電郵、姓名及同意時間戳記等個人識別資料。個人資料僅保留至完成創始批次配額管理及依法所需之合理期間。'
                    : 'We use an essential session identifier and a language preference cookie to preserve bilingual routing and funnel telemetry. Third-party analytics scripts load only when configured. Our internal report (/telemetry) strictly excludes email addresses, names, and consent timestamps. Personal data is retained only as long as necessary for Batch 01 administration, refund settlement, and statutory recordkeeping.'}
                </p>
              </section>

              <section className="rounded-sm border border-[#12805C]/30 bg-[#12805C]/6 p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#111213]">
                  {dict.pdpo.accessRightsLabel}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F55]">
                  {dict.pdpo.accessRightsBody}
                </p>
                <p className="mt-3 font-mono-tabular text-xs text-[#50555B]">
                  {locale === 'zh-HK'
                    ? `資料保障查詢電郵：${BRAND_CONFIG.privacyEmail}`
                    : `Data Protection Contact: ${BRAND_CONFIG.privacyEmail}`}
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={tier} utm={initialUtm} />
    </div>
  );
}
