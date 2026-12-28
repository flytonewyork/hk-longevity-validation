# HK & Shenzhen Partner & Wellness Endpoints Directory

This directory houses the structured machine-readable partner endpoint registry (`partners/hk_sz_endpoints.json`) supporting **VelaHealth HK / 維康長壽** across both **Hong Kong (HK)** and **Shenzhen (SZ)**.

> **Strategic Philosophy**: PMF-first, maximum actionable health value upfront (real physical healthcare + performance + recovery endpoints, not passive advice alone), transitioning to scale wholesale unit economics and HK–SZ cross-border cost arbitrage once Founding Cohort 2027 demand is validated.  
> See [`docs/PARTNER_NETWORK_HK_SZ.md`](../docs/PARTNER_NETWORK_HK_SZ.md) for the full commercial outreach playbook and regulatory guardrails.

---

## Files

- `partners/hk_sz_endpoints.json` — Verified registry of **113 active endpoints** (`73 HK`, `36 SZ`, `4 HK/SZ`) across all **11 healthcare and wellness categories**.
- `docs/PARTNER_NETWORK_HK_SZ.md` — Human-readable directory, Phase 1 → Phase 2 commercial wholesale playbook, HK–SZ dual-hub arbitrage strategy, and MCHK / UMAO / PDPO outreach guardrails.

---

## JSON Schema (`partners/hk_sz_endpoints.json`)

Top-level keys:
- `schema_version`: Semantic version (`"1.0.0"`).
- `last_verified`: ISO date (`"2026-12-28"`).
- `scope`: Scope description.
- `verification_policy`: Verification and anti-fabrication policy.
- `categories`: Canonical list of the 11 category keys with EN and `zh-HK` labels.
- `endpoints`: Array of endpoint records.

Each entry in `endpoints` conforms to:

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique slug (`<city>-<cat>-<slug>`, e.g., `hk-lab-phdiagnostics`, `sz-endo-ufh`). |
| `name_en` | `string` | Verified English entity / department name. |
| `name_zh` | `string` | Verified Traditional Chinese name (`zh-HK` display). |
| `category` | `string` | One of the 11 canonical category keys. |
| `city` | `"HK" \| "SZ" \| "HK/SZ"` | Primary operating jurisdiction. |
| `district` | `string` | Verified district(s) / port proximity. |
| `official_url` | `string \| null` | Verified official website URL (`null` if no standalone corporate website was verified in search). |
| `contact_channel` | `string \| null` | Verified booking portal or `"verify_via_official_site"` (no fabricated phone numbers or emails). |
| `services_offered` | `string[]` | Verified physical, clinical, diagnostic, or wellness modalities offered. |
| `wholesale_partnership_angle` | `string` | Phase 1 (PMF-first retail/referral) & Phase 2 (scale wholesale / cross-border arbitrage) deal structure. |
| `compliance_notes` | `string` | UMAO (Cap. 231), MCHK, PDPO (Cap. 486) / PIPL, and licensing notes. |
| `verification_source` | `string` | Date and source basis from live web verification. |

---

## Category Taxonomy & Coverage (`113` Total Endpoints)

| Category Key | Category Name | HK | SZ | HK/SZ | Total |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `pathology_blood_labs` | Pathology & Blood Labs | 5 | 3 | 0 | **8** |
| `medical_imaging` | Medical Imaging (MRI / CT / Ultrasound) | 7 | 4 | 0 | **11** |
| `dexa_vo2_metabolic` | DEXA & VO₂ Max / Metabolic & Functional Testing | 4 | 3 | 0 | **7** |
| `pharmacies_dispensaries` | Pharmacies & Compounding / Supplement Dispensaries | 5 | 4 | 0 | **9** |
| `endoscopy_centres` | Endoscopy Centres (GI / Colonoscopy / Gastroscopy) | 6 | 2 | 0 | **8** |
| `physiotherapy_rehab` | Physiotherapy & Rehabilitation | 6 | 2 | 0 | **8** |
| `personal_training_gyms` | Personal Training & High-End Performance Gyms | 7 | 4 | 0 | **11** |
| `dietitians_nutrition` | Dietitians & Precision Nutrition | 5 | 2 | 0 | **7** |
| `recovery_wellness_centres` | Recovery & High-End Wellness Centres (Spa, Sauna, Cold Plunge, HBOT, Red Light) | 12 | 5 | 0 | **17** |
| `tcm` | Traditional Chinese Medicine (CMPs, Herbal, Acupuncture) | 5 | 4 | 1 | **10** |
| `adjacent_health_services` | Adjacent Health Services (Sleep, Optometry, Dental, Mobile Phlebotomy, Concierge) | 11 | 3 | 3 | **17** |
| **Total** | **All 11 Categories** | **73** | **36** | **4** | **113** |

---

## Quick Query Examples

```bash
# Count endpoints by city and category
node -e 'const d = require("./partners/hk_sz_endpoints.json"); console.log(d.endpoints.length);'

# Filter all Shenzhen endoscopy & imaging endpoints
node -e 'const d = require("./partners/hk_sz_endpoints.json"); console.log(d.endpoints.filter(e => e.city === "SZ" && ["endoscopy_centres","medical_imaging"].includes(e.category)).map(e => e.name_en));'
```
