import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Private Development',
  description: 'This preview environment is currently offline.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
