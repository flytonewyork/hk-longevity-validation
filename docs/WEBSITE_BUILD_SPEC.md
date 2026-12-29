# Baseline (`基準`) — Vercel Production Website Build Specification

**Target Audience:** Autonomous Engineering / Design Agent building & deploying the production **Baseline (`baseline.hk`)** website on **Vercel**  
**Canonical Visual Reference (Open in Browser):** [`public/brand-book.html`](../public/brand-book.html) *(live at `/brand-book.html` once deployed)*  
**Machine-Readable Tokens:** [`docs/design-tokens.json`](./design-tokens.json)  
**Design System Spec:** [`docs/BRAND_DESIGN_SYSTEM.md`](./BRAND_DESIGN_SYSTEM.md)  
**Brand Strategy & Positioning:** [`docs/BRAND_STRATEGY.md`](./BRAND_STRATEGY.md)  
**Zero-Paid-Ads HK GTM:** [`docs/GTM_PLAYBOOK.md`](./GTM_PLAYBOOK.md)  
**HK Legal Guardrails:** [`docs/REGULATORY_GUARDRAILS.md`](./REGULATORY_GUARDRAILS.md)

---

## 1. Mission & Non-Negotiable Brand Identity

Build and deploy the bilingual (`en` / `zh-HK`) **Baseline (`基準`)** web experience on Vercel with **zero generic AI SaaS template clutter**. Every pixel must embody the founder-locked synthesis of **Dieter Rams Braun SK-4 anodized aluminum + borosilicate glass + optical acrylic materiality** and **Teenage Engineering / Bang & Olufsen calm gallery minimalism**, paired with **pitch-black `#07090C` OLED phosphor-green technical instruments**.

### Locked Brand Architecture
- **Master Wordmark:** `● Baseline` (`10px` solid `#E04F26` dot + sentence-case `Schibsted Grotesk` Medium `500`, tracking `-0.035em`). Bilingual Hong Kong seal: `● Baseline | 基準` (`gei1 zeon2`).
- **Three Core Brand Words:**
  1. **`Baseline`** *(where you start)* — `70–120+` venous markers measured at accredited Hong Kong laboratories.
  2. **`Assay`** *(how we measure)* — Axial DEXA visceral adipose mass (`g`), lean mass, bone mineral density, and laboratory chemistry.
  3. **`Cadence`** *(how you progress)* — Breath-by-breath `VO₂ max` and `Zone 2` wattage calibrated on a disciplined **180-day or 90-day cadence**, distilled into a **One-Page Coach Plan**.
- **Locked Hero Copy:**
  - **EN Headline:** `Your biology, on a 180-day cadence.`
  - **EN Subheadline:** `Comprehensive blood assays, DEXA, and VO₂ max in Hong Kong. Measured properly twice a year, distilled into one page for you and your coach.`
  - **`zh-HK` Headline:** `以 180 天為節奏，實測你的生理基準。`
  - **`zh-HK` Subheadline:** `每年兩次於香港完成全面靜脈血液檢定、DEXA 身體組成及 VO₂ max 實測，濃縮成一頁清晰方案，直接對接你與教練的訓練週期。`

---

## 2. Visual Design System & Component Contract

Import exact values from [`docs/design-tokens.json`](./design-tokens.json) and `src/app/globals.css`.

### 2.1 Typography (`src/app/layout.tsx`)
| Role | Font Family | Weights | Casing & Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Display & Prose** | `Schibsted Grotesk` + `Noto Sans HK` | `400 Regular`, `500 Medium` | **Sentence case only**, H1 `-0.038em`, H2 `-0.032em` | Calm Regular `400` on H1 (`60–68px` desktop) & H2 (`40–48px`); never heavy bold ALL-CAPS. |
| **Kinetic Units & Telemetry** | `Barlow Semi Condensed` | `400`, `500` | `tabular-nums`, `+0.02em` | German DIN 1451 instrument lineage. **Never use computer monospace (`JetBrains Mono`, `Fragment Mono`, `Fira Code`).** |

