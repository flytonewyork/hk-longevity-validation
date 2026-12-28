# Hong Kong GTM & Market-Probing Playbook

**Principle**: **Distribution-First Validation Before Clinical Build**  
**Target Market**: Hong Kong SAR (Bilingual English & Traditional Chinese `zh-HK`)

---

## 1. Core Sequencing Constraint (No Premature Clinical Build)

**Zero underlying clinical platform, EHR, laboratory-integration, LIS/HL7, or patient-portal code is built until distribution channels and HK demand signals (H1–H4 + >= 1 live paying HK$500 reservation) are empirically validated.**

All assets in this repository exist strictly to:
1. Probe Hong Kong willingness-to-pay (`HK$2,880` / `HK$7,800` / `HK$16,800` per year + refundable `HK$500` Founding Cohort reservation).
2. Measure channel-level funnel efficiency across English and `zh-HK` traffic (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`).
3. Maintain strict Hong Kong statutory compliance across every public hook, ad variant, and form.

---

## 2. Four HK Distribution-Probing Levers

### Lever 1: High-Intent Paid Search (`campaigns/google/`)
- **Geo & Languages**: Hong Kong (`2344`) across EN (`search_campaigns.en.json`) and Cantonese-idiomatic Traditional Chinese (`search_campaigns.zh-HK.json`).
- **Keyword Themes**: Longevity membership, comprehensive biomarker panels (70–120+), DEXA body composition & bone density, VO₂ max fitness benchmarking, biological age tracking.
- **Compliance Safeguard**: Campaign-level `negative_keywords.json` blocks disease-screening and medical-treatment search queries; Responsive Search Ads strictly pass weighted character limits (`<= 30` headlines, `<= 90` descriptions) and zero-exemption UMAO/MCHK checks.
- **Ready-to-Import Artifacts**: UTF-8 BOM Google Ads Editor CSVs (`google_ads_editor_en.csv`, `google_ads_editor_zh_hk.csv`) and `scripts/publish_google_ads.mjs`.

### Lever 2: Paid Social (`campaigns/meta/`)
- **Audience & Placements**: Hong Kong adults aged 28–60 across Facebook Feed and Instagram Feed/Reels/Stories (`en` and `zh-HK`).
- **Visual & Aesthetic Direction**: Silver-slate (`#F3F5F8` / `#0E1117`) paired with twilight indigo-plum (`#5A589C` / `#6E63B5`) and subtle rose-slate (`#C26D82`) — calm, editorial, and tech-native (avoiding Meta royal blue and sterile hospital clichés).
- **Three Non-Diagnostic A/B/C Angles + Subtle `2027 Baseline` Thread**:
  1. *Executive Longevity Optimization* (Founding Cohort · 2027 Baseline framing — lock in founding annual pricing without loud discount banners or countdowns).
  2. *Quantitative Biomarker & Biological Age Intelligence* (70–120+ longitudinal biomarkers + AI-assisted synthesis reviewed by our clinical wellness team).
  3. *Functional DEXA + VO₂ Max Benchmarking* (visceral adipose, bone density, and cardiorespiratory capacity tracked via HK partner centres).

### Lever 3: HK Organic, Community & B2B Distribution Probes (Zero-CAC)
- **Finance & Tech Clusters**: Central, Admiralty, and Quarry Bay executive & founder wellness circles testing bilingual landing links tagged with `utm_source=community&utm_medium=organic`.
- **Boutique Gyms & Longevity Studios**: Co-marketing probes with strength, Pilates, and endurance clubs around DEXA + VO₂ max baseline benchmarking.
- **Corporate Wellness Benefit Pilots**: HR/founder outreach offering Founding Cohort early-access allocations for senior teams.
- **Bilingual Conversational Hooks**: Threads, IG Reels, and HK forum-native posts comparing standard annual checkups against longitudinal 100+ biomarker + DEXA/VO₂ max tracking—every hook screened through the compliance gate before publishing.

### Lever 4: Compliant "Prompt-Hacking" Iteration Workflow
Rapidly iterate HK English & Cantonese-idiomatic Traditional Chinese marketing hooks while automating regulatory enforcement on every edit:
1. Draft new bilingual copy or campaign variants in `src/lib/i18n/*` or `campaigns/*`.
2. Run `npm run test:compliance` (`src/lib/compliance.ts` + `tests/compliance.test.ts`) to verify zero UMAO disease/action claims, zero individual HK doctor endorsements (MCHK), zero Simplified-only characters in `zh-HK`, and zero TDO countdown/scarcity violations.
3. Run `npm run campaigns:dry-run` (`scripts/validate_campaigns.mjs`, `publish_meta_ads.mjs --dry-run`, `publish_google_ads.mjs --dry-run`) to validate RSA weighted bounds, negative keyword coverage, UTM templates, and Graph/Google Ads payloads before live spend.

---

## 3. Execution & Credential Activation Boundary

- **Autonomous Ready**: Landing page, bilingual EN/`zh-HK` routing, PDPO PICS forms, `/privacy`, `/compliance`, `/telemetry`, sandbox checkout verification, Google Ads Editor CSVs, and `--dry-run` API payloads.
- **Live Activation Credentials**: Live Stripe charges require `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, and `STRIPE_WEBHOOK_SECRET` (+ Upstash/Vercel KV `KV_REST_API_URL` / `KV_REST_API_TOKEN` for durable production persistence); live ad publishing requires `META_*` and `GOOGLE_ADS_*` tokens (or interactive campaign execution via local `Muse.app` / Chrome using our exported `campaigns/` assets and live URL).
