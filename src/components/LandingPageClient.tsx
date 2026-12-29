'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { formatHkd, getPlanById } from '@/config/plans';
import { trackPageView, trackTierSelected } from '@/lib/analytics';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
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

interface SampleBiomarker {
  index: string;
  name: { en: string; 'zh-HK': string };
  source: { en: string; 'zh-HK': string };
  value: string;
  priorValue: string;
  deltaLabel: { en: string; 'zh-HK': string };
  unit: string;
  note: { en: string; 'zh-HK': string };
  priorPct: number;
  positionPct: number;
  targetRange: [number, number];
  peakPct: number;
  isThresholdCursor: boolean;
}

const SAMPLE_BIOMARKERS: SampleBiomarker[] = [
  {
    index: '01',
    name: { en: 'Apolipoprotein B', 'zh-HK': 'ApoB 載脂蛋白' },
    source: { en: 'Venous assay', 'zh-HK': '靜脈血液檢定' },
    value: '68',
    priorValue: '84',
    deltaLabel: { en: '−16 mg/dL over 180d', 'zh-HK': '180 天 −16 mg/dL' },
    unit: 'mg/dL',
    note: { en: 'P88 HK · Optimal band', 'zh-HK': 'P88 香港 · 理想區間' },
    priorPct: 58,
    positionPct: 86,
    targetRange: [60, 95],
    peakPct: 52,
    isThresholdCursor: false,
  },
  {
    index: '02',
    name: { en: 'Fasting insulin', 'zh-HK': '空腹胰島素' },
    source: { en: 'Metabolic sensitivity', 'zh-HK': '代謝敏感度實測' },
    value: '3.9',
    priorValue: '5.4',
    deltaLabel: { en: '−1.5 µIU/mL over 180d', 'zh-HK': '180 天 −1.5 µIU/mL' },
    unit: 'µIU/mL',
    note: { en: 'P85 HK · Optimal band', 'zh-HK': 'P85 香港 · 理想區間' },
    priorPct: 61,
    positionPct: 84,
    targetRange: [58, 95],
    peakPct: 48,
    isThresholdCursor: false,
  },
  {
    index: '03',
    name: { en: 'Visceral adipose mass', 'zh-HK': 'DEXA 內臟脂肪質量' },
    source: { en: 'Axial DEXA', 'zh-HK': '雙能中軸 DEXA' },
    value: '340',
    priorValue: '480',
    deltaLabel: { en: '−140 g over 180d', 'zh-HK': '180 天 −140 g' },
    unit: 'g',
    note: { en: 'P89 HK · Optimal band', 'zh-HK': 'P89 香港 · 理想區間' },
    priorPct: 64,
    positionPct: 88,
    targetRange: [60, 96],
    peakPct: 50,
    isThresholdCursor: false,
  },
  {
    index: '04',
    name: { en: 'VO₂ max & Zone 2', 'zh-HK': 'VO₂ max 與 Zone 2 上限' },
    source: { en: 'Breath-by-breath turbine', 'zh-HK': '呼吸代謝渦輪實測' },
    value: '51.4',
    priorValue: '46.8',
    deltaLabel: { en: '+4.6 mL/kg/min · 215 W', 'zh-HK': '+4.6 mL/kg/min · 215 W' },
    unit: 'mL/kg/min',
    note: { en: 'P82 HK · 215 W ceiling', 'zh-HK': 'P82 香港 · 215 W 功率上限' },
    priorPct: 62,
    positionPct: 82,
    targetRange: [65, 96],
    peakPct: 46,
    isThresholdCursor: true,
  },
];

const SPECTRUM_BINS = Array.from({ length: 40 }, (_, idx) => idx * 2.5 + 1.25);
const MINI_SEGMENTS = Array.from({ length: 24 }, (_, idx) => Math.round(((idx + 0.5) / 24) * 100));

