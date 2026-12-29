# Baseline (`基準`) — Hong Kong Longevity Validation & Brand Design System

> **Your biology, on a 180-day cadence.**  
> **以 180 天為節奏，實測你的生理基準。**

> **Current Phase (2026-12-29 HKT): Product Spec, Partner Ecosystem Plug-In & Education Series Research**
> - **Brand Direction:** Locked (~90–95% complete at [`public/brand-book.html`](./public/brand-book.html) / `https://hk-longevity-validation.vercel.app/brand-book.html`).
> - **Social Media Ads & Website UI Work:** **PAUSED.** Zero social media advertising; understated, invite- and partner-led D2C ecosystem model.
> - **Active Focus:** Deep competitive & clinical research (**"What's True vs. What's Noise"**) for our **Education Series** and **Partner Plug-In Offering** targeting Central HK's flagship performance & recovery studios (**ONE Personal Training / `1PT` — Benny Liu**, **`°CRYO Hong Kong`**, and **`Kinship`**). Start here: **[`docs/PRODUCT_AND_EDUCATION_RESEARCH_SPEC.md`](./docs/PRODUCT_AND_EDUCATION_RESEARCH_SPEC.md)**.

## Canonical Product, Research & Brand Files

| File | Purpose |
| :--- | :--- |
| [`docs/PRODUCT_AND_EDUCATION_RESEARCH_SPEC.md`](./docs/PRODUCT_AND_EDUCATION_RESEARCH_SPEC.md) | **ACTIVE — Product Offering, Partner Plug-In (`1PT` / `°CRYO` / `Kinship`) & 6-Track Research Swarm Brief** for the Education Series and business model refinement. |
| [`public/brand-book.html`](./public/brand-book.html) | **Interactive 9-Chapter Brand Design System & Manual** (offline-capable with embedded `Schibsted Grotesk` + `Barlow Semi Condensed` fonts, 13 studio/architectural plates, live OLED radiation-spectrum vernier simulator, Option A Mineral Plaster & Option B Warm SK-4 Oak interiors, and mapped Central HK floorplans for Entertainment Building, H Queen's, and China Building). Live at `/brand-book.html` on Vercel. |
| [`docs/WEBSITE_BUILD_SPEC.md`](./docs/WEBSITE_BUILD_SPEC.md) | *(Paused until Product Spec locks)* **Vercel Production Website Build Specification** — complete engineering, UI, asset, compliance, and deployment handoff. |
| [`docs/design-tokens.json`](./docs/design-tokens.json) | Machine-readable color, OLED, typography, spacing, plan pricing, asset manifest, and strict anti-pattern tokens. |
| [`docs/BRAND_DESIGN_SYSTEM.md`](./docs/BRAND_DESIGN_SYSTEM.md) | Human-readable design system, typography scale, hardware photography manifest, and Central flagship modular GBA fitout guide. |
| [`docs/BRAND_STRATEGY.md`](./docs/BRAND_STRATEGY.md) | Hong Kong counter-positioning strategy, two-node HK + 14-min West Kowloon architecture, and `Baseline / Assay / Cadence` messaging. |
| [`docs/GTM_PLAYBOOK.md`](./docs/GTM_PLAYBOOK.md) | Zero-Ads Hong Kong Ecosystem Plug-In (`1PT` × `°CRYO` × `Kinship`) & Education Series GTM playbook. |
| [`partners/hk_sz_endpoints.json`](./partners/hk_sz_endpoints.json) | 115 verified Hong Kong & Shenzhen labs, imaging centers, gyms, and recovery studios (including `hk-pt-onept`, `hk-rec-cryohk`, and `hk-rec-kinship`). |
| [`public/brand/`](./public/brand/) | All 13 verified production studio plates (5 anodized/borosilicate/acrylic hardware instruments + 4 Option A Mineral Plaster flagship rooms + 4 Option B Warm SK-4 Oak flagship rooms). |

## Quick Start & Verification

```bash
npm ci
npm run dev        # Local Next.js 15 dev server (Brand Book at /brand-book.html)
npm test           # Vitest suite (HK UMAO/MCHK/PDPO/TDO compliance, API, UTM, React UI)
npm run lint       # ESLint
npm run typecheck  # TypeScript strict check
npm run build      # Production build (Vercel-ready)
```
