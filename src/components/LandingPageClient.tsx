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
      en: '70 to 120+ blood biomarkers, DEXA body composition & bone density, VO₂ max fitness benchmarks, and a clinician-reviewed wellness plan—in one clear dashboard.',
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

// Key relatable Hong Kong SI-unit biomarkers (ApoB, Triglycerides, HbA1c, Vitamin D)
const HERO_BIOMARKERS = [
  {
    slug: 'apob',
    name: { en: 'ApoB (Apolipoprotein B)', 'zh-HK': 'ApoB 載脂蛋白' },
    plain: {
      en: 'Counts cholesterol-carrying particles in your bloodstream',
      'zh-HK': '量度血液中攜帶膽固醇顆粒的實際數量',
    },
    value: '0.72 g/L',
    optimal: { en: 'HK Optimal < 0.80 g/L', 'zh-HK': '理想 < 0.80 g/L' },
    positionPct: 78,
  },
  {
    slug: 'triglycerides',
    name: { en: 'Triglycerides (Fasting)', 'zh-HK': '空腹三酸甘油酯' },
    plain: {
      en: 'Shows how efficiently your body clears carbs & energy',
      'zh-HK': '反映身體代謝碳水化合物與能量的效率',
    },
    value: '0.88 mmol/L',
    optimal: { en: 'HK Optimal < 1.10 mmol/L', 'zh-HK': '理想 < 1.10 mmol/L' },
    positionPct: 82,
  },
  {
    slug: 'hba1c',
    name: { en: 'HbA1c (3-Month Glucose)', 'zh-HK': '糖化血色素 HbA1c' },
    plain: {
      en: 'Your 90-day average blood sugar stability',
      'zh-HK': '反映過去三個月的平均血糖穩定度',
    },
    value: '5.1%',
    optimal: { en: 'HK Optimal < 5.3%', 'zh-HK': '理想 < 5.3%' },
    positionPct: 75,
  },
  {
    slug: 'vitamin-d',
    name: { en: 'Vitamin D (25-OH)', 'zh-HK': '維他命 D (25-OH)' },
    plain: {
      en: 'Key for bone strength, mood & immune resilience in HK',
      'zh-HK': '香港室內上班族常見偏低，關乎骨骼與日常活力',
    },
    value: '115 nmol/L',
    optimal: { en: 'HK Optimal 90–150 nmol/L', 'zh-HK': '理想 90–150 nmol/L' },
    positionPct: 84,
  },
];

