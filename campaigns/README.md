# VelaHealth HK / 維康長壽 — Ad Campaign Assets & Publishing Guide

This directory contains Hong Kong market-validation ad campaign configurations, Google Ads Editor CSV exports, and zero-dependency Node ESM automation scripts for **Meta / Instagram Ads** and **Google Search Ads** in both **English (`en`)** and **Traditional Chinese (`zh-HK`)**.

All campaigns default to **`PAUSED`** status when dry-run validated, imported, or created via API so operators can perform a final account-level review before activating spend.

---

## 1. Directory Structure

- `campaigns/meta/`
  - `campaigns.en.json`: EN Meta/IG campaign (`OUTCOME_LEADS`), HK geo (`HK`), age `28–60`, `HK$250/day` budget (`25000` HKD cents), and 3 compliant ad copy variants with UTM-tagged landing URLs.
  - `campaigns.zh-HK.json`: `zh-HK` (strict Hong Kong Traditional Chinese) Meta/IG campaign (`OUTCOME_LEADS`), HK geo (`HK`), age `28–60`, `HK$250/day` budget, and 3 compliant ad copy variants.
  - `pixel_capi_mapping.json`: Event deduplication contract (`PageView`, `ViewContent`, `Lead`, `InitiateCheckout`, `Purchase`) using `event_id` = `stripe_session_id` and excluding `deposit_completed_sandbox`.
  - `utm_templates.json`: Canonical `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term` templates for Meta and Google Search.
- `campaigns/google/`
  - `search_campaigns.en.json`: EN Google Search campaign targeting Hong Kong (`geoTargetConstants/2344`, language `1000`), `HK$300/day` budget, exact/phrase keywords, and Responsive Search Ads (RSAs).
  - `search_campaigns.zh-HK.json`: `zh-HK` Google Search campaign targeting Hong Kong (`geoTargetConstants/2344`, language `1018`), `HK$300/day` budget, exact/phrase keywords, and RSAs within Google weighted character bounds (`<= 30` headlines, `<= 90` descriptions).
  - `negative_keywords.json`: Campaign-level EN and `zh-HK` negative keyword exclusions to prevent ads from serving on UMAO-restricted medical or practitioner queries.
  - `google_ads_editor_en.csv` & `google_ads_editor_zh_hk.csv`: UTF-8 with BOM (`\uFEFF`) CSV imports formatted for Google Ads Editor.

---

## 1.5 Creative Direction & Visual Palette (Meta / IG & Landing Consistency)

Meta and Instagram ad creatives align with `SPEC.md` Section 3.2.1 ("new tech age, cutting edge, relaxed, effortless, approachable"), avoiding bright Meta royal blue (`#1877F2`) and sterile hospital imagery:

- **Silver-Slate Ground & Contrast Surfaces**: Misty silver-slate (`#F3F5F8`, `#E7EBF2`) paired with obsidian-slate (`#0E1117`, `#141923`) and subtle titanium hairlines.
- **Twilight Indigo-Plum & Rose-Slate Accents**: Muted reddish-blue / indigo-plum (`#5A589C`, `#6E63B5`, `#8A6FB8`) with warm rose-slate highlights (`#C26D82`, `#B56576`).
- **Motion Spec**: Calm kinetic reveals (`cubic-bezier(0.22, 1, 0.36, 1)`), slow-drifting radial ambient mesh, clean editorial biomarker cards, and zero jarring flashes or countdown timers.
- **Seasonal Positioning (NYE / 2027 Founding Cohort Baseline)**: Kept subtle, calm, and editorial (`Founding Cohort · 2027 Baseline` / `創始會員 · 2027 健康基準`), tagged via `utm_content=en_v3_nye_2027_founding` / `zh_hk_v3_nye_2027_founding` on Meta and `en_nye_2027_founding_resolution` / `zh_hk_nye_2027_founding_resolution` on Google Search, with zero shouty promo copy or fabricated urgency.

---

## 2. Dry-Run Validation (Zero Credentials Required)

Run the full campaign validation and dry-run pipeline from the project root:

