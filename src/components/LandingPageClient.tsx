'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { formatHkd, getPlanById } from '@/config/plans';
import { trackPageView, trackTierSelected } from '@/lib/analytics';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { buildHrefWithParams } from '@/lib/utm';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PricingTiers } from './PricingTiers';
import { ReservationCard } from './ReservationCard';
import { WaitlistForm } from './WaitlistForm';

export interface LandingPageClientProps {
  initialLocale: Locale;
  initialTier: TierId;
  initialUtm: UtmParams;
  stripeConfigured: boolean;
}

type MarketingAngleId = 'v1_biomarkers' | 'v2_bioage' | 'v3_2027';

interface MarketingAngle {
  id: MarketingAngleId;
  tabLabel: Record<Locale, string>;
  eyebrow: Record<Locale, string>;
  headline: Record<Locale, string>;
  subheadline: Record<Locale, string>;
}

// Directly aligned with campaigns/meta/campaigns.{en,zh-HK}.json & campaigns/google/search_campaigns.*.json
const MARKETING_ANGLES: MarketingAngle[] = [
  {
    id: 'v1_biomarkers',
    tabLabel: { en: '100+ Biomarkers & DEXA', 'zh-HK': '100+ 生物標記與 DEXA' },
    eyebrow: { en: 'Founding Cohort · Hong Kong', 'zh-HK': '香港創始會員先導計劃' },
    headline: {
      en: 'Go beyond basic annual checkups in Hong Kong.',
      'zh-HK': '超越香港一般年度基本檢查。',
    },
    subheadline: {
      en: '70 to 120+ blood biomarkers, DEXA body composition & bone density, VO₂ max fitness benchmarks, and a clinician-reviewed wellness plan—in one clear longitudinal view.',
      'zh-HK': '為香港成年人整合 70 至 120+ 項生物標記分析、DEXA 體脂及骨質密度評估、VO₂ max 心肺適能測試，以及由專業臨床健康團隊審閱的個人健康優化方案。',
    },
  },
  {
    id: 'v2_bioage',
    tabLabel: { en: 'Biological Age Trajectory', 'zh-HK': '生物年齡趨勢' },
    eyebrow: { en: 'Longitudinal Tracking · Hong Kong', 'zh-HK': '長期縱向追蹤 · 香港' },
    headline: {
      en: 'Track your biological age over time, not single-day snapshots.',
      'zh-HK': '追蹤生物年齡與代謝趨勢，告別單次報告限制。',
    },
    subheadline: {
      en: 'Measure 100+ blood and metabolic markers twice a year alongside DEXA and VO₂ max through Hong Kong partner centres, guided by our clinical wellness team.',
      'zh-HK': '每年兩次追蹤 100+ 項血液與代謝標記，配合香港合作中心 DEXA 及 VO₂ max 評估，由專業臨床健康團隊持續調整個人化優化方案。',
    },
  },
  {
    id: 'v3_2027',
    tabLabel: { en: '2027 Baseline', 'zh-HK': '2027 健康基準' },
    eyebrow: { en: 'Founding Cohort · 2027 Baseline', 'zh-HK': '創始會員 · 2027 健康基準' },
    headline: {
      en: 'Begin 2027 with a clearer baseline.',
      'zh-HK': '為 2027 年建立更清晰的健康基準。',
    },
    subheadline: {
      en: 'Founding Cohort priority onboarding is now open in Hong Kong. Reserve your place with a HK$500 deposit—100% refundable within 7 business days before activation.',
      'zh-HK': '維康長壽 2027 創始會員優先登記現正開放。以 HK$500 預留名額，啟動前 7 個工作天內可隨時全額退還，絕不自動扣除餘額。',
    },
  },
];

function resolveInitialAngle(utm: UtmParams): MarketingAngleId {
  const content = `${utm.utm_content ?? ''} ${utm.utm_campaign ?? ''}`.toLowerCase();
  if (content.includes('biological_age') || content.includes('v2')) return 'v2_bioage';
  if (content.includes('2027') || content.includes('nye') || content.includes('v3')) {
    return 'v3_2027';
  }
  return 'v1_biomarkers';
}

