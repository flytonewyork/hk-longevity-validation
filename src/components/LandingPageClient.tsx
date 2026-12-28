'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { getPlanById } from '@/config/plans';
import { trackPageView, trackTierSelected } from '@/lib/analytics';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';
import { ComplianceFooter } from './ComplianceFooter';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LongevityProtocol3D } from './LongevityProtocol3D';
import { PricingTiers } from './PricingTiers';
import { ProtocolWorkbench } from './ProtocolWorkbench';
import { ReservationCard } from './ReservationCard';
import { WaitlistForm } from './WaitlistForm';

export interface LandingPageClientProps {
  initialLocale: Locale;
  initialTier: TierId;
  initialUtm: UtmParams;
  stripeConfigured: boolean;
}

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
      {/* Ultra-Minimal Obsidian Architectural Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1016]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
            <span className="h-2 w-2 rounded-full bg-[#C85C6E] shadow-[0_0_8px_#C85C6E]" />
            <span>{brandName}</span>
            <span className="hidden text-[#68738A] sm:inline">{'//'} HK</span>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E99B0] md:flex"
          >
            <a href="#demo" className="transition-colors hover:text-white">
              00 {locale === 'zh-HK' ? '3D 模型' : 'STAGE'}
            </a>
            <a href="#workbench" className="transition-colors hover:text-white">
              01 {locale === 'zh-HK' ? '據點網絡' : 'ENDPOINTS'}
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              02 {locale === 'zh-HK' ? '計劃' : 'SPECS'}
            </a>
            <a href="#reserve" className="transition-colors hover:text-white">
              03 {locale === 'zh-HK' ? '預留' : 'RESERVE'}
            </a>
            <Link href="/telemetry" className="transition-colors hover:text-white">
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
              variant="dark"
              onLocaleChange={setLocale}
            />
            <a
              href="#reserve"
              className="te-key hidden rounded-sm bg-[#F2F4F8] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D1016] hover:bg-white sm:inline-flex"
            >
              {locale === 'zh-HK' ? '預留 HK$500' : 'RESERVE HK$500'}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* CHAPTER 00: Full-Bleed Interactive GLSL Three.js Stage */}
        <LongevityProtocol3D locale={locale} selectedTier={selectedTier} />

        {/* CHAPTER 01: Interactive Teenage Engineering HK Physical Endpoint Workbench */}
        <ProtocolWorkbench locale={locale} />

        {/* CHAPTER 02: Full-Bleed Architectural Spec Sheet Pricing */}
        <PricingTiers
          locale={locale}
          dict={dict}
          selectedTier={selectedTier}
          onSelectTier={(tierId, annualPriceHkd) => handleSelectTier(tierId, annualPriceHkd)}
        />

        {/* CHAPTER 03: Dominant Reserve Console (7 col) + Quiet Waitlist Rail (5 col) */}
        <section className="border-b border-[#D3D7DF] bg-[#ECEEF1]">
          <div className="mx-auto max-w-7xl border-x border-[#D3D7DF]">
            <div className="grid divide-y divide-[#D3D7DF] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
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

      {/* CHAPTER 04: Quiet Architectural Legal Basement (UMAO + Early-Access Refund + PDPO PICS) */}
      <ComplianceFooter
        locale={locale}
        dict={dict}
        tier={selectedTier}
        utm={initialUtm}
      />
    </div>
  );
}