```bash
node scripts/validate_campaigns.mjs
node scripts/publish_meta_ads.mjs --dry-run
node scripts/publish_google_ads.mjs --dry-run
```

Or via the `npm` script:

```bash
npm run campaigns:dry-run
```

### What `validate_campaigns.mjs` Verifies
1. **Meta & Google JSON Schemas**: HK geo targeting, HKD daily budgets, age 28–60 on Meta, and 3 distinct ad copy variants per language.
2. **RSA Weighted Character Limits**: Enforces Google Ads weighted width (`codePointAt(0) > 0xff ? 2 : 1`) of `<= 30` on every headline and `<= 90` on every description across JSONs and CSVs.
3. **Google Ads Editor CSV Format**: Verifies UTF-8 BOM (`0xEF 0xBB 0xBF`) and exact header schema:
   `Campaign,Ad Group,Keyword,Criterion Type,Headline 1,Headline 2,Headline 3,Headline 4,Headline 5,Description 1,Description 2,Final URL,Status`
4. **UTM Tracking**: Verifies `lang`, `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` on every landing URL.
5. **HK Regulatory & Language Compliance**: Enforces zero UMAO Schedule 1/2 restricted terms, zero MCHK individual practitioner names, zero TDO fabricated urgency/scarcity claims, and zero Simplified-only Chinese characters in `zh-HK` assets.
6. **Negative Keyword Coverage**: Confirms EN and `zh-HK` campaign-level exclusion lists exist in `campaigns/google/negative_keywords.json`.

---

## 3. Importing CSVs into Google Ads Editor

1. Open **Google Ads Editor** and select your Hong Kong Google Ads account (`Currency: HKD`).
2. Create or verify the two Search campaigns (`velahealth_hk_en_search_longevity_2026` and `velahealth_hk_zh_hk_search_longevity_2026`) with **Location: Hong Kong (`2344`)**, **Daily Budget: HK$300**, and **Status: Paused**.
3. Choose **Account > Import > From file...** and select:
   - `campaigns/google/google_ads_editor_en.csv`
   - `campaigns/google/google_ads_editor_zh_hk.csv`
   *(Both files include a UTF-8 BOM so Traditional Chinese characters import cleanly on macOS and Windows.)*
4. Import the EN and `zh-HK` lists from `campaigns/google/negative_keywords.json` as **Campaign-level Negative Keywords (Phrase Match)** before posting changes.
5. Verify conversion tracking (`purchase` / `generate_lead`) and billing settings in Google Ads before unpausing campaigns.

---

## 4. Executing Live Publishing (`--live`)

Both publishing scripts **fail closed with exit code `2`** if any required live credential environment variable is missing, printing the exact list of missing variables.

### Live Meta / Instagram Publishing (Graph API v21.0)
Set all required variables and run:

```bash
export META_ACCESS_TOKEN="..."
export META_AD_ACCOUNT_ID="act_..."
export META_PAGE_ID="..."
export META_PIXEL_ID="..."

node scripts/publish_meta_ads.mjs --live
```

- Performs an **idempotent lookup by campaign name** (`GET /v21.0/act_<ID>/campaigns`) before creating Campaign, Ad Set, Ad Creative, and Ad objects.
- All newly created objects are initialized in **`PAUSED`** status for operator inspection inside Meta Ads Manager.

### Live Google Search Publishing (Google Ads API)
Set all required OAuth & developer credentials and run:

```bash
export GOOGLE_ADS_DEVELOPER_TOKEN="..."
export GOOGLE_ADS_CLIENT_ID="..."
export GOOGLE_ADS_CLIENT_SECRET="..."
export GOOGLE_ADS_REFRESH_TOKEN="..."
export GOOGLE_ADS_CUSTOMER_ID="..."

node scripts/publish_google_ads.mjs --live
```

- Exchanges the OAuth refresh token, queries existing campaigns via GAQL by exact campaign name for idempotency, and issues mutate operations creating Budget, Campaign (`PAUSED`), Geo/Language/Negative Keyword criteria, Ad Groups (`PAUSED`), Keywords, and RSAs (`PAUSED`).