const SAMPLE_BIOMARKERS = [
  {
    name: { en: 'ApoB', 'zh-HK': 'ApoB 載脂蛋白' },
    category: { en: 'Lipid', 'zh-HK': '血脂' },
    value: '72 mg/dL',
    status: { en: 'Optimal', 'zh-HK': '理想區間' },
    positionPct: 78,
  },
  {
    name: { en: 'Fasting Insulin', 'zh-HK': '空腹胰島素' },
    category: { en: 'Metabolic', 'zh-HK': '代謝' },
    value: '4.1 µIU/mL',
    status: { en: 'Optimal', 'zh-HK': '理想區間' },
    positionPct: 82,
  },
  {
    name: { en: 'Vitamin D (25-OH)', 'zh-HK': '維他命 D' },
    category: { en: 'Micronutrient', 'zh-HK': '微量營養' },
    value: '46 ng/mL',
    status: { en: 'Target Met', 'zh-HK': '達標水平' },
    positionPct: 74,
  },
  {
    name: { en: 'hs-CRP', 'zh-HK': '超敏 C 反應蛋白' },
    category: { en: 'Recovery', 'zh-HK': '恢復指標' },
    value: '0.4 mg/L',
    status: { en: 'Calm', 'zh-HK': '平穩基準' },
    positionPct: 88,
  },
];

const PROPOSAL_CARDS = [
  {
    id: 'compare',
    tag: { en: 'Beyond Standard Checkups', 'zh-HK': '超越傳統體檢' },
    title: { en: '100+ markers instead of 14', 'zh-HK': '100+ 項標記，而非僅 14 項' },
    body: {
      en: 'Standard annual checkups hand you a one-off PDF. We track ApoB, fasting insulin, hormones, minerals, and biological age across the year.',
      'zh-HK': '一般年度體檢只有一次靜態報告。我們全年持續追蹤 ApoB、空腹胰島素、荷爾蒙、微量營養及生物年齡趨勢。',
    },
    metric: { en: '70–120+ Blood Markers', 'zh-HK': '70–120+ 項血液標記' },
  },
  {
    id: 'dexa_vo2',
    tag: { en: 'DEXA + VO₂ Max', 'zh-HK': '身體組成與心肺' },
    title: { en: 'Measure muscle, bone & aerobic ceiling', 'zh-HK': '量化肌肉、骨質與心肺上限' },
    body: {
      en: 'Go past BMI with DEXA visceral fat and bone density scans paired with VO₂ max fitness benchmarking at Hong Kong partner centres.',
      'zh-HK': '超越單純體重數字，於香港合作中心進行 DEXA 內臟脂肪、骨質密度及 VO₂ max 最大攝氧量評估。',
    },
    metric: { en: 'DEXA · VO₂ Max · Trends', 'zh-HK': 'DEXA · VO₂ Max · 趨勢' },
  },
  {
    id: 'endpoints',
    tag: { en: 'Real HK Physical Endpoints', 'zh-HK': '香港實體服務網絡' },
    title: { en: 'Turn data into real-world sessions', 'zh-HK': '從數據直連實體健康據點' },
    body: {
      en: 'Clinician-reviewed wellness plans that connect directly to Hong Kong pathology labs, strength & physio, clinical dietetics, and sauna recovery.',
      'zh-HK': '由專業臨床健康團隊審閱方案，直接銜接香港化驗所、體能訓練、物理護理、營養師及桑拿復原空間。',
    },
    metric: { en: '113 HK / SZ Partner Sites Mapped', 'zh-HK': '已編目 113 個港深合作據點' },
  },
];

