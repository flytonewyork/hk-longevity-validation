# VelaHealth HK / 維康長壽 — Project Specification

**Target Repository**: `https://github.com/flytonewyork/hk-longevity-validation`  
**Target Hosting**: Vercel (`flytonewyork`)  
**Target Validation Date**: 2026-12-28 HKT (UTC+8)  
**Integrity Mode**: `development` (strictly fail-closed on missing live payment or ad credentials; `sandbox_dry_run` never records live revenue or live ad spend)

---

## 1. Product Positioning & Value Proposition

- **Configurable Brand Identity**: Centralized in `src/config/brand.ts` (default EN: **VelaHealth HK**, `zh-HK`: **維康長壽**, support: `support@velahealth.hk`, privacy: `privacy@velahealth.hk`).
- **Positioning**: A Hong Kong preventative health optimization and longevity membership platform for adults seeking proactive biomarker intelligence, DEXA body composition & bone density insights, VO₂ max cardiorespiratory fitness benchmarking, biological age estimation, longitudinal trend tracking, and clinician-reviewed wellness action plans.
- **Core Capabilities**:
  1. **70–120+ Biomarker Panels**: Blood, metabolic, lipid, hormone, micronutrient, and inflammation markers tracked longitudinally over time.
  2. **DEXA & VO₂ Max Functional Assessments**: Body composition, visceral adipose metrics, bone mineral metrics, and aerobic capacity benchmarking coordinated via Hong Kong partner laboratories and fitness/imaging centres.
  3. **Biological Age & Longitudinal Dashboard**: Multi-timepoint trajectory scoring against age- and sex-adjusted wellness reference ranges.
  4. **Clinician-Reviewed Wellness Action Plans**: Personalized nutrition, sleep, exercise, supplementation, and re-testing roadmaps reviewed by an institutional clinical wellness team (no named individual HK physicians).

---

## 2. Tiered Annual Membership Plans (HKD 2,500–18,000/yr)

All tiers are denominated in Hong Kong Dollars (`HK$`) with annual billing framing and **pre-launch founding-member status**:

| `tier_id` | EN Name | `zh-HK` Name | Annual Price (HKD) | Biomarker Scope | Functional Testing | Wellness Plan Cadence |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `essential` | **Foundation** | **基礎優化計劃** | **HK$2,880 / yr** | 70+ core biomarkers (1× / yr) | Optional add-on pricing | Annual clinician-reviewed wellness plan |
| `core` | **Core Longevity** *(Recommended)* | **核心長壽計劃** *(建議之選)* | **HK$7,800 / yr** | 100+ comprehensive biomarkers (2× / yr) | 1× DEXA + 1× VO₂ max / yr | Semi-annual clinician-reviewed plan + longitudinal trends |
| `executive` | **Executive** | **尊尚全方位計劃** | **HK$16,800 / yr** | 120+ comprehensive & specialty biomarkers (up to 4× / yr) | 2× DEXA + 2× VO₂ max / yr | Quarterly clinician-reviewed strategy + priority scheduling |

### 2.1 Founding-Member Refundable Reservation Deposit & Early-Access Scope
- **Deposit Amount**: **HK$500** (`50000` HKD cents).
- **Pre-Launch Founding Cohort Disclosure** (displayed on pricing, waitlist, and checkout):
  - VelaHealth HK is validating and onboarding its **Founding Cohort (Pre-Launch Early Access)**.
  - Paying HK$500 reserves priority cohort onboarding and credits HK$500 toward the selected annual tier upon activation.
  - **No Automatic Balance Charge**: Paying the HK$500 deposit does **not** authorize automatic charging of the remaining annual balance (`HK$2,380` / `HK$7,300` / `HK$16,300`); remaining balances are invoiced only upon explicit member confirmation at cohort activation.
  - **No Immediate Clinical Fulfillment**: No blood draw, DEXA scan, VO₂ max assessment, or clinical consultation is delivered at checkout.
  - **100% Refund Guarantee**: Full HK$500 refund to the original payment method within **7 business days** on email request to `support@velahealth.hk` prior to membership activation (or automatically if the cohort does not proceed).

---

## 3. System Architecture

### 3.1 Stack
- **Web App**: Next.js 15 (App Router, `src/`), React 19, TypeScript (`strict: true`), Tailwind CSS, Zod validation, official `stripe` Node SDK (dynamically activated only when `STRIPE_SECRET_KEY` is configured).
- **Testing**: Vitest + `@testing-library/react` + `jsdom` (unit, API, HK regulatory compliance, React UI, and campaign dry-run validation).
- **Bilingual Routing (`en` | `zh-HK`)**:
  - Precedence: `?lang=` query param -> `vela_lang` cookie -> `Accept-Language` header (`zh-HK` / `zh-Hant` / `zh-TW` -> `zh-HK`, otherwise `en`).
  - Language switcher preserves all `utm_*` and `tier` query parameters, updates `vela_lang`, and sets `<html lang="en">` or `<html lang="zh-HK">`.
  - All `zh-HK` copy uses native Hong Kong Traditional Chinese (zero Simplified-only characters).

