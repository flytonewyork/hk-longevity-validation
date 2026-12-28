# VelaHealth HK / 維康長壽 — Project Specification

**Target Repository**: `https://github.com/flytonewyork/hk-longevity-validation`  
**Target Hosting**: Vercel (`flytonewyork`)  
**Target Validation Date**: 2026-12-28 HKT (UTC+8)  
**Integrity Mode**: `development` (strictly fail-closed on missing live payment or ad credentials; `sandbox_dry_run` never records live revenue or live ad spend)

---

## 1. Product Positioning, Pricing & GTM Principles

### 1.1 Brand Positioning (Configurable Identity)
- **Default Brand Name**: **VelaHealth HK** / **維康長壽** (centralized in `src/config/brand.ts` so brand name, support/privacy emails, and domain are one-line configurable).
- **Value Proposition**: A Hong Kong preventative health optimization and longevity membership platform for adults seeking proactive biomarker intelligence, DEXA body composition & bone density insights, VO₂ max cardiorespiratory fitness benchmarking, biological age estimation, longitudinal trend tracking, and clinician-reviewed wellness action plans.
- **Core Capabilities**:
  1. **70–120+ Biomarker Panels**: Blood, metabolic, lipid, hormone, micronutrient, and inflammation markers tracked longitudinally over time.
  2. **DEXA & VO₂ Max Functional Assessments**: Body composition, visceral adipose metrics, bone mineral metrics, and aerobic capacity benchmarking coordinated via Hong Kong partner laboratories and fitness/imaging centres.
  3. **Biological Age & Longitudinal Dashboard**: Multi-timepoint trajectory scoring against age- and sex-adjusted wellness reference ranges.
  4. **Clinician-Reviewed Wellness Action Plans**: Personalized nutrition, sleep, exercise, supplementation, and re-testing roadmaps reviewed by an institutional clinical wellness team (no named individual HK physicians).

### 1.2 Tiered Annual Membership Plans (HKD 2,500–18,000/yr)
All tiers are denominated in Hong Kong Dollars (`HK$`) with annual billing framing and **pre-launch founding-member status**:

| `tier_id` | EN Name | `zh-HK` Name | Annual Price (HKD) | Biomarker Scope | Functional Testing | Wellness Plan Cadence |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `essential` | **Foundation** | **基礎優化計劃** | **HK$2,880 / yr** | 70+ core biomarkers (1× / yr) | Optional add-on pricing | Annual clinician-reviewed wellness plan |
| `core` | **Core Longevity** *(Recommended)* | **核心長壽計劃** *(建議之選)* | **HK$7,800 / yr** | 100+ comprehensive biomarkers (2× / yr) | 1× DEXA + 1× VO₂ max / yr | Semi-annual clinician-reviewed plan + longitudinal trends |
| `executive` | **Executive** | **尊尚全方位計劃** | **HK$16,800 / yr** | 120+ comprehensive & specialty biomarkers (up to 4× / yr) | 2× DEXA + 2× VO₂ max / yr | Quarterly clinician-reviewed strategy + priority scheduling |

### 1.3 Founding-Member Refundable Reservation Deposit & Subtle 2027 Baseline Framing
- **Deposit Amount**: **HK$500** (`50000` HKD cents).
- **Subtle 2027 New Year Baseline Founding Cohort Framing** *(Editorial, Understated — Zero Gimmicks)*:
  - Timed quietly for the 2026–2027 turn-of-year window (`"Founding Cohort · 2027 Baseline"` / `「創始會員 · 2027 健康基準」`), inviting prospective members to establish their 2027 longevity baseline and lock in founding-tier annual rates.
  - **Restraint & TDO Rule**: No loud promotional banners, no flashing badges, no countdown timers, and no fabricated scarcity claims.
- **Pre-Launch Founding Cohort Disclosure** (displayed on pricing, waitlist, and checkout):
  - VelaHealth HK is validating and onboarding its **Founding Cohort (Pre-Launch Early Access)**.
  - Paying HK$500 reserves priority cohort onboarding, locks in founding-tier pricing for 2027, and credits HK$500 toward the selected annual tier upon activation.
  - **No Automatic Balance Charge**: Paying the HK$500 deposit does **not** authorize automatic charging of the remaining annual balance (`HK$2,380` / `HK$7,300` / `HK$16,300`); remaining balances are invoiced only upon explicit member confirmation at cohort activation.
  - **No Immediate Clinical Fulfillment**: No blood draw, DEXA scan, VO₂ max assessment, or clinical consultation is delivered at checkout.
  - **100% Refund Guarantee**: Full HK$500 refund to the original payment method within **7 business days** on email request to `support@velahealth.hk` prior to membership activation (or automatically if the cohort does not proceed).

