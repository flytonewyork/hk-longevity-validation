'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Database, FileText, Lock, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { getDictionary, resolveLocale } from '@/lib/i18n';
import type { Locale, TierId } from '@/lib/types';
import { buildHrefWithParams, extractUtmParams } from '@/lib/utm';
import { ComplianceFooter } from '@/components/ComplianceFooter';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

function PrivacyContent() {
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
        ? `私隱政策及收集個人資料聲明 — ${brandName}`
        : `Privacy Policy & PDPO PICS — ${brandName}`;
  }, [locale, brandName]);

  const homeHref = buildHrefWithParams('/', { lang: locale, tier, utm });
  const complianceHref = buildHrefWithParams('/compliance', { lang: locale, tier, utm });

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
              href={complianceHref}
              className="hidden text-xs font-medium text-[#4A5568] hover:text-[#141923] sm:inline-block"
            >
              {locale === 'zh-HK'
                ? '監管免責聲明與退款條款'
                : 'Regulatory & Refund Terms'}
            </Link>
          </div>

          <LanguageSwitcher
            locale={locale}
            pathname="/privacy"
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
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === 'zh-HK'
                  ? `香港《個人資料（私隱）條例》（第 486 章）• 版本 ${BRAND_CONFIG.pdpoPolicyVersion}`
                  : `Hong Kong PDPO (Cap. 486) • Policy ${BRAND_CONFIG.pdpoPolicyVersion}`}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#141923] sm:text-4xl">
              {locale === 'zh-HK'
                ? '私隱政策及收集個人資料聲明 (PICS)'
                : 'Privacy Policy & Personal Information Collection Statement (PICS)'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {locale === 'zh-HK'
                ? `${brandName} 致力按照香港法例第 486 章《個人資料（私隱）條例》（PDPO）的六項保障資料原則及第 VIA 部直接促銷規定，透明及安全地處理您的個人資料。`
                : `${brandName} handles personal data in accordance with the six Data Protection Principles and Part VIA direct marketing rules of the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486).`}
            </p>

            <div className="mt-8 space-y-6">
              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#141923]">
                  <FileText className="h-4 w-4 text-[#5A589C]" aria-hidden="true" />
                  <span>{dict.pdpo.purposesLabel}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {dict.pdpo.purposesBody}
                </p>
              </section>

              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#141923]">
                  <Database className="h-4 w-4 text-[#5A589C]" aria-hidden="true" />
                  <span>{dict.pdpo.transfereesLabel}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {dict.pdpo.transfereesBody}
                </p>
              </section>

              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#141923]">
                  {dict.pdpo.mandatoryVoluntaryLabel}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {dict.pdpo.mandatoryVoluntaryBody}
                </p>
              </section>

              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#141923]">
                  {locale === 'zh-HK'
                    ? '直接促銷選擇加入機制（PDPO 第 VIA 部）'
                    : 'Direct Marketing Opt-In & Opt-Out (PDPO Part VIA)'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {locale === 'zh-HK'
                    ? `直接促銷同意選項預設為未勾選，純屬自願。除非您明確勾選同意接收來自 ${brandName} 的先導體驗更新及主動健康管理會籍優惠資訊，否則我們不會向您發送促銷訊息。您可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 免費撤回同意或取消訂閱。`
                    : `Direct marketing consent is strictly optional and unchecked by default. We only send early-access cohort updates and preventative wellness membership offers from ${brandName} if you affirmatively opt in. You may withdraw consent or unsubscribe at no cost anytime via ${BRAND_CONFIG.privacyEmail}.`}
                </p>
              </section>

              <section className="rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#141923]">
                  <Lock className="h-4 w-4 text-[#5A589C]" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK'
                      ? 'Cookie、工作階段遙測及資料保留'
                      : 'Cookies, Session Telemetry & Data Retention'}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {locale === 'zh-HK'
                    ? '我們使用必要的工作階段識別碼及語言偏好 Cookie（vela_lang）維持雙語體驗及市場驗證漏斗統計，亦僅在設定相應環境憑證後啟用第三方分析像素。公開數據儀表板（/telemetry）嚴格排除電郵、姓名及同意時間戳記等個人識別資料。個人資料僅保留至完成創始驗證及依法所需之合理期間。'
                    : 'We use an essential session identifier and a language preference cookie (vela_lang) to preserve bilingual routing and funnel validation metrics. Third-party analytics scripts load only when configured. Our telemetry report (/telemetry) strictly excludes email addresses, names, and consent timestamps. Personal data is retained only as long as necessary for cohort validation, refund administration, and statutory recordkeeping.'}
                </p>
              </section>

              <section className="rounded-2xl border border-[#5A589C]/25 bg-[#5A589C]/6 p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#141923]">
                  {dict.pdpo.accessRightsLabel}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4756]">
                  {dict.pdpo.accessRightsBody}
                </p>
                <p className="mt-3 text-xs text-[#5A6578]">
                  {locale === 'zh-HK'
                    ? `資料保障查詢電郵：${BRAND_CONFIG.privacyEmail}`
                    : `Data Protection Contact: ${BRAND_CONFIG.privacyEmail}`}
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} />
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F3F5F8] text-sm text-[#4A5568]">
          Loading privacy statement…
        </div>
      }
    >
      <PrivacyContent />
    </Suspense>
  );
}
