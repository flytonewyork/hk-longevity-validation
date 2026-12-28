import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  BRAND_CONFIG,
  DEPOSIT_AMOUNT_CENTS,
  DEPOSIT_AMOUNT_HKD,
  PDPO_POLICY_VERSION,
} from '@/config/brand';
import { getPlanById } from '@/config/plans';
import { forwardConversionEvents } from '@/lib/capi';
import { saveReservation } from '@/lib/storage';
import {
  getStripeClient,
  getStripePaymentLinkUrl,
  sanitizeStripeMetadata,
} from '@/lib/stripe';
import { recordTelemetryEvent } from '@/lib/telemetry';
import { CheckoutPayloadSchema, type ReservationRecord } from '@/lib/types';
import { buildHrefWithParams, buildQueryString } from '@/lib/utm';

export const dynamic = 'force-dynamic';

function resolveOrigin(req: NextRequest): string {
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  const proto = req.headers.get('x-forwarded-proto') ?? 'https';
  if (host) {
    const scheme = host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : proto;
    return `${scheme}://${host}`;
  }
  return BRAND_CONFIG.siteUrl.replace(/\/+$/, '');
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'INVALID_CHECKOUT_PAYLOAD', details: 'Malformed JSON body' },
      { status: 400 }
    );
  }

  if (
    body !== null &&
    typeof body === 'object' &&
    !Array.isArray(body) &&
    (body as Record<string, unknown>).pdpo_consent !== true
  ) {
    return NextResponse.json(
      { ok: false, error: 'PDPO_CONSENT_REQUIRED' },
      { status: 400 }
    );
  }

  const parsed = CheckoutPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_CHECKOUT_PAYLOAD',
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.pdpo_consent !== true) {
    return NextResponse.json(
      { ok: false, error: 'PDPO_CONSENT_REQUIRED' },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const reservationId = `res_${randomUUID()}`;
  const plan = getPlanById(data.tier_id);
  const origin = resolveOrigin(req);
  const eventSourceUrl = req.headers.get('referer') ?? undefined;
  const stripe = getStripeClient();

  if (stripe) {
    const baseQuery = buildQueryString({
      lang: data.locale,
      tier: data.tier_id,
      utm: data.utm,
    });
    const successUrl = `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}${
      baseQuery ? `&${baseQuery}` : ''
    }`;
    const cancelUrl = `${origin}${buildHrefWithParams('/checkout/cancel', {
      lang: data.locale,
      tier: data.tier_id,
      utm: data.utm,
    })}`;

    const metadata = sanitizeStripeMetadata({
      tier_id: data.tier_id,
      locale: data.locale,
      session_id: data.session_id,
      reservation_id: reservationId,
      pdpo_policy_version: PDPO_POLICY_VERSION,
      reservation_type: 'founding_member_refundable_deposit',
      utm_source: data.utm?.utm_source,
      utm_medium: data.utm?.utm_medium,
      utm_campaign: data.utm?.utm_campaign,
      utm_content: data.utm?.utm_content,
      utm_term: data.utm?.utm_term,
    });

    const productName =
      data.locale === 'zh-HK'
        ? `${BRAND_CONFIG.nameZh} — ${plan.name['zh-HK']} 可退還創始預約訂金`
        : `${BRAND_CONFIG.nameEn} — ${plan.name.en} Refundable Founding Deposit`;

    const productDescription =
      data.locale === 'zh-HK'
        ? '預留創始會員優先名額（HK$500 可於啟動前隨時全額退還，不會自動扣取年費餘額）。'
        : 'Priority founding-cohort reservation deposit (100% refundable within 7 business days upon request; no automatic balance charge).';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: data.locale === 'zh-HK' ? 'zh-HK' : 'en',
      client_reference_id: data.session_id,
      customer_email: data.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'hkd',
            unit_amount: DEPOSIT_AMOUNT_CENTS,
            product_data: {
              name: productName,
              description: productDescription,
            },
          },
        },
      ],
      metadata,
      success_url: successUrl,
      cancel_url: cancelUrl,
    });

    const reservation: ReservationRecord = {
      reservation_id: reservationId,
      created_at: now,
      updated_at: now,
      mode: 'live_stripe',
      status: 'pending',
      tier_id: data.tier_id,
      email: data.email,
      amount_hkd: DEPOSIT_AMOUNT_HKD,
      stripe_session_id: session.id,
      pdpo_consent: true,
      pdpo_consent_at: now,
      pdpo_policy_version: PDPO_POLICY_VERSION,
      locale: data.locale,
      session_id: data.session_id,
      ...(data.utm && Object.keys(data.utm).length > 0 ? { utm: data.utm } : {}),
    };

    await saveReservation(reservation);

    const initiatedEvent = await recordTelemetryEvent({
      event_name: 'checkout_initiated',
      session_id: data.session_id,
      locale: data.locale,
      tier_id: data.tier_id,
      utm: data.utm,
      metadata: {
        mode: 'live_stripe',
        reservation_id: reservationId,
        stripe_session_id: session.id,
      },
    });

    await forwardConversionEvents({
      meta: {
        eventName: 'InitiateCheckout',
        eventId: initiatedEvent.event_id,
        eventSourceUrl,
        valueHkd: DEPOSIT_AMOUNT_HKD,
        email: data.email,
        tierId: data.tier_id,
        locale: data.locale,
      },
      ga4: {
        eventName: 'begin_checkout',
        clientId: data.session_id,
        valueHkd: DEPOSIT_AMOUNT_HKD,
        tierId: data.tier_id,
        locale: data.locale,
        utm: data.utm,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        mode: 'live_stripe',
        reservation_id: reservationId,
        checkout_url: session.url,
        session_id: session.id,
        amount_hkd: DEPOSIT_AMOUNT_HKD,
      },
      { status: 200 }
    );
  }

  const paymentLinkBase = getStripePaymentLinkUrl(data.tier_id, data.locale);
  if (paymentLinkBase) {
    const paymentLinkUrl = new URL(paymentLinkBase);
    paymentLinkUrl.searchParams.set('client_reference_id', reservationId);
    paymentLinkUrl.searchParams.set('prefilled_email', data.email);
    paymentLinkUrl.searchParams.set('locale', data.locale === 'zh-HK' ? 'zh-HK' : 'en');

    const reservation: ReservationRecord = {
      reservation_id: reservationId,
      created_at: now,
      updated_at: now,
      mode: 'live_stripe',
      status: 'pending',
      tier_id: data.tier_id,
      email: data.email,
      amount_hkd: DEPOSIT_AMOUNT_HKD,
      pdpo_consent: true,
      pdpo_consent_at: now,
      pdpo_policy_version: PDPO_POLICY_VERSION,
      locale: data.locale,
      session_id: data.session_id,
      ...(data.utm && Object.keys(data.utm).length > 0 ? { utm: data.utm } : {}),
    };

    await saveReservation(reservation);

    const initiatedEvent = await recordTelemetryEvent({
      event_name: 'checkout_initiated',
      session_id: data.session_id,
      locale: data.locale,
      tier_id: data.tier_id,
      utm: data.utm,
      metadata: {
        mode: 'live_stripe',
        checkout_flow: 'payment_link',
        reservation_id: reservationId,
      },
    });

    await forwardConversionEvents({
      meta: {
        eventName: 'InitiateCheckout',
        eventId: initiatedEvent.event_id,
        eventSourceUrl,
        valueHkd: DEPOSIT_AMOUNT_HKD,
        email: data.email,
        tierId: data.tier_id,
        locale: data.locale,
      },
      ga4: {
        eventName: 'begin_checkout',
        clientId: data.session_id,
        valueHkd: DEPOSIT_AMOUNT_HKD,
        tierId: data.tier_id,
        locale: data.locale,
        utm: data.utm,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        mode: 'live_stripe',
        reservation_id: reservationId,
        checkout_url: paymentLinkUrl.toString(),
        amount_hkd: DEPOSIT_AMOUNT_HKD,
      },
      { status: 200 }
    );
  }

  const reservation: ReservationRecord = {
    reservation_id: reservationId,
    created_at: now,
    updated_at: now,
    mode: 'sandbox_dry_run',
    status: 'sandbox_simulated',
    tier_id: data.tier_id,
    email: data.email,
    amount_hkd: DEPOSIT_AMOUNT_HKD,
    pdpo_consent: true,
    pdpo_consent_at: now,
    pdpo_policy_version: PDPO_POLICY_VERSION,
    locale: data.locale,
    session_id: data.session_id,
    ...(data.utm && Object.keys(data.utm).length > 0 ? { utm: data.utm } : {}),
  };

  await saveReservation(reservation);

  await recordTelemetryEvent({
    event_name: 'checkout_initiated',
    session_id: data.session_id,
    locale: data.locale,
    tier_id: data.tier_id,
    utm: data.utm,
    metadata: {
      mode: 'sandbox_dry_run',
      reservation_id: reservationId,
    },
  });

  await recordTelemetryEvent({
    event_name: 'deposit_completed_sandbox',
    session_id: data.session_id,
    locale: data.locale,
    tier_id: data.tier_id,
    utm: data.utm,
    metadata: {
      mode: 'sandbox_dry_run',
      reservation_id: reservationId,
    },
  });

  const sandboxUrl = buildHrefWithParams('/checkout/success', {
    lang: data.locale,
    tier: data.tier_id,
    utm: data.utm,
    extra: {
      mode: 'sandbox_dry_run',
      reservation_id: reservationId,
    },
  });

  return NextResponse.json(
    {
      ok: true,
      mode: 'sandbox_dry_run',
      reservation_id: reservationId,
      checkout_url: sandboxUrl,
      amount_hkd: DEPOSIT_AMOUNT_HKD,
      notice:
        'Live Stripe key not configured; sandbox dry-run verification only (no real charge).',
    },
    { status: 200 }
  );
}
