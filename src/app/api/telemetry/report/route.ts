import { NextResponse } from 'next/server';
import { buildTelemetryReport } from '@/lib/telemetry';

export const dynamic = 'force-dynamic';

export async function GET() {
  const report = await buildTelemetryReport();
  return NextResponse.json(report, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
