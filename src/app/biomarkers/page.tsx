import { cookies, headers } from 'next/headers';
import type { Metadata } from 'next';
import { BiomarkersExplorerClient } from '@/components/BiomarkersExplorerClient';
import { BIOMARKER_CATEGORIES, type BiomarkerCategoryId } from '@/data/hkBiomarkers';
import { LOCALE_COOKIE_NAME, resolveLocale } from '@/lib/i18n';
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

function resolveCategoryParam(
  rawCat: string | string[] | undefined
): BiomarkerCategoryId | 'all' | undefined {
  const value = Array.isArray(rawCat) ? rawCat[0] : rawCat;
  if (value === 'all') {
    return 'all';
  }
  if (value && BIOMARKER_CATEGORIES.some((c) => c.id === value)) {
    return value as BiomarkerCategoryId;
  }
  return undefined;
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

  return locale === 'zh-HK'
    ? {
        title: '香港完整生物標記目錄 | 維康長壽 VelaHealth HK',
        description:
          '瀏覽香港 SI 單位完整生物標記、互動 3D 人體器官模型、清晰白話解釋與東亞族群理想區間。',
      }
    : {
        title: 'Hong Kong Biomarker Directory | VelaHealth HK',
        description:
          'Explore every Hong Kong SI-unit biomarker with an interactive 3D human body map, plain-English explainers, and Hong Kong demographic optimal ranges.',
      };
}

export default async function BiomarkersPage({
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
  const rawMarker = Array.isArray(params.marker) ? params.marker[0] : params.marker;
  const initialCategory = resolveCategoryParam(params.category);

  return (
    <BiomarkersExplorerClient
      initialLocale={locale}
      initialTier={initialTier}
      initialUtm={initialUtm}
      initialMarkerSlug={rawMarker}
      initialCategory={initialCategory}
    />
  );
}
