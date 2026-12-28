# Telemetry, Attribution & Storage Schema

## 1. Event Authority & Anti-Spoofing Model

To guarantee accurate funnel attribution and prevent duplicate counting or spoofed conversions:

| Event Name | Authority | Trigger Location | Recorded By |
| :--- | :--- | :--- | :--- |
| `page_view` | Client Discovery | Landing page mount | `POST /api/telemetry` |
| `tier_selected` | Client Discovery | Interactive pricing tier selection | `POST /api/telemetry` |
| `waitlist_submitted` | **Server-Authoritative** | Validated lead persisted | `POST /api/waitlist` |
| `checkout_initiated` | **Server-Authoritative** | Stripe session or sandbox reservation created | `POST /api/checkout` |
| `deposit_completed_sandbox` | **Server-Authoritative** | Sandbox reservation created (`STRIPE_SECRET_KEY` unset) | `POST /api/checkout` |
| `deposit_completed_live` | **Server-Authoritative** | Verified Stripe payment (`payment_status === 'paid'`) | `POST /api/webhooks/stripe` or `GET /api/checkout/status` (NX idempotent) |

- `POST /api/telemetry` **rejects** server-authoritative event names (`waitlist_submitted`, `checkout_initiated`, `deposit_completed_live`, `deposit_completed_sandbox`) with HTTP `400 { ok: false, error: 'SERVER_AUTHORITATIVE_EVENT' }`.
- Client instrumentation (`AnalyticsScripts.tsx` / `src/lib/analytics.ts`) dispatches `fbq` / `gtag` / `window.dataLayer` events for all funnel steps, while invoking `POST /api/telemetry` **only** for `page_view` and `tier_selected`.

---

## 2. Event & API Contracts

### 2.1 Stored Telemetry Event Schema
```ts
export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export interface TelemetryEvent {
  event_id: string;
  event_name:
    | 'page_view'
    | 'tier_selected'
    | 'waitlist_submitted'
    | 'checkout_initiated'
    | 'deposit_completed_live'
    | 'deposit_completed_sandbox';
  timestamp: string; // ISO-8601 UTC
  session_id: string;
  locale: 'en' | 'zh-HK';
  tier_id?: 'essential' | 'core' | 'executive';
  amount_hkd?: number;
  page_path?: string;
  utm?: UtmParams;
  metadata?: Record<string, string | number | boolean>;
}
```

### 2.2 `POST /api/telemetry`
- **Request**:
  ```json
  {
    "event_name": "tier_selected",
    "session_id": "sess_abc123",
    "locale": "zh-HK",
    "tier_id": "core",
    "page_path": "/",
    "utm": {
      "utm_source": "meta",
      "utm_medium": "paid_social",
      "utm_campaign": "hk_longevity_zh_202612"
    }
  }
  ```
- **Response (`200`)**: `{ "ok": true, "event_id": "...", "forwarded": { "meta_capi": false, "ga4_mp": false } }`
- **Rejection (`400`)**: `{ "ok": false, "error": "INVALID_TELEMETRY_PAYLOAD" | "SERVER_AUTHORITATIVE_EVENT" }`

### 2.3 `GET /api/telemetry/report`
Returns aggregated funnel counts, conversion rates, breakdowns, integration readiness flags, and sanitized recent events:
```json
{
  "ok": true,
  "generated_at": "2026-12-28T10:00:00.000Z",
  "storage_backend": "kv",
  "storage_durable": true,
  "storage_warning": null,
  "integrations": {
    "stripe_live": false,
    "stripe_webhook": false,
    "meta_pixel": false,
    "meta_capi": false,
    "ga4": false,
    "ga4_mp": false,
    "google_ads": false
  },
  "funnel": {
    "page_view": 0,
    "tier_selected": 0,
    "waitlist_submitted": 0,
    "checkout_initiated": 0,
    "deposit_completed_live": 0,
    "deposit_completed_sandbox": 0
  },
  "rates": {
    "tier_intent_ctr": 0,
    "waitlist_rate": 0,
    "live_deposit_rate": 0
  },
  "by_locale": {},
  "by_tier": {},
  "by_utm_campaign": {},
  "recent_events": []
}
```
- **Privacy Invariant**: `recent_events` and all report fields never include `email`, `full_name`, or `pdpo_consent_at`.

