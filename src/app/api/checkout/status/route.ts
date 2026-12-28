import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { DEPOSIT_AMOUNT_HKD, PDPO_POLICY_VERSION } from '@/config/brand';
import { forwardConversionEvents } from '@/lib/capi';
import {
  acquireReservationPaidLock,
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

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const sessionId = searchParams.get('session_id')?.trim();
  const reservationId = searchParams.get('reservation_id')?.trim();

  if (!sessionId && !reservationId) {
    return NextResponse.json(
      { ok: false, error: 'MISSING_IDENTIFIER' },
      { status: 400 }
    );
  }

  let reservation: ReservationRecord | null = null;
  if (sessionId) {
    reservation = await getReservationByStripeSession(sessionId);
  }
  if (!reservation && reservationId) {
    reservation = await getReservation(reservationId);
  }

  const stripe = getStripeClient();

  if (sessionId && stripe && (!reservation || reservation.status !== 'paid')) {
    try {
      const stripeSession = await stripe.checkout.sessions.retrieve(sessionId);
      if (stripeSession.payment_status === 'paid') {
        const meta = stripeSession.metadata ?? {};
        const tierId = reservation?.tier_id ?? parseTierId(meta.tier_id);
        const locale = reservation?.locale ?? parseLocale(meta.locale);
        const clientSessionId =
          reservation?.session_id ??
          meta.session_id ??
          stripeSession.client_reference_id ??
          sessionId;
        const email =
          reservation?.email ??
          stripeSession.customer_details?.email ??
          stripeSession.customer_email ??
          '';
        const utm: UtmParams = reservation?.utm ?? extractUtmParams(meta);
        const paymentIntentId =
          typeof stripeSession.payment_intent === 'string'
            ? stripeSession.payment_intent
            : stripeSession.payment_intent?.id;

        const now = new Date().toISOString();
        const lockAcquired = await acquireReservationPaidLock(sessionId);

        const updatedReservation: ReservationRecord = reservation
          ? {
              ...reservation,
              status: 'paid',
              updated_at: now,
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
              stripe_session_id: sessionId,
              ...(paymentIntentId ? { stripe_payment_intent_id: paymentIntentId } : {}),
              pdpo_consent: true,
              pdpo_consent_at: now,
              pdpo_policy_version: PDPO_POLICY_VERSION,
              locale,
              session_id: clientSessionId,
              ...(Object.keys(utm).length > 0 ? { utm } : {}),
            };

        if (lockAcquired) {
          await saveReservation(updatedReservation);

          await recordTelemetryEvent({
            event_id: sessionId,
            event_name: 'deposit_completed_live',
            session_id: clientSessionId,
            locale,
            tier_id: tierId,
            utm,
            metadata: {
              mode: 'live_stripe',
              reservation_id: updatedReservation.reservation_id,
              stripe_session_id: sessionId,
            },
          });

          await forwardConversionEvents({
            meta: {
              eventName: 'Purchase',
              eventId: sessionId,
              valueHkd: DEPOSIT_AMOUNT_HKD,
              email: email || undefined,
              tierId,
              locale,
            },
            ga4: {
              eventName: 'purchase',
              clientId: clientSessionId,
              transactionId: sessionId,
              valueHkd: DEPOSIT_AMOUNT_HKD,
              tierId,
              locale,
              utm,
            },
          });

          reservation = updatedReservation;
        } else {
          // Another concurrent request or webhook won the lock; re-read updated state
          reservation = (await getReservationByStripeSession(sessionId)) ?? updatedReservation;
        }
      } else if (!reservation) {
        const meta = stripeSession.metadata ?? {};
        return NextResponse.json(
          {
            ok: true,
            verified: false,
            mode: 'live_stripe',
            status: 'unpaid',
            stripe_session_id: sessionId,
            reservation_id: meta.reservation_id?.trim() || null,
            tier_id: parseTierId(meta.tier_id),
            amount_hkd: DEPOSIT_AMOUNT_HKD,
          },
          { status: 200, headers: { 'Cache-Control': 'no-store' } }
        );
      }
    } catch {
      if (!reservation) {
        return NextResponse.json(
          { ok: false, error: 'STRIPE_SESSION_LOOKUP_FAILED' },
          { status: 404 }
        );
      }
    }
  }

  if (!reservation) {
    return NextResponse.json(
      { ok: false, error: 'RESERVATION_NOT_FOUND' },
      { status: 404 }
    );
  }

  const verified = reservation.mode === 'live_stripe' && reservation.status === 'paid';

  return NextResponse.json(
    {
      ok: true,
      verified,
      mode: reservation.mode,
      status: reservation.status,
      ...(reservation.stripe_session_id
        ? { stripe_session_id: reservation.stripe_session_id }
        : {}),
      reservation_id: reservation.reservation_id,
      tier_id: reservation.tier_id,
      amount_hkd: reservation.amount_hkd,
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
