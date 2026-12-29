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
    <div className="min-h-screen flex flex-col bg-[#F2F3F1] text-[#111213]">
      <header className="border-b border-[#D0D4CE] bg-[#EAECE8]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 font-mono-tabular text-xs font-semibold text-[#111213] hover:text-[#E04F26]"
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
          <div className="rounded-md border border-[#D0D4CE] bg-white p-7 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-xs border border-[#B4B9B2] bg-[#EAECE8] px-3 py-1.5 font-mono-tabular text-xs font-semibold text-[#111213]">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.checkoutCancel.badge}</span>
            </span>

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#111213] sm:text-3xl">
              {dict.checkoutCancel.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4F55] sm:text-base">
              {dict.checkoutCancel.body}
            </p>
            <p className="mt-4 rounded-sm border border-[#D0D4CE] bg-[#F8F9F7] p-4 font-mono-tabular text-xs leading-relaxed text-[#4A4F55]">
              {dict.checkoutCancel.refundReminder}
            </p>

            <div className="mt-8">
              <Link
                href={backHref}
                className="rams-ease inline-flex items-center gap-2 rounded-sm bg-[#111213] px-6 py-3 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#25282C]"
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
        <div className="flex min-h-screen items-center justify-center bg-[#F2F3F1] font-mono-tabular text-xs text-[#4A4F55]">
          LOADING…
        </div>
      }
    >
      <CheckoutCancelContent />
    </Suspense>
  );
}