export function LandingPageClient({
  initialLocale,
  initialTier,
  initialUtm,
  stripeConfigured,
}: LandingPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [selectedTier, setSelectedTier] = useState<TierId>(initialTier);
  const [activeAngleId, setActiveAngleId] = useState<MarketingAngleId>(() =>
    resolveInitialAngle(initialUtm)
  );

  const dict = getDictionary(locale);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  const activeAngle =
    MARKETING_ANGLES.find((a) => a.id === activeAngleId) ?? MARKETING_ANGLES[0];
  const activePlan = getPlanById(selectedTier);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
  }, [locale]);

  useEffect(() => {
    trackPageView({
      locale: initialLocale,
      pagePath: '/',
      utm: initialUtm,
      tierId: initialTier,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectTier = (tierId: TierId, annualPriceHkd?: number) => {
    setSelectedTier(tierId);
    const plan = getPlanById(tierId);
    trackTierSelected({
      locale,
      tierId,
      annualPriceHkd: annualPriceHkd ?? plan.annualPriceHkd,
      utm: initialUtm,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#161922]">
      {/* Calm Editorial Navigation (Zero-Wrap Across All Breakpoints) */}
      <header className="sticky top-0 z-40 border-b border-[#DDE2EA] bg-[#F5F6F8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            href={locale === 'zh-HK' ? '/?lang=zh-HK' : '/'}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight text-[#161922]"
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-tr from-[#5A589C] to-[#BD6A7D]" />
            <span>{brandName}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#525B6D] lg:flex"
          >
            <Link
              href={buildHrefWithParams('/biomarkers', {
                lang: locale,
                tier: selectedTier,
                utm: initialUtm,
              })}
              className="whitespace-nowrap transition-colors hover:text-[#161922]"
            >
              {locale === 'zh-HK' ? '檢測方案' : 'Protocols & Markers'}
            </Link>
            <Link
              href={buildHrefWithParams('/learn', {
                lang: locale,
                tier: selectedTier,
                utm: initialUtm,
              })}
              className="whitespace-nowrap transition-colors hover:text-[#161922]"
            >
              {locale === 'zh-HK' ? '循證知識庫' : 'Knowledge Base'}
            </Link>
            <a href="#pricing" className="whitespace-nowrap transition-colors hover:text-[#161922]">
              {locale === 'zh-HK' ? '年度收費' : 'Plans'}
            </a>
            <a href="#reserve" className="whitespace-nowrap transition-colors hover:text-[#161922]">
              {locale === 'zh-HK' ? '預留名額' : 'Reserve'}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher
              locale={locale}
              pathname="/"
              tier={selectedTier}
              utm={initialUtm}
              labelEn="EN"
              labelZh="繁體中文"
              variant="light"
              onLocaleChange={setLocale}
            />
            <a
              href="#reserve"
              className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#161922] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5A589C] sm:inline-flex"
            >
              {locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}
            </a>
          </div>
        </div>

        {/* Clean single-row secondary nav strip on tablet & mobile (<1024px) */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-[#E6EAF2] px-5 py-2 text-xs font-medium text-[#525B6D] sm:px-8 lg:hidden">
          <Link
            href={buildHrefWithParams('/biomarkers', {
              lang: locale,
              tier: selectedTier,
              utm: initialUtm,
            })}
            className="shrink-0 whitespace-nowrap hover:text-[#161922]"
          >
            {locale === 'zh-HK' ? '檢測方案與標記' : 'Protocols & Markers'}
          </Link>
          <Link
            href={buildHrefWithParams('/learn', {
              lang: locale,
              tier: selectedTier,
              utm: initialUtm,
            })}
            className="shrink-0 whitespace-nowrap hover:text-[#161922]"
          >
            {locale === 'zh-HK' ? '循證知識庫' : 'Knowledge Base'}
          </Link>
          <a href="#pricing" className="shrink-0 whitespace-nowrap hover:text-[#161922]">
            {locale === 'zh-HK' ? '年度收費' : 'Plans'}
          </a>
          <a href="#reserve" className="shrink-0 whitespace-nowrap hover:text-[#161922]">
            {locale === 'zh-HK' ? '預留名額' : 'Reserve'}
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO: Editorial Copy from Marketing A/B Proposals + Literal Biomarker & Longevity Cards */}
        <section className="relative overflow-hidden border-b border-[#DDE2EA] bg-gradient-to-b from-[#F5F6F8] via-[#F1F3F7] to-[#EAEFF5] pb-16 pt-12 sm:pb-24 sm:pt-16">
          {/* Subtle silver-indigo / rose-slate ambient wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                'radial-gradient(50% 55% at 78% 22%, rgba(90, 88, 156, 0.10) 0%, transparent 72%), radial-gradient(45% 45% at 15% 85%, rgba(189, 106, 125, 0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            {/* Subtle A/B Marketing Angle Switcher (synced to utm_content) */}
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {MARKETING_ANGLES.map((angle) => {
                const isActive = angle.id === activeAngle.id;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => setActiveAngleId(angle.id)}
                    aria-pressed={isActive}
                    className={`vela-ease cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      isActive
                        ? 'bg-[#161922] text-white shadow-xs'
                        : 'border border-[#D5DCE6] bg-white/80 text-[#525B6D] hover:border-[#5A589C]/50 hover:text-[#161922]'
                    }`}
                  >
                    {angle.tabLabel[locale]}
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left: Human Editorial Copy & Clear CTA */}
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5A589C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#BD6A7D]" />
                  <span>{activeAngle.eyebrow[locale]}</span>
                </p>

                <h1 className="font-editorial mt-4 text-5xl font-normal leading-[1.06] tracking-[-0.02em] text-[#161922] sm:text-6xl">
                  {activeAngle.headline[locale]}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4C5567] sm:text-lg">
                  {activeAngle.subheadline[locale]}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#reserve"
                    className="vela-ease inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#161922] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-14px_rgba(22,25,34,0.55)] hover:bg-[#5A589C]"
                  >
                    <span>
                      {locale === 'zh-HK'
                        ? '預留 2027 創始名額 — HK$500'
                        : 'Reserve Founding Spot — HK$500'}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#waitlist"
                    className="vela-ease inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#CFD6E2] bg-white/90 px-5 py-3.5 text-sm font-semibold text-[#161922] hover:border-[#5A589C] hover:text-[#5A589C]"
                  >
                    {locale === 'zh-HK' ? '加入免費候補名單' : 'Join Free Waitlist'}
                  </a>
                </div>

                <p className="mt-4 text-xs text-[#646F82]">
                  {locale === 'zh-HK'
                    ? '年費由 HK$2,880 起 · HK$500 可退還訂金（7 個工作天內全額退還，絕不自動扣款）'
                    : 'Plans from HK$2,880/yr · HK$500 refundable deposit (100% refund within 7 business days, no auto-charge)'}
                </p>
              </div>

              {/* Right: Clean, Literal Editorial Biomarker & Longevity Cards (Instantly Understandable!) */}
              <div className="lg:col-span-6">
                <div className="space-y-4">
                  {/* Primary Biomarker Panel Card */}
                  <div className="rounded-3xl border border-[#DCE2EC] bg-white/95 p-6 shadow-[0_22px_55px_-28px_rgba(22,25,34,0.18)]">
                    <div className="flex items-center justify-between border-b border-[#EBEEF4] pb-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
                          {locale === 'zh-HK' ? '縱向血液生物標記範例' : 'Longitudinal Biomarker Panel'}
                        </p>
                        <h2 className="mt-0.5 text-lg font-semibold text-[#161922]">
                          {locale === 'zh-HK'
                            ? '104 項指標 · 2027 個人健康基準'
                            : '104 Markers · 2027 Personal Baseline'}
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#F1F3F8] px-3 py-1 text-xs font-medium text-[#525B6D]">
                        {activePlan.name[locale]} · {formatHkd(activePlan.annualPriceHkd)}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3.5">
                      {SAMPLE_BIOMARKERS.map((marker) => (
                        <div key={marker.name.en} className="space-y-1.5">
                          <div className="flex items-baseline justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#161922]">
                                {marker.name[locale]}
                              </span>
                              <span className="text-[#788296]">{marker.category[locale]}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#161922]">{marker.value}</span>
                              <span className="rounded-full bg-[#5A589C]/10 px-2 py-0.5 text-[10px] font-semibold text-[#5A589C]">
                                {marker.status[locale]}
                              </span>
                            </div>
                          </div>
                          {/* Clear 3-zone reference range bar */}
                          <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#ECEFF5]">
                            <div className="absolute inset-y-0 left-[55%] right-[10%] rounded-full bg-gradient-to-r from-[#5A589C]/25 to-[#BD6A7D]/25" />
                            <div
                              className="absolute top-1/2 h-3 w-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white bg-[#5A589C] shadow-xs"
                              style={{ left: `${marker.positionPct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-[#EDF0F6] pt-3.5">
                      <Link
                        href={buildHrefWithParams('/biomarkers', {
                          lang: locale,
                          tier: selectedTier,
                          utm: initialUtm,
                        })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A589C] transition-colors hover:text-[#161922]"
                      >
                        <span>
                          {locale === 'zh-HK'
                            ? '探索完整香港生物標記目錄與透明 3D 解剖圖'
                            : 'Explore full HK biomarker directory & 3D anatomy'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Two Clean Side-by-Side Metric Cards (Bio Age + DEXA/VO2) */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-[#232836] bg-[#131720] p-5 text-white shadow-[0_20px_48px_-24px_rgba(19,23,32,0.45)]">
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#A2ADC2]">
                        {locale === 'zh-HK' ? '生物年齡節奏' : 'Biological Age'}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-editorial text-4xl text-white">31.6</span>
                        <span className="text-xs text-[#E4A1B0]">
                          {locale === 'zh-HK' ? '較實際年齡 −3.4 歲' : '−3.4 yrs vs. 35.0'}
                        </span>
                      </div>
                      <div className="mt-4 flex h-8 items-end gap-1.5" aria-hidden="true">
                        {[72, 68, 64, 58, 52, 46, 42, 38].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-sm ${
                              i >= 6 ? 'bg-[#BD6A7D]' : 'bg-[#6E63B5]/65'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-[11px] text-[#98A4BC]">
                        {locale === 'zh-HK'
                          ? '每年 2–4 次追蹤變化趨勢'
                          : 'Tracked longitudinally across 2–4 draws/yr'}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-[#DCE2EC] bg-white/95 p-5 shadow-[0_18px_40px_-24px_rgba(22,25,34,0.14)]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
                        {locale === 'zh-HK' ? 'DEXA 與 VO₂ Max 評估' : 'DEXA & VO₂ Max'}
                      </p>
                      <div className="mt-3 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between border-b border-[#EFF2F7] pb-2">
                          <span className="text-[#525B6D]">VO₂ Max</span>
                          <span className="font-semibold text-[#161922]">
                            49.5 <span className="font-normal text-[#5A589C]">(Top 12%)</span>
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-b border-[#EFF2F7] pb-2">
                          <span className="text-[#525B6D]">
                            {locale === 'zh-HK' ? '內臟脂肪' : 'Visceral Fat'}
                          </span>
                          <span className="font-semibold text-[#161922]">410 g</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#525B6D]">
                            {locale === 'zh-HK' ? '骨質密度 T 值' : 'Bone Density'}
                          </span>
                          <span className="font-semibold text-[#161922]">+0.8 SD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: The 3 Marketing Proposal Cards (Clear, Scannable, Zero Clutter) */}
        <section id="overview" aria-labelledby="overview-heading" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A589C]">
                {locale === 'zh-HK' ? '為什麼選擇維康長壽' : 'How It Works in Hong Kong'}
              </p>
              <h2
                id="overview-heading"
                className="font-editorial mt-2 text-4xl font-normal tracking-[-0.02em] text-[#161922] sm:text-5xl"
              >
                {locale === 'zh-HK'
                  ? '看得懂的深度數據，配對真實的香港健康據點。'
                  : 'Deep biomarker clarity, connected to real Hong Kong wellness spaces.'}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {PROPOSAL_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#DDE2EA] bg-white p-6 shadow-[0_12px_34px_-24px_rgba(22,25,34,0.14)] sm:p-7"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#F2F4F8] px-3 py-1 text-[11px] font-semibold text-[#5A589C]">
                      {card.tag[locale]}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#161922]">
                      {card.title[locale]}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525B6D]">
                      {card.body[locale]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#EEF1F6] pt-4 text-xs font-semibold text-[#161922]">
                    <Check className="h-4 w-4 text-[#BD6A7D]" aria-hidden="true" />
                    <span>{card.metric[locale]}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Calm Editorial Pricing Tiers */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* SECTION 4: Focused Founding Reservation + Quiet Waitlist */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ReservationCard
                  locale={locale}
                  dict={dict}
                  selectedTier={selectedTier}
                  onSelectTier={(tierId) => handleSelectTier(tierId)}
                  utm={initialUtm}
                  stripeConfigured={stripeConfigured}
                />
              </div>
              <div className="lg:col-span-5">
                <WaitlistForm
                  locale={locale}
                  dict={dict}
                  selectedTier={selectedTier}
                  onSelectTier={(tierId) => handleSelectTier(tierId)}
                  utm={initialUtm}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Legal, Refund & PDPO Disclaimers */}
      <ComplianceFooter
        locale={locale}
        dict={dict}
        tier={selectedTier}
        utm={initialUtm}
      />
    </div>
  );
}
