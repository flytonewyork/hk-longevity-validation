import { cookies, headers } from 'next/headers';
import type { Metadata } from 'next';
import { PrivacyPageClient } from '@/components/PrivacyPageClient';
import { BRAND_CONFIG } from '@/config/brand';
import { LOCALE_COOKIE_NAME, resolveLocale } from '@/lib/i18n';
import type { TierId } from '@/lib/types';
import { extractUtmParams } from '@/lib/utm';

export const dynamic = 'force-dynamic';

type RawSearchParams = Record<string, string | string[] | undefined>;

function resolveOptionalTierParam(rawTier: string | string[] | undefined): TierId | null {
  const value = Array.isArray(rawTier) ? rawTier[0] : rawTier;
  if (value === 'essential' || value === 'core' || value === 'executive') {
    return value;
  }
  return null;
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

  const brandName = locale === 'zh-HK' ? BRAND_CONFIG.nameZh : BRAND_CONFIG.nameEn;
  return {
    title:
      locale === 'zh-HK'
        ? `私隱政策及收集個人資料聲明 — ${brandName}`
        : `Privacy Policy & PDPO PICS — ${brandName}`,
    description:
      locale === 'zh-HK'
        ? `${brandName} 香港《個人資料（私隱）條例》（第 486 章）收集個人資料聲明及第 VIA 部直接促銷規範。`
        : `${brandName} Hong Kong PDPO (Cap. 486) Personal Information Collection Statement and Part VIA direct marketing policy.`,
  };
}

export default async function PrivacyPage({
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

  const initialTier = resolveOptionalTierParam(params.tier);
  const initialUtm = extractUtmParams(params);

  return (
    <PrivacyPageClient
      initialLocale={locale}
      initialTier={initialTier}
      initialUtm={initialUtm}
    />
  );
}
