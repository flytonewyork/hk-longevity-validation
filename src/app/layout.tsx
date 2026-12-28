import type { Metadata } from 'next';
import { BRAND_CONFIG } from '@/config/brand';
import { AnalyticsScripts } from '@/components/AnalyticsScripts';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.nameEn} — Preventative Wellness & Longevity Membership (Hong Kong)`,
  description:
    'Proactive 70–120+ biomarker intelligence, DEXA body composition, VO₂ max fitness benchmarking, biological age tracking, and clinician-reviewed wellness action plans in Hong Kong.',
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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#5E61A8]/20 selection:text-[#111318]">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
