import { NextRequest, NextResponse } from 'next/server';
import { getPlanById } from '@/config/plans';
import { forwardConversionEvents } from '@/lib/capi';
import { recordTelemetryEvent } from '@/lib/telemetry';
import {
  ClientTelemetryPayloadSchema,
  SERVER_TELEMETRY_EVENTS,
  type ServerTelemetryEventName,
} from '@/lib/types';

export const dynamic = 'force-dynamic';

function isServerAuthoritativeEvent(name: unknown): name is ServerTelemetryEventName {
  return (
    typeof name === 'string' &&
    (SERVER_TELEMETRY_EVENTS as readonly string[]).includes(name)
  );
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'INVALID_TELEMETRY_PAYLOAD', details: 'Malformed JSON body' },
      { status: 400 }
    );
  }

  if (
    body !== null &&
    typeof body === 'object' &&
    'event_name' in body &&
    isServerAuthoritativeEvent((body as Record<string, unknown>).event_name)
  ) {
    return NextResponse.json(
      { ok: false, error: 'SERVER_AUTHORITATIVE_EVENT' },
      { status: 400 }
    );
  }

  const parsed = ClientTelemetryPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_TELEMETRY_PAYLOAD',
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const event = await recordTelemetryEvent({
    event_name: data.event_name,
    session_id: data.session_id,
    locale: data.locale,
    tier_id: data.tier_id,
    page_path: data.page_path,
    utm: data.utm,
    metadata: data.metadata,
  });

  const eventSourceUrl = req.headers.get('referer') ?? undefined;
  const plan = data.tier_id ? getPlanById(data.tier_id) : undefined;

  const forwarded = await forwardConversionEvents({
    meta:
      data.event_name === 'page_view'
        ? {
            eventName: 'PageView',
            eventId: event.event_id,
            eventSourceUrl,
            locale: data.locale,
          }
        : {
            eventName: 'ViewContent',
            eventId: event.event_id,
            eventSourceUrl,
            valueHkd: plan?.annualPriceHkd,
            tierId: data.tier_id,
            locale: data.locale,
          },
    ga4:
      data.event_name === 'page_view'
        ? {
            eventName: 'page_view',
            clientId: data.session_id,
            locale: data.locale,
            utm: data.utm,
          }
        : {
            eventName: 'select_item',
            clientId: data.session_id,
            valueHkd: plan?.annualPriceHkd,
            tierId: data.tier_id,
            locale: data.locale,
            utm: data.utm,
          },
  });

  return NextResponse.json(
    {
      ok: true,
      event_id: event.event_id,
      forwarded,
    },
    { status: 200 }
  );
}