---

## 3. Client Pixel, CAPI & GA4 Mapping

| Funnel Event | Meta Pixel (`fbq`) | Meta CAPI (`server`) | GA4 (`gtag` + MP) | Google Ads |
| :--- | :--- | :--- | :--- | :--- |
| `page_view` | `PageView` | — | `page_view` | — |
| `tier_selected` | `ViewContent` (`content_name: tier_id`, `value: annual_price_hkd`, `currency: 'HKD'`) | — | `select_item` | — |
| `waitlist_submitted` | `Lead` | `Lead` (hashed email SHA-256) | `generate_lead` | — |
| `checkout_initiated` | `InitiateCheckout` (`value: 500`, `currency: 'HKD'`) | — | `begin_checkout` | — |
| `deposit_completed_live` | `Purchase` (`value: 500`, `currency: 'HKD'`, `eventID: stripe_session_id`) | `Purchase` (`value: 500`, `currency: 'HKD'`, `event_id: stripe_session_id`) | `purchase` (`transaction_id: stripe_session_id`, `value: 500`, `currency: 'HKD'`) | `conversion` (when `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` set) |

### Deduplication Guarantees
1. **Browser + Server Meta CAPI**: Both client `fbq('track', 'Purchase', ..., { eventID: stripe_session_id })` and server CAPI `event_id: stripe_session_id` share the identical Stripe Checkout Session ID.
2. **Success Page Reload Guard**: `/checkout/success` checks `sessionStorage.getItem('vela_purchase_tracked:' + stripe_session_id)` before firing client `Purchase` / `purchase` / `conversion`, and only fires when `/api/checkout/status` returns `verified === true && status === 'paid'`.
3. **Server Stripe Double-Write Guard**: Both `POST /api/webhooks/stripe` and `GET /api/checkout/status` acquire atomic `reservation_paid:<stripe_session_id>` (`SET ... NX`) before recording `deposit_completed_live`.

---

## 4. UTM Parameter Propagation

- Supported keys: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`.
- Captured from URL query params on entry, persisted in `sessionStorage` so multi-step navigation preserves attribution, and propagated across:
  - Language switcher links (`/?lang=zh-HK&utm_...&tier=...`)
  - `POST /api/telemetry`, `POST /api/waitlist`, `POST /api/checkout`
  - Stripe Checkout `cancel_url` (`lang`, `tier`, and present `utm_*` params) and `metadata` (omitting `undefined` entries).

---

## 5. KV & Fallback Storage Keys (`src/lib/storage.ts`)

- `events:list` — Redis list (`LPUSH` + `LTRIM 0 4999` + `LRANGE 0 -1`)
- `lead:<lead_id>` — JSON lead record including `pdpo_consent`, `pdpo_consent_at`, `pdpo_policy_version`, `marketing_opt_in`
- `leads:ids` — Redis set of lead IDs
- `reservation:<reservation_id>` — JSON reservation record (`mode`: `'live_stripe' | 'sandbox_dry_run'`, `status`)
- `stripe_session:<stripe_session_id>` — maps Stripe session ID -> `reservation_id`
- `stripe_evt:<stripe_event_id>` — `SET ... 1 NX EX 604800` (7-day webhook event deduplication)
- `reservation_paid:<stripe_session_id>` — `SET ... 1 NX` (atomic conversion deduplication)
- **Fallback when KV unset**: `path.join(os.tmpdir(), 'hk_longevity_store.json')` on Vercel (`storage_durable: false`, warning shown in `/telemetry` & `/api/telemetry/report`), `.data/store.json` locally (`storage_durable: true`).
