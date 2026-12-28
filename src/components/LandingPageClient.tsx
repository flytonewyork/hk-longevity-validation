'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { getPlanById } from '@/config/plans';
import { trackPageView, trackTierSelected } from '@/lib/analytics';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LongevityProtocol3D } from './LongevityProtocol3D';
import { PricingTiers } from './PricingTiers';
import { ReservationCard } from './ReservationCard';
import { WaitlistForm } from './WaitlistForm';

export interface LandingPageClientProps {
  initialLocale: Locale;
  initialTier: TierId;
  initialUtm: UtmParams;
  stripeConfigured: boolean;
}

const LOOP_STEPS = [
  {
    code: '01',
    title: { en: 'MEASURE', 'zh-HK': '全面量化' },
    stat: { en: '100+ Blood · DEXA · VO₂', 'zh-HK': '100+ 血液 · DEXA · VO₂' },
    visual: (
      <div className="flex h-9 items-end gap-1.5" aria-hidden="true">
        {[34, 48, 30, 74, 58, 86, 68, 94, 78, 90].map((pct, i) => (
          <span
            key={i}
            style={{ height: `${pct}%` }}
            className={`flex-1 rounded-sm ${
              i === 3 || i === 7 ? 'bg-[#C96678]' : 'bg-[#565892]/45'
            }`}
          />
        ))}
      </div>
    ),
  },
  {
    code: '02',
    title: { en: 'SYNTHESIZE', 'zh-HK': '趨勢整合' },
    stat: { en: 'AI Trends · Clinician Review', 'zh-HK': 'AI 縱向趨勢 · 臨床審閱' },
    visual: (
      <div className="flex h-9 items-center gap-2" aria-hidden="true">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#DCE2EC]">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#565892] to-[#C96678]" />
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#565892]">0.81×</span>
      </div>
    ),
  },
  {
    code: '03',
    title: { en: 'ACT IN HK', 'zh-HK': '實體據點' },
    stat: { en: 'Labs · Physio · Diet · Sauna', 'zh-HK': '化驗 · 物理 · 膳食 · 桑拿' },
    visual: (
      <div className="flex h-9 items-center justify-between px-1" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#565892]" />
        <span className="h-px flex-1 border-t border-dashed border-[#8E9BB2]" />
        <span className="h-3 w-3 rounded-full bg-[#C96678]" />
        <span className="h-px flex-1 border-t border-dashed border-[#8E9BB2]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#565892]" />
        <span className="h-px flex-1 border-t border-dashed border-[#8E9BB2]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#141923]" />
      </div>
    ),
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
    <div className="min-h-screen flex flex-col">
      {/* Slim Teenage Engineering Instrument Header */}
      <header className="sticky top-0 z-40 border-b border-[#CDD4DF] bg-[#EAEDF2]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#141923]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C96678] shadow-[0_0_8px_rgba(201,102,120,0.6)]" />
            <span>{brandName}</span>
            <span className="hidden text-[#7E8CA5] sm:inline">{'//'} HK 2027</span>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-[#4E596C] md:flex"
          >
            <a href="#demo" className="transition-colors hover:text-[#141923]">
              01 {locale === 'zh-HK' ? '互動示範' : 'DEMO'}
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#141923]">
              02 {locale === 'zh-HK' ? '計劃' : 'PLANS'}
            </a>
            <a href="#reserve" className="transition-colors hover:text-[#141923]">
              03 {locale === 'zh-HK' ? '預留' : 'RESERVE'}
            </a>
            <Link href="/telemetry" className="transition-colors hover:text-[#141923]">
              {locale === 'zh-HK' ? '數據' : 'TELEMETRY'}
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher
              locale={locale}
              pathname="/"
              tier={selectedTier}
              utm={initialUtm}
              labelEn="EN"
              labelZh="繁"
              variant="light"
              onLocaleChange={setLocale}
            />
            <a
              href="#reserve"
              className="hidden items-center gap-1.5 rounded-full bg-[#10131A] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#565892] sm:inline-flex"
            >
              <span>{locale === 'zh-HK' ? '預留 HK$500' : 'RESERVE HK$500'}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* BEAT 1: Hero + Interactive 3D Three.js Longevity Protocol Stage */}
        <section id="demo" className="pb-10 pt-8 sm:pb-14 sm:pt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Crisp Low-Text Hero Header & Unmistakable CTA */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-md border border-[#CDD4DF] bg-white/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E596C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#565892]" />
                  <span>
                    {locale === 'zh-HK'
                      ? '香港創始批次 · 2027 基準'
                      : 'HK FOUNDING COHORT · 2027'}
                  </span>
                </div>

                <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-tight text-[#141923] sm:text-5xl">
                  {locale === 'zh-HK' ? '身體數據，一覽無遺。' : 'Your body, instrumented.'}
                </h1>

                <p className="mt-3.5 text-base leading-relaxed text-[#4E596C]">
                  {locale === 'zh-HK'
                    ? '100+ 生物標記 · DEXA + VO₂ · 直連香港化驗所、訓練、營養師與桑拿復原據點。'
                    : '100+ biomarkers. DEXA + VO₂ max. Connected directly to real HK labs, training, diet & sauna.'}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <a
                    href="#reserve"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10131A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(16,19,26,0.7)] transition-all duration-200 hover:bg-[#565892]"
                  >
                    <span>
                      {locale === 'zh-HK'
                        ? '預留 2027 名額 — HK$500'
                        : 'Reserve 2027 Spot — HK$500'}
                    </span>
                    <ArrowDownRight className="h-4 w-4 text-[#E396A4]" aria-hidden="true" />
                  </a>

                  <a
                    href="#waitlist"
                    className="inline-flex items-center justify-center rounded-xl border border-[#BFC7D4] bg-white/85 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#141923] transition-colors hover:border-[#565892] hover:text-[#565892]"
                  >
                    {locale === 'zh-HK' ? '免費候補' : 'WAITLIST'}
                  </a>
                </div>

                <p className="mt-3 font-mono text-[10px] text-[#5E6A7E]">
                  {locale === 'zh-HK'
                    ? '100% 可退還訂金 · 7 個工作天退款 · 絕不自動扣款'
                    : '100% refundable deposit · 7-day refund · No auto-charge'}
                </p>

                {/* Compact 3-Metric Hardware Strip */}
                <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-[#CDD4DF] pt-5 font-mono">
                  <div>
                    <span className="block text-xl font-semibold text-[#141923]">120+</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#5A6578]">
                      {locale === 'zh-HK' ? '生物標記' : 'MARKERS'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xl font-semibold text-[#141923]">113</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#5A6578]">
                      {locale === 'zh-HK' ? '港深據點' : 'HK/SZ SITES'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xl font-semibold text-[#565892]">HK$500</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#5A6578]">
                      {locale === 'zh-HK' ? '可退還訂金' : 'REFUNDABLE'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Interactive 3D Three.js Longevity Protocol Visualizer */}
              <div className="lg:col-span-7">
                <LongevityProtocol3D locale={locale} selectedTier={selectedTier} />
              </div>
            </div>

            {/* BEAT 2: Ultra-Compact Visual Closed Loop Strip (3 Hardware Tiles) */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {LOOP_STEPS.map((step) => (
                <div
                  key={step.code}
                  className="rounded-2xl border border-[#CDD4DF] bg-[#F7F8FB]/95 p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#565892]">
                    <span>
                      {step.code} {'//'} {step.title[locale]}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C96678]" />
                  </div>
                  <div className="mt-2">{step.visual}</div>
                  <p className="mt-1.5 font-mono text-[11px] font-medium text-[#374151]">
                    {step.stat[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BEAT 3: Compact Hardware Spec Pricing */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* BEAT 4: Unified Side-by-Side Action Dock (Reserve HK$500 + Free Waitlist) */}
        <section className="pb-16 pt-4 sm:pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ReservationCard
                  locale={locale}
                  dict={dict}
                  selectedTier={selectedTier}
                  onSelectTier={(tierId) => handleSelectTier(tierId)}
                  utm={initialUtm}
                  stripeConfigured={stripeConfigured}
                />
              </div>
              <div className="lg:col-span-6">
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

      {/* Bottom Disclaimers, Early-Access Refund Terms & PDPO PICS */}
      <ComplianceFooter
        locale={locale}
        dict={dict}
        tier={selectedTier}
        utm={initialUtm}
      />
    </div>
  );
}
