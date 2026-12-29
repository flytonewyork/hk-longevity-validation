'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { HK_KNOWLEDGE_GUIDES, type KnowledgeGuide } from '@/data/hkKnowledgeBase';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface KnowledgeBaseClientProps {
  initialLocale: Locale;
  initialTier: TierId;
  initialUtm: UtmParams;
  initialGuideSlug?: string;
}

export function KnowledgeBaseClient({
  initialLocale,
  initialTier,
  initialUtm,
  initialGuideSlug,
}: KnowledgeBaseClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [activeSlug, setActiveSlug] = useState<string>(
    HK_KNOWLEDGE_GUIDES.some((g) => g.slug === initialGuideSlug)
      ? (initialGuideSlug as string)
      : HK_KNOWLEDGE_GUIDES[0].slug
  );

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;

  const activeGuide: KnowledgeGuide =
    HK_KNOWLEDGE_GUIDES.find((g) => g.slug === activeSlug) ?? HK_KNOWLEDGE_GUIDES[0];

  const homeHref = buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  });

  const biomarkersHref = buildHrefWithParams('/biomarkers', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  });

  const linkedAtlasHref = buildHrefWithParams('/biomarkers', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
    extra: {
      category: activeGuide.linkedSystem,
      marker: activeGuide.linkedMarkerSlug,
    },
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#161922]">
      {/* Calm Editorial Header (Zero-Wrap Across All Breakpoints) */}
      <header className="sticky top-0 z-30 border-b border-[#DDE2EA] bg-[#F5F6F8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3.5">
            <Link
              href={homeHref}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight text-[#161922]"
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-tr from-[#5A589C] to-[#BD6A7D]" />
              <span>{brandName}</span>
            </Link>
            <Link
              href={homeHref}
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDE2EA] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922] md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'zh-HK' ? '返回主頁' : 'Overview'}</span>
            </Link>
            <Link
              href={biomarkersHref}
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDE2EA] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922] md:inline-flex"
            >
              <span>{locale === 'zh-HK' ? '檢測方案與 3D 圖譜' : 'Protocols & 3D Atlas'}</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher
              locale={locale}
              pathname="/learn"
              tier={initialTier}
              utm={initialUtm}
              extraParams={{ guide: activeGuide.slug }}
              labelEn={dict.nav.langSwitchEn}
              labelZh={dict.nav.langSwitchZh}
              variant="light"
              onLocaleChange={setLocale}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
        {/* Editorial Hero */}
        <section className="max-w-3xl space-y-3 border-b border-[#DDE2EA] pb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#5A589C]/20 bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
            <BookOpen className="h-3.5 w-3.5 text-[#BD6A7D]" aria-hidden="true" />
            {locale === 'zh-HK'
              ? '平衡健康教育知識庫 · 優點與限制並列'
              : 'Balanced Health-Education Knowledge Base · Pros & Limitations'}
          </span>

          <h1 className="font-editorial text-4xl leading-[1.08] tracking-[-0.02em] text-[#161922] sm:text-5xl">
            {locale === 'zh-HK'
              ? '香港預防指標與評估利弊指南'
              : 'Evidence vs. hype in Hong Kong health testing.'}
          </h1>

          <p className="text-sm leading-relaxed text-[#525B6D] sm:text-base">
            {locale === 'zh-HK'
              ? '五篇客觀平衡的香港健康教育專題：每篇同時詳列實際參考價值、假陽性風險與適用盲點，協助你在與專業醫療人員商討前掌握清晰背景。純屬一般資訊參考，不構成個人醫療建議。'
              : 'Five balanced, Hong Kong-specific educational guides. Every topic weighs both practical signal and real-world limitations, false positives, and blind spots—so you can separate evidence from noise before speaking with your own registered healthcare provider.'}
          </p>
        </section>

        {/* 2-Column Editorial Knowledge Base Layout */}
        <section className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Topic Selector Rail */}
          <aside className="space-y-2.5 lg:sticky lg:top-20 lg:col-span-4" aria-label="Educational guides">
            {HK_KNOWLEDGE_GUIDES.map((guide, index) => {
              const isActive = guide.slug === activeGuide.slug;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setActiveSlug(guide.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-[#5A589C] bg-[#161922] text-white shadow-[0_18px_40px_-24px_rgba(22,25,34,0.45)]'
                      : 'border-[#DCE2EC] bg-white text-[#161922] hover:border-[#5A589C]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className={isActive ? 'text-[#E4A1B0]' : 'text-[#5A589C]'}>
                      0{index + 1} · {guide.tag[locale]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-normal ${
                        isActive ? 'text-[#A2ADC2]' : 'text-[#788296]'
                      }`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {guide.readMinutes} {locale === 'zh-HK' ? '分鐘' : 'min'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug">{guide.title[locale]}</p>
                </button>
              );
            })}
          </aside>

          {/* RIGHT: Active Balanced Evidence Article */}
          <article className="space-y-6 rounded-3xl border border-[#DCE2EC] bg-white p-6 shadow-[0_22px_55px_-30px_rgba(22,25,34,0.16)] sm:p-8 lg:col-span-8">
            <div className="space-y-3 border-b border-[#EBEEF4] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F3F8] px-3 py-1 text-xs font-semibold text-[#5A589C]">
                  {activeGuide.tag[locale]}
                </span>
                <Link
                  href={linkedAtlasHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D5DCE8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#161922] transition-colors hover:border-[#5A589C] hover:text-[#5A589C]"
                >
                  <span>
                    {locale === 'zh-HK' ? '於 3D 解剖圖檢視對應系統' : 'Inspect system on 3D Atlas'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <h2 className="font-editorial text-3xl leading-[1.15] tracking-[-0.02em] text-[#161922] sm:text-4xl">
                {activeGuide.title[locale]}
              </h2>

              <p className="text-sm leading-relaxed text-[#4C5567] sm:text-base">
                {activeGuide.summary[locale]}
              </p>

              <div className="rounded-2xl border border-[#E3E8F2] bg-[#F7F8FC] px-4 py-3 text-xs leading-relaxed text-[#4C5567]">
                <span className="font-semibold text-[#5A589C]">
                  {locale === 'zh-HK' ? '香港本地脈絡：' : 'Hong Kong Context: '}
                </span>
                {activeGuide.hkContextNote[locale]}
              </div>
            </div>

            {/* Balanced Two-Column Pros vs. Limitations Grid */}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE6E0] bg-[#F6FAF8] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#2B6652]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK' ? '實際參考價值與優點' : 'What It Reveals (Strengths)'}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#2C3643] sm:text-sm">
                  {activeGuide.whatItReveals[locale].map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B6652]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#EEDCE1] bg-[#FDF8F9] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#9E455B]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'zh-HK'
                      ? '限制、假陽性與潛在代價'
                      : 'Limitations, False Positives & Risks'}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#2C3643] sm:text-sm">
                  {activeGuide.limitationsAndRisks[locale].map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BD6A7D]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Balanced Takeaway */}
            <div className="rounded-2xl border border-[#232836] bg-[#131720] p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E4A1B0]">
                {locale === 'zh-HK' ? '平衡重點總結' : 'Balanced Takeaway'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#E7ECF5]">
                {activeGuide.balancedTakeaway[locale]}
              </p>
            </div>

            {/* Neutral Questions to Bring to One's Own Healthcare Provider */}
            <div className="rounded-2xl border border-[#E2E7F1] bg-[#F8F9FC] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#5A589C]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === 'zh-HK'
                    ? '下次評估前可與你的註冊醫療專業人員探討的問題'
                    : 'Practical Questions to Discuss With Your Own Provider'}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4C5567] sm:text-sm">
                {activeGuide.questionsForDoctor[locale].map((q) => (
                  <li key={q} className="flex gap-2">
                    <span className="font-semibold text-[#5A589C]">→</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mandatory Educational Balance Notice */}
            <p
              data-disclaimer="umao"
              className="border-t border-[#EDF0F6] pt-4 text-xs leading-relaxed text-[#788296]"
            >
              {locale === 'zh-HK'
                ? '只供一般健康管理及資訊參考，並不構成醫療診斷、建議或治療。任何個人檢查或跟進決定，請諮詢你的香港註冊醫療專業人員。'
                : 'For general wellness and informational purposes only; not a substitute for professional medical diagnosis, advice, or treatment. Always discuss individual testing decisions with your own qualified healthcare practitioner.'}
            </p>
          </article>
        </section>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={initialTier} utm={initialUtm} />
    </div>
  );
}