### 2.2 Surface, Ink & Signal Palette
- **Daylight Canvas (70% of viewport):** `#F2F3F1` (`--color-chassis-ground`), `#FFFFFF` (`--color-chassis-card`), `1px` Swiss grid hairlines `#DCDFD9`.
- **Daylight Ink:** `#111213` primary, `#52565B` calm editorial prose, `#7A7F85` quiet scale captions.
- **High-Contrast Pitch-Black OLED Console:** `#07090C` outer chassis, `#040608` graticule screen, `#1E2631` hairlines, `#FFFFFF` large `48–60px` tabular numerals, `#36D399` luminous OLED Phosphor emerald histograms/cursors, `#FF5A2E` / `#E04F26` threshold cursors (`<= 3%` surface area).
- **Architectural Flagship Tones (Central Clinic Gallery):** Option A **Warm Mineral Plaster** (`#EDE9E1`) or Option B **SK-4 Natural Oak** (`#B69065`) + **Cognac Saddle** (`#9A6A44`).

### 2.3 High-Contrast OLED Radiation-Spectrum Vernier Component
Reference live implementation in [`src/components/LandingPageClient.tsx`](../src/components/LandingPageClient.tsx) and Chapter `05` of [`public/brand-book.html`](../public/brand-book.html):
1. **Top Chassis Bar:** Phosphor status LED (`#36D399`), cadence label, and calibrated badge (`T0 → T+180d calibrated`).
2. **Primary Spectrum Window (`#040608`):**
   - Left: Channel badge (`CH 01`), modality source, marker title (`24–30px`), prior baseline `T0` value & delta.
   - Right: Hero readout (`48–60px` `Schibsted Grotesk` `tabular-nums` + `18–20px` `Barlow Semi Condensed` unit) and status line.
   - **40-bin stepped phosphor cohort histogram** + translucent `#12805C` target band + `T0` ghost line + `T+180d` vertical cursor reticle + **41-tick millimeter vernier ruler (`P10`, `P25`, `P50`, `P75`, `P90`)**.
   - **CRITICAL COMPLIANCE RULE FOR TSX:** Build all SVG gridlines, tick marks, and boxes inside `.tsx` files using `<rect fill="..." />` primitives rather than SVG `stroke=` attributes, because `tests/compliance.test.ts` scans `.tsx` source for Hong Kong UMAO Cap. 231 restricted medical terms including the substring `stroke`.
3. **Interactive Channel Cards (4-Up Grid):** Clickable channels (`01 ApoB`, `02 Fasting insulin`, `03 Visceral adipose mass`, `04 VO₂ max & Zone 2`), each containing a **24-segment quantized glowing OLED bar meter** (`#36D399` optimal fill, white/vermilion active cursor).

---

## 3. Verified Production Asset Manifest (`public/brand/`)

All 13 high-resolution studio & architectural plates are already committed in `public/brand/` and embedded offline in `public/brand-book.html`. Do **not** replace them with stock photos or generic AI renders.

### 3.1 Five Hardware Studio Plates
1. `/brand/anodized-assay-block.jpg` (`16:9` Primary Hero) — CNC `6061-T6` Assay Block (`Baseline · Batch 01`), optical borosilicate vials with diamond-knurled caps, beside the **true-font** portrait OLED biomarker slate (`ApoB 68`, `HbA1c 5.1%`, `DEXA VAT 340 g`, `VO₂ max 51.4`).
2. `/brand/acrylic-borosilicate-carrier.jpg` (`4:3`) — Braun SK-4 beveled crystal-clear optical-acrylic protective hood enclosing six borosilicate specimen vials.
3. `/brand/body-comp-vernier.jpg` (`4:3`) — Anodized densitometric readout console with flush optical-acrylic `0–10` mechanical vernier cursor & OLED bars (`LEAN 64.2 kg`, `VAT 340 g`, `BMD +0.9`).
4. `/brand/vo2-turbine-instrument.jpg` (`4:3`) — Machined `6061-T6` spirometry flow turbine cylinder beside OLED stepped phosphor spectrum analyzer (`VO₂ 51.4`, `215 W`).
5. `/brand/anodized-vial-macro.jpg` (`3:4`) — Partner Studio & Batch 01 Invitation Card macro crop.

