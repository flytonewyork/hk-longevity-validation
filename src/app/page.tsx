import { cookies, headers } from 'next/headers';
import type { Metadata } from 'next';
import { LandingPageClient } from '@/components/LandingPageClient';
import { LOCALE_COOKIE_NAME, getDictionary, resolveLocale } from '@/lib/i18n';
import { isStripeLiveConfigured } from '@/lib/stripe';
import type { TierId } from '@/lib/types';
import { extractUtmParams } from '@/lib/utm';

export const dynamic = 'force-dynamic';

type RawSearchParams = Record<string, string | string[] | undefined>;

function resolveTierParam(rawTier: string | string[] | undefined): TierId {
  const value = Array.isArray(rawTier) ? rawTier[0] : rawTier;
  if (value === 'essential' || value === 'core' || value === 'executive') {
    return value;
  }
  return 'core';
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const cookieStore = await cookies();
  const headerStore = await headers();

  const locale = resolveLocale({
    searchParamLang: params.lang,
    cookieLang: cookieStore.get(LOCALE_COOKIE_NAME)?.value,
    acceptLanguage: headerStore.get('accept-language'),
  });

  const dict = getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const headerStore = await headers();

  const locale = resolveLocale({
    searchParamLang: params.lang,
    cookieLang: cookieStore.get(LOCALE_COOKIE_NAME)?.value,
    acceptLanguage: headerStore.get('accept-language'),
  });

  const initialTier = resolveTierParam(params.tier);
  const initialUtm = extractUtmParams(params);
  const stripeConfigured = isStripeLiveConfigured();

  return (
    <LandingPageClient
      initialLocale={locale}
      initialTier={initialTier}
      initialUtm={initialUtm}
      stripeConfigured={stripeConfigured}
    />
  );
}
