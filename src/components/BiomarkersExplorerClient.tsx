'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Dumbbell,
  HeartPulse,
  Layers,
  Minus,
  Plus,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import {
  BIOMARKER_CATEGORIES,
  HK_BIOMARKERS,
  type BiomarkerCategoryId,
  type HkBiomarker,
  getBiomarkerBySlug,
} from '@/data/hkBiomarkers';
import {
  LONGEVITY_PROTOCOLS,
  type ProtocolId,
  getProtocolById,
  resolveProtocolFromCategory,
} from '@/data/hkProtocols';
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

function ProtocolIcon({ id, active }: { id: ProtocolId; active: boolean }) {
  const cls = `h-4 w-4 ${active ? 'text-[#E4A1B0]' : 'text-[#5A589C]'}`;
  switch (id) {
    case 'metabolic_health':
      return <Activity className={cls} aria-hidden="true" />;
    case 'strength_protocol':
      return <Dumbbell className={cls} aria-hidden="true" />;
    case 'heart_vascular':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'hormones_stress':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'energy_nutrients':
      return <Zap className={cls} aria-hidden="true" />;
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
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
    return locale === 'zh-HK' ? '身體組成掃描' : 'Body Comp Scan';
  }
  if (sampleType === 'cardio') {
    return locale === 'zh-HK' ? '心肺實測' : 'Cardio Lab';
  }
  return locale === 'zh-HK' ? '空腹血液 (HK SI)' : 'Fasting Blood (HK SI)';
}

