import type { Metadata } from 'next';
import { KnowledgeBaseClient } from '@/components/KnowledgeBaseClient';
import { BRAND_CONFIG } from '@/config/brand';
import type { Locale, TierId } from '@/lib/types';
import { extractUtmParams } from '@/lib/utm';

export const metadata: Metadata = {
  title: `Hong Kong Evidence & Knowledge Base | ${BRAND_CONFIG.nameEn}`,
  description:
    'Balanced Hong Kong health-education guides weighing benefits, limitations, and false-positive trade-offs across checkups, ApoB/Lp(a), body composition, VO₂ max, and imaging.',
};

interface LearnPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstParam(val: string | string[] | undefined): string | undefined {
  return Array.isArray(val) ? val[0] : val;
}

export default async function LearnPage({ searchParams }: LearnPageProps) {
  const sp = await searchParams;
  const langParam = firstParam(sp.lang);
  const initialLocale: Locale = langParam === 'zh-HK' ? 'zh-HK' : 'en';
  const tierParam = firstParam(sp.tier);
  const initialTier: TierId =
    tierParam === 'essential' || tierParam === 'core' || tierParam === 'executive'
      ? tierParam
      : 'core';
  const initialGuideSlug = firstParam(sp.guide);
  const initialUtm = extractUtmParams(sp);

  return (
    <KnowledgeBaseClient
      initialLocale={initialLocale}
      initialTier={initialTier}
      initialUtm={initialUtm}
      initialGuideSlug={initialGuideSlug}
    />
  );
}
