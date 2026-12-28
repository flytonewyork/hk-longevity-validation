'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import {
  BIOMARKER_CATEGORIES,
  HK_BIOMARKERS,
  type BiomarkerCategoryId,
  type HkBiomarker,
  getBiomarkerBySlug,
  getCategoryById,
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
    return locale === 'zh-HK' ? '基礎計劃起涵蓋' : 'From Essential';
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
  return locale === 'zh-HK' ? '空腹血液 (香港 SI 單位)' : 'Fasting Blood (HK SI)';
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

  const initialMarker =
    getBiomarkerBySlug(initialMarkerSlug) ??
    (initialCategory !== 'all'
      ? HK_BIOMARKERS.find((b) => b.category === initialCategory)
      : undefined) ??
    HK_BIOMARKERS[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(initialMarker.slug);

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

  const filteredBiomarkers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HK_BIOMARKERS.filter((b) => {
      const matchesCat = activeCategory === 'all' || b.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        b.technicalName.toLowerCase().includes(q) ||
        b.nameZh.toLowerCase().includes(q) ||
        b.shortCode.toLowerCase().includes(q) ||
        b.plainExplainer.en.toLowerCase().includes(q) ||
        b.plainExplainer['zh-HK'].toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const selectedBiomarker: HkBiomarker = useMemo(() => {
    return (
      HK_BIOMARKERS.find((b) => b.slug === selectedSlug) ??
      filteredBiomarkers[0] ??
      HK_BIOMARKERS[0]
    );
  }, [selectedSlug, filteredBiomarkers]);

  const highlightedCategory: BiomarkerCategoryId = selectedBiomarker.category;
  const selectedCategoryInfo = getCategoryById(highlightedCategory);

  const handleSelectBiomarker = (marker: HkBiomarker) => {
    setSelectedSlug(marker.slug);
    if (typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
      const nextUrl = buildHrefWithParams('/biomarkers', {
        lang: locale,
        tier: initialTier,
        utm: initialUtm,
        extra: { marker: marker.slug },
      });
      window.history.replaceState({}, '', nextUrl);
    }
  };

  const handleSelectCategoryFromBodyOrPill = (cat: BiomarkerCategoryId | 'all') => {
    setActiveCategory(cat);
    if (cat !== 'all') {
      const firstInCat = HK_BIOMARKERS.find((b) => b.category === cat);
      if (firstInCat) {
        handleSelectBiomarker(firstInCat);
      }
    }
  };

  const homeHref = buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  });

  const reserveHref = `${buildHrefWithParams('/', {
    lang: locale,
    tier: selectedBiomarker.includedFromTier,
    utm: initialUtm,
  })}#reserve`;

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#1F1A17]">
      {/* Sticky Warm Header */}
      <header className="sticky top-0 z-30 border-b border-[#EFE4D8] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href={homeHref}
              className="flex items-center gap-2.5 text-base font-bold tracking-tight text-[#1F1A17]"
            >
              <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#FB923C]" />
              <span>{brandName}</span>
            </Link>
            <Link
              href={homeHref}
              className="hidden items-center gap-1 rounded-full border border-[#EAE0D5] bg-white px-3 py-1 text-xs font-semibold text-[#5C534C] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'zh-HK' ? '返回主頁' : 'Overview'}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher
              locale={locale}
              pathname="/biomarkers"
              tier={initialTier}
              utm={initialUtm}
              extraParams={{ marker: selectedBiomarker.slug }}
              labelEn={dict.nav.langSwitchEn}
              labelZh={dict.nav.langSwitchZh}
              variant="light"
              onLocaleChange={setLocale}
            />
            <Link
              href={reserveHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C]"
            >
              <span>{locale === 'zh-HK' ? 'HK$500 預留' : 'Reserve HK$500'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
        {/* Page Title + Search Bar */}
        <section className="flex flex-col justify-between gap-6 border-b border-[#EFE4D8] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF4EB] px-3.5 py-1 text-xs font-semibold text-[#C2410C]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === 'zh-HK'
                  ? '香港 SI 化驗單位 · 東亞族群參考區間'
                  : 'Hong Kong SI Units · East Asian Wellness Benchmarks'}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
              {locale === 'zh-HK'
                ? '香港完整生物標記目錄'
                : 'Every Biomarker We Track in Hong Kong.'}
            </h1>

            <p className="text-base leading-relaxed text-[#5C534C]">
              {locale === 'zh-HK'
                ? '點擊左側互動 3D 人體器官或右側列表中的任何項目，即時查看清晰易明的日常解釋、香港化驗所標準範圍與理想優化目標。'
                : 'Click any organ on the 3D body or any row in the table to see what each test actually measures in plain English—alongside Hong Kong SI lab ranges and optimal targets.'}
            </p>
          </div>

          {/* Search input */}
          <div className="w-full lg:w-80">
            <label htmlFor="biomarker-search" className="sr-only">
              {locale === 'zh-HK' ? '搜尋生物標記' : 'Search biomarkers'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8C80]"
                aria-hidden="true"
              />
              <input
                id="biomarker-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  locale === 'zh-HK'
                    ? '搜尋 ApoB、三酸甘油酯、維他命 D...'
                    : 'Search ApoB, Triglycerides, Vitamin D...'
                }
                className="w-full rounded-2xl border border-[#E5D8CA] bg-white py-3 pl-10 pr-10 text-sm text-[#1F1A17] placeholder:text-[#9A8C80] shadow-xs focus:border-[#EA580C] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#8C7F75] hover:bg-[#FFF1E8] hover:text-[#EA580C]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Category Filter Pills */}
        <section className="py-5" aria-label="Biomarker systems">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategoryFromBodyOrPill('all')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#EA580C] text-white shadow-xs'
                  : 'border border-[#E7DACD] bg-white text-[#5C534C] hover:border-[#EA580C]/50 hover:text-[#1F1A17]'
              }`}
            >
              <span>{locale === 'zh-HK' ? '全部系統' : 'All Systems'}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  activeCategory === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#FFF3E8] text-[#C2410C]'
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
                  onClick={() => handleSelectCategoryFromBodyOrPill(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#EA580C] text-white shadow-xs'
                      : 'border border-[#E7DACD] bg-white text-[#5C534C] hover:border-[#EA580C]/50 hover:text-[#1F1A17]'
                  }`}
                >
                  <span>{cat.label[locale]}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active ? 'bg-white/20 text-white' : 'bg-[#FFF3E8] text-[#C2410C]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 2-Column Interactive Layout: Left 3D Body + Detail Card | Right Scrollable Table */}
        <section className="mt-2 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Sticky 3D Human Body + Selected Biomarker Detail Panel */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-5">
            <HumanBody3D
              locale={locale}
              activeCategory={activeCategory}
              highlightedCategory={highlightedCategory}
              onSelectCategory={(cat) => handleSelectCategoryFromBodyOrPill(cat)}
            />

            {/* Selected Biomarker Detail Card */}
            <article
              data-testid="biomarker-detail-card"
              className="rounded-3xl border-2 border-[#EA580C]/30 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(234,88,12,0.2)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-semibold text-[#C2410C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                  {selectedCategoryInfo.label[locale]}
                </span>
                <span className="rounded-full border border-[#EADCD0] bg-[#FFFDF9] px-3 py-1 text-xs font-semibold text-[#5C534C]">
                  {tierBadgeLabel(selectedBiomarker.includedFromTier, locale)}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#1F1A17]">
                {locale === 'zh-HK'
                  ? selectedBiomarker.nameZh
                  : selectedBiomarker.technicalName}
              </h2>

              <p className="mt-1 text-xs font-semibold text-[#8C7F75]">
                {locale === 'zh-HK'
                  ? `${selectedBiomarker.technicalName} · ${sampleBadgeLabel(selectedBiomarker.sampleType, locale)}`
                  : `${selectedBiomarker.nameZh} · ${sampleBadgeLabel(selectedBiomarker.sampleType, locale)}`}
              </p>

              {/* Plain-English Explainer right underneath technical name */}
              <p className="mt-3 text-base leading-relaxed text-[#3D3530]">
                {selectedBiomarker.plainExplainer[locale]}
              </p>

              {/* HK Standard vs Optimal Ranges */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#EFE4D8] bg-[#FAF5EE] p-3.5">
                  <p className="text-xs font-semibold text-[#7A6F67]">
                    {locale === 'zh-HK' ? '香港一般化驗參考' : 'HK Standard Lab Range'}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#1F1A17]">
                    {selectedBiomarker.hkStandardRange}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FDBA74] bg-[#FFF4EB] p-3.5">
                  <p className="text-xs font-semibold text-[#C2410C]">
                    {locale === 'zh-HK' ? '香港理想健康區間' : 'HK Optimal Target'}
                  </p>
                  <p className="mt-1 text-base font-extrabold text-[#EA580C]">
                    {selectedBiomarker.hkOptimalRange}
                  </p>
                </div>
              </div>

              {/* Hong Kong Demographic Context */}
              <div className="mt-4 rounded-2xl border border-[#F2E5D8] bg-[#FFFDF9] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                  {locale === 'zh-HK'
                    ? '香港及東亞族群解讀重點'
                    : 'Why It Matters in Hong Kong'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4E4640]">
                  {selectedBiomarker.hkDemographicNote[locale]}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#7A6F67]">
                  {locale === 'zh-HK'
                    ? '包含於香港合作化驗中心標準流程'
                    : 'Tested at HK partner clinics & labs'}
                </span>
                <Link
                  href={reserveHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
                >
                  <span>
                    {locale === 'zh-HK' ? 'HK$500 預留測試名額' : 'Include in My Baseline'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* RIGHT: Scrollable Superpower-Style Biomarker Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#EBDED2] bg-white shadow-[0_18px_48px_-28px_rgba(31,26,23,0.12)]">
              {/* Table Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE4D8] bg-[#FFF8F2] px-6 py-4">
                <div>
                  <h2 className="text-base font-bold text-[#1F1A17]">
                    {activeCategory === 'all'
                      ? locale === 'zh-HK'
                        ? '全部精選生物標記（可點擊查看詳情）'
                        : 'Core Hong Kong Biomarker Panel (Click any row)'
                      : getCategoryById(activeCategory).label[locale]}
                  </h2>
                  <p className="text-xs text-[#6B5F57]">
                    {locale === 'zh-HK'
                      ? `顯示 ${filteredBiomarkers.length} 項代表性核心指標（完整計劃共涵蓋 70–120+ 項生物標記）`
                      : `Showing ${filteredBiomarkers.length} flagship markers (full panels span 70–120+ markers)`}
                  </p>
                </div>
                <span className="rounded-full border border-[#FED7AA] bg-white px-3 py-1 text-xs font-semibold text-[#C2410C]">
                  {locale === 'zh-HK' ? '香港 SI 單位' : 'HK SI Units'}
                </span>
              </div>

              {/* Column Labels (Desktop) */}
              <div className="hidden grid-cols-12 gap-4 border-b border-[#F2E9E0] bg-[#FFFDF9] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#8C7F75] sm:grid">
                <div className="col-span-7">
                  {locale === 'zh-HK'
                    ? '測試名稱與白話解釋'
                    : 'Biomarker & Plain-English Meaning'}
                </div>
                <div className="col-span-2 text-right">
                  {locale === 'zh-HK' ? '標準範圍' : 'HK Lab'}
                </div>
                <div className="col-span-3 text-right">
                  {locale === 'zh-HK' ? '理想目標' : 'HK Optimal'}
                </div>
              </div>

              {/* Scrollable Rows */}
              <div
                className="max-h-[780px] divide-y divide-[#F3EAE0] overflow-y-auto"
                data-testid="biomarker-table-list"
              >
                {filteredBiomarkers.length === 0 ? (
                  <div className="px-6 py-14 text-center">
                    <p className="text-base font-semibold text-[#1F1A17]">
                      {locale === 'zh-HK'
                        ? '找不到相符的生物標記'
                        : 'No matching biomarkers found'}
                    </p>
                    <p className="mt-1 text-sm text-[#6B5F57]">
                      {locale === 'zh-HK'
                        ? '試試搜尋 ApoB、HbA1c、三酸甘油酯或維他命 D。'
                        : 'Try searching ApoB, Triglycerides, HbA1c, Vitamin D, or DEXA.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('all');
                      }}
                      className="mt-4 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white"
                    >
                      {locale === 'zh-HK' ? '顯示全部標記' : 'Show All Biomarkers'}
                    </button>
                  </div>
                ) : (
                  filteredBiomarkers.map((marker) => {
                    const isSelected = marker.slug === selectedBiomarker.slug;
                    const cat = getCategoryById(marker.category);

                    return (
                      <button
                        key={marker.slug}
                        type="button"
                        onClick={() => handleSelectBiomarker(marker)}
                        data-testid={`biomarker-row-${marker.slug}`}
                        aria-pressed={isSelected}
                        className={`block w-full px-6 py-4 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#FFF3E8] ring-1 ring-inset ring-[#EA580C]/40'
                            : 'bg-white hover:bg-[#FFFBF7]'
                        }`}
                      >
                        <div className="grid items-start gap-3 sm:grid-cols-12 sm:gap-4">
                          {/* Name + Plain English explainer directly underneath */}
                          <div className="sm:col-span-7">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-base font-bold text-[#1F1A17]">
                                {locale === 'zh-HK' ? marker.nameZh : marker.technicalName}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                                  isSelected
                                    ? 'bg-[#EA580C] text-white'
                                    : 'bg-[#F7EFE7] text-[#6B5F57]'
                                }`}
                              >
                                {cat.shortLabel[locale]}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-[#5C534C]">
                              {marker.plainExplainer[locale]}
                            </p>
                          </div>

                          {/* HK Standard Lab Range */}
                          <div className="flex items-center justify-between sm:col-span-2 sm:block sm:text-right">
                            <span className="text-xs font-medium text-[#8C7F75] sm:hidden">
                              {locale === 'zh-HK' ? '香港標準' : 'HK Lab'}
                            </span>
                            <span className="text-sm font-medium text-[#5C534C]">
                              {marker.hkStandardRange}
                            </span>
                          </div>

                          {/* HK Optimal Range */}
                          <div className="flex items-center justify-between sm:col-span-3 sm:block sm:text-right">
                            <span className="text-xs font-medium text-[#C2410C] sm:hidden">
                              {locale === 'zh-HK' ? '理想目標' : 'HK Optimal'}
                            </span>
                            <span className="inline-block rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-bold text-[#C2410C]">
                              {marker.hkOptimalRange}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Bottom Callout Note */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#F2DFD0] bg-gradient-to-r from-[#FFF5EC] to-[#FFFBF7] p-6 sm:flex-row sm:items-center">
              <div className="max-w-lg">
                <p className="text-base font-bold text-[#1F1A17]">
                  {locale === 'zh-HK'
                    ? '想一次過建立您的 2027 香港個人健康基準？'
                    : 'Ready to establish your Hong Kong baseline?'}
                </p>
                <p className="mt-1 text-sm text-[#5C534C]">
                  {locale === 'zh-HK'
                    ? '創始會員 HK$500 預留訂金可於啟動前 7 個工作天內全額退還，絕不自動扣除餘額。'
                    : 'Reserve Founding Cohort access with a HK$500 deposit—100% refundable within 7 business days before activation.'}
                </p>
              </div>
              <Link
                href={reserveHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C]"
              >
                <span>{locale === 'zh-HK' ? '前往 HK$500 預留' : 'Reserve HK$500'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={initialTier} utm={initialUtm} />
    </div>
  );
}
