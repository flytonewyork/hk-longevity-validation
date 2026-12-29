# Baseline (`基準`) — Hong Kong Longevity Validation & Brand Design System

> **Your biology, on a 180-day cadence.**  
> **以 180 天為節奏，實測你的生理基準。**

Bilingual (`en` / `zh-HK`) Next.js 15 web application, self-contained interactive Brand Design Book, machine-readable design tokens, hardware & Central Hong Kong flagship architectural studio plates, and Vercel deployment specification for **Baseline (`基準`)**.

## Canonical Brand & Website Handoff Files

| File | Purpose |
| :--- | :--- |
| [`public/brand-book.html`](./public/brand-book.html) | **Interactive 9-Chapter Brand Design System & Manual** (offline-capable with embedded `Schibsted Grotesk` + `Barlow Semi Condensed` fonts, 13 studio/architectural plates, live OLED radiation-spectrum vernier simulator, Option A Mineral Plaster & Option B Warm SK-4 Oak interiors, and mapped Central HK floorplans for Entertainment Building, H Queen's, and China Building). Live at `/brand-book.html` on Vercel. |
| [`docs/WEBSITE_BUILD_SPEC.md`](./docs/WEBSITE_BUILD_SPEC.md) | **Vercel Production Website Build Specification** — complete engineering, UI, asset, compliance, and deployment handoff for autonomous website-building agents. |
| [`docs/design-tokens.json`](./docs/design-tokens.json) | Machine-readable color, OLED, typography, spacing, plan pricing, asset manifest, and strict anti-pattern tokens. |
| [`docs/BRAND_DESIGN_SYSTEM.md`](./docs/BRAND_DESIGN_SYSTEM.md) | Human-readable design system, typography scale, hardware photography manifest, and Central flagship modular GBA fitout guide. |
| [`docs/BRAND_STRATEGY.md`](./docs/BRAND_STRATEGY.md) | Hong Kong counter-positioning strategy, two-node HK + 14-min West Kowloon architecture, and `Baseline / Assay / Cadence` messaging. |
| [`docs/GTM_PLAYBOOK.md`](./docs/GTM_PLAYBOOK.md) | Zero-Paid-Ads Hong Kong distribution playbook (partner studios, Batch 01 passes, and the One-Page Coach Plan). |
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
