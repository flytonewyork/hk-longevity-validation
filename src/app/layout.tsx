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
      <body className="min-h-screen antialiased selection:bg-[#6E63B5]/20 selection:text-[#141923]">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
