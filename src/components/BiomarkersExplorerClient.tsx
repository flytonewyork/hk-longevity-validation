'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#181A1F]">
      {/* Restrained Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5DE] bg-[#FAF9F6]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href={homeHref}
              className="flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-[#181A1F]"
            >
              <span className="h-2 w-2 rounded-full bg-[#181A1F]" />
              <span>{brandName}</span>
            </Link>
            <Link
              href={homeHref}
              className="hidden items-center gap-1 text-sm font-medium text-[#525660] transition-colors hover:text-[#181A1F] sm:inline-flex"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-[#181A1F] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2C3038]"
            >
              <span>{locale === 'zh-HK' ? '預留名額' : 'Reserve'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {/* Page Header + Search */}
        <section className="flex flex-col justify-between gap-6 border-b border-[#E7E5DE] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#767A84]">
              {locale === 'zh-HK'
                ? '香港 SI 化驗單位 · 東亞族群理想區間'
                : 'Hong Kong SI Units · East Asian Wellness Benchmarks'}
            </p>

            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#181A1F] sm:text-5xl">
              {locale === 'zh-HK'
                ? '香港完整生物標記目錄'
                : 'Every biomarker we track in Hong Kong.'}
            </h1>

            <p className="text-base leading-relaxed text-[#525660]">
              {locale === 'zh-HK'
                ? '點擊左側互動 3D 人體器官或右側列表中的任何項目，查看清晰白話解釋、香港化驗所標準範圍及理想優化目標。'
                : 'Select any organ on the 3D body or any row in the table to read a plain-English explanation alongside Hong Kong SI lab ranges and optimal targets.'}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="biomarker-search" className="sr-only">
              {locale === 'zh-HK' ? '搜尋生物標記' : 'Search biomarkers'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8F99]"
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
                className="w-full rounded-xl border border-[#DCD9D0] bg-white py-2.5 pl-10 pr-10 text-sm text-[#181A1F] placeholder:text-[#969AA3] focus:border-[#181A1F] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#767A84] hover:bg-[#F3F2EE] hover:text-[#181A1F]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* System Filter Bar */}
        <section className="py-5" aria-label="Biomarker systems">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategoryFromBodyOrPill('all')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#181A1F] text-white'
                  : 'border border-[#E2E0D8] bg-white text-[#525660] hover:border-[#181A1F]/40 hover:text-[#181A1F]'
              }`}
            >
              <span>{locale === 'zh-HK' ? '全部系統' : 'All Systems'}</span>
              <span
                className={`text-xs tabular-nums ${
                  activeCategory === 'all' ? 'text-white/75' : 'text-[#8A8F99]'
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
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#181A1F] text-white'
                      : 'border border-[#E2E0D8] bg-white text-[#525660] hover:border-[#181A1F]/40 hover:text-[#181A1F]'
                  }`}
                >
                  <span>{cat.label[locale]}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      active ? 'text-white/75' : 'text-[#8A8F99]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2-Column Interactive Layout */}
        <section className="mt-2 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Sticky 3D Body + Selected Biomarker Deep-Dive */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-5">
            <HumanBody3D
              locale={locale}
              activeCategory={activeCategory}
              highlightedCategory={highlightedCategory}
              onSelectCategory={(cat) => handleSelectCategoryFromBodyOrPill(cat)}
            />

            <article
              data-testid="biomarker-detail-card"
              className="rounded-2xl border border-[#E5E3DC] bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#24614A]">
                  {selectedCategoryInfo.label[locale]}
                </span>
                <span className="rounded-full border border-[#E5E3DC] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-[#525660]">
                  {tierBadgeLabel(selectedBiomarker.includedFromTier, locale)}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#181A1F]">
                {locale === 'zh-HK'
                  ? selectedBiomarker.nameZh
                  : selectedBiomarker.technicalName}
              </h2>

              <p className="mt-1 text-xs text-[#767A84]">
                {locale === 'zh-HK'
                  ? `${selectedBiomarker.technicalName} · ${sampleBadgeLabel(selectedBiomarker.sampleType, locale)}`
                  : `${selectedBiomarker.nameZh} · ${sampleBadgeLabel(selectedBiomarker.sampleType, locale)}`}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#3C4049]">
                {selectedBiomarker.plainExplainer[locale]}
              </p>

              {/* HK Standard vs Optimal Ranges */}
              <div className="mt-5 grid grid-cols-2 gap-3 tabular-nums">
                <div className="rounded-xl border border-[#EFEDE7] bg-[#FAF9F6] p-3.5">
                  <p className="text-xs text-[#767A84]">
                    {locale === 'zh-HK' ? '香港標準範圍' : 'HK Lab Reference'}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#181A1F]">
                    {selectedBiomarker.hkStandardRange}
                  </p>
                </div>
                <div className="rounded-xl border border-[#24614A]/20 bg-[#F4F8F6] p-3.5">
                  <p className="text-xs text-[#24614A]">
                    {locale === 'zh-HK' ? '香港理想目標' : 'HK Optimal Target'}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1B4A38]">
                    {selectedBiomarker.hkOptimalRange}
                  </p>
                </div>
              </div>

              {/* HK Demographic Context */}
              <div className="mt-4 rounded-xl border border-[#EFEDE7] bg-[#FAF9F6] p-4">
                <p className="text-xs font-semibold text-[#181A1F]">
                  {locale === 'zh-HK'
                    ? '香港及東亞族群解讀重點'
                    : 'Hong Kong Demographic Context'}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525660]">
                  {selectedBiomarker.hkDemographicNote[locale]}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#767A84]">
                  {locale === 'zh-HK'
                    ? '香港合作化驗所及中心檢測'
                    : 'Tested at HK partner labs'}
                </span>
                <Link
                  href={reserveHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#181A1F] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2C3038]"
                >
                  <span>
                    {locale === 'zh-HK' ? 'HK$500 預留基準測試' : 'Include in My Baseline'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* RIGHT: Scrollable Superpower-Style Biomarker Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white">
              {/* Table Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEDE7] bg-[#FAF9F6] px-6 py-4">
                <div>
                  <h2 className="text-base font-semibold text-[#181A1F]">
                    {activeCategory === 'all'
                      ? locale === 'zh-HK'
                        ? '香港核心生物標記列表'
                        : 'Hong Kong Core Biomarker Directory'
                      : getCategoryById(activeCategory).label[locale]}
                  </h2>
                  <p className="text-xs text-[#767A84]">
                    {locale === 'zh-HK'
                      ? `顯示 ${filteredBiomarkers.length} 項代表性核心指標（完整計劃涵蓋 70–120+ 項）`
                      : `Showing ${filteredBiomarkers.length} flagship markers (full panels span 70–120+ markers)`}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#525660]">
                  {locale === 'zh-HK' ? '香港 SI 單位' : 'HK SI Units'}
                </span>
              </div>

              {/* Column Headers */}
              <div className="hidden grid-cols-12 items-center gap-4 border-b border-[#F2F0EB] bg-white px-6 py-3 text-xs font-medium text-[#767A84] sm:grid">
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

              {/* Scrollable Table Rows */}
              <div
                className="max-h-[780px] divide-y divide-[#F2F0EB] overflow-y-auto"
                data-testid="biomarker-table-list"
              >
                {filteredBiomarkers.length === 0 ? (
                  <div className="px-6 py-14 text-center">
                    <p className="text-sm font-semibold text-[#181A1F]">
                      {locale === 'zh-HK'
                        ? '找不到相符的生物標記'
                        : 'No matching biomarkers found'}
                    </p>
                    <p className="mt-1 text-xs text-[#767A84]">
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
                      className="mt-4 rounded-full bg-[#181A1F] px-4 py-2 text-xs font-medium text-white"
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
                            ? 'bg-[#F5F4F0] ring-1 ring-inset ring-[#181A1F]/25'
                            : 'bg-white hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <div className="grid items-start gap-3 sm:grid-cols-12 sm:gap-4">
                          <div className="sm:col-span-7">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-[#181A1F]">
                                {locale === 'zh-HK' ? marker.nameZh : marker.technicalName}
                              </span>
                              <span className="text-xs text-[#8A8F99]">
                                · {cat.shortLabel[locale]}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-[#525660]">
                              {marker.plainExplainer[locale]}
                            </p>
                          </div>

                          <div className="flex items-center justify-between sm:col-span-2 sm:block sm:text-right tabular-nums">
                            <span className="text-xs text-[#8A8F99] sm:hidden">
                              {locale === 'zh-HK' ? '香港標準' : 'HK Lab'}
                            </span>
                            <span className="text-xs font-medium text-[#525660]">
                              {marker.hkStandardRange}
                            </span>
                          </div>

                          <div className="flex items-center justify-between sm:col-span-3 sm:block sm:text-right tabular-nums">
                            <span className="text-xs text-[#24614A] sm:hidden">
                              {locale === 'zh-HK' ? '理想目標' : 'HK Optimal'}
                            </span>
                            <span className="text-xs font-semibold text-[#24614A]">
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

            {/* Bottom Callout */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5E3DC] bg-white p-6 sm:flex-row sm:items-center">
              <div className="max-w-lg">
                <p className="text-base font-semibold text-[#181A1F]">
                  {locale === 'zh-HK'
                    ? '建立您的 2027 香港個人健康基準'
                    : 'Establish your Hong Kong baseline.'}
                </p>
                <p className="mt-1 text-sm text-[#525660]">
                  {locale === 'zh-HK'
                    ? '創始會員 HK$500 預留訂金可於啟動前 7 個工作天內全額退還，絕不自動扣除餘額。'
                    : 'Reserve Founding Cohort access with a HK$500 deposit—100% refundable within 7 business days before activation.'}
                </p>
              </div>
              <Link
                href={reserveHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#181A1F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2C3038]"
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
