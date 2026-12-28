'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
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
  eyebrow: Record<Locale, string>;
  headline: Record<Locale, string>;
  subheadline: Record<Locale, string>;
}

const MARKETING_ANGLES: Record<MarketingAngleId, MarketingAngle> = {
  v1_biomarkers: {
    id: 'v1_biomarkers',
    eyebrow: { en: 'Hong Kong · Founding Cohort', 'zh-HK': '香港 · 創始會員先導計劃' },
    headline: {
      en: 'Go beyond basic annual checkups in Hong Kong.',
      'zh-HK': '超越香港一般年度基本檢查。',
    },
    subheadline: {
      en: '70 to 120+ blood biomarkers, DEXA body composition & bone density, VO₂ max fitness benchmarks, and a clinician-reviewed wellness plan—in one longitudinal dashboard.',
      'zh-HK': '為香港成年人整合 70 至 120+ 項生物標記分析、DEXA 體脂及骨質密度評估、VO₂ max 心肺適能測試，以及由專業臨床健康團隊審閱的個人健康優化方案。',
    },
  },
  v2_bioage: {
    id: 'v2_bioage',
    eyebrow: { en: 'Hong Kong · Longitudinal Tracking', 'zh-HK': '香港 · 長期縱向追蹤' },
    headline: {
      en: 'Track your biological age over time, not single-day snapshots.',
      'zh-HK': '追蹤生物年齡與代謝趨勢，告別單次報告限制。',
    },
    subheadline: {
      en: 'Measure 100+ blood and metabolic markers twice a year alongside DEXA and VO₂ max through Hong Kong partner centres, guided by our clinical wellness team.',
      'zh-HK': '每年兩次追蹤 100+ 項血液與代謝標記，配合香港合作中心 DEXA 及 VO₂ max 評估，由專業臨床健康團隊持續調整個人化優化方案。',
    },
  },
  v3_2027: {
    id: 'v3_2027',
    eyebrow: { en: 'Hong Kong · 2027 Baseline', 'zh-HK': '香港 · 2027 健康基準' },
    headline: {
      en: 'Begin 2027 with a clearer baseline.',
      'zh-HK': '為 2027 年建立更清晰的健康基準。',
    },
    subheadline: {
      en: 'Founding Cohort priority onboarding is open in Hong Kong. Reserve your place with a HK$500 deposit—100% refundable within 7 business days before activation.',
      'zh-HK': '維康長壽 2027 創始會員優先登記現正開放。以 HK$500 預留名額，啟動前 7 個工作天內可隨時全額退還，絕不自動扣除餘額。',
    },
  },
};

function resolveInitialAngle(utm: UtmParams): MarketingAngleId {
  const content = `${utm.utm_content ?? ''} ${utm.utm_campaign ?? ''}`.toLowerCase();
  if (content.includes('biological_age') || content.includes('v2')) return 'v2_bioage';
  if (content.includes('2027') || content.includes('nye') || content.includes('v3')) {
    return 'v3_2027';
  }
  return 'v1_biomarkers';
}

const HERO_BIOMARKERS = [
  {
    slug: 'apob',
    name: { en: 'ApoB', 'zh-HK': 'ApoB 載脂蛋白' },
    plain: {
      en: 'Cholesterol-carrying particle count',
      'zh-HK': '血液攜帶膽固醇顆粒數量',
    },
    value: '0.72 g/L',
    optimal: '< 0.80 g/L',
    positionPct: 76,
  },
  {
    slug: 'triglycerides',
    name: { en: 'Triglycerides', 'zh-HK': '空腹三酸甘油酯' },
    plain: {
      en: 'Fasting energy & carbohydrate clearance',
      'zh-HK': '碳水化合物與能量代謝效率',
    },
    value: '0.88 mmol/L',
    optimal: '< 1.10 mmol/L',
    positionPct: 81,
  },
  {
    slug: 'hba1c',
    name: { en: 'HbA1c', 'zh-HK': '糖化血色素 HbA1c' },
    plain: {
      en: '90-day average blood sugar stability',
      'zh-HK': '過去三個月平均血糖穩定度',
    },
    value: '5.1 %',
    optimal: '< 5.3 %',
    positionPct: 74,
  },
  {
    slug: 'vitamin-d',
    name: { en: 'Vitamin D (25-OH)', 'zh-HK': '維他命 D (25-OH)' },
    plain: {
      en: 'Bone strength, recovery & immune balance',
      'zh-HK': '骨骼強健、恢復與免疫平衡',
    },
    value: '115 nmol/L',
    optimal: '90–150 nmol/L',
    positionPct: 84,
  },
];

