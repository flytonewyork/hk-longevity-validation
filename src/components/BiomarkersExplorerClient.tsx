'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Minus, Plus, Search, X } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import {
  BIOMARKER_CATEGORIES,
  HK_BIOMARKERS,
  type BiomarkerCategoryId,
  type HkBiomarker,
  getBiomarkerBySlug,
} from '@/data/hkBiomarkers';
import { trackPageView } from '@/lib/analytics';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';
import { ComplianceFooter } from './ComplianceFooter';
import { HumanBody3D } from './HumanBody3D';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface BiomarkersExplorerClientProps {
  initialLocale: Locale;
  initialTier: TierId;
  initialUtm: UtmParams;
  initialMarkerSlug?: string;
  initialCategory?: BiomarkerCategoryId | 'all';
}

function tierBadgeLabel(tier: TierId, locale: Locale): string {
  if (tier === 'essential') {
    return locale === 'zh-HK' ? '基礎計劃起涵蓋' : 'From Foundation';
  }
  if (tier === 'core') {
    return locale === 'zh-HK' ? '核心長壽起涵蓋' : 'From Core Longevity';
  }
  return locale === 'zh-HK' ? '尊尚計劃涵蓋' : 'Executive Plan';
}

function sampleBadgeLabel(sampleType: HkBiomarker['sampleType'], locale: Locale): string {
  if (sampleType === 'dexa') {
    return locale === 'zh-HK' ? 'DEXA 掃描' : 'DEXA Scan';
  }
  if (sampleType === 'cardio') {
    return locale === 'zh-HK' ? '體能實測' : 'Cardio Lab';
  }
  return locale === 'zh-HK' ? '空腹血液 (香港 SI)' : 'Fasting Blood (HK SI)';
}