const THREE_WORDS = [
  {
    num: '01',
    accent: 'text-[#E04F26]',
    image: '/brand/acrylic-borosilicate-carrier.jpg',
    imageAlt: {
      en: 'Six optical borosilicate glass venous vials with knurled aluminum caps enclosed under a beveled crystal-clear optical acrylic hood on a 6061-T6 aluminum block',
      'zh-HK': '厚層斜角光學壓克力保護罩下的六支硼矽玻璃靜脈採樣瓶與 6061-T6 陽極氧化鋁基座',
    },
    title: { en: 'Baseline', 'zh-HK': 'Baseline · 基準' },
    subtitle: { en: '70–120+ venous markers', 'zh-HK': '70–120+ 項靜脈指標' },
    body: {
      en: 'Know where you actually stand beneath the skin—ApoB, Lp(a), fasting insulin, ferritin, and hormone balance measured at accredited Hong Kong laboratories rather than inferred from wrist pulse.',
      'zh-HK': '在香港認可化驗所精準實測 ApoB、Lp(a)、空腹胰島素、鐵蛋白與荷爾蒙平衡，掌握表皮以下真實生理起點，而非單憑手腕脈搏推算。',
    },
  },
  {
    num: '02',
    accent: 'text-[#12805C]',
    image: '/brand/body-comp-vernier.jpg',
    imageAlt: {
      en: 'Anodized 6061-T6 aluminum densitometric readout console with flush optical-acrylic vernier slider and pitch-black OLED bars showing LEAN 64.2 kg, VAT 340 g, and BMD +0.9',
      'zh-HK': '配備嵌入式光學壓克力游標尺與高對比 OLED（顯示 LEAN 64.2 kg、VAT 340 g、BMD +0.9）的陽極氧化鋁身體組成讀數儀',
    },
    title: { en: 'Assay', 'zh-HK': 'Assay · 檢定' },
    subtitle: { en: 'Axial DEXA & densitometry', 'zh-HK': '雙能 DEXA 身體組成實測' },
    body: {
      en: 'Pair blood chemistry with axial DEXA visceral fat in grams, lean mass, and spine-and-hip bone mineral density—giving your training block objective physical coordinates.',
      'zh-HK': '結合靜脈血液化學、雙能 DEXA 內臟脂肪克數、淨肌肉量與脊椎髖部骨質密度，為每一個訓練週期建立客觀生理座標。',
    },
  },
  {
    num: '03',
    accent: 'text-[#111213]',
    image: '/brand/vo2-turbine-instrument.jpg',
    imageAlt: {
      en: 'CNC 6061-T6 anodized aluminum spirometry flow turbine cylinder beside an OLED stepped spectrum analyzer showing VO2 51.4 and 215 W',
      'zh-HK': '6061-T6 陽極氧化鋁呼吸代謝渦輪感測器與顯示 VO2 51.4 及 215 W 階梯頻譜的 OLED 分析儀',
    },
    title: { en: 'Cadence', 'zh-HK': 'Cadence · 節奏' },
    subtitle: { en: 'VO₂ max · Every 180 days', 'zh-HK': 'VO₂ max · 每 180 天校準' },
    body: {
      en: 'Calibrate breath-by-breath VO₂ max and Zone 2 wattage twice a year, distilled into one clear page for you and your coach across 73 Hong Kong and 40 Greater Bay partner spaces.',
      'zh-HK': '每 180 天重新校準呼吸代謝 VO₂ max 與 Zone 2 功率上限，濃縮成一頁清晰方案，串聯香港 73 個及西九 14 分鐘灣區 40 個合作空間。',
    },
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
  const [activeMarkerIdx, setActiveMarkerIdx] = useState<number>(0);

  const dict = getDictionary(locale);
  const activePlan = getPlanById(selectedTier);
  const featuredMarker = SAMPLE_BIOMARKERS[activeMarkerIdx] ?? SAMPLE_BIOMARKERS[0];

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
    <div className="min-h-screen flex flex-col bg-[#F2F3F1] text-[#111213]">
      {/* Quiet Architectural Header — Generous Air, Sentence Case, Hairline Seam */}
      <header className="sticky top-0 z-40 border-b border-[#DCDFD9] bg-[#F2F3F1]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10">
          <Link
            href={locale === 'zh-HK' ? '/?lang=zh-HK' : '/'}
            className="flex items-center gap-3 text-[#111213]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#E04F26]" aria-hidden="true" />
            <span className="text-lg font-medium tracking-[-0.035em] sm:text-xl">
              {BRAND_CONFIG.nameEn}
            </span>
            {locale === 'zh-HK' ? (
              <span className="border-l border-[#CFD3CD] pl-3 text-xs font-normal tracking-[0.08em] text-[#52565B]">
                {BRAND_CONFIG.nameZh}
              </span>
            ) : null}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 text-sm font-normal text-[#52565B] md:flex"
          >
            <a href="#overview" className="rams-ease hover:text-[#111213]">
              {dict.nav.pillarsLink}
            </a>
            <a href="#pricing" className="rams-ease hover:text-[#111213]">
              {dict.nav.pricingLink}
            </a>
            <a href="#reserve" className="rams-ease hover:text-[#111213]">
              Batch 01
            </a>
          </nav>

          <div className="flex items-center gap-4">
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
              className="rams-ease hidden items-center gap-2 bg-[#111213] px-4 py-2 text-xs font-medium text-[#F2F3F1] hover:bg-[#26292E] sm:inline-flex"
            >
              <span>{locale === 'zh-HK' ? '預留 Batch 01' : 'Reserve Batch 01'}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO: Expansive Daylight Negative Space + Sculptural Assay Block Photograph */}
        <section className="border-b border-[#DCDFD9] bg-[#F2F3F1] pb-24 pt-16 sm:pb-36 sm:pt-28">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-3xl">
              <p className="font-mono-tabular text-sm text-[#6B7075]">
                {dict.hero.badge}
              </p>

              <h1 className="mt-5 text-4xl font-normal leading-[1.05] tracking-[-0.038em] text-[#111213] sm:text-6xl lg:text-[66px]">
                {dict.hero.headline}
              </h1>

              <p className="mt-7 max-w-2xl text-lg font-normal leading-relaxed text-[#52565B] sm:text-xl">
                {dict.hero.subheadline}
              </p>

              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#reserve"
                  className="rams-ease inline-flex items-center justify-center gap-3 bg-[#111213] px-7 py-4 text-sm font-medium text-white hover:bg-[#26292E]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#E04F26]" aria-hidden="true" />
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#waitlist"
                  className="rams-ease inline-flex items-center justify-center border border-[#C4C8C1] bg-white px-7 py-4 text-sm font-normal text-[#111213] hover:border-[#111213]"
                >
                  {dict.hero.secondaryCta}
                </a>
              </div>

              <p className="mt-6 font-mono-tabular text-xs text-[#7A7F85]">
                {locale === 'zh-HK'
                  ? '年度會籍 HK$2,880 起 · HK$500 可退還訂金 · 7 個工作天 100% 原路退款 · 絕無自動扣款'
                  : 'Annual cadences from HK$2,880 · HK$500 refundable deposit · 7-business-day 100% refund · No automatic balance charge'}
              </p>
            </div>

            {/* Gallery Frame: The Anodized Assay Block (Borosilicate Vials in 6061-T6 Aluminum) */}
            <figure className="mt-16 sm:mt-24">
              <div className="border border-[#DCDFD9] bg-white p-4 sm:p-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/anodized-assay-block.jpg"
                  alt={
                    locale === 'zh-HK'
                      ? 'Baseline 6061-T6 陽極氧化鋁採樣基座、硼矽玻璃靜脈採樣瓶與直向全螢幕 OLED 生理指標讀數平板（顯示 ApoB 68、HbA1c 5.1%、VO2 51.4）'
                      : 'Baseline 6061-T6 anodized aluminum assay block with optical borosilicate glass venous vials and full-screen portrait OLED biomarker slate'
                  }
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tabular text-xs sm:text-sm text-[#6B7075]">
                <span>
                  {locale === 'zh-HK'
                    ? '6061-T6 陽極氧化鋁採樣基座 · 硼矽玻璃靜脈採樣瓶 · 直向全螢幕 OLED 指標讀數終端'
                    : '6061-T6 anodized aluminum assay block · Borosilicate venous vessels · Portrait OLED biomarker terminal'}
                </span>
                <span>
                  {activePlan.name[locale]} · {formatHkd(activePlan.annualPriceHkd)} {dict.pricing.perYear}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 2: Baseline / Assay / Cadence — 3-Instrument Hardware Suite + High-Contrast OLED Spectrum Console */}
        <section id="overview" aria-labelledby="overview-heading" className="py-24 sm:py-36">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-sm text-[#6B7075]">
                {dict.pillars.eyebrow}
              </p>
              <h2
                id="overview-heading"
                className="mt-4 text-3xl font-normal leading-[1.1] tracking-[-0.032em] text-[#111213] sm:text-5xl"
              >
                {dict.pillars.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#52565B] sm:text-lg">
                {dict.pillars.subtitle}
              </p>
            </div>

            {/* 3-Instrument Gallery + Open Swiss Hairline Columns */}
            <div className="mt-16 grid gap-12 md:grid-cols-3 sm:mt-20">
              {THREE_WORDS.map((item) => (
                <article key={item.num} className="space-y-6">
                  <div className="border border-[#DCDFD9] bg-white p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.imageAlt[locale]}
                      className="aspect-[4/3] w-full object-cover block"
                    />
                  </div>
                  <div className="border-t border-[#DCDFD9] pt-5">
                    <div className="flex items-baseline justify-between">
                      <span className={`font-mono-tabular text-sm font-medium ${item.accent}`}>
                        {item.num}
                      </span>
                      <span className="font-mono-tabular text-xs sm:text-sm text-[#6B7075]">
                        {item.subtitle[locale]}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-normal tracking-[-0.025em] text-[#111213]">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#52565B]">
                      {item.body[locale]}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* High-Contrast Recessed OLED 180-Day Radiation-Spectrum & Vernier Instrument Console */}
            <div className="mt-20 border border-[#262E3A] bg-[#07090C] p-6 text-[#F4F7FA] shadow-[0_24px_60px_rgba(7,9,12,0.18)] sm:mt-28 sm:p-12">
              {/* Instrument Chassis Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E2631] pb-7">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-[#36D399] shadow-[0_0_10px_#36D399]"
                      aria-hidden="true"
                    />
                    <p className="font-mono-tabular text-sm text-[#B8C4D0]">
                      {locale === 'zh-HK'
                        ? '180 天縱向頻譜游標儀 · 香港同齡百分位分佈參照'
                        : '180-day longitudinal vernier instrument · Hong Kong age-adjusted spectrum'}
                    </p>
                  </div>
                  <h3 className="mt-2 text-2xl font-normal tracking-[-0.025em] text-white sm:text-3xl">
                    {BRAND_CONFIG.nameEn}
                    {locale === 'zh-HK' ? ` · ${BRAND_CONFIG.nameZh}` : ''} — {activePlan.name[locale]}
                  </h3>
                </div>
                <span className="border border-[#36D399]/45 bg-[#12805C]/25 px-3.5 py-1.5 font-mono-tabular text-sm text-[#36D399]">
                  {locale === 'zh-HK' ? 'T0 → T+180 天實測校準' : 'T0 → T+180d calibrated'}
                </span>
              </div>

              {/* Active Channel Radiation-Screen Spectrum & Millimeter Vernier Window */}
              <div className="mt-8 border border-[#1E2631] bg-[#040608] p-5 sm:p-9">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border border-[#2A3544] bg-[#0F141B] px-2.5 py-0.5 font-mono-tabular text-xs text-[#36D399]">
                        CH {featuredMarker.index}
                      </span>
                      <span className="font-mono-tabular text-sm text-[#A8B4C2]">
                        {featuredMarker.source[locale]}
                      </span>
                    </div>
                    <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
                      {featuredMarker.name[locale]}
                    </p>
                    <p className="font-mono-tabular text-sm text-[#9FB0C2]">
                      {locale === 'zh-HK' ? '前次基準 T0: ' : 'Prior baseline T0: '}
                      <span className="text-white">
                        {featuredMarker.priorValue} {featuredMarker.unit}
                      </span>
                      {' · '}
                      <span
                        className={
                          featuredMarker.isThresholdCursor ? 'text-[#FF6B42]' : 'text-[#36D399]'
                        }
                      >
                        {featuredMarker.deltaLabel[locale]}
                      </span>
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="flex items-baseline gap-2 sm:justify-end">
                      <span className="text-5xl font-normal leading-none tracking-[-0.035em] text-white tabular-nums sm:text-6xl">
                        {featuredMarker.value}
                      </span>
                      <span className="font-mono-tabular text-lg text-[#B8C4D0] sm:text-xl">
                        {featuredMarker.unit}
                      </span>
                    </div>
                    <p
                      className={`mt-2 font-mono-tabular text-sm sm:text-base ${
                        featuredMarker.isThresholdCursor ? 'text-[#FF6B42]' : 'text-[#36D399]'
                      }`}
                    >
                      {featuredMarker.note[locale]}
                    </p>
                  </div>
                </div>

                {/* Quantized 40-Channel Radiation-Screen Stepped Histogram & Vernier Graticule */}
                <div className="mt-7 w-full overflow-x-auto">
                  <svg
                    viewBox="0 0 800 196"
                    className="h-auto w-full min-w-[540px] select-none"
                    role="img"
                    aria-label={`${featuredMarker.name[locale]}: ${featuredMarker.value} ${featuredMarker.unit}`}
                  >
                    {/* Backlit Graticule Mesh */}
                    {[34, 68, 102, 136].map((y) => (
                      <rect
                        key={y}
                        x={24}
                        y={y}
                        width={752}
                        height={1}
                        fill="#141D28"
                      />
                    ))}
                    {[10, 25, 50, 75, 90].map((pct) => {
                      const gx = 24 + (pct / 100) * 752;
                      return (
                        <rect
                          key={pct}
                          x={gx}
                          y={20}
                          width={1}
                          height={124}
                          fill="#16202C"
                        />
                      );
                    })}

                    {/* Optimal Target Band Backdrop */}
                    {(() => {
                      const [tStart, tEnd] = featuredMarker.targetRange;
                      const x1 = 24 + (tStart / 100) * 752;
                      const x2 = 24 + (tEnd / 100) * 752;
                      return (
                        <g>
                          <rect
                            x={x1}
                            y={18}
                            width={x2 - x1}
                            height={126}
                            fill="#12805C"
                            fillOpacity="0.18"
                          />
                          <rect
                            x={x1}
                            y={18}
                            width={1}
                            height={126}
                            fill="#36D399"
                            fillOpacity="0.45"
                          />
                          <rect
                            x={x2}
                            y={18}
                            width={1}
                            height={126}
                            fill="#36D399"
                            fillOpacity="0.45"
                          />
                          <text
                            x={x1 + 8}
                            y={32}
                            fill="#36D399"
                            fontSize="12"
                            fontFamily="var(--font-unit), sans-serif"
                          >
                            {locale === 'zh-HK'
                              ? `理想目標區間 · P${tStart}–P${tEnd}`
                              : `Target band · P${tStart}–P${tEnd}`}
                          </text>
                        </g>
                      );
                    })()}

                    {/* 40 Stepped Quantized Cohort Spectrum Bars */}
                    {SPECTRUM_BINS.map((binPct, idx) => {
                      const [tStart, tEnd] = featuredMarker.targetRange;
                      const dist = (binPct - featuredMarker.peakPct) / 24;
                      const norm = Math.exp(-0.5 * dist * dist);
                      const barH = Math.max(12, Math.round(14 + norm * 96));
                      const bx = 24 + idx * (752 / 40) + 2;
                      const bw = 752 / 40 - 4;
                      const by = 144 - barH;
                      const inTarget = binPct >= tStart && binPct <= tEnd;
                      const isNearCursor = Math.abs(binPct - featuredMarker.positionPct) <= 1.6;
                      const cursorColor = featuredMarker.isThresholdCursor ? '#FF5A2E' : '#36D399';
                      const fill = isNearCursor
                        ? cursorColor
                        : inTarget
                          ? '#15946B'
                          : '#1D2734';
                      const capColor = isNearCursor
                        ? '#FFFFFF'
                        : inTarget
                          ? '#36D399'
                          : '#334255';

                      return (
                        <g key={idx}>
                          <rect
                            x={bx}
                            y={by}
                            width={bw}
                            height={barH}
                            fill={fill}
                            fillOpacity={isNearCursor ? '0.95' : inTarget ? '0.78' : '0.85'}
                          />
                          <rect x={bx} y={by} width={bw} height={2.5} fill={capColor} />
                        </g>
                      );
                    })}

                    {/* Prior T0 Ghost Marker */}
                    {(() => {
                      const px = 24 + (featuredMarker.priorPct / 100) * 752;
                      return (
                        <g>
                          <rect
                            x={px - 0.75}
                            y={28}
                            width={1.5}
                            height={120}
                            fill="#8D9DB0"
                            fillOpacity="0.65"
                          />
                          <text
                            x={px - 6}
                            y={24}
                            textAnchor="end"
                            fill="#9FB0C2"
                            fontSize="12"
                            fontFamily="var(--font-unit), sans-serif"
                          >
                            {`T0 · P${featuredMarker.priorPct}`}
                          </text>
                        </g>
                      );
                    })()}

                    {/* Active T+180d High-Contrast Instrument Cursor & Reticle */}
                    {(() => {
                      const cx = 24 + (featuredMarker.positionPct / 100) * 752;
                      const activeHex = featuredMarker.isThresholdCursor ? '#FF5A2E' : '#36D399';
                      const boxX = Math.min(cx - 46, 680);
                      return (
                        <g>
                          <rect
                            x={cx - 1.25}
                            y={14}
                            width={2.5}
                            height={142}
                            fill={activeHex}
                          />
                          <polygon
                            points={`${cx - 6},12 ${cx + 6},12 ${cx},21`}
                            fill={activeHex}
                          />
                          <polygon
                            points={`${cx - 5},158 ${cx + 5},158 ${cx},150`}
                            fill={activeHex}
                          />
                          <rect x={boxX} y={4} width={92} height={18} fill={activeHex} />
                          <rect x={boxX + 1} y={5} width={90} height={16} fill="#0D131B" />
                          <text
                            x={boxX + 46}
                            y={17}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="12"
                            fontFamily="var(--font-unit), sans-serif"
                          >
                            {`T+180d · P${featuredMarker.positionPct}`}
                          </text>
                        </g>
                      );
                    })()}

                    {/* Machined Millimeter Vernier Ruler */}
                    <rect x={24} y={148} width={752} height={1} fill="#3B4859" />
                    {Array.from({ length: 41 }, (_, i) => {
                      const pct = i * 2.5;
                      const tx = 24 + (pct / 100) * 752;
                      const isMajor = pct % 25 === 0 || pct === 10 || pct === 90;
                      return (
                        <g key={i}>
                          <rect
                            x={tx - (isMajor ? 0.75 : 0.5)}
                            y={148}
                            width={isMajor ? 1.5 : 1}
                            height={isMajor ? 14 : 7}
                            fill={isMajor ? '#A8B4C2' : '#465468'}
                          />
                          {isMajor && pct > 0 && pct < 100 ? (
                            <text
                              x={tx}
                              y={180}
                              textAnchor="middle"
                              fill="#B8C4D0"
                              fontSize="13"
                              fontFamily="var(--font-unit), sans-serif"
                            >
                              {`P${pct}`}
                            </text>
                          ) : null}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* 4 Tactile Biomarker Channel Selector Cards with Segmented OLED Bar Meters */}
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {SAMPLE_BIOMARKERS.map((marker, idx) => {
                  const isSelected = idx === activeMarkerIdx;
                  const activeAccent = marker.isThresholdCursor
                    ? 'border-[#FF5A2E]'
                    : 'border-[#36D399]';
                  return (
                    <button
                      key={marker.index}
                      type="button"
                      onClick={() => setActiveMarkerIdx(idx)}
                      aria-pressed={isSelected}
                      className={`rams-ease cursor-pointer border p-5 text-left sm:p-6 ${
                        isSelected
                          ? `${activeAccent} bg-[#0D131A]`
                          : 'border-[#1E2631] bg-[#0A0E13] hover:border-[#3A4658]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div>
                          <span className="font-mono-tabular text-xs text-[#36D399]">
                            {marker.index}
                          </span>
                          <span className="ml-2.5 text-base font-medium text-white sm:text-lg">
                            {marker.name[locale]}
                          </span>
                          <span className="mt-0.5 block font-mono-tabular text-xs sm:text-sm text-[#9FB0C2]">
                            {marker.source[locale]} · {marker.deltaLabel[locale]}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-normal tracking-[-0.03em] text-white tabular-nums sm:text-3xl">
                            {marker.value}
                          </span>
                          <span className="ml-1.5 font-mono-tabular text-sm text-[#B8C4D0]">
                            {marker.unit}
                          </span>
                        </div>
                      </div>

                      {/* 24-Segment Quantized OLED Phosphor Vernier Meter */}
                      <div className="mt-4 flex h-3.5 w-full items-stretch gap-1">
                        {MINI_SEGMENTS.map((segPct, sIdx) => {
                          const [tStart, tEnd] = marker.targetRange;
                          const isCursor = Math.abs(segPct - marker.positionPct) <= 2.3;
                          const inBand = segPct >= tStart && segPct <= tEnd;
                          const segClass = isCursor
                            ? marker.isThresholdCursor
                              ? 'bg-[#FF5A2E] shadow-[0_0_8px_#FF5A2E]'
                              : 'bg-[#FFFFFF] shadow-[0_0_8px_#36D399]'
                            : inBand && segPct <= marker.positionPct
                              ? 'bg-[#36D399]'
                              : inBand
                                ? 'bg-[#12805C]/55'
                                : 'bg-[#1B2430]';
                          return <span key={sIdx} className={`flex-1 ${segClass}`} />;
                        })}
                      </div>

                      <div className="mt-2.5 flex justify-between font-mono-tabular text-xs sm:text-sm">
                        <span className="text-[#8D9DB0]">
                          {`T0: ${marker.priorValue} ${marker.unit}`}
                        </span>
                        <span
                          className={
                            marker.isThresholdCursor ? 'text-[#FF6B42]' : 'text-[#36D399]'
                          }
                        >
                          {marker.note[locale]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 grid gap-8 border-t border-[#1E2631] pt-8 sm:grid-cols-2">
                <div>
                  <span className="block font-mono-tabular text-sm text-[#9FB0C2]">
                    {locale === 'zh-HK' ? '濃縮一頁式教練執行方案' : 'Distilled one-page coach plan'}
                  </span>
                  <span className="mt-1.5 block text-base font-normal text-white">
                    {locale === 'zh-HK'
                      ? '3× Zone 2（215 W 上限） · 每日 145 g 蛋白質 · 每週 3× 乾蒸桑拿 88°C'
                      : '3× Zone 2 (215 W ceiling) · 145 g/day protein target · 3× dry sauna at 88°C'}
                  </span>
                </div>
                <div>
                  <span className="block font-mono-tabular text-sm text-[#9FB0C2]">
                    {locale === 'zh-HK' ? '香港核心 ＋ 西九十四分鐘跨境專線' : 'Onshore Hong Kong + 14-minute heavy imaging'}
                  </span>
                  <span className="mt-1.5 block text-base font-normal text-[#36D399]">
                    {locale === 'zh-HK'
                      ? '73 個香港化驗與訓練空間 · 按需連接 40 個 JCI 3T 影像及熱療空間'
                      : '73 Hong Kong lab & training spaces · Optional 40 JCI 3T MRI & thermal partners'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Assay 01 / 02 / 04 Membership Cadence */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* SECTION 4: Spacious Batch 01 Reservation + Waitlist */}
        <section className="py-24 sm:py-36">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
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

      <ComplianceFooter
        locale={locale}
        dict={dict}
        tier={selectedTier}
        utm={initialUtm}
      />
    </div>
  );
}
