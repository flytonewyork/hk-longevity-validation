import { createHash } from 'node:crypto';
import type { Locale, TierId, UtmParams } from './types';

function sha256Lower(value: string): string {
  return createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

export interface MetaCapiEventInput {
  eventName: 'PageView' | 'ViewContent' | 'Lead' | 'InitiateCheckout' | 'Purchase';
  eventId: string;
  eventSourceUrl?: string;
  valueHkd?: number;
  email?: string;
  tierId?: TierId;
  locale?: Locale;
}

export interface Ga4MpEventInput {
  eventName: 'page_view' | 'select_item' | 'generate_lead' | 'begin_checkout' | 'purchase';
  clientId: string;
  transactionId?: string;
  valueHkd?: number;
  tierId?: TierId;
  locale?: Locale;
  utm?: UtmParams;
}

export async function forwardToMetaCapi(input: MetaCapiEventInput): Promise<boolean> {
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  if (!accessToken || !pixelId) {
    return false;
  }

  const userData: Record<string, unknown> = {};
  if (input.email?.trim()) {
    userData.em = [sha256Lower(input.email)];
  }

  const customData: Record<string, unknown> = {};
  if (typeof input.valueHkd === 'number') {
    customData.value = input.valueHkd;
    customData.currency = 'HKD';
  }
  if (input.tierId) {
    customData.content_name = input.tierId;
    customData.content_category = 'longevity_membership';
  }
  if (input.locale) {
    customData.locale = input.locale;
  }

  const payload = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: 'website',
        ...(input.eventSourceUrl ? { event_source_url: input.eventSourceUrl } : {}),
        user_data: userData,
        ...(Object.keys(customData).length > 0 ? { custom_data: customData } : {}),
      },
    ],
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function forwardToGa4Mp(input: Ga4MpEventInput): Promise<boolean> {
  const measurementId = process.env.GA_MEASUREMENT_ID?.trim();
  const apiSecret = process.env.GA_MP_API_SECRET?.trim();
  if (!measurementId || !apiSecret) {
    return false;
  }

  const params: Record<string, string | number> = {
    currency: 'HKD',
  };

  if (typeof input.valueHkd === 'number') {
    params.value = input.valueHkd;
  }
  if (input.transactionId) {
    params.transaction_id = input.transactionId;
  }
  if (input.tierId) {
    params.tier_id = input.tierId;
  }
  if (input.locale) {
    params.locale = input.locale;
  }
  if (input.utm?.utm_source) {
    params.source = input.utm.utm_source;
  }
  if (input.utm?.utm_medium) {
    params.medium = input.utm.utm_medium;
  }
  if (input.utm?.utm_campaign) {
    params.campaign = input.utm.utm_campaign;
  }

  const payload = {
    client_id: input.clientId,
    events: [
      {
        name: input.eventName,
        params,
      },
    ],
  };

  try {
    const res = await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function forwardConversionEvents(options: {
  meta?: MetaCapiEventInput;
  ga4?: Ga4MpEventInput;
}): Promise<{ meta_capi: boolean; ga4_mp: boolean }> {
  const [metaOk, ga4Ok] = await Promise.all([
    options.meta ? forwardToMetaCapi(options.meta) : Promise.resolve(false),
    options.ga4 ? forwardToGa4Mp(options.ga4) : Promise.resolve(false),
  ]);

  return {
    meta_capi: metaOk,
    ga4_mp: ga4Ok,
  };
}
