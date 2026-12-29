import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error: 'CHECKOUT_DISABLED',
      notice: 'Online checkout and Stripe deposits are currently disabled.',
    },
    { status: 503 }
  );
}
