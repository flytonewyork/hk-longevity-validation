'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { getDictionary, resolveLocale } from '@/lib/i18n';
import type { Locale, TierId } from '@/lib/types';
import { buildHrefWithParams, extractUtmParams } from '@/lib/utm';
import { ComplianceFooter } from '@/components/ComplianceFooter';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

function CheckoutCancelContent() {
  const searchParams = useSearchParams();
  const initialLocale = resolveLocale({
    searchParamLang: searchParams.get('lang'),
  });
  const [locale, setLocale] = useState<Locale>(initialLocale);

  const rawTier = searchParams.get('tier')?.trim();
  const tier: TierId =
    rawTier === 'essential' || rawTier === 'core' || rawTier === 'executive'
      ? rawTier
      : 'core';
  const utm = extractUtmParams(searchParams);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
  }, [locale]);

  const dict = getDictionary(locale);
  const backHref = buildHrefWithParams('/', {
    lang: locale,
    tier,
    utm,
  });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[#7E8CA5]/20 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A589C] hover:text-[#141923]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.checkoutCancel.backHomeCta}</span>
          </Link>

          <LanguageSwitcher
            locale={locale}
            pathname="/checkout/cancel"
            tier={tier}
            utm={utm}
            variant="light"
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-[#7E8CA5]/25 bg-white/95 p-7 shadow-[0_24px_60px_-28px_rgba(20,25,35,0.22)] sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7E8CA5]/30 bg-[#E7EBF2] px-3.5 py-1.5 text-xs font-semibold text-[#3E4756]">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.checkoutCancel.badge}</span>
            </span>

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#141923] sm:text-3xl">
              {dict.checkoutCancel.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {dict.checkoutCancel.body}
            </p>
            <p className="mt-4 rounded-xl border border-[#5A589C]/20 bg-[#F7F9FC] p-4 text-xs leading-relaxed text-[#3E4756]">
              {dict.checkoutCancel.refundReminder}
            </p>

            <div className="mt-8">
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#141923] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A589C]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{dict.checkoutCancel.backHomeCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={tier} utm={utm} />
    </div>
  );
}

export default function CheckoutCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F3F5F8] text-sm text-[#4A5568]">
          Loading…
        </div>
      }
    >
      <CheckoutCancelContent />
    </Suspense>
  );
}
