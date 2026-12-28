import { randomUUID } from 'node:crypto';
import { appendEvent, getStorageInfo, listEvents } from './storage';
import { isStripeLiveConfigured, isStripeWebhookConfigured } from './stripe';
import type {
  FunnelCounts,
  FunnelRates,
  IntegrationReadiness,
  Locale,
  ReservationMode,
  SanitizedTelemetryEvent,
  StoredTelemetryEvent,
  TelemetryReport,
  TierId,
} from './types';

export async function recordTelemetryEvent(
  input: Omit<StoredTelemetryEvent, 'event_id' | 'timestamp'> & {
    event_id?: string;
    timestamp?: string;
  }
): Promise<StoredTelemetryEvent> {
  const event: StoredTelemetryEvent = {
    event_id: input.event_id ?? randomUUID(),
    event_name: input.event_name,
    timestamp: input.timestamp ?? new Date().toISOString(),
    session_id: input.session_id,
    locale: input.locale,
    ...(input.tier_id ? { tier_id: input.tier_id } : {}),
    ...(input.page_path ? { page_path: input.page_path } : {}),
    ...(input.utm && Object.keys(input.utm).length > 0 ? { utm: input.utm } : {}),
    ...(input.metadata && Object.keys(input.metadata).length > 0
      ? { metadata: input.metadata }
      : {}),
  };

  await appendEvent(event);
  return event;
}

export function getIntegrationReadiness(): IntegrationReadiness {
  return {
    stripe_live: isStripeLiveConfigured(),
    stripe_webhook: isStripeWebhookConfigured(),
    meta_pixel: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()),
    meta_capi: Boolean(
      process.env.META_CAPI_ACCESS_TOKEN?.trim() &&
        process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()
    ),
    ga4: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()),
    ga4_mp: Boolean(
      process.env.GA_MEASUREMENT_ID?.trim() && process.env.GA_MP_API_SECRET?.trim()
    ),
    google_ads: Boolean(
      process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() &&
        process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim()
    ),
  };
}

function roundRate(numerator: number, denominator: number): number {
  if (denominator <= 0) return 0;
  return Number((numerator / denominator).toFixed(4));
}

function sanitizeEvent(event: StoredTelemetryEvent): SanitizedTelemetryEvent {
  const modeMeta = event.metadata?.mode;
  const mode: ReservationMode | undefined =
    modeMeta === 'live_stripe' || modeMeta === 'sandbox_dry_run' ? modeMeta : undefined;

  return {
    event_id: event.event_id,
    event_name: event.event_name,
    timestamp: event.timestamp,
    locale: event.locale,
    ...(event.tier_id ? { tier_id: event.tier_id } : {}),
    ...(event.page_path ? { page_path: event.page_path } : {}),
    ...(event.utm && Object.keys(event.utm).length > 0 ? { utm: event.utm } : {}),
    ...(mode ? { mode } : {}),
  };
}

export async function buildTelemetryReport(): Promise<TelemetryReport> {
  const [events, storageInfo] = await Promise.all([listEvents(), Promise.resolve(getStorageInfo())]);

  const funnel: FunnelCounts = {
    page_view: 0,
    tier_selected: 0,
    waitlist_submitted: 0,
    checkout_initiated: 0,
    deposit_completed_live: 0,
    deposit_completed_sandbox: 0,
  };

  const byLocale: Record<Locale, number> = {
    en: 0,
    'zh-HK': 0,
  };

  const byTier: Record<TierId, number> = {
    essential: 0,
    core: 0,
    executive: 0,
  };

  const byUtmCampaign: TelemetryReport['by_utm_campaign'] = {};

  for (const ev of events) {
    if (ev.event_name in funnel) {
      funnel[ev.event_name] += 1;
    }

    if (ev.locale === 'en' || ev.locale === 'zh-HK') {
      byLocale[ev.locale] += 1;
    }

    if (
      ev.tier_id &&
      (ev.tier_id === 'essential' || ev.tier_id === 'core' || ev.tier_id === 'executive')
    ) {
      byTier[ev.tier_id] += 1;
    }

    const campaign = ev.utm?.utm_campaign?.trim();
    if (campaign) {
      if (!byUtmCampaign[campaign]) {
        byUtmCampaign[campaign] = {
          page_view: 0,
          waitlist_submitted: 0,
          deposit_completed_live: 0,
        };
      }
      if (ev.event_name === 'page_view') {
        byUtmCampaign[campaign].page_view += 1;
      } else if (ev.event_name === 'waitlist_submitted') {
        byUtmCampaign[campaign].waitlist_submitted += 1;
      } else if (ev.event_name === 'deposit_completed_live') {
        byUtmCampaign[campaign].deposit_completed_live += 1;
      }
    }
  }

  const rates: FunnelRates = {
    tier_intent_ctr: roundRate(funnel.tier_selected, funnel.page_view),
    waitlist_rate: roundRate(funnel.waitlist_submitted, funnel.page_view),
    live_deposit_rate: roundRate(funnel.deposit_completed_live, funnel.page_view),
  };

  return {
    ok: true,
    generated_at: new Date().toISOString(),
    storage_backend: storageInfo.storage_backend,
    storage_durable: storageInfo.storage_durable,
    storage_warning: storageInfo.storage_warning,
    integrations: getIntegrationReadiness(),
    funnel,
    rates,
    by_locale: byLocale,
    by_tier: byTier,
    by_utm_campaign: byUtmCampaign,
    recent_events: events.slice(0, 50).map(sanitizeEvent),
  };
}
