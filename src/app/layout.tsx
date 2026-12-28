import type { Metadata } from 'next';
import { AnalyticsScripts } from '@/components/AnalyticsScripts';
import { BRAND_CONFIG } from '@/config/brand';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.nameEn} — Preventative Wellness & Longevity Membership (Hong Kong)`,
  description:
    'Proactive 70–120+ biomarker intelligence, DEXA body composition, VO₂ max fitness benchmarking, biological age tracking, and clinician-reviewed wellness action plans in Hong Kong.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://hk-longevity-validation.vercel.app'
  ),
  openGraph: {
    title: `${BRAND_CONFIG.nameEn} | Hong Kong Preventative Health & Longevity`,
    description:
      '70–120+ blood biomarkers, DEXA scans, VO₂ max benchmarks, and clinician-reviewed longevity plans in Hong Kong. Founding cohort early-access reservation.',
    type: 'website',
    locale: 'en_HK',
    alternateLocale: ['zh_HK'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#181A1F]/10 selection:text-[#181A1F]">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
