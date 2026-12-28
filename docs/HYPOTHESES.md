# Market-Validation Hypotheses & Decision Criteria

**Target Validation Date**: 2026-12-28 HKT (UTC+8)  
**Primary Market**: Hong Kong SAR (Bilingual English & Traditional Chinese `zh-HK`)

---

## 1. Hypotheses & Target KPIs

| Hypothesis ID | Hypothesis Statement | Primary Metric | Target Threshold | Telemetry Formula |
| :--- | :--- | :--- | :--- | :--- |
| **H1 — Engagement & Tier Intent** | Hong Kong professionals engage with preventative biomarker + DEXA/VO₂ max positioning and prefer mid/high annual tiers (`core` HK$7,800/yr or `executive` HK$16,800/yr >= 45% of tier selections). | Landing -> Tier Intent CTR | **>= 18%** of unique sessions | `tier_selected` / `page_view` |
| **H2 — Lead Qualification** | Bilingual (`en` + `zh-HK`) value framing converts visitors into qualified waitlist leads even with explicit PDPO PICS disclosure and unchecked-by-default consent. | Waitlist Conversion Rate | **>= 6%** of unique sessions | `waitlist_submitted` / `page_view` |
| **H3 — Willingness to Pay** | A refundable HK$500 founding-member reservation deposit validates genuine financial commitment beyond email-only interest. | Deposit Reservation Rate | **>= 1.5%** of sessions (or **>= 15%** of waitlist leads); **>= 1 live paying conversion** | `deposit_completed_live` / `page_view` |
| **H4 — Paid Acquisition Efficiency** | UMAO- and MCHK-compliant Meta/IG and Google Search campaigns drive qualified HK traffic within early validation unit-economics bounds. | Blended CPC / CPL / CPD | CPC **<= HK$12**, CPL **<= HK$180**, CPD **<= HK$1,000** | Ad spend logs + `utm_*` funnel counts |

---

## 2. Tier Pricing & Positioning Tests

| `tier_id` | EN Name | `zh-HK` Name | Annual Price | Expected Role in Mix |
| :--- | :--- | :--- | ---: | :--- |
| `essential` | Foundation | 基礎優化計劃 | HK$2,880 / yr | Entry anchor (70+ biomarkers, 1×/yr) |
| `core` | Core Longevity | 核心長壽計劃 | HK$7,800 / yr | Primary volume tier (100+ biomarkers 2×/yr + 1× DEXA + 1× VO₂ max) |
| `executive` | Executive | 尊尚全方位計劃 | HK$16,800 / yr | High-LTV tier (120+ biomarkers up to 4×/yr + 2× DEXA + 2× VO₂ max) |

---

## 3. Stop / Go Decision Rubric

1. **Strong Go (Cohort Activation)**:
   - `deposit_completed_live >= 1` (and live rate >= 1.5% once N >= 100 sessions), `waitlist_rate >= 6%`, `tier_intent_ctr >= 18%`, and `core` + `executive` share >= 45%.
   - Action: Lock partner lab/DEXA/VO₂ max capacity and invite Founding Cohort for balance confirmation.
2. **Iterate Copy / Pricing / Channel Mix**:
   - `tier_intent_ctr >= 15%` and `waitlist_rate >= 4%`, but `live_deposit_rate < 1.5%` or CPD > HK$1,000.
   - Action: Compare `en` vs `zh-HK` conversion parity, test `utm_campaign` creative variants, and gather waitlist follow-up qualitative feedback.
3. **Hold / Refund Cohort**:
   - Paid acquisition exceeds CPL > HK$300 or zero live deposits after sufficient qualified clicks.
   - Action: Issue automatic 100% HK$500 refunds to original payment methods within 7 business days.

---

## 4. Reporting Integrity Rules

- **Live vs. Sandbox Separation**: `deposit_completed_sandbox` validates checkout wiring when `STRIPE_SECRET_KEY` is unset and **never** counts toward H3 `deposit_completed_live`.
- **Durable Persistence Check**: Production KPI evaluation on Vercel requires Upstash/Vercel KV (`storage_durable === true`) so serverless instance recycles do not drop events or reservations.
