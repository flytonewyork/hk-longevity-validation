import type { Metadata } from 'next';
import { BRAND_CONFIG } from '@/config/brand';
import { AnalyticsScripts } from '@/components/AnalyticsScripts';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.nameEn} (${BRAND_CONFIG.nameZh}) — Your biology, on a 180-day cadence.`,
  description:
    'Comprehensive blood assays, DEXA, and VO₂ max in Hong Kong. Measured properly twice a year, distilled into one page for you and your coach.',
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
          href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@400;500&family=Noto+Sans+HK:wght@300;400;500;600&family=Schibsted+Grotesk:wght@400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#E04F26]/15 selection:text-[#111213]">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