### 3.2 Central Hong Kong Flagship Clinic Architectural Plates (Two Selectable Options)
- **Option A — Precision Mineral Plaster** *(best for `4.70 m` gallery plates like H Queen's 80 QRC)*:
  - `/brand/central-plaster-reception.jpg`
  - `/brand/central-plaster-lounge.jpg`
  - `/brand/central-plaster-assay.jpg`
  - `/brand/central-plaster-performance.jpg`
- **Option B — Warm SK-4 Oak & Soft-Touch Hospitality** *(best for `2.74–2.93 m` Central plates like Entertainment Building 30 QRC & China Building 29 QRC; modular Foshan/Shenzhen low-capex fitout)*:
  - `/brand/central-oak-reception.jpg`
  - `/brand/central-oak-lounge.jpg`
  - `/brand/central-oak-assay.jpg`
  - `/brand/central-oak-performance.jpg`

---

## 4. Page Architecture & Required Routes (Next.js 15 App Router)

| Route | Type | Purpose & Requirements |
| :--- | :--- | :--- |
| `/` | Dynamic SSR + Client Island | Bilingual (`en` / `zh-HK`) flagship landing page: Quiet sentence-case header (`● Baseline`, nav links, `EN / 繁體中文` toggle, `Reserve Batch 01` CTA) -> Expansive daylight hero (`pt-16 pb-24 sm:pt-28 sm:pb-36`) + framed `/brand/anodized-assay-block.jpg` -> 3-column `01 Baseline / 02 Assay / 03 Cadence` hardware gallery (`acrylic-borosilicate-carrier.jpg`, `body-comp-vernier.jpg`, `vo2-turbine-instrument.jpg`) -> High-contrast `#07090C` OLED Spectrum Vernier Console -> Optional Central Flagship Preview band (Option A / B) -> Membership Cadence Ladder (`Assay 01 / 02 / 04`) -> Batch 01 `HK$500` Refundable Reservation Card + Waitlist Form (unchecked PDPO checkboxes) -> Statutory Compliance Footer (`data-disclaimer="umao"`). |
| `/brand-book.html` | Static (`public/`) | Self-contained 9-chapter interactive Brand Design System & Central HK Floorplan Manual. |
| `/biomarkers` | Dynamic SSR + Client Island | Existing interactive 3D anatomy & Hong Kong biomarker protocol explorer (`src/app/biomarkers/page.tsx`, `BiomarkersExplorerClient.tsx`, `HumanBody3D.tsx`, `src/data/hkBiomarkers.ts`, `hkProtocols.ts`) — **restyle into Baseline tokens (`#F2F3F1`, `#07090C` OLED, `Schibsted Grotesk`, `Barlow Semi Condensed`)** while keeping all interactive anatomy & protocol data intact. |
| `/learn` | Dynamic SSR + Client Island | Existing bilingual Hong Kong longevity knowledge base (`src/app/learn/page.tsx`, `KnowledgeBaseClient.tsx`, `src/data/hkKnowledgeBase.ts`) — **restyle into Baseline gallery minimalism & sentence-case typography**. |
| `/privacy` | Dynamic SSR | Bilingual Hong Kong PDPO (Cap. 486) Privacy Policy & Personal Information Collection Statement (`privacy@baseline.hk`). |
| `/compliance` | Dynamic SSR | Bilingual UMAO (Cap. 231), MCHK, and TDO (Cap. 362) pre-launch early-access & 7-business-day refund disclosure page. |
| `/checkout/success` | Static/Client | Reconciles Stripe `session_id` via `GET /api/checkout/status`; distinguishes `live_stripe` vs `sandbox_dry_run`. |
| `/checkout/cancel` | Static/Client | Bilingual return route preserving `lang`, `tier`, and passive referral `utm_*` parameters. |
| `/telemetry` | Dynamic (`noindex`) | Internal funnel telemetry & partner-studio attribution dashboard (`utm_source=partner_studio | coach_plan | batch01_invite`). |

### Membership Cadence Pricing (Exact, Immutable HKD Figures)
- **`Assay 01 · Annual` / `Assay 01 · 年度基準`** (`id: essential`) — **`HK$2,880 / yr`** (`HK$500` refundable deposit, `HK$2,380` balance on activation)
- **`Assay 02 · 180-Day` / `Assay 02 · 雙週期基準`** (`id: core`) — **`HK$7,800 / yr`** (`HK$500` refundable deposit, `HK$7,300` balance on activation)
- **`Assay 04 · 90-Day` / `Assay 04 · 四週期系統`** (`id: executive`) — **`HK$16,800 / yr`** (`HK$500` refundable deposit, `HK$16,300` balance on activation)

---

## 5. Strict Hong Kong Compliance & Zero-Paid-Ads Guardrails

1. **Zero Meta / Google Paid Advertising in Hong Kong:** Never add `campaigns/meta`, `campaigns/google`, Meta Pixel (`fbq`), or Google Ads conversion tags (`gtag('event', 'conversion')`). Keep only passive first-party UTM tracking for partner-studio QR cards (`partner_studio`), coach referrals (`coach_plan`), and Batch 01 invitations (`batch01_invite`).
2. **UMAO (Cap. 231) & MCHK:** Never claim to diagnose, treat, cure, or prevent any scheduled disease; never name Hong Kong doctors or partner clinics on public pages. All medical disclaimers must sit inside `<div data-disclaimer="umao">...</div>`.
3. **PDPO (Cap. 486):** Every form capturing personal data must render `PdpoPicsBox` with **unchecked-by-default** mandatory PICS consent (`486`) and separate unchecked direct-marketing opt-in (`VIA` channels) checkboxes.
4. **TDO (Cap. 362):** Never use fake scarcity (`Only 2 spots left`) or unsubstantiated badges (`Most Popular` / `最多人選擇`). Always state the **HK$500** deposit, **7 business days** 100% refund window, and **No automatic balance charge**.
5. **Pure `zh-HK` Traditional Chinese:** Zero Simplified-only characters anywhere in `src/`, `docs/`, or `public/` (verified automatically by `tests/compliance.test.ts`).

---

## 6. Vercel Deployment & Handoff Runbook

### 6.1 Environment Variables on Vercel
Configure in Vercel Project Settings (`flytonewyork/hk-longevity-validation`):
- `NEXT_PUBLIC_SITE_URL` — Production canonical URL (e.g., `https://baseline.hk` or `https://<project>.vercel.app`)
- `STRIPE_SECRET_KEY` — Live/Test Stripe secret key (fail-closed: when absent, checkout cleanly runs in `sandbox_dry_run` mode and never records live revenue)
- `STRIPE_WEBHOOK_SECRET` — Signing secret for `POST /api/webhooks/stripe`
- `KV_REST_API_URL` & `KV_REST_API_TOKEN` *(or Upstash Redis / Vercel Blob env vars per `src/lib/storage.ts`)* — Durable storage for waitlist leads, reservations, and funnel events

### 6.2 Required Pre-Deploy Verification Gate
Every commit deployed to Vercel MUST pass all four commands with exit code `0`:
```bash
npm ci
npm test           # Vitest: compliance.test.ts, api.test.ts, utm-analytics.test.ts, ui.test.tsx
npm run lint       # ESLint (0 errors, 0 warnings)
npm run typecheck  # tsc --noEmit (strict TypeScript)
npm run build      # Next.js 15 production build
```

### 6.3 Post-Deploy Vercel Smoke Checks
1. `GET /` (EN) and `GET /?lang=zh-HK` render `Schibsted Grotesk` + `Barlow Semi Condensed` + `/brand/anodized-assay-block.jpg` with HTTP `200`.
2. `GET /brand-book.html` loads the complete 9-chapter interactive Design Manual & Central HK Floorplan Mapper offline/standalone with HTTP `200`.
3. `GET /api/health` returns `{ "ok": true }`.
4. `GET /privacy` and `GET /compliance` return HTTP `200` in both `en` and `zh-HK`.
5. No `campaigns/meta` or `campaigns/google` directories exist and no third-party ad pixels fire in browser DevTools Network tab.
