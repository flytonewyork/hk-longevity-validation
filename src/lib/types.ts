import { z } from 'zod';

export type Locale = 'en' | 'zh-HK';
export type TierId = 'essential' | 'core' | 'executive';
export type AgeBand = '18-29' | '30-39' | '40-49' | '50-59' | '60+';

export const CLIENT_TELEMETRY_EVENTS = ['page_view', 'tier_selected'] as const;
export const SERVER_TELEMETRY_EVENTS = [
  'waitlist_submitted',
  'checkout_initiated',
  'deposit_completed_live',
  'deposit_completed_sandbox',
] as const;

export type ClientTelemetryEventName = (typeof CLIENT_TELEMETRY_EVENTS)[number];
export type ServerTelemetryEventName = (typeof SERVER_TELEMETRY_EVENTS)[number];
export type TelemetryEventName = ClientTelemetryEventName | ServerTelemetryEventName;

export const LocaleSchema = z.enum(['en', 'zh-HK']);
export const TierIdSchema = z.enum(['essential', 'core', 'executive']);
export const AgeBandSchema = z.enum(['18-29', '30-39', '40-49', '50-59', '60+']);

export const UtmParamsSchema = z
  .object({
    utm_source: z.string().trim().max(120).optional(),
    utm_medium: z.string().trim().max(120).optional(),
    utm_campaign: z.string().trim().max(160).optional(),
    utm_content: z.string().trim().max(160).optional(),
    utm_term: z.string().trim().max(160).optional(),
  })
  .optional();

export type UtmParams = NonNullable<z.infer<typeof UtmParamsSchema>>;

export const ClientTelemetryPayloadSchema = z.object({
  event_name: z.enum(CLIENT_TELEMETRY_EVENTS),
  session_id: z.string().trim().min(1).max(128),
  locale: LocaleSchema,
  tier_id: TierIdSchema.optional(),
  page_path: z.string().trim().max(256).optional(),
  utm: UtmParamsSchema,
  metadata: z.record(z.union([z.string().max(200), z.number(), z.boolean()])).optional(),
});

export type ClientTelemetryPayload = z.infer<typeof ClientTelemetryPayloadSchema>;

export const WaitlistPayloadSchema = z.object({
  email: z.string().trim().email().max(254),
  full_name: z.string().trim().max(120).optional(),
  age_band: AgeBandSchema.optional(),
  preferred_tier: TierIdSchema,
  wellness_goal: z.string().trim().max(300).optional(),
  district_hk: z.string().trim().max(80).optional(),
  pdpo_consent: z.boolean(),
  marketing_opt_in: z.boolean().optional().default(false),
  locale: LocaleSchema,
  session_id: z.string().trim().min(1).max(128),
  utm: UtmParamsSchema,
});

export type WaitlistPayload = z.infer<typeof WaitlistPayloadSchema>;

export const CheckoutPayloadSchema = z.object({
  tier_id: TierIdSchema,
  email: z.string().trim().email().max(254),
  locale: LocaleSchema,
  session_id: z.string().trim().min(1).max(128),
  pdpo_consent: z.boolean(),
  utm: UtmParamsSchema,
});

export type CheckoutPayload = z.infer<typeof CheckoutPayloadSchema>;

export interface StoredTelemetryEvent {
  event_id: string;
  event_name: TelemetryEventName;
  timestamp: string;
  session_id: string;
  locale: Locale;
  tier_id?: TierId;
  page_path?: string;
  utm?: UtmParams;
  metadata?: Record<string, string | number | boolean>;
}

export interface LeadRecord {
  lead_id: string;
  created_at: string;
  email: string;
  full_name?: string;
  age_band?: AgeBand;
  preferred_tier: TierId;
  wellness_goal?: string;
  district_hk?: string;
  pdpo_consent: true;
  pdpo_consent_at: string;
  pdpo_policy_version: string;
  marketing_opt_in: boolean;
  locale: Locale;
  session_id: string;
  utm?: UtmParams;
}

export type ReservationMode = 'live_stripe' | 'sandbox_dry_run';
export type ReservationStatus = 'pending' | 'paid' | 'sandbox_simulated' | 'unpaid';

export interface ReservationRecord {
  reservation_id: string;
  created_at: string;
  updated_at: string;
  mode: ReservationMode;
  status: ReservationStatus;
  tier_id: TierId;
  email: string;
  amount_hkd: number;
  stripe_session_id?: string;
  stripe_payment_intent_id?: string;
  pdpo_consent: true;
  pdpo_consent_at: string;
  pdpo_policy_version: string;
  locale: Locale;
  session_id: string;
  utm?: UtmParams;
}

export interface IntegrationReadiness {
  stripe_live: boolean;
  stripe_webhook: boolean;
  meta_pixel: boolean;
  meta_capi: boolean;
  ga4: boolean;
  ga4_mp: boolean;
  google_ads: boolean;
}

export interface SanitizedTelemetryEvent {
  event_id: string;
  event_name: TelemetryEventName;
  timestamp: string;
  locale: Locale;
  tier_id?: TierId;
  page_path?: string;
  utm?: UtmParams;
  mode?: ReservationMode;
}

export interface FunnelCounts {
  page_view: number;
  tier_selected: number;
  waitlist_submitted: number;
  checkout_initiated: number;
  deposit_completed_live: number;
  deposit_completed_sandbox: number;
}

export interface FunnelRates {
  tier_intent_ctr: number;
  waitlist_rate: number;
  live_deposit_rate: number;
}

export interface TelemetryReport {
  ok: true;
  generated_at: string;
  storage_backend: 'kv' | 'blob' | 'file';
  storage_durable: boolean;
  storage_warning: string | null;
  integrations: IntegrationReadiness;
  funnel: FunnelCounts;
  rates: FunnelRates;
  by_locale: Record<Locale, number>;
  by_tier: Record<TierId, number>;
  by_utm_campaign: Record<string, { page_view: number; waitlist_submitted: number; deposit_completed_live: number }>;
  recent_events: SanitizedTelemetryEvent[];
}
