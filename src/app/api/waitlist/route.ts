import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error: 'WAITLIST_DISABLED',
      notice: 'Public waitlist intake is currently disabled.',
    },
    { status: 503 }
  );
}
