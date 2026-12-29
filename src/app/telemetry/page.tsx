import type { Metadata } from 'next';
import { TelemetryDashboard } from '@/components/TelemetryDashboard';

export const metadata: Metadata = {
  title: 'Validation Telemetry Console — BASELINE · 基準',
  robots: {
    index: false,
    follow: false,
  },
};

export default function TelemetryPage() {
  return <TelemetryDashboard initialLocale="en" />;
}
