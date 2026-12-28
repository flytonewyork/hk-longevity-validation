import { cookies, headers } from 'next/headers';
import type { Metadata } from 'next';
import { CompliancePageClient } from '@/components/CompliancePageClient';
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
        ? `監管合規聲明、先導範圍及退款條款 — ${brandName}`
        : `Regulatory Disclaimers, Early-Access & Refund Terms — ${brandName}`,
    description:
      locale === 'zh-HK'
        ? `${brandName} UMAO（第 231 章）非醫療免責聲明、TDO（第 362 章）定價及 7 個工作天 100% 退款條款。`
        : `${brandName} UMAO (Cap. 231) wellness disclaimer, TDO (Cap. 362) pricing disclosures, and 7-business-day 100% refund terms.`,
  };
}

export default async function CompliancePage({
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
    <CompliancePageClient
      initialLocale={locale}
      initialTier={initialTier}
      initialUtm={initialUtm}
    />
  );
}