export function BiomarkersExplorerClient({
  initialLocale,
  initialTier,
  initialUtm,
  initialMarkerSlug,
  initialCategory,
}: BiomarkersExplorerClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const initialMarker = getBiomarkerBySlug(initialMarkerSlug);

  // Default directly to Metabolic Health (or matching protocol if deep-linked via ?category= / ?marker=)
  const [activeProtocol, setActiveProtocol] = useState<ProtocolId>(() => {
    if (initialCategory) return resolveProtocolFromCategory(initialCategory);
    if (initialMarker) return resolveProtocolFromCategory(initialMarker.category);
    return 'metabolic_health';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(() => {
    if (initialMarker) return initialMarker.slug;
    const initialProto = initialCategory
      ? resolveProtocolFromCategory(initialCategory)
      : 'metabolic_health';
    return getProtocolById(initialProto).defaultExpandedSlug;
  });

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  const protocol = getProtocolById(activeProtocol);

  useEffect(() => {
    trackPageView({ locale, pagePath: '/biomarkers', tierId: initialTier, utm: initialUtm });
  }, [locale, initialTier, initialUtm]);

  const protocolMarkerCounts = useMemo(() => {
    const counts = {} as Record<ProtocolId, number>;
    LONGEVITY_PROTOCOLS.forEach((p) => {
      if (p.categories === 'all') {
        counts[p.id] = HK_BIOMARKERS.length;
      } else {
        const set = new Set(p.categories);
        counts[p.id] = HK_BIOMARKERS.filter((m) => set.has(m.category)).length;
      }
    });
    return counts;
  }, []);

  // Build grouped biomarker sections strictly for the selected protocol (or search across all when typing)
  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const visibleCategories =
      q || protocol.categories === 'all'
        ? BIOMARKER_CATEGORIES
        : BIOMARKER_CATEGORIES.filter((c) => protocol.categories.includes(c.id));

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
  }, [protocol, searchQuery]);

  const totalVisible = useMemo(
    () => groupedSections.reduce((sum, s) => sum + s.items.length, 0),
    [groupedSections]
  );

  const handleSelectProtocol = (nextId: ProtocolId) => {
    setActiveProtocol(nextId);
    setSearchQuery('');
    const nextProto = getProtocolById(nextId);
    setExpandedSlug(nextProto.defaultExpandedSlug);
  };

  const handleToggleBiomarker = (marker: HkBiomarker) => {
    const nextSlug = expandedSlug === marker.slug ? null : marker.slug;
    setExpandedSlug(nextSlug);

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

  const homeHref = buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  });

  const learnHref = buildHrefWithParams('/learn', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
    extra: { guide: protocol.linkedGuideSlug },
  });

  const reserveHref = `${buildHrefWithParams('/', {
    lang: locale,
    tier: initialTier,
    utm: initialUtm,
  })}#reserve`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#161922]">
      {/* Zero-Wrap Responsive Editorial Header */}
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
              href={learnHref}
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDE2EA] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922] md:inline-flex"
            >
              <span>{locale === 'zh-HK' ? '循證知識庫' : 'Knowledge Base'}</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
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
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#161922] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5A589C] sm:inline-flex"
            >
              <span>{locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Clean single-row mobile quick nav (<768px) */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-[#E6EAF2] px-5 py-2 text-xs font-medium text-[#525B6D] md:hidden">
          <Link href={homeHref} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap hover:text-[#161922]">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'zh-HK' ? '返回主頁' : 'Overview'}</span>
          </Link>
          <Link href={learnHref} className="shrink-0 whitespace-nowrap hover:text-[#161922]">
            {locale === 'zh-HK' ? '循證知識庫' : 'Knowledge Base'}
          </Link>
          <Link href={reserveHref} className="shrink-0 whitespace-nowrap font-semibold text-[#5A589C] sm:hidden">
            {locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 overflow-x-clip px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        {/* Step 1: Unmistakable Purpose & Big Tactile Protocol Selector Cards */}
        <section className="space-y-6 border-b border-[#DDE2EA] pb-8" aria-labelledby="protocol-explorer-heading">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A589C]">
              {locale === 'zh-HK'
                ? '第一步 · 選擇你的健康重點方案'
                : 'Step 1 · Choose Your Protocol Focus'}
            </p>
            <h1
              id="protocol-explorer-heading"
              className="font-editorial text-4xl leading-[1.08] tracking-[-0.02em] text-[#161922] sm:text-5xl"
            >
              {locale === 'zh-HK'
                ? '選擇目標方案，即時查看香港檢測清單。'
                : 'Pick a protocol to see exactly what gets tested.'}
            </h1>
            <p className="text-sm leading-relaxed text-[#525B6D] sm:text-base">
              {locale === 'zh-HK'
                ? '點擊下方任一大型健康方案卡，即可高亮對應的生理系統、完整香港 SI 單位檢測項目及理想目標區間。'
                : 'Click any protocol card below to illuminate the target physiological system and inspect every Hong Kong SI-unit marker included in that panel.'}
            </p>
          </div>

          {/* BIG CLICKABLE PROTOCOL CARDS (Primary Interactive Navigation — Not Tiny Filter Pills!) */}
          <div
            className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
            role="radiogroup"
            aria-label={locale === 'zh-HK' ? '選擇檢測方案' : 'Select protocol focus'}
          >
            {LONGEVITY_PROTOCOLS.map((item) => {
              const isActive = item.id === activeProtocol && !searchQuery.trim();
              const count = protocolMarkerCounts[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  data-testid={`protocol-card-${item.id}`}
                  onClick={() => handleSelectProtocol(item.id)}
                  className={`group flex w-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#161922] bg-[#161922] text-white shadow-[0_20px_48px_-24px_rgba(22,25,34,0.55)] ring-2 ring-[#5A589C]/30'
                      : 'border-[#DCE2EC] bg-white text-[#161922] hover:border-[#5A589C] hover:shadow-[0_12px_30px_-20px_rgba(22,25,34,0.22)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            isActive ? 'bg-white/12' : 'bg-[#F2F4F9]'
                          }`}
                        >
                          <ProtocolIcon id={item.id} active={isActive} />
                        </span>
                        <span className="truncate text-base font-semibold tracking-tight">
                          {item.title[locale]}
                        </span>
                      </div>

                      <span
                        className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                          isActive
                            ? 'bg-[#BD6A7D]/25 text-[#F4C2CD]'
                            : 'bg-[#F2F4F9] text-[#525B6D]'
                        }`}
                      >
                        {count} {locale === 'zh-HK' ? '項' : 'markers'}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 text-xs leading-relaxed ${
                        isActive ? 'text-[#CBD3E3]' : 'text-[#525B6D]'
                      }`}
                    >
                      {item.shortDesc[locale]}
                    </p>
                  </div>

                  <div
                    className={`mt-4 flex min-w-0 items-center justify-between gap-2 border-t pt-3 text-[11px] font-medium ${
                      isActive
                        ? 'border-white/12 text-[#A7B2C8]'
                        : 'border-[#EEF1F7] text-[#646F82]'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{item.headlineMarkers[locale]}</span>
                    {isActive ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-white">
                        <Check className="h-3.5 w-3.5 text-[#E4A1B0]" aria-hidden="true" />
                        {locale === 'zh-HK' ? '已選' : 'Active'}
                      </span>
                    ) : (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#8A94A8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#5A589C]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Synchronized 3D Visual (Left) + Highlighted Tested Panel (Right) */}
        <section className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Refined Architectural 3D Physiology Figure + Evidence Guide Link */}
          <div className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
            <HumanBody3D
              locale={locale}
              activeProtocol={activeProtocol}
              onSelectProtocol={handleSelectProtocol}
            />

            <Link
              href={learnHref}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#DCE2EC] bg-white px-4 py-3.5 text-left shadow-xs transition-colors hover:border-[#5A589C]"
            >
              <div className="flex items-start gap-3">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#5A589C]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#5A589C]">
                    {locale === 'zh-HK' ? '相關循證知識指南' : 'Related Balanced Evidence Guide'}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#161922]">
                    {locale === 'zh-HK'
                      ? '閱讀本方案的實際優點、限制與假陽性解析'
                      : 'Read pros, limitations & false-positive trade-offs'}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#5A589C] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* RIGHT: Highlighted "What Will Be Tested" Protocol Panel */}
          <div className="space-y-5 lg:col-span-7" data-testid="biomarker-table-list">
            {/* Active Protocol Summary Header Banner */}
            <div className="rounded-3xl border border-[#5A589C]/25 bg-white p-6 shadow-[0_18px_44px_-28px_rgba(22,25,34,0.16)]">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: protocol.accentHex }}
                    />
                    <span>
                      {searchQuery.trim()
                        ? locale === 'zh-HK'
                          ? `搜尋結果 · ${totalVisible} 項標記`
                          : `Search Results · ${totalVisible} markers`
                        : locale === 'zh-HK'
                          ? `正在檢視方案 · 共 ${totalVisible} 項檢測指標`
                          : `What Will Be Tested · ${totalVisible} Markers Included`}
                    </span>
                  </div>
                  <h2 className="font-editorial text-3xl leading-tight tracking-[-0.02em] text-[#161922]">
                    {searchQuery.trim()
                      ? locale === 'zh-HK'
                        ? `「${searchQuery.trim()}」相關指標`
                        : `Markers matching "${searchQuery.trim()}"`
                      : protocol.title[locale]}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#525B6D] sm:text-sm">
                    {protocol.sampleNote[locale]} · {protocol.prepNote[locale]}
                  </p>
                </div>

                {/* Inline Biomarker Search */}
                <div className="w-full shrink-0 sm:w-56">
                  <label htmlFor="biomarker-search" className="sr-only">
                    {locale === 'zh-HK' ? '搜尋生物標記' : 'Search biomarkers'}
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#788296]"
                      aria-hidden="true"
                    />
                    <input
                      id="biomarker-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        locale === 'zh-HK' ? '搜尋全部 43 項…' : 'Search all 43 markers...'
                      }
                      className="w-full rounded-full border border-[#D5DCE8] bg-[#FAFBFD] py-2 pl-9 pr-8 text-xs text-[#161922] placeholder:text-[#8A94A8] focus:border-[#5A589C] focus:bg-white focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#788296] hover:bg-[#ECEFF5] hover:text-[#161922]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Grouped Biomarker Cards with Immediate HK SI Optimal Preview */}
            {totalVisible === 0 ? (
              <div className="rounded-3xl border border-[#DCE2EC] bg-white px-6 py-14 text-center">
                <p className="text-sm font-semibold text-[#161922]">
                  {locale === 'zh-HK' ? '找不到相符的生物標記' : 'No matching biomarkers found'}
                </p>
                <p className="mt-1 text-xs text-[#788296]">
                  {locale === 'zh-HK'
                    ? '試試搜尋 ApoB、HbA1c、三酸甘油酯、VO₂ 或維他命 D。'
                    : 'Try searching ApoB, HbA1c, Fasting Insulin, VO₂ max, or Vitamin D.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 cursor-pointer rounded-full bg-[#5A589C] px-4 py-2 text-xs font-semibold text-white"
                >
                  {locale === 'zh-HK' ? '重設搜尋' : 'Clear Search'}
                </button>
              </div>
            ) : (
              groupedSections.map(({ category, items }) => (
                <section
                  key={category.id}
                  aria-labelledby={`sys-${category.id}`}
                  className="overflow-hidden rounded-3xl border border-[#DCE2EC] bg-white shadow-[0_14px_38px_-28px_rgba(22,25,34,0.12)]"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#EBEEF4] bg-[#FAFBFD] px-5 py-3.5 sm:px-6">
                    <div>
                      <h3 id={`sys-${category.id}`} className="text-sm font-semibold text-[#161922]">
                        {category.label[locale]}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#646F82]">{category.summary[locale]}</p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-[#EEF1F7] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#5A589C]">
                      {items.length} {locale === 'zh-HK' ? '項' : 'tests'}
                    </span>
                  </div>

                  <div className="divide-y divide-[#EFF2F7]">
                    {items.map((marker) => {
                      const isExpanded = expandedSlug === marker.slug;
                      return (
                        <div key={marker.slug} data-testid={`biomarker-row-${marker.slug}`}>
                          <button
                            type="button"
                            onClick={() => handleToggleBiomarker(marker)}
                            aria-expanded={isExpanded}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F9FAFC] sm:px-6"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-[#161922]">
                                  {locale === 'zh-HK' ? marker.nameZh : marker.technicalName}
                                </span>
                                <span className="rounded-md bg-[#F2F4F9] px-1.5 py-0.5 text-[11px] font-semibold text-[#5A589C]">
                                  {marker.shortCode}
                                </span>
                              </div>
                              <p className="mt-1 line-clamp-1 text-xs text-[#525B6D]">
                                {marker.plainExplainer[locale]}
                              </p>
                            </div>

                            {/* Immediate HK Optimal Target Pill Visible Without Clicking */}
                            <div className="flex shrink-0 items-center gap-3">
                              <div className="hidden text-right sm:block">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#788296]">
                                  {locale === 'zh-HK' ? '香港理想目標' : 'HK Optimal'}
                                </p>
                                <p className="text-xs font-semibold tabular-nums text-[#5A589C]">
                                  {marker.hkOptimalRange}
                                </p>
                              </div>
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  isExpanded
                                    ? 'border-[#5A589C] bg-[#5A589C] text-white'
                                    : 'border-[#D5DCE8] bg-white text-[#525B6D]'
                                }`}
                              >
                                {isExpanded ? (
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                              </span>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-[#EFF2F7] bg-[#FAFBFD] px-5 pb-5 pt-4 sm:px-6">
                              <p className="text-sm leading-relaxed text-[#2C3444]">
                                {marker.plainExplainer[locale]}
                              </p>

                              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-[#E2E7F0] bg-white p-3.5">
                                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#788296]">
                                    {locale === 'zh-HK' ? '香港標準化驗區間' : 'HK Lab Standard Range'}
                                  </p>
                                  <p className="mt-1 text-sm font-semibold tabular-nums text-[#161922]">
                                    {marker.hkStandardRange}
                                  </p>
                                </div>
                                <div className="rounded-2xl border border-[#5A589C]/25 bg-[#F4F3FA] p-3.5">
                                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5A589C]">
                                    {locale === 'zh-HK' ? '長壽優化理想區間' : 'Longevity Optimal Target'}
                                  </p>
                                  <p className="mt-1 text-sm font-semibold tabular-nums text-[#161922]">
                                    {marker.hkOptimalRange}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3 text-xs leading-relaxed text-[#4C5567]">
                                <span className="font-semibold text-[#161922]">
                                  {locale === 'zh-HK' ? '香港族群解讀：' : 'Hong Kong Context: '}
                                </span>
                                {marker.hkDemographicNote[locale]}
                              </div>

                              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#646F82]">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded-full border border-[#DCE2EC] bg-white px-2.5 py-0.5 font-medium text-[#3F4859]">
                                    {sampleBadgeLabel(marker.sampleType, locale)}
                                  </span>
                                  <span className="rounded-full bg-[#5A589C]/10 px-2.5 py-0.5 font-semibold text-[#5A589C]">
                                    {tierBadgeLabel(marker.includedFromTier, locale)}
                                  </span>
                                </div>
                                <Link
                                  href={reserveHref}
                                  className="inline-flex items-center gap-1 font-semibold text-[#5A589C] hover:text-[#161922]"
                                >
                                  <span>
                                    {locale === 'zh-HK' ? '納入個人基準方案' : 'Include in My Baseline'}
                                  </span>
                                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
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

            {/* Clean Bottom CTA Banner */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#232836] bg-[#131720] p-6 text-white sm:flex-row sm:items-center sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E4A1B0]">
                  {locale === 'zh-HK' ? '2027 香港創始基準' : '2027 Hong Kong Baseline'}
                </p>
                <p className="mt-1 text-base font-semibold">
                  {locale === 'zh-HK'
                    ? '準備建立你的個人生物標記基準？'
                    : 'Ready to establish your Hong Kong baseline?'}
                </p>
                <p className="mt-1 text-xs text-[#9FAAC0]">
                  {locale === 'zh-HK'
                    ? 'HK$500 可退還訂金 · 啟動前 7 個工作天內全額退還。'
                    : 'HK$500 refundable deposit · 100% refund within 7 business days before activation.'}
                </p>
              </div>
              <Link
                href={reserveHref}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#131720] transition-colors hover:bg-[#EAEFF7]"
              >
                <span>{locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}</span>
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
