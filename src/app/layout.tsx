import type { Metadata } from 'next';
import { BRAND_CONFIG } from '@/config/brand';
import { AnalyticsScripts } from '@/components/AnalyticsScripts';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.nameEn} — Preventative Wellness & Longevity Membership (Hong Kong)`,
  description:
    'Go beyond basic annual checkups in Hong Kong. 70–120+ blood biomarkers, DEXA body composition, VO₂ max fitness benchmarks, and clinician-reviewed wellness plans.',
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#5A589C]/15 selection:text-[#161922]">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