const PROPOSAL_CARDS = [
  {
    id: 'compare',
    tag: { en: 'Beyond Standard Checkups', 'zh-HK': '超越傳統體檢' },
    title: { en: '100+ markers instead of 14', 'zh-HK': '100+ 項標記，而非僅 14 項' },
    body: {
      en: 'Standard annual checkups hand you a one-off PDF. We track ApoB, triglycerides, HbA1c, hormones, and vitamins across the year.',
      'zh-HK': '一般年度體檢只有一次靜態報告。我們全年持續追蹤 ApoB、三酸甘油酯、HbA1c、荷爾蒙及維他命趨勢。',
    },
    metric: { en: '70–120+ Blood Biomarkers', 'zh-HK': '70–120+ 項血液標記' },
  },
  {
    id: 'dexa_vo2',
    tag: { en: 'DEXA + VO₂ Max', 'zh-HK': '身體組成與心肺' },
    title: { en: 'Measure muscle, bone & aerobic fitness', 'zh-HK': '量化肌肉、骨質與心肺上限' },
    body: {
      en: 'Go past BMI with DEXA visceral fat and bone density scans paired with VO₂ max fitness benchmarking at Hong Kong partner centres.',
      'zh-HK': '超越單純體重數字，於香港合作中心進行 DEXA 內臟脂肪、骨質密度及 VO₂ max 最大攝氧量評估。',
    },
    metric: { en: 'DEXA · VO₂ Max · Longitudinal Trends', 'zh-HK': 'DEXA · VO₂ Max · 縱向趨勢' },
  },
  {
    id: 'endpoints',
    tag: { en: 'Real HK Physical Endpoints', 'zh-HK': '香港實體服務網絡' },
    title: { en: 'Turn data into real-world sessions', 'zh-HK': '從數據直連實體健康據點' },
    body: {
      en: 'Clinician-reviewed wellness plans connected directly to Hong Kong pathology labs, strength & physio, clinical dietetics, and sauna recovery.',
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
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1F1A17]">
      {/* Bright Sunlit Header */}
      <header className="sticky top-0 z-40 border-b border-[#EDE4DA] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            href={locale === 'zh-HK' ? '/?lang=zh-HK' : '/'}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1F1A17]"
          >
            <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#FB923C]" />
            <span>{brandName}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#5C534C] md:flex"
          >
            <Link
              href={biomarkersHref}
              className="font-semibold text-[#EA580C] transition-colors hover:text-[#C2410C]"
            >
              {locale === 'zh-HK' ? '全部生物標記 (3D)' : 'All Biomarkers (3D)'}
            </Link>
            <a href="#overview" className="transition-colors hover:text-[#1F1A17]">
              {locale === 'zh-HK' ? '計劃內容' : 'How It Works'}
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#1F1A17]">
              {locale === 'zh-HK' ? '年度收費' : 'Plans'}
            </a>
            <a href="#reserve" className="transition-colors hover:text-[#1F1A17]">
              {locale === 'zh-HK' ? '預留名額' : 'Reserve'}
            </a>
            <Link href="/telemetry" className="transition-colors hover:text-[#1F1A17]">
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
              className="hidden rounded-full bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#D14D08] sm:inline-flex"
            >
              {locale === 'zh-HK' ? '預留 HK$500' : 'Reserve HK$500'}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO: Bright Warm Sunlit Layout + Relatable HK Biomarker Cards */}
        <section className="relative overflow-hidden border-b border-[#EDE4DA] bg-gradient-to-b from-[#FFFDF9] via-[#FFF8F2] to-[#FAF1E8] pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(50% 55% at 80% 18%, rgba(249, 115, 22, 0.14) 0%, transparent 72%), radial-gradient(45% 45% at 10% 88%, rgba(251, 146, 60, 0.12) 0%, transparent 70%)',
            }}
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            {/* A/B Marketing Angle Switcher */}
            <div className="mb-8 flex flex-wrap items-center gap-2.5">
              {MARKETING_ANGLES.map((angle) => {
                const isActive = angle.id === activeAngle.id;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => setActiveAngleId(angle.id)}
                    aria-pressed={isActive}
                    className={`vela-ease cursor-pointer rounded-full px-4 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-[#EA580C] text-white shadow-xs'
                        : 'border border-[#E5D8CC] bg-white text-[#5C534C] hover:border-[#EA580C]/50 hover:text-[#1F1A17]'
                    }`}
                  >
                    {angle.tabLabel[locale]}
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left: Crisp, Proportional Headline & Clear Orange CTA */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F5CBAF] bg-[#FFF1E8] px-3.5 py-1 text-sm font-semibold text-[#C2410C]">
                  <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                  <span>{activeAngle.eyebrow[locale]}</span>
                </span>

                <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-[-0.025em] text-[#1F1A17] sm:text-5xl">
                  {activeAngle.headline[locale]}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C534C] sm:text-lg">
                  {activeAngle.subheadline[locale]}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#reserve"
                    className="vela-ease inline-flex items-center justify-center gap-2 rounded-full bg-[#EA580C] px-7 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(234,88,12,0.45)] hover:bg-[#D14D08]"
                  >
                    <span>
                      {locale === 'zh-HK'
                        ? '預留 2027 名額 — HK$500'
                        : 'Reserve 2027 Spot — HK$500'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    href={biomarkersHref}
                    className="vela-ease inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFD2C5] bg-white px-6 py-4 text-base font-semibold text-[#1F1A17] hover:border-[#EA580C] hover:text-[#EA580C]"
                  >
                    <span>
                      {locale === 'zh-HK' ? '探索全部香港生物標記' : 'Explore HK Biomarkers'}
                    </span>
                  </Link>
                </div>

                <p className="mt-4 text-sm text-[#6F655D]">
                  {locale === 'zh-HK'
                    ? '年費由 HK$2,880 起 · HK$500 可退還訂金（7 個工作天內全額退還，絕不自動扣款）'
                    : 'Plans from HK$2,880/yr · HK$500 refundable deposit (7-day refund, no auto-charge)'}
                </p>
              </div>

              {/* Right: Bright Sunlit HK Biomarker Panel (ApoB, Triglycerides, HbA1c, Vitamin D) */}
              <div className="lg:col-span-6">
                <div className="space-y-4">
                  <div className="rounded-3xl border border-[#EAE0D5] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(120,60,20,0.16)] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EAE2] pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                          {locale === 'zh-HK' ? '香港 SI 單位基準面板' : 'Hong Kong Biomarker Panel'}
                        </p>
                        <h2 className="mt-0.5 text-lg font-bold text-[#1F1A17]">
                          {locale === 'zh-HK'
                            ? '100+ 血液標記 · 2027 個人基準'
                            : '100+ Blood Markers · 2027 Baseline'}
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-semibold text-[#C2410C]">
                        {activePlan.name[locale]} · {formatHkd(activePlan.annualPriceHkd)}
                      </span>
                    </div>

                    <div className="mt-5 space-y-4">
                      {HERO_BIOMARKERS.map((marker) => (
                        <Link
                          key={marker.slug}
                          href={`${biomarkersHref}${biomarkersHref.includes('?') ? '&' : '?'}marker=${marker.slug}`}
                          className="block rounded-2xl border border-transparent p-2 -mx-2 transition-colors hover:border-[#F5CBAF] hover:bg-[#FFF9F4]"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-bold text-[#1F1A17]">
                              {marker.name[locale]}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-sm font-bold text-[#1F1A17]">
                                {marker.value}
                              </span>
                              <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
                                {marker.optimal[locale]}
                              </span>
                            </div>
                          </div>
                          <p className="mt-0.5 text-xs text-[#6B625B]">{marker.plain[locale]}</p>
                          <div className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F3ECE4]">
                            <div className="absolute inset-y-0 left-[55%] right-[8%] rounded-full bg-gradient-to-r from-[#FDBA74]/60 to-[#EA580C]/45" />
                            <div
                              className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white bg-[#EA580C] shadow-xs"
                              style={{ left: `${marker.positionPct}%` }}
                            />
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-[#F2EAE2] pt-4">
                      <Link
                        href={biomarkersHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
                      >
                        <span>
                          {locale === 'zh-HK'
                            ? '瀏覽完整 48+ 香港生物標記表與 3D 人體互動圖'
                            : 'Open full HK Biomarker Directory + Interactive 3D Body Map'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Bright Warm Apricot Summary Cards (Zero Black Boxes) */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-[#F5D3BC] bg-[#FFF4EC] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                        {locale === 'zh-HK' ? '生物年齡趨勢' : 'Biological Age Pace'}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5">
                        <span className="text-3xl font-extrabold tracking-tight text-[#1F1A17]">
                          31.6
                        </span>
                        <span className="text-sm font-semibold text-[#EA580C]">
                          {locale === 'zh-HK' ? '較實際年齡 −3.4 歲' : '−3.4 yrs vs. 35.0'}
                        </span>
                      </div>
                      <div className="mt-4 flex h-8 items-end gap-1.5" aria-hidden="true">
                        {[76, 72, 68, 62, 56, 50, 44, 38].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-sm ${
                              i >= 6 ? 'bg-[#EA580C]' : 'bg-[#FDBA74]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-[#EAE0D5] bg-white p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                        {locale === 'zh-HK' ? 'DEXA 與 VO₂ Max' : 'DEXA & VO₂ Max'}
                      </p>
                      <div className="mt-3 space-y-2.5 text-sm">
                        <div className="flex items-center justify-between border-b border-[#F4EDE6] pb-2">
                          <span className="text-[#5C534C]">VO₂ Max</span>
                          <span className="font-bold text-[#1F1A17]">49.5 (Top 12%)</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-[#F4EDE6] pb-2">
                          <span className="text-[#5C534C]">
                            {locale === 'zh-HK' ? '內臟脂肪' : 'Visceral Fat'}
                          </span>
                          <span className="font-bold text-[#1F1A17]">410 g</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#5C534C]">
                            {locale === 'zh-HK' ? '骨質密度' : 'Bone Density'}
                          </span>
                          <span className="font-bold text-[#1F1A17]">+0.8 SD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: The 3 Marketing Proposal Cards */}
        <section id="overview" aria-labelledby="overview-heading" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#EA580C]">
                  {locale === 'zh-HK' ? '為什麼選擇維康長壽' : 'How It Works in Hong Kong'}
                </p>
                <h2
                  id="overview-heading"
                  className="mt-2 text-3xl font-bold tracking-tight text-[#1F1A17] sm:text-4xl"
                >
                  {locale === 'zh-HK'
                    ? '看得懂的深度數據，配對真實的香港健康據點。'
                    : 'Clear biomarker data, connected to real Hong Kong wellness spaces.'}
                </h2>
              </div>
              <Link
                href={biomarkersHref}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
              >
                <span>{locale === 'zh-HK' ? '查看完整測試清單' : 'See all HK biomarkers'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROPOSAL_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#EAE0D5] bg-white p-7 shadow-[0_12px_32px_-24px_rgba(120,60,20,0.14)]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#FFF1E8] px-3.5 py-1 text-xs font-semibold text-[#C2410C]">
                      {card.tag[locale]}
                    </span>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#1F1A17]">
                      {card.title[locale]}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#5C534C]">
                      {card.body[locale]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#F3ECE4] pt-4 text-sm font-semibold text-[#1F1A17]">
                    <Check className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                    <span>{card.metric[locale]}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Bright Sunlit Pricing Tiers */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* SECTION 4: Focused Founding Reservation + Waitlist */}
        <section className="py-16 sm:py-20">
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