export function BiomarkersExplorerClient({
  initialLocale,
  initialTier,
  initialUtm,
  initialMarkerSlug,
  initialCategory = 'all',
}: BiomarkersExplorerClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [activeCategory, setActiveCategory] = useState<BiomarkerCategoryId | 'all'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');

  const initialMarker = getBiomarkerBySlug(initialMarkerSlug);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    initialMarker?.slug ?? 'apob'
  );
  const [highlightedCategory, setHighlightedCategory] = useState<BiomarkerCategoryId | null>(
    initialCategory !== 'all'
      ? initialCategory
      : initialMarker?.category ?? null
  );

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;

  useEffect(() => {
    trackPageView({ locale, pagePath: '/biomarkers', tierId: initialTier, utm: initialUtm });
  }, [locale, initialTier, initialUtm]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: HK_BIOMARKERS.length };
    BIOMARKER_CATEGORIES.forEach((cat) => {
      counts[cat.id] = HK_BIOMARKERS.filter((b) => b.category === cat.id).length;
    });
    return counts;
  }, []);

  // Group biomarkers by physiological system (Superpower-style stacked system sections)
  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const visibleCategories =
      activeCategory === 'all'
        ? BIOMARKER_CATEGORIES
        : BIOMARKER_CATEGORIES.filter((c) => c.id === activeCategory);

    return visibleCategories
      .map((category) => {
        const items = HK_BIOMARKERS.filter((b) => {
          if (b.category !== category.id) return false;
          if (!q) return true;
          return (
            b.technicalName.toLowerCase().includes(q) ||
            b.nameZh.toLowerCase().includes(q) ||
            b.shortCode.toLowerCase().includes(q) ||
            b.plainExplainer.en.toLowerCase().includes(q) ||
            b.plainExplainer['zh-HK'].toLowerCase().includes(q)
          );
        });
        return { category, items };
      })
      .filter((section) => section.items.length > 0);
  }, [activeCategory, searchQuery]);

  const totalVisible = useMemo(
    () => groupedSections.reduce((sum, s) => sum + s.items.length, 0),
    [groupedSections]
  );

  const handleToggleBiomarker = (marker: HkBiomarker) => {
    const nextSlug = expandedSlug === marker.slug ? null : marker.slug;
    setExpandedSlug(nextSlug);
    setHighlightedCategory(marker.category);

    if (typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
      const nextUrl = buildHrefWithParams('/biomarkers', {
        lang: locale,
        tier: initialTier,
        utm: initialUtm,
        extra: nextSlug ? { marker: nextSlug } : undefined,
      });
      window.history.replaceState({}, '', nextUrl);
    }
  };

  const handleSelectSystemFilter = (cat: BiomarkerCategoryId | 'all') => {
    setActiveCategory(cat);
    if (cat === 'all') {
      setHighlightedCategory(null);
      return;
    }
    setHighlightedCategory(cat);
    const firstInCat = HK_BIOMARKERS.find((b) => b.category === cat);
    if (firstInCat) {
      setExpandedSlug(firstInCat.slug);
    }
  };

  const homeHref = buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  });

  const reserveHref = `${buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  })}#reserve`;

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#161922]">
      {/* Lavender-Slate Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#DDE2EA] bg-[#F5F6F8]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href={homeHref}
              className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#161922]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#5A589C] to-[#BD6A7D]" />
              <span>{brandName}</span>
            </Link>
            <Link
              href={homeHref}
              className="hidden items-center gap-1 rounded-full border border-[#DDE2EA] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'zh-HK' ? '返回主頁' : 'Overview'}
            </Link>
            <Link
              href={buildHrefWithParams('/learn', {
                lang: locale,
                tier: initialTier,
                utm: initialUtm,
              })}
              className="hidden items-center gap-1 rounded-full border border-[#DDE2EA] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922] sm:inline-flex"
            >
              {locale === 'zh-HK' ? '循證知識庫' : 'Knowledge Base'}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher
              locale={locale}
              pathname="/biomarkers"
              tier={initialTier}
              utm={initialUtm}
              extraParams={expandedSlug ? { marker: expandedSlug } : undefined}
              labelEn={dict.nav.langSwitchEn}
              labelZh={dict.nav.langSwitchZh}
              variant="light"
              onLocaleChange={setLocale}
            />
            <Link
              href={reserveHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#161922] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5A589C]"
            >
              <span>{locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
        {/* Clean Header + Search */}
        <section className="flex flex-col justify-between gap-6 border-b border-[#DDE2EA] pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5A589C]/20 bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BD6A7D]" />
              {locale === 'zh-HK'
                ? '香港 SI 單位 · 按生理系統瀏覽'
                : 'Hong Kong SI Units · By Physiological System'}
            </span>

            <h1 className="font-editorial text-4xl leading-[1.08] tracking-[-0.02em] text-[#161922] sm:text-5xl">
              {locale === 'zh-HK' ? '香港檢測生物標記總覽' : 'What we test in Hong Kong.'}
            </h1>

            <p className="text-sm leading-relaxed text-[#525B6D] sm:text-base">
              {locale === 'zh-HK'
                ? '選擇上方生理系統即時於 3D 解剖模型高亮顯示，點擊任何標記展開香港 SI 單位區間與東亞族群解讀。'
                : 'Select any system below to illuminate its real anatomy on the 3D model, and expand any biomarker inline for Hong Kong SI ranges and demographic context.'}
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="biomarker-search" className="sr-only">
              {locale === 'zh-HK' ? '搜尋生物標記' : 'Search biomarkers'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#788296]"
                aria-hidden="true"
              />
              <input
                id="biomarker-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  locale === 'zh-HK' ? '搜尋 ApoB、三酸甘油酯…' : 'Search biomarkers...'
                }
                className="w-full rounded-full border border-[#D5DCE8] bg-white py-2.5 pl-10 pr-9 text-sm text-[#161922] placeholder:text-[#8A94A8] focus:border-[#5A589C] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#788296] hover:bg-[#ECEFF5] hover:text-[#161922]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* System Filter Pills (synced directly to the 3D anatomical model) */}
        <section className="py-5" aria-label="Physiological systems">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectSystemFilter('all')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#5A589C] text-white shadow-xs'
                  : 'border border-[#D5DCE8] bg-white text-[#525B6D] hover:border-[#5A589C]/50 hover:text-[#161922]'
              }`}
            >
              <span>{locale === 'zh-HK' ? '全部系統' : 'All Systems'}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  activeCategory === 'all' ? 'text-white/80' : 'text-[#788296]'
                }`}
              >
                {categoryCounts.all}
              </span>
            </button>

            {BIOMARKER_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectSystemFilter(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#5A589C] text-white shadow-xs'
                      : 'border border-[#D5DCE8] bg-white text-[#525B6D] hover:border-[#5A589C]/50 hover:text-[#161922]'
                  }`}
                >
                  <span>{cat.label[locale]}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      active ? 'text-white/80' : 'text-[#788296]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Clean 2-Column Layout: Sticky 3D Anatomy (Left) + Superpower System Accordion (Right) */}
        <section className="mt-2 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Sticky Real 3D Medical Anatomy + Balanced Knowledge Base Bridge */}
          <div className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
            <HumanBody3D
              locale={locale}
              activeCategory={activeCategory}
              highlightedCategory={highlightedCategory}
              onSelectCategory={(cat) => handleSelectSystemFilter(cat)}
            />

            <Link
              href={buildHrefWithParams('/learn', {
                lang: locale,
                tier: initialTier,
                utm: initialUtm,
                extra: {
                  guide:
                    activeCategory === 'heart'
                      ? 'apob-and-lpa-vs-ldl'
                      : activeCategory === 'fitness'
                        ? 'body-composition-beyond-bmi'
                        : activeCategory === 'liver'
                          ? 'whole-body-mri-honest-math'
                          : 'hk-annual-checkup-gaps',
                },
              })}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#DCE2EC] bg-white px-4 py-3.5 text-left shadow-xs transition-colors hover:border-[#5A589C]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#5A589C]">
                  {locale === 'zh-HK' ? '平衡循證知識庫' : 'Balanced Evidence Guide'}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#161922]">
                  {locale === 'zh-HK'
                    ? '閱讀香港檢查優點、限制與假陽性解析'
                    : 'Read pros, limitations & false-positive trade-offs'}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#5A589C] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* RIGHT: Clean Superpower-Style Grouped System Accordion */}
          <div className="space-y-6 lg:col-span-7" data-testid="biomarker-table-list">
            {totalVisible === 0 ? (
              <div className="rounded-3xl border border-[#DCE2EC] bg-white px-6 py-14 text-center">
                <p className="text-sm font-semibold text-[#161922]">
                  {locale === 'zh-HK'
                    ? '找不到相符的生物標記'
                    : 'No matching biomarkers found'}
                </p>
                <p className="mt-1 text-xs text-[#788296]">
                  {locale === 'zh-HK'
                    ? '試試搜尋 ApoB、HbA1c、三酸甘油酯或維他命 D。'
                    : 'Try searching ApoB, Triglycerides, HbA1c, Vitamin D, or DEXA.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleSelectSystemFilter('all');
                  }}
                  className="mt-4 rounded-full bg-[#5A589C] px-4 py-2 text-xs font-semibold text-white"
                >
                  {locale === 'zh-HK' ? '顯示全部標記' : 'Show All Biomarkers'}
                </button>
              </div>
            ) : (
              groupedSections.map(({ category, items }) => (
                <section
                  key={category.id}
                  aria-labelledby={`sys-${category.id}`}
                  className="overflow-hidden rounded-3xl border border-[#DCE2EC] bg-white shadow-[0_14px_40px_-28px_rgba(22,25,34,0.12)]"
                >
                  {/* System Section Header */}
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#EDF0F6] bg-[#F8F9FC] px-6 py-4">
                    <div>
                      <h2
                        id={`sys-${category.id}`}
                        className="text-base font-semibold tracking-tight text-[#161922]"
                      >
                        {category.label[locale]}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#646F82]">{category.summary[locale]}</p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[#5A589C] tabular-nums">
                      {items.length} {locale === 'zh-HK' ? '項' : 'markers'}
                    </span>
                  </div>

                  {/* Superpower-style Inline Accordion Rows */}
                  <div className="divide-y divide-[#EDF0F6]">
                    {items.map((marker) => {
                      const isOpen = expandedSlug === marker.slug;
                      const markerReserveHref = `${buildHrefWithParams('/', {
                        lang: locale,
                        tier: marker.includedFromTier,
                        utm: initialUtm,
                      })}#reserve`;

                      return (
                        <div
                          key={marker.slug}
                          className={isOpen ? 'bg-[#F8F9FD]' : 'bg-white'}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleBiomarker(marker)}
                            data-testid={`biomarker-row-${marker.slug}`}
                            aria-expanded={isOpen}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F8F9FD]"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-[#161922]">
                                {locale === 'zh-HK' ? marker.nameZh : marker.technicalName}
                              </p>
                              <p className="mt-0.5 text-xs leading-relaxed text-[#525B6D]">
                                {marker.plainExplainer[locale]}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-3">
                              <span className="hidden rounded-full bg-[#5A589C]/10 px-2.5 py-0.5 text-xs font-semibold text-[#5A589C] tabular-nums sm:inline-block">
                                {marker.hkOptimalRange}
                              </span>
                              <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                                  isOpen
                                    ? 'border-[#5A589C] bg-[#5A589C] text-white'
                                    : 'border-[#D5DCE8] bg-white text-[#525B6D]'
                                }`}
                                aria-hidden="true"
                              >
                                {isOpen ? (
                                  <Minus className="h-3.5 w-3.5" />
                                ) : (
                                  <Plus className="h-3.5 w-3.5" />
                                )}
                              </span>
                            </div>
                          </button>

                          {/* Inline Expanded Detail Drawer (No Competing Side Card!) */}
                          {isOpen && (
                            <div
                              data-testid="biomarker-detail-card"
                              className="border-t border-[#E6EAF3] bg-[#F8F9FD] px-6 pb-5 pt-4"
                            >
                              <div className="grid gap-3 sm:grid-cols-2 tabular-nums">
                                <div className="rounded-2xl border border-[#E2E7F0] bg-white px-4 py-3">
                                  <p className="text-[11px] font-medium text-[#788296]">
                                    {locale === 'zh-HK' ? '香港化驗標準範圍' : 'HK Standard Lab Range'}
                                  </p>
                                  <p className="mt-0.5 text-sm font-semibold text-[#161922]">
                                    {marker.hkStandardRange}
                                  </p>
                                </div>
                                <div className="rounded-2xl border border-[#5A589C]/25 bg-white px-4 py-3">
                                  <p className="text-[11px] font-medium text-[#5A589C]">
                                    {locale === 'zh-HK' ? '香港理想健康區間' : 'HK Optimal Target'}
                                  </p>
                                  <p className="mt-0.5 text-sm font-semibold text-[#3C3A73]">
                                    {marker.hkOptimalRange}
                                  </p>
                                </div>
                              </div>

                              <p className="mt-3.5 text-xs leading-relaxed text-[#434B5C]">
                                <span className="font-semibold text-[#161922]">
                                  {locale === 'zh-HK' ? '香港族群解讀：' : 'Hong Kong Context: '}
                                </span>
                                {marker.hkDemographicNote[locale]}
                              </p>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EAF3] pt-3">
                                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#646F82]">
                                  <span className="rounded-full border border-[#DDE2EA] bg-white px-2.5 py-0.5 font-medium text-[#161922]">
                                    {tierBadgeLabel(marker.includedFromTier, locale)}
                                  </span>
                                  <span>{sampleBadgeLabel(marker.sampleType, locale)}</span>
                                </div>

                                <Link
                                  href={markerReserveHref}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A589C] hover:text-[#161922]"
                                >
                                  <span>
                                    {locale === 'zh-HK'
                                      ? 'HK$500 預留基準測試'
                                      : 'Include in My Baseline'}
                                  </span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))
            )}

            {/* Calm Bottom Conversion Bar */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#DCE2EC] bg-white p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold text-[#161922]">
                  {locale === 'zh-HK'
                    ? '建立您的 2027 香港個人健康基準'
                    : 'Ready to establish your Hong Kong baseline?'}
                </p>
                <p className="mt-1 text-xs text-[#525B6D]">
                  {locale === 'zh-HK'
                    ? 'HK$500 預留訂金可於啟動前 7 個工作天內全額退還，絕不自動扣除餘額。'
                    : 'HK$500 refundable deposit · 100% refund within 7 business days before activation.'}
                </p>
              </div>
              <Link
                href={reserveHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#161922] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5A589C]"
              >
                <span>{locale === 'zh-HK' ? '前往 HK$500 預留' : 'Reserve HK$500'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={initialTier} utm={initialUtm} />
    </div>
  );
}
