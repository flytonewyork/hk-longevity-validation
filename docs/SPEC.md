# Baseline / 基準 — Project Specification

**Target Repository**: `https://github.com/flytonewyork/hk-longevity-validation`  
**Target Hosting**: Vercel (`flytonewyork`)  
**Target Validation Date**: 2026-12-28 HKT (UTC+8)  
**Integrity Mode**: `development` (strictly fail-closed on missing live payment credentials; `sandbox_dry_run` never records live revenue)  
**Canonical Brand & Design Books**: `docs/BRAND_STRATEGY.md` & `docs/BRAND_DESIGN_SYSTEM.md`

---

## 1. Product Positioning, Pricing & GTM Principles

### 1.1 Brand Positioning (Configurable Identity)
- **Master Brand Name**: **Baseline** / **基準** (`gei1 zeon2`, centralized in `src/config/brand.ts`; domains & contacts: `baseline.hk`, `support@baseline.hk`, `privacy@baseline.hk`).
- **Design & Copy Doctrine**: **"Your biology, on a 180-day cadence."** / **「以 180 天為節奏，實測你的生理基準。」** — Dieter Rams **Braun SK-4** anodized aluminum materiality (`#F2F3F1`, `#FFFFFF`, `#111317` recessed OLED, `#E04F26` Bore-01 vermilion) × **Teenage Engineering / Bang & Olufsen** editorial minimalism (`Schibsted Grotesk` Regular `400` in calm sentence case + DIN-lineage `Barlow Semi Condensed` `tabular-nums`, generous negative space, and **The Anodized Assay Block** hero plate).

### 1.2 Tiered Annual Cadences (`Assay 01 / 02 / 04`)

| `tier_id` | EN Designation | `zh-HK` Designation | Annual Price (HKD) | Venous Assay Scope | DEXA & Ergometry | Coach Plan Cadence |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `essential` | **Assay 01 · Annual** | **Assay 01 · 年度基準** | **HK$2,880 / yr** | 70+ venous markers (1× / yr) | Member rates on HK DEXA & VO₂ max | Annual (`365d`) one-page plan |
| `core` | **Assay 02 · 180-Day** *(180-day cadence)* | **Assay 02 · 雙週期基準** *(180 天核心週期)* | **HK$7,800 / yr** | 100+ venous markers (2× / yr) | 1× Axial DEXA + 1× VO₂ max / yr | Biannual (`180d`) One-Page Coach Plan |
| `executive` | **Assay 04 · 90-Day** | **Assay 04 · 四週期系統** | **HK$16,800 / yr** | 120+ specialty markers (up to 4× / yr) | 2× Axial DEXA + 2× VO₂ max / yr + home RN draw | Quarterly (`90d`) plan + 14-min West Kowloon 3T MRI routing |

### 1.3 Founding-Member Refundable Reservation Deposit (`Batch 01`)
- **Deposit Amount**: **HK$500** (`50000` HKD cents), 100% refundable within **7 business days** via `support@baseline.hk` anytime prior to activation, with **no automatic balance charge** (`HK$2,380` / `HK$7,300` / `HK$16,300` settled only upon explicit member confirmation).

### 1.4 Zero-Paid-Ads Hong Kong Distribution Principle
- **No Meta or Google Paid Ads in Hong Kong**: See `docs/GTM_PLAYBOOK.md`. Distribution runs exclusively through the **One-Page Coach Plan** handed to coaches across 73 mapped Hong Kong training/recovery partners, co-hosted studio calibration mornings, and private Batch 01 peer invitations.
- **Compliance Separation**: Partner clinic/entity names remain in `partners/` and private onboarding flows — public landing copy and studio invitation cards preserve strict MCHK (no named HK doctors/clinic endorsements) and UMAO (Cap. 231) compliance.

---

## 2. System Architecture

