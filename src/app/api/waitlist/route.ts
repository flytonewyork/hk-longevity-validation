import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { PDPO_POLICY_VERSION } from '@/config/brand';
import { getPlanById } from '@/config/plans';
import { forwardConversionEvents } from '@/lib/capi';
import { saveLead } from '@/lib/storage';
import { recordTelemetryEvent } from '@/lib/telemetry';
import { WaitlistPayloadSchema, type LeadRecord } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'INVALID_WAITLIST_PAYLOAD', details: 'Malformed JSON body' },
      { status: 400 }
    );
  }

  if (
    body !== null &&
    typeof body === 'object' &&
    'pdpo_consent' in body &&
    (body as Record<string, unknown>).pdpo_consent !== true
  ) {
    return NextResponse.json(
      { ok: false, error: 'PDPO_CONSENT_REQUIRED' },
      { status: 400 }
    );
  }

  const parsed = WaitlistPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_WAITLIST_PAYLOAD',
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
  const leadId = `lead_${randomUUID()}`;
  const lead: LeadRecord = {
    lead_id: leadId,
    created_at: now,
    email: data.email,
    ...(data.full_name ? { full_name: data.full_name } : {}),
    ...(data.age_band ? { age_band: data.age_band } : {}),
    preferred_tier: data.preferred_tier,
    ...(data.wellness_goal ? { wellness_goal: data.wellness_goal } : {}),
    ...(data.district_hk ? { district_hk: data.district_hk } : {}),
    pdpo_consent: true,
    pdpo_consent_at: now,
    pdpo_policy_version: PDPO_POLICY_VERSION,
    marketing_opt_in: Boolean(data.marketing_opt_in),
    locale: data.locale,
    session_id: data.session_id,
    ...(data.utm && Object.keys(data.utm).length > 0 ? { utm: data.utm } : {}),
  };

  await saveLead(lead);

  const event = await recordTelemetryEvent({
    event_name: 'waitlist_submitted',
    session_id: data.session_id,
    locale: data.locale,
    tier_id: data.preferred_tier,
    utm: data.utm,
  });

  const plan = getPlanById(data.preferred_tier);
  const eventSourceUrl = req.headers.get('referer') ?? undefined;

  await forwardConversionEvents({
    meta: {
      eventName: 'Lead',
      eventId: event.event_id,
      eventSourceUrl,
      valueHkd: plan.annualPriceHkd,
      email: data.email,
      tierId: data.preferred_tier,
      locale: data.locale,
    },
    ga4: {
      eventName: 'generate_lead',
      clientId: data.session_id,
      valueHkd: plan.annualPriceHkd,
      tierId: data.preferred_tier,
      locale: data.locale,
      utm: data.utm,
    },
  });

  return NextResponse.json(
    {
      ok: true,
      lead_id: leadId,
      preferred_tier: data.preferred_tier,
    },
    { status: 201 }
  );
}