const PROPOSAL_CARDS = [
  {
    id: 'compare',
    eyebrow: { en: '01 · Biomarker Depth', 'zh-HK': '01 · 深度標記' },
    title: { en: '100+ markers instead of 14', 'zh-HK': '100+ 項標記，而非僅 14 項' },
    body: {
      en: 'Standard annual checkups hand you a static PDF. We track ApoB, triglycerides, HbA1c, hormones, and vitamins twice a year so you see direction, not noise.',
      'zh-HK': '一般年度體檢只有一次靜態報告。我們全年追蹤 ApoB、三酸甘油酯、HbA1c、荷爾蒙及維他命趨勢，呈現清晰變化方向。',
    },
    metric: { en: '70–120+ Blood Biomarkers', 'zh-HK': '70–120+ 項血液標記' },
  },
  {
    id: 'dexa_vo2',
    eyebrow: { en: '02 · Structural & Aerobic', 'zh-HK': '02 · 身體組成與心肺' },
    title: { en: 'DEXA body composition & VO₂ max', 'zh-HK': 'DEXA 體脂骨質與 VO₂ max' },
    body: {
      en: 'Look past BMI with DEXA visceral fat and bone density scans paired with VO₂ max fitness benchmarking at Hong Kong partner centres.',
      'zh-HK': '超越單純體重數字，於香港合作中心進行 DEXA 內臟脂肪、骨質密度及 VO₂ max 最大攝氧量評估。',
    },
    metric: { en: 'DEXA · VO₂ Max · Longitudinal Trends', 'zh-HK': 'DEXA · VO₂ Max · 縱向趨勢' },
  },
  {
    id: 'endpoints',
    eyebrow: { en: '03 · Hong Kong Network', 'zh-HK': '03 · 香港實體網絡' },
    title: { en: 'Connected to real HK wellness spaces', 'zh-HK': '直連香港實體健康據點' },
    body: {
      en: 'Clinician-reviewed wellness plans coordinated directly with Hong Kong pathology labs, strength & physio studios, clinical dietetics, and recovery centres.',
      'zh-HK': '由專業臨床健康團隊審閱方案，直接銜接香港化驗所、體能訓練、物理護理、營養師及復原中心。',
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

  const dict = getDictionary(locale);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  const activeAngle = MARKETING_ANGLES[resolveInitialAngle(initialUtm)];
  const activePlan = getPlanById(selectedTier);
  const biomarkersHref = buildHrefWithParams('/biomarkers', {
    lang: locale,
    tier: selectedTier,
    utm: initialUtm,
  });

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
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181A1F]">
      {/* Restrained Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E7E5DE] bg-[#FAF9F6]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            href={locale === 'zh-HK' ? '/?lang=zh-HK' : '/'}
            className="flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-[#181A1F]"
          >
            <span className="h-2 w-2 rounded-full bg-[#181A1F]" />
            <span>{brandName}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm font-medium text-[#525660] md:flex"
          >
            <Link
              href={biomarkersHref}
              className="transition-colors hover:text-[#181A1F]"
            >
              {locale === 'zh-HK' ? '全部生物標記' : 'Biomarkers'}
            </Link>
            <a href="#overview" className="transition-colors hover:text-[#181A1F]">
              {locale === 'zh-HK' ? '計劃內容' : 'Protocol'}
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#181A1F]">
              {locale === 'zh-HK' ? '年度會員' : 'Membership'}
            </a>
            <a href="#reserve" className="transition-colors hover:text-[#181A1F]">
              {locale === 'zh-HK' ? '預留名額' : 'Reserve'}
            </a>
            <Link href="/telemetry" className="transition-colors hover:text-[#181A1F]">
              {locale === 'zh-HK' ? '驗證數據' : 'Telemetry'}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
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
              className="hidden rounded-full bg-[#181A1F] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2C3038] sm:inline-flex"
            >
              {locale === 'zh-HK' ? '預留名額' : 'Reserve'}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO: Quiet Luxury Editorial + Precision Biomarker Table */}
        <section className="border-b border-[#E7E5DE] bg-[#FAF9F6] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Clean Typographic Hierarchy */}
              <div className="lg:col-span-6 lg:pt-4">
                <p className="text-sm font-medium tracking-wide text-[#767A84]">
                  {activeAngle.eyebrow[locale]}
                </p>

                <h1 className="mt-4 text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#181A1F] sm:text-5xl">
                  {activeAngle.headline[locale]}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525660] sm:text-lg">
                  {activeAngle.subheadline[locale]}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#reserve"
                    className="vela-ease inline-flex items-center justify-center gap-2 rounded-full bg-[#181A1F] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#2C3038]"
                  >
                    <span>
                      {locale === 'zh-HK'
                        ? '以 HK$500 預留創始名額'
                        : 'Reserve Founding Spot — HK$500'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    href={biomarkersHref}
                    className="vela-ease inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8D5CD] bg-white px-6 py-3.5 text-sm font-medium text-[#181A1F] hover:border-[#181A1F]"
                  >
                    <span>
                      {locale === 'zh-HK' ? '瀏覽全部香港生物標記' : 'Explore All Biomarkers'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#767A84]" aria-hidden="true" />
                  </Link>
                </div>

                <p className="mt-5 text-sm text-[#767A84]">
                  {locale === 'zh-HK'
                    ? '年度會員由 HK$2,880 起 · HK$500 可退還訂金（7 個工作天內全額退還，絕不自動扣款）'
                    : 'Annual memberships from HK$2,880 · HK$500 refundable deposit (7-day refund, no auto-charge)'}
                </p>
              </div>

              {/* Right Column: Precision Clinical Dashboard Card */}
              <div className="lg:col-span-6">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white shadow-[0_24px_48px_-32px_rgba(24,26,31,0.12)]">
                    {/* Panel Header */}
                    <div className="flex items-center justify-between gap-4 border-b border-[#EFEDE7] px-6 py-4">
                      <div>
                        <p className="text-xs font-medium text-[#767A84]">
                          {locale === 'zh-HK' ? '香港 SI 單位基準面板' : 'Hong Kong Baseline Panel'}
                        </p>
                        <h2 className="mt-0.5 text-base font-semibold text-[#181A1F]">
                          {locale === 'zh-HK' ? '100+ 項血液標記範例' : '100+ Blood Markers'}
                        </h2>
                      </div>
                      <span className="text-xs font-medium text-[#525660] tabular-nums">
                        {activePlan.name[locale]} · {formatHkd(activePlan.annualPriceHkd)}
                      </span>
                    </div>

                    {/* Aligned Table Column Headers */}
                    <div className="grid grid-cols-12 items-center gap-3 border-b border-[#F2F0EB] bg-[#FAF9F6] px-6 py-2.5 text-xs font-medium text-[#767A84]">
                      <div className="col-span-6">
                        {locale === 'zh-HK' ? '生物標記' : 'Biomarker'}
                      </div>
                      <div className="col-span-3 text-right">
                        {locale === 'zh-HK' ? '讀數' : 'Result'}
                      </div>
                      <div className="col-span-3 text-right">
                        {locale === 'zh-HK' ? '香港理想' : 'HK Optimal'}
                      </div>
                    </div>

                    {/* Pixel-Aligned Biomarker Rows */}
                    <div className="divide-y divide-[#F2F0EB]">
                      {HERO_BIOMARKERS.map((marker) => (
                        <Link
                          key={marker.slug}
                          href={buildHrefWithParams('/biomarkers', {
                            lang: locale,
                            tier: selectedTier,
                            utm: initialUtm,
                            extra: { marker: marker.slug },
                          })}
                          className="block px-6 py-4 transition-colors hover:bg-[#FAF9F6]"
                        >
                          <div className="grid grid-cols-12 items-center gap-3">
                            <div className="col-span-6 min-w-0">
                              <p className="truncate text-sm font-semibold text-[#181A1F]">
                                {marker.name[locale]}
                              </p>
                              <p className="mt-0.5 truncate text-xs text-[#767A84]">
                                {marker.plain[locale]}
                              </p>
                            </div>
                            <div className="col-span-3 text-right text-sm font-semibold text-[#181A1F] tabular-nums">
                              {marker.value}
                            </div>
                            <div className="col-span-3 text-right text-xs font-medium text-[#24614A] tabular-nums">
                              {marker.optimal}
                            </div>
                          </div>

                          {/* Minimalist Architectural Range Track */}
                          <div className="relative mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#ECEAE4]">
                            <div className="absolute inset-y-0 left-[55%] right-[6%] rounded-full bg-[#24614A]/20" />
                            <div
                              className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white bg-[#181A1F]"
                              style={{ left: `${marker.positionPct}%` }}
                            />
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* Panel Footer Link */}
                    <div className="border-t border-[#EFEDE7] bg-[#FAF9F6] px-6 py-3.5">
                      <Link
                        href={biomarkersHref}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181A1F] transition-colors hover:text-[#525660]"
                      >
                        <span>
                          {locale === 'zh-HK'
                            ? '查看完整香港生物標記目錄與 3D 人體圖'
                            : 'View full Hong Kong biomarker directory & 3D body map'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Clean White Symmetrical Metric Cards */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#E5E3DC] bg-white p-5">
                      <p className="text-xs font-medium text-[#767A84]">
                        {locale === 'zh-HK' ? '生物年齡趨勢' : 'Biological Age Pace'}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
                        <span className="text-2xl font-semibold tracking-tight text-[#181A1F]">
                          31.6
                        </span>
                        <span className="text-sm font-medium text-[#24614A]">
                          {locale === 'zh-HK' ? '比實際年輕 3.4 歲' : '−3.4 yrs vs. 35.0'}
                        </span>
                      </div>
                      <div className="mt-4 flex h-7 items-end gap-1.5" aria-hidden="true">
                        {[74, 70, 66, 60, 54, 48, 42, 36].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-[2px] ${
                              i >= 6 ? 'bg-[#181A1F]' : 'bg-[#DEDCD5]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#E5E3DC] bg-white p-5">
                      <p className="text-xs font-medium text-[#767A84]">
                        {locale === 'zh-HK' ? 'DEXA 與心肺體能' : 'DEXA & VO₂ Max'}
                      </p>
                      <div className="mt-3 space-y-2 text-sm tabular-nums">
                        <div className="flex items-center justify-between border-b border-[#F2F0EB] pb-2">
                          <span className="text-[#525660]">VO₂ Max</span>
                          <span className="font-semibold text-[#181A1F]">
                            {locale === 'zh-HK' ? '49.5 (前 12%)' : '49.5 (Top 12%)'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-b border-[#F2F0EB] pb-2">
                          <span className="text-[#525660]">
                            {locale === 'zh-HK' ? '內臟脂肪' : 'Visceral Fat'}
                          </span>
                          <span className="font-semibold text-[#181A1F]">410 g</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#525660]">
                            {locale === 'zh-HK' ? '骨質密度' : 'Bone Density'}
                          </span>
                          <span className="font-semibold text-[#181A1F]">+0.8 SD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: THREE PROTOCOL PILLARS */}
        <section id="overview" aria-labelledby="overview-heading" className="py-18 sm:py-22">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#767A84]">
                  {locale === 'zh-HK' ? '香港預防健康協議' : 'The Protocol'}
                </p>
                <h2
                  id="overview-heading"
                  className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl"
                >
                  {locale === 'zh-HK'
                    ? '清晰數據，直連香港實體健康及復原空間。'
                    : 'Clear biomarker intelligence, paired with real Hong Kong spaces.'}
                </h2>
              </div>
              <Link
                href={biomarkersHref}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#181A1F] underline decoration-[#D8D5CD] underline-offset-4 transition-colors hover:decoration-[#181A1F]"
              >
                <span>{locale === 'zh-HK' ? '瀏覽全部生物標記' : 'Browse all biomarkers'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROPOSAL_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E3DC] bg-white p-7"
                >
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#767A84]">
                      {card.eyebrow[locale]}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-[#181A1F]">
                      {card.title[locale]}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525660]">
                      {card.body[locale]}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 border-t border-[#F0EEE8] pt-4 text-sm font-medium text-[#181A1F]">
                    <Check className="h-4 w-4 text-[#24614A]" aria-hidden="true" />
                    <span>{card.metric[locale]}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: MEMBERSHIP PLANS */}
        <section
          id="pricing"
          aria-labelledby="pricing-heading"
          className="border-y border-[#E7E5DE] bg-[#F3F2EE] py-18 sm:py-22"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#767A84]">
                  {locale === 'zh-HK' ? '2027 創始會員年度方案' : '2027 Founding Membership'}
                </p>
                <h2
                  id="pricing-heading"
                  className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl"
                >
                  {locale === 'zh-HK' ? '透明年度收費' : 'Transparent annual membership'}
                </h2>
              </div>
              <p className="text-sm text-[#525660]">
                {locale === 'zh-HK'
                  ? '今日僅需 HK$500 可退還訂金 · 啟動時全額扣抵年費'
                  : 'HK$500 refundable deposit today · Credited in full on activation'}
              </p>
            </div>

            <div className="mt-10">
              <PricingTiers
                locale={locale}
                dict={dict}
                selectedTier={selectedTier}
                onSelectTier={handleSelectTier}
              />
            </div>
          </div>
        </section>

        {/* SECTION 4: RESERVE & WAITLIST */}
        <section className="py-18 sm:py-22">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ReservationCard
                  locale={locale}
                  dict={dict}
                  selectedTier={selectedTier}
                  utm={initialUtm}
                  stripeConfigured={stripeConfigured}
                  onSelectTier={handleSelectTier}
                />
              </div>
              <div className="lg:col-span-5">
                <WaitlistForm
                  locale={locale}
                  dict={dict}
                  selectedTier={selectedTier}
                  utm={initialUtm}
                  onSelectTier={(tierId) => handleSelectTier(tierId)}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={selectedTier} utm={initialUtm} />
    </div>
  );
}