### 2.1 Stack
- **Web App**: Next.js 15 (App Router, `src/`), React 19, TypeScript (`strict: true`), Tailwind CSS, Zod validation, official `stripe` Node SDK (dynamically activated only when `STRIPE_SECRET_KEY` is configured).
- **Testing**: Vitest + `@testing-library/react` + `jsdom` (unit, API, HK regulatory compliance, React UI, and campaign dry-run validation).
- **Bilingual Routing (`en` | `zh-HK`)**:
  - Precedence: `?lang=` query param -> `vela_lang` cookie -> `Accept-Language` header (`zh-HK` / `zh-Hant` / `zh-TW` -> `zh-HK`, otherwise `en`).
  - Language switcher preserves all `utm_*` and `tier` query parameters, updates `vela_lang`, and sets `<html lang="en">` or `<html lang="zh-HK">`.
  - All `zh-HK` copy uses native Hong Kong Traditional Chinese (zero Simplified-only characters).

### 2.2 Routes & Pages
- `/`: Bilingual validation landing page (`src/app/page.tsx` async Server Component passing synchronous props to `src/components/LandingPageClient.tsx`): hero with tech-native AI-assisted longitudinal synthesis cues (never autonomous medical decision-making), 4 platform pillars, interactive tier selector, HK$500 refundable reservation card & pre-checkout form, waitlist & qualification form, FAQ, and compliance footer (`data-disclaimer="umao"`).
- `/privacy`: Dedicated live bilingual (`en` / `zh-HK`) PDPO (Cap. 486) Privacy Policy & PICS page linked visibly from the header, `PdpoPicsBox`, and `ComplianceFooter`.
- `/compliance`: Dedicated live bilingual (`en` / `zh-HK`) Regulatory Disclosures page covering UMAO (Cap. 231), MCHK ethical rules, and TDO (Cap. 362) pre-launch/refund terms, linked visibly from the header and `ComplianceFooter`.
- `/checkout/success`: Reconciles `session_id` via `GET /api/checkout/status?session_id=...` before confirming live paid status; fires client `Purchase` / `purchase` / Google Ads `conversion` only when `verified && status === 'paid'` with `sessionStorage` deduplication (`vela_purchase_tracked:<stripe_session_id>`). Displays distinct badge for `sandbox_dry_run` vs `live_stripe`.
- `/checkout/cancel`: Bilingual return route preserving `utm_*`, `lang`, and `tier`.
- `/telemetry`: `noindex, nofollow` dashboard reading `GET /api/telemetry/report` to display funnel counts, conversion rates vs H1–H4, UTM breakdown, tier intent distribution, recent sanitized events, `storage_warning` banner when `storage_durable === false`, and integration readiness matrix.

### 2.3 Design & Motion Direction (Dieter Rams SK-4 Anodized Hardware × Pitch-Black OLED Spectrum)
- **Canonical Spec & Interactive Book**: See [`public/brand-book.html`](../public/brand-book.html), [`docs/design-tokens.json`](./design-tokens.json), [`docs/BRAND_DESIGN_SYSTEM.md`](./BRAND_DESIGN_SYSTEM.md), and [`docs/WEBSITE_BUILD_SPEC.md`](./WEBSITE_BUILD_SPEC.md).
- **Palette**: Anodized daylight ground (`#F2F3F1`), Assay White (`#FFFFFF`), `1px` Swiss hairlines (`#DCDFD9`), pitch-black OLED telemetry consoles (`#07090C` / `#040608`), OLED Phosphor Emerald (`#36D399`), and Bore-01 Signal Vermilion (`#E04F26` / `<= 3%` area), complemented in physical Central Hong Kong spaces by Option A Warm Mineral Plaster (`#EDE9E1`) or Option B SK-4 Natural Oak (`#B69065`).
- **Typography & Motion**: Sentence-case `Schibsted Grotesk` Regular `400` (`Noto Sans HK` in `zh-HK`) paired with DIN-lineage `Barlow Semi Condensed` `tabular-nums` (zero computer monospace), tactile `cubic-bezier(0.2, 0.9, 0.3, 1)` detent easing honoring `@media (prefers-reduced-motion: reduce)`, interactive 4-channel OLED radiation-spectrum vernier console, and zero scarcity/countdown gimmicks.

