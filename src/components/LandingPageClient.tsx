'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowDownRight,
  ChevronDown,
  ClipboardCheck,
  Dna,
  HeartPulse,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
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

type PreviewTab = 'metabolic' | 'functional' | 'recovery';

const PREVIEW_DATA: Record<
  PreviewTab,
  {
    label: Record<Locale, string>;
    scoreLabel: Record<Locale, string>;
    scoreValue: string;
    deltaLabel: Record<Locale, string>;
    metrics: Array<{
      name: Record<Locale, string>;
      value: string;
      status: Record<Locale, string>;
      fillPercent: number;
    }>;
  }
> = {
  metabolic: {
    label: { en: 'Metabolic & Lipid', 'zh-HK': '代謝與血脂' },
    scoreLabel: { en: 'Biological Age Pace', 'zh-HK': '生物年齡節奏' },
    scoreValue: '0.84×',
    deltaLabel: { en: '−3.4 yrs vs. chronological baseline', 'zh-HK': '較實際年齡基準年輕 3.4 歲' },
    metrics: [
      {
        name: { en: 'ApoB Reference', 'zh-HK': 'ApoB 指標' },
        value: '72 mg/dL',
        status: { en: 'Optimal Zone', 'zh-HK': '理想區間' },
        fillPercent: 86,
      },
      {
        name: { en: 'Fasting Insulin', 'zh-HK': '空腹胰島素' },
        value: '4.1 µIU/mL',
        status: { en: 'Steady Trend', 'zh-HK': '穩定趨勢' },
        fillPercent: 82,
      },
      {
        name: { en: 'hs-CRP Balance', 'zh-HK': '超敏 C 反應蛋白' },
        value: '0.4 mg/L',
        status: { en: 'Calm Baseline', 'zh-HK': '平穩基準' },
        fillPercent: 91,
      },
    ],
  },
  functional: {
    label: { en: 'VO₂ Max & DEXA', 'zh-HK': 'VO₂ Max 及 DEXA' },
    scoreLabel: { en: 'Cardiorespiratory Percentile', 'zh-HK': '心肺適能百分位' },
    scoreValue: 'Top 12%',
    deltaLabel: { en: '+6.2% aerobic capacity over 6 mos', 'zh-HK': '過去 6 個月有氧適能提升 6.2%' },
    metrics: [
      {
        name: { en: 'VO₂ Max Peak', 'zh-HK': '最大攝氧量' },
        value: '49.5 mL/kg/min',
        status: { en: 'High Capacity', 'zh-HK': '高適能水平' },
        fillPercent: 88,
      },
      {
        name: { en: 'Appendicular Lean Index', 'zh-HK': '四肢淨肌肉指數' },
        value: '8.4 kg/m²',
        status: { en: 'Balanced Mass', 'zh-HK': '均衡肌肉量' },
        fillPercent: 84,
      },
      {
        name: { en: 'Bone Mineral T-Score', 'zh-HK': '骨質密度 T 值' },
        value: '+0.8 SD',
        status: { en: 'Strong Density', 'zh-HK': '理想骨密度' },
        fillPercent: 90,
      },
    ],
  },
  recovery: {
    label: { en: 'Recovery & Minerals', 'zh-HK': '恢復與微量營養' },
    scoreLabel: { en: 'Cellular Recovery Index', 'zh-HK': '細胞恢復指數' },
    scoreValue: '91 / 100',
    deltaLabel: { en: 'Clinician-reviewed wellness roadmap', 'zh-HK': '由專業臨床團隊審閱之優化方案' },
    metrics: [
      {
        name: { en: 'Vitamin D (25-OH)', 'zh-HK': '維他命 D (25-OH)' },
        value: '46 ng/mL',
        status: { en: 'Target Met', 'zh-HK': '達標水平' },
        fillPercent: 89,
      },
      {
        name: { en: 'Ferritin Reserve', 'zh-HK': '鐵蛋白儲備' },
        value: '98 ng/mL',
        status: { en: 'Optimal Zone', 'zh-HK': '理想區間' },
        fillPercent: 80,
      },
      {
        name: { en: 'Omega-3 Index', 'zh-HK': 'Omega-3 指數' },
        value: '8.2%',
        status: { en: 'Optimal Zone', 'zh-HK': '理想區間' },
        fillPercent: 87,
      },
    ],
  },
};

function PillarIcon({ id }: { id: 'biomarkers' | 'functional' | 'bioage' | 'action_plan' }) {
  switch (id) {
    case 'biomarkers':
      return <Dna className="h-5 w-5 text-[#6E63B5]" aria-hidden="true" />;
    case 'functional':
      return <HeartPulse className="h-5 w-5 text-[#C26D82]" aria-hidden="true" />;
    case 'bioage':
      return <TrendingUp className="h-5 w-5 text-[#5A589C]" aria-hidden="true" />;
    case 'action_plan':
      return <ClipboardCheck className="h-5 w-5 text-[#8A6FB8]" aria-hidden="true" />;
  }
}