### 1.4 Distribution-First / Market-Probing Principle
- **No Premature Clinical Build**: Zero EHR, laboratory LIS/HL7 integration, or patient-portal code is built until GTM distribution channels and HK demand hypotheses (H1–H4 + >= 1 live paying HK$500 reservation) are validated.
- See `docs/GTM_PLAYBOOK.md` for Paid Search, Paid Social, HK organic/B2B distribution probes, and the automated compliant prompt-hacking workflow.

### 1.5 Commercial Partner Strategy (PMF-First -> Wholesale-at-Scale & HK/SZ Dual-Hub)
- **Physical Endpoint Grounding**: Actionable longevity connects longitudinal biomarker tracking directly to real physical healthcare, performance, and recovery endpoints across Hong Kong and Shenzhen (`partners/hk_sz_endpoints.json`, **113 verified endpoints** across 11 categories: `73 HK`, `36 SZ`, `4 HK/SZ`; documented in `docs/PARTNER_NETWORK_HK_SZ.md` and `partners/README.md`).
- **Phase 1 (PMF-First Retail & Referral Access)**: During Founding Cohort validation (`2027 Baseline`), avoid multi-year wholesale volume minimums or custom HL7/LIS builds; coordinate early members via priority booking referrals and vouchers across established HK & SZ providers while validating H1–H4 and tier mix.
- **Phase 2 (Wholesale-at-Scale & Cross-Border Arbitrage)**: Compress unit COGS 30–60% via custom white-label 70–120+ biomarker SKUs (`PHDiagnostics`, `PathLab`, `KingMed`, `Dian`, `BGI`), block-booked DEXA/VO₂ max slots (`HKU Active Health`, `Joint Dynamics`, `OT&P`), and optional cross-border HK–SZ imaging, GI endoscopy, and thermal recovery options (strictly under dual-jurisdiction PDPO/PIPL consent).
- **Compliance Separation**: Partner clinic/entity names remain in `partners/` and private onboarding flows — public landing copy and paid ads preserve strict MCHK (no named HK doctors/clinic endorsements) and UMAO (Cap. 231) compliance.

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

### 2.3 Design & Motion Direction (Silver-Slate + Dusk-Indigo Kinetic Aesthetic)
- **Palette**: Cool silver-slate ground/surfaces (`#F3F5F8` / `#E7EBF2` paired with deep obsidian-slate `#0E1117` / `#141923`), brushed titanium hairlines (`rgba(196, 206, 224, 0.22)`), and muted **reddish-blue / twilight indigo-plum** (`#5A589C`, `#6E63B5`, `#8A6FB8`) with warm **rose-slate** (`#C26D82`, `#B56576`) accents — strictly avoiding Meta royal blue (`#1877F2`).
- **Motion**: Smooth decelerating `cubic-bezier(0.22, 1, 0.36, 1)` transitions, subtle drifting radial mesh glow honoring `@media (prefers-reduced-motion: reduce)`, interactive biomarker/biological-age preview widget, and zero blinking/countdown gimmicks.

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
- `POST /api/webhooks/stripe` -> Verifies `stripe-signature` (returns `503 STRIPE_WEBHOOK_NOT_CONFIGURED` if env vars missing); enforces `stripe_evt:<event.id>` NX idempotency and records `deposit_completed_live` (`event_id: session.id`) + optional Meta CAPI / GA4 MP forwarding.

---

## 3. Regulatory Compliance & External Account Boundaries

All product copy, forms, and ad campaigns comply with UMAO (Cap. 231), MCHK ethical rules, PDPO (Cap. 486), and TDO (Cap. 362) — see `docs/REGULATORY_GUARDRAILS.md`.

### Local Tooling & External Credentials Boundary
- **Local `Muse.app` Note**: `/Applications/Muse.app` (`com.meta.endo` with `ChromeBridge`, `~/.t3/caches/muse.json` disabled) is a local GUI desktop app with a Chrome bridge rather than a headless CLI/API callable by autonomous subagents.
- **Fail-Closed Live Credentials**: Live Stripe charges, durable Vercel KV persistence, Meta Ads live publishing, and Google Ads live publishing remain strictly fail-closed until `STRIPE_*`, `KV_REST_API_*`, `META_*`, and `GOOGLE_ADS_*` credentials are provided (or campaigns are launched interactively via `Muse.app`/Chrome using the exported `campaigns/` assets).