### 2.4 Storage & Atomic KV Contract (`src/lib/storage.ts`)
- **KV Mode** (`KV_REST_API_URL` & `KV_REST_API_TOKEN` configured):
  - `LPUSH events:list <json>` + `LTRIM events:list 0 4999` + `LRANGE events:list 0 -1`.
  - `SET lead:<lead_id> <json>` + `SADD leads:ids <lead_id>`.
  - `SET reservation:<reservation_id> <json>` + `SET stripe_session:<stripe_session_id> <reservation_id>`.
  - `SET stripe_evt:<stripe_event_id> 1 NX EX 604800` for Stripe webhook idempotency; `SET reservation_paid:<stripe_session_id> 1 NX` so webhook and `/api/checkout/status` reconciliation never double-count `deposit_completed_live`.
- **File Fallback Mode** (when KV env vars are unset):
  - Uses `path.join(os.tmpdir(), 'hk_longevity_store.json')` when `process.env.VERCEL` is set (avoiding `EROFS`), and `.data/store.json` locally.
  - Reports `storage_durable: false` and non-null `storage_warning` on Vercel without KV; `storage_durable: true` when using KV or local dev.

### 2.5 API Endpoints
- `GET /api/health` -> `{ ok: true, service: 'hk-longevity-validation', timestamp }`
- `POST /api/telemetry` -> Accepts **only** client discovery events (`page_view`, `tier_selected`); rejects server-authoritative events with `400 SERVER_AUTHORITATIVE_EVENT`.
- `GET /api/telemetry/report` -> Aggregated funnel metrics, conversion rates, breakdowns, integration readiness, storage status, and sanitized recent events (zero raw PII or consent timestamps).
- `POST /api/waitlist` -> Validates email, tier, and mandatory `pdpo_consent === true` (`400 PDPO_CONSENT_REQUIRED` otherwise); records consent audit metadata (`pdpo_consent_at`, `pdpo_policy_version: '2026-12-v1'`, `marketing_opt_in`) and emits `waitlist_submitted`.
- `POST /api/checkout` -> Validates `pdpo_consent === true` and `tier_id`; creates a HK$500 (`50000` cents) Stripe Checkout Session when `STRIPE_SECRET_KEY` is configured, or an explicit `sandbox_dry_run` reservation when unset; emits `checkout_initiated` (and `deposit_completed_sandbox` in sandbox mode).
- `GET /api/checkout/status` -> Reconciles `session_id` against Stripe if webhook has not yet finalized; atomically marks `paid` via `reservation_paid:<session_id>` NX guard and records `deposit_completed_live` once.
- `POST /api/webhooks/stripe` -> Verifies `stripe-signature` (returns `503 STRIPE_WEBHOOK_NOT_CONFIGURED` if env vars missing); enforces `stripe_evt:<event.id>` NX idempotency and records `deposit_completed_live` (`event_id: session.id`).

---

## 3. Regulatory Compliance & External Account Boundaries

All product copy, forms, and partner-studio collateral comply with UMAO (Cap. 231), MCHK ethical rules, PDPO (Cap. 486), and TDO (Cap. 362) — see `docs/REGULATORY_GUARDRAILS.md`. Meta and Google paid advertising campaigns are permanently retired for Hong Kong (`docs/GTM_PLAYBOOK.md`).

### Fail-Closed Live Credentials Boundary
- Live Stripe charges and durable Vercel KV / Blob persistence remain strictly fail-closed until `STRIPE_*` and `KV_REST_API_*` (or Vercel Blob) credentials are provided in Vercel Project Environment Variables.