export function LandingPageClient({
  initialLocale,
  initialTier,
  initialUtm,
  stripeConfigured,
}: LandingPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [selectedTier, setSelectedTier] = useState<TierId>(initialTier);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('metabolic');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const dict = getDictionary(locale);
  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  const activePlan = getPlanById(selectedTier);
  const preview = PREVIEW_DATA[previewTab];
  const privacyHref = buildHrefWithParams('/privacy', {
    lang: locale,
    tier: selectedTier,
    utm: initialUtm,
  });
  const complianceHref = buildHrefWithParams('/compliance', {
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
    // Track initial landing view once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.vela-reveal'));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      } else {
        el.setAttribute('data-reveal', 'visible');
      }
    }

    return () => observer.disconnect();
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
    <div className="min-h-screen flex flex-col">
      {/* Frosted Obsidian-Silver Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E1117]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#5A589C]/40 to-[#C26D82]/35">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#A9A4E8] to-[#E6A4B4]" />
            </span>
            <div>
              <span className="block text-sm font-semibold tracking-wide text-white">
                {brandName}
              </span>
              <span className="hidden text-[11px] text-[#9BA7BC] sm:block">
                {dict.nav.brandTagline}
              </span>
            </div>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 text-xs font-medium text-[#C8D0E0] md:flex"
          >
            <a href="#pillars" className="transition-colors hover:text-white">
              {dict.nav.pillarsLink}
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              {dict.nav.pricingLink}
            </a>
            <a href="#waitlist" className="transition-colors hover:text-white">
              {dict.nav.waitlistLink}
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              {dict.nav.faqLink}
            </a>
            <Link href={privacyHref} className="transition-colors hover:text-white">
              {locale === 'zh-HK' ? '私隱聲明' : 'Privacy'}
            </Link>
            <Link href={complianceHref} className="transition-colors hover:text-white">
              {locale === 'zh-HK' ? '合規條款' : 'Compliance'}
            </Link>
            <Link
              href="/telemetry"
              className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[#D7DFEC] transition-colors hover:border-[#8A6FB8] hover:text-white"
            >
              {dict.nav.telemetryLink}
            </Link>
          </nav>

          <LanguageSwitcher
            locale={locale}
            pathname="/"
            tier={selectedTier}
            utm={initialUtm}
            labelEn={dict.nav.langSwitchEn}
            labelZh={dict.nav.langSwitchZh}
            variant="dark"
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: Deep Obsidian-Slate with Silver-Indigo / Rose-Slate Ambient Mesh */}
        <section className="relative overflow-hidden bg-[#0E1117] pb-20 pt-14 text-[#F3F5F8] sm:pb-28 sm:pt-20">
          {/* Ambient slow-drifting radial mesh */}
          <div
            aria-hidden="true"
            className="vela-ambient-mesh pointer-events-none absolute inset-0 opacity-85"
            style={{
              background:
                'radial-gradient(62% 52% at 22% 18%, rgba(90, 88, 156, 0.34) 0%, transparent 70%), radial-gradient(48% 48% at 82% 24%, rgba(194, 109, 130, 0.22) 0%, transparent 68%), radial-gradient(50% 50% at 54% 90%, rgba(138, 111, 184, 0.2) 0%, transparent 70%)',
            }}
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Narrative */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-[#D8DFEC] backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-[#E39BAE]" aria-hidden="true" />
                    <span>{dict.hero.badge}</span>
                  </div>
                  <span className="rounded-full border border-[#8A6FB8]/35 bg-[#5A589C]/20 px-3 py-1 font-mono text-[10px] tracking-wider text-[#DCD6F7]">
                    {locale === 'zh-HK'
                      ? 'AI 縱向趨勢整合引擎'
                      : 'ADAPTIVE BIOMARKER INTELLIGENCE'}
                  </span>
                </div>

                <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  {dict.hero.headline}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C8D0E0] sm:text-lg">
                  {dict.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href="#reserve"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5A589C] via-[#6E63B5] to-[#B56576] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_rgba(110,99,181,0.65)] transition-all duration-300 hover:opacity-95"
                  >
                    <span>{dict.hero.primaryCta}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#waitlist"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.05] px-7 py-3.5 text-sm font-semibold text-[#E8EDF5] backdrop-blur-md transition-colors duration-300 hover:border-white/35 hover:bg-white/10"
                  >
                    {dict.hero.secondaryCta}
                  </a>
                </div>

                <ul className="mt-9 grid gap-2.5 text-xs text-[#C8D0E0] sm:grid-cols-2">
                  {dict.hero.trustPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26D82]"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Interactive Glassmorphic Biomarker Preview Widget */}
              <div className="lg:col-span-5">
                <div className="vela-float-widget rounded-[1.75rem] border border-white/15 bg-[#141923]/80 p-5 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-6">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2.5">
                      <Activity className="h-4 w-4 text-[#A9A4E8]" aria-hidden="true" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#D7DFEC]">
                          {locale === 'zh-HK' ? 'AI 縱向健康指標預覽' : 'AI Longitudinal Wellness Preview'}
                        </span>
                        <span className="block font-mono text-[10px] text-[#8E9BB2]">
                          SIGNAL SYNTHESIS // MULTI-TIMEPOINT
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#8A6FB8]/40 bg-[#6E63B5]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#DFD8F7]">
                      {activePlan.name[locale]} • {formatHkd(activePlan.annualPriceHkd)}
                    </span>
                  </div>

                  {/* Interactive Lens Switcher */}
                  <div
                    className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1"
                    role="tablist"
                    aria-label={
                      locale === 'zh-HK' ? '健康指標類別切換' : 'Wellness preview categories'
                    }
                  >
                    {(['metabolic', 'functional', 'recovery'] as const).map((tabKey) => {
                      const active = previewTab === tabKey;
                      return (
                        <button
                          key={tabKey}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setPreviewTab(tabKey)}
                          className={`cursor-pointer rounded-xl px-2 py-2 text-[11px] font-medium transition-all duration-300 ${
                            active
                              ? 'bg-gradient-to-r from-[#5A589C] to-[#8A6FB8] text-white shadow-xs'
                              : 'text-[#A6B2C8] hover:text-white'
                          }`}
                        >
                          {PREVIEW_DATA[tabKey].label[locale]}
                        </button>
                      );
                    })}
                  </div>

                  {/* Summary Stat */}
                  <div className="mt-4 rounded-2xl border border-white/12 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs text-[#B8C2D4]">
                        {preview.scoreLabel[locale]}
                      </span>
                      <span className="font-mono text-2xl font-semibold text-white">
                        {preview.scoreValue}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#E3A6B5]">{preview.deltaLabel[locale]}</p>
                  </div>

                  {/* Metric Bars */}
                  <div className="mt-4 space-y-3">
                    {preview.metrics.map((metric) => (
                      <div
                        key={metric.name.en}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#E5EBF5]">{metric.name[locale]}</span>
                          <span className="font-mono font-semibold text-white">
                            {metric.value}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#6E63B5] via-[#8A6FB8] to-[#C26D82] transition-all duration-500"
                              style={{ width: `${metric.fillPercent}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-[#A6B2C8]">
                            {metric.status[locale]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* AI-native adaptive synthesis strip */}
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#8A6FB8]/25 bg-[#5A589C]/12 px-3.5 py-2.5 text-[11px] text-[#DCE1EE]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C6BEEF]">
                      {locale === 'zh-HK' ? '智能趨勢摘要' : 'ADAPTIVE SYNTHESIS'}
                    </span>
                    <span className="text-right text-[#D7DFEC]">
                      {locale === 'zh-HK'
                        ? '結合血液標記 + 體能基準，由專業臨床團隊審閱'
                        : 'Biomarker + functional synthesis • Clinician-reviewed'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Pillars Section */}
        <section id="pillars" aria-labelledby="pillars-heading" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="vela-reveal mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5A589C]">
                {dict.pillars.eyebrow}
              </p>
              <h2
                id="pillars-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#141923] sm:text-4xl"
              >
                {dict.pillars.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5568] sm:text-lg">
                {dict.pillars.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {dict.pillars.items.map((pillar) => (
                <article
                  key={pillar.id}
                  className="vela-reveal vela-card-transition rounded-3xl border border-[#7E8CA5]/25 bg-white/85 p-6 shadow-[0_14px_38px_-24px_rgba(20,25,35,0.22)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#5A589C]/20 bg-[#5A589C]/8">
                      <PillarIcon id={pillar.id} />
                    </div>
                    <span className="rounded-full bg-[#E7EBF2] px-2.5 py-1 text-[11px] font-semibold text-[#3E4756]">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#141923]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Annual Pricing Tiers */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* Founding-Member HK$500 Refundable Deposit Card */}
        <ReservationCard
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId) => handleSelectTier(tierId)}
          utm={initialUtm}
          stripeConfigured={stripeConfigured}
        />

        {/* Priority Waitlist & Qualification Form */}
        <WaitlistForm
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId) => handleSelectTier(tierId)}
          utm={initialUtm}
        />

        {/* FAQ Section */}
        <section id="faq" aria-labelledby="faq-heading" className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5A589C]">
                {dict.faq.eyebrow}
              </p>
              <h2
                id="faq-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#141923]"
              >
                {dict.faq.title}
              </h2>
            </div>

            <div className="mt-10 space-y-3.5">
              {dict.faq.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-[#7E8CA5]/25 bg-white/90 transition-colors hover:border-[#6E63B5]/40"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#141923] sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5A589C] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-[#7E8CA5]/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#4A5568]">
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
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
