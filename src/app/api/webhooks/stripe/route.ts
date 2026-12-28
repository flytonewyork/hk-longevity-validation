import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { DEPOSIT_AMOUNT_HKD, PDPO_POLICY_VERSION } from '@/config/brand';
import { forwardConversionEvents } from '@/lib/capi';
import {
  acquireReservationPaidLock,
  acquireStripeEventLock,
  getReservation,
  getReservationByStripeSession,
  saveReservation,
} from '@/lib/storage';
import { getStripeClient } from '@/lib/stripe';
import { recordTelemetryEvent } from '@/lib/telemetry';
import type { Locale, ReservationRecord, TierId, UtmParams } from '@/lib/types';
import { extractUtmParams } from '@/lib/utm';

export const dynamic = 'force-dynamic';

function parseTierId(value: unknown): TierId {
  if (value === 'essential' || value === 'core' || value === 'executive') {
    return value;
  }
  return 'core';
}

function parseLocale(value: unknown): Locale {
  return value === 'zh-HK' ? 'zh-HK' : 'en';
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!webhookSecret) {
    return NextResponse.json(
      { ok: false, error: 'STRIPE_WEBHOOK_NOT_CONFIGURED' },
      { status: 503 }
    );
  }

  const signature = req.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json(
      { ok: false, error: 'MISSING_STRIPE_SIGNATURE' },
      { status: 400 }
    );
  }

  const rawBody = await req.text();

  const stripe = getStripeClient();

  let event: Stripe.Event;
  try {
    event = stripe
      ? stripe.webhooks.constructEvent(rawBody, signature, webhookSecret)
      : Stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json(
      { ok: false, error: 'INVALID_STRIPE_SIGNATURE' },
      { status: 400 }
    );
  }

  const eventLockAcquired = await acquireStripeEventLock(event.id);
  if (!eventLockAcquired) {
    return NextResponse.json({ ok: true, deduplicated: true }, { status: 200 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === 'paid') {
      const paidLockAcquired = await acquireReservationPaidLock(session.id);
      if (paidLockAcquired) {
        let existing = await getReservationByStripeSession(session.id);
        if (!existing && session.client_reference_id?.startsWith('res_')) {
          existing = await getReservation(session.client_reference_id);
        }
        const meta = session.metadata ?? {};
        const tierId = existing?.tier_id ?? parseTierId(meta.tier_id);
        const locale = existing?.locale ?? parseLocale(meta.locale);
        const clientSessionId =
          existing?.session_id ??
          meta.session_id ??
          session.client_reference_id ??
          session.id;
        const email =
          existing?.email ??
          session.customer_details?.email ??
          session.customer_email ??
          '';
        const utm: UtmParams = existing?.utm ?? extractUtmParams(meta);
        const paymentIntentId =
          typeof session.payment_intent === 'string'
            ? session.payment_intent
            : session.payment_intent?.id;
        const now = new Date().toISOString();

        const updated: ReservationRecord = existing
          ? {
              ...existing,
              status: 'paid',
              updated_at: now,
              stripe_session_id: session.id,
              ...(paymentIntentId ? { stripe_payment_intent_id: paymentIntentId } : {}),
            }
          : {
              reservation_id: meta.reservation_id?.trim() || `res_${randomUUID()}`,
              created_at: now,
              updated_at: now,
              mode: 'live_stripe',
              status: 'paid',
              tier_id: tierId,
              email,
              amount_hkd: DEPOSIT_AMOUNT_HKD,
              stripe_session_id: session.id,
              ...(paymentIntentId ? { stripe_payment_intent_id: paymentIntentId } : {}),
              pdpo_consent: true,
              pdpo_consent_at: now,
              pdpo_policy_version: PDPO_POLICY_VERSION,
              locale,
              session_id: clientSessionId,
              ...(Object.keys(utm).length > 0 ? { utm } : {}),
            };

        await saveReservation(updated);

        await recordTelemetryEvent({
          event_id: session.id,
          event_name: 'deposit_completed_live',
          session_id: clientSessionId,
          locale,
          tier_id: tierId,
          utm,
          metadata: {
            mode: 'live_stripe',
            reservation_id: updated.reservation_id,
            stripe_session_id: session.id,
          },
        });

        await forwardConversionEvents({
          meta: {
            eventName: 'Purchase',
            eventId: session.id,
            valueHkd: DEPOSIT_AMOUNT_HKD,
            email: email || undefined,
            tierId,
            locale,
          },
          ga4: {
            eventName: 'purchase',
            clientId: clientSessionId,
            transactionId: session.id,
            valueHkd: DEPOSIT_AMOUNT_HKD,
            tierId,
            locale,
            utm,
          },
        });
      }
    }
  }

  return NextResponse.json({ ok: true, received: event.type }, { status: 200 });
}