### 3.2 Routes & Pages
- `/`: Bilingual validation landing page (`src/app/page.tsx` async Server Component passing synchronous props to `src/components/LandingPageClient.tsx`): hero, 4 platform pillars, interactive tier selector, HK$500 refundable reservation card & pre-checkout form, waitlist & qualification form, FAQ, and compliance footer (`data-disclaimer="umao"`).
- `/checkout/success`: Reconciles `session_id` via `GET /api/checkout/status?session_id=...` before confirming live paid status; fires client `Purchase` / `purchase` / Google Ads `conversion` only when `verified && status === 'paid'` with `sessionStorage` deduplication (`vela_purchase_tracked:<stripe_session_id>`). Displays distinct badge for `sandbox_dry_run` vs `live_stripe`.
- `/checkout/cancel`: Bilingual return route preserving `utm_*`, `lang`, and `tier`.
- `/telemetry`: `noindex, nofollow` dashboard reading `GET /api/telemetry/report` to display funnel counts, conversion rates vs H1–H4, UTM breakdown, tier intent distribution, recent sanitized events, `storage_warning` banner when `storage_durable === false`, and integration readiness matrix.

### 3.3 Storage & Atomic KV Contract (`src/lib/storage.ts`)
- **KV Mode** (`KV_REST_API_URL` & `KV_REST_API_TOKEN` configured):
  - `LPUSH events:list <json>` + `LTRIM events:list 0 4999` + `LRANGE events:list 0 -1`.
  - `SET lead:<lead_id> <json>` + `SADD leads:ids <lead_id>`.
  - `SET reservation:<reservation_id> <json>` + `SET stripe_session:<stripe_session_id> <reservation_id>`.
  - `SET stripe_evt:<stripe_event_id> 1 NX EX 604800` for Stripe webhook idempotency; `SET reservation_paid:<stripe_session_id> 1 NX` so webhook and `/api/checkout/status` reconciliation never double-count `deposit_completed_live`.
- **File Fallback Mode** (when KV env vars are unset):
  - Uses `path.join(os.tmpdir(), 'hk_longevity_store.json')` when `process.env.VERCEL` is set (avoiding `EROFS`), and `.data/store.json` locally.
  - Reports `storage_durable: false` and non-null `storage_warning` on Vercel without KV; `storage_durable: true` when using KV or local dev.

### 3.4 API Endpoints
- `GET /api/health` -> `{ ok: true, service: 'hk-longevity-validation', timestamp }`
- `POST /api/telemetry` -> Accepts **only** client discovery events (`page_view`, `tier_selected`); rejects server-authoritative events with `400 SERVER_AUTHORITATIVE_EVENT`.
- `GET /api/telemetry/report` -> Aggregated funnel metrics, conversion rates, breakdowns, integration readiness, storage status, and sanitized recent events (zero raw PII or consent timestamps).
- `POST /api/waitlist` -> Validates email, tier, and mandatory `pdpo_consent === true` (`400 PDPO_CONSENT_REQUIRED` otherwise); records consent audit metadata (`pdpo_consent_at`, `pdpo_policy_version: '2026-12-v1'`, `marketing_opt_in`) and emits `waitlist_submitted`.
- `POST /api/checkout` -> Validates `pdpo_consent === true` and `tier_id`; creates a HK$500 (`50000` cents) Stripe Checkout Session when `STRIPE_SECRET_KEY` is configured, or an explicit `sandbox_dry_run` reservation when unset; emits `checkout_initiated` (and `deposit_completed_sandbox` in sandbox mode).
- `GET /api/checkout/status` -> Reconciles `session_id` against Stripe if webhook has not yet finalized; atomically marks `paid` via `reservation_paid:<session_id>` NX guard and records `deposit_completed_live` once.
- `POST /api/webhooks/stripe` -> Verifies `stripe-signature` (returns `503 STRIPE_WEBHOOK_NOT_CONFIGURED` if env vars missing); enforces `stripe_evt:<event.id>` NX idempotency and records `deposit_completed_live` (`event_id: session.id`) + optional Meta CAPI / GA4 MP forwarding.

---

## 4. Regulatory Compliance Summary

All product copy, forms, and ad campaigns comply with:
1. **UMAO (Cap. 231)**: Wellness optimization and biomarker trend tracking only; no claims to diagnose, prevent, treat, or cure scheduled diseases (`data-disclaimer="umao"` footer exemption on web; zero exemption in ad campaigns).
2. **MCHK Ethical Rules**: No naming, profiling, or endorsing individual Hong Kong doctors or private clinics; institutional `"clinician-reviewed"` phrasing only.
3. **PDPO (Cap. 486)**: Explicit PICS disclosure on every data-capture form, mandatory unchecked-by-default `pdpo_consent`, optional unchecked-by-default `marketing_opt_in` (Part VIA), and consent timestamp/version audit trail.
4. **Trade Descriptions Ordinance (Cap. 362)**: Exact HKD pricing, early-access disclosure, 7-business-day refund terms, and zero fabricated urgency timers, scarcity counters, or testimonials.

See `docs/REGULATORY_GUARDRAILS.md` for full specifications and automated lexicon enforcement.
