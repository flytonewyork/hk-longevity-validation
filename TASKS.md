# Task Index (`T01`–`T15`)

Source of truth for task ownership, dependencies, and live handoff state lives in individual `.collab/tasks/<TASK_ID>.json` files and `.collab/leases/<TASK_ID>.lock.json`. Run `node scripts/collab.mjs status` for live status.

| Task ID | Milestone | Owner | Status | Branch / Ref | Depends On | Owned Paths | State File |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `T01` | M1 | `Implementer-M1` | `done` | `main` (`c1c1d16`) | — | `.gitignore`, `.env.example`, `.github/workflows/ci.yml` | `.collab/tasks/T01.json` |
| `T02` | M1 | `Implementer-M1` | `done` | `main` (`c1c1d16`) | — | `docs/SPEC.md`, `docs/GTM_PLAYBOOK.md`, `docs/REGULATORY_GUARDRAILS.md`, `docs/TELEMETRY_SCHEMA.md`, `docs/HYPOTHESES.md` | `.collab/tasks/T02.json` |
| `T03` | M1 | `Implementer-M1` | `done` | `main` (`c1c1d16`) | — | `HANDOFF.md`, `TASKS.md`, `scripts/collab.mjs`, `.collab/tasks/*.json`, `.collab/leases/.gitkeep` | `.collab/tasks/T03.json` |
| `T04` | M2 | `Implementer-M2` | `done` | `main` (`bf8ccef`) | `T01` | `package.json`, `package-lock.json`, `tsconfig.json`, `next-env.d.ts`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts` | `.collab/tasks/T04.json` |
| `T05` | M2 | `Implementer-M2` | `done` | `main` (`bf8ccef`) | `T04` | `src/config/brand.ts`, `src/config/plans.ts`, `src/lib/compliance.ts`, `src/lib/i18n/*` | `.collab/tasks/T05.json` |
| `T06` | M2 | `Implementer-M2` | `done` | `main` (`bf8ccef`) | `T04`, `T05` | `src/lib/types.ts`, `src/lib/utm.ts`, `src/lib/storage.ts`, `src/lib/telemetry.ts`, `src/lib/capi.ts`, `src/lib/stripe.ts` | `.collab/tasks/T06.json` |
| `T07` | M3 | `Implementer-M3-API` | `done` | `main` (`db7d4a0`) | `T06` | `src/app/api/health/route.ts`, `src/app/api/telemetry/route.ts`, `src/app/api/telemetry/report/route.ts` | `.collab/tasks/T07.json` |
| `T08` | M3 | `Implementer-M3-API` | `blocked` *(sandbox done; live blocked)* | `main` (`db7d4a0`) | `T06` | `src/app/api/waitlist/route.ts`, `src/app/api/checkout/route.ts`, `src/app/api/checkout/status/route.ts`, `src/app/api/webhooks/stripe/route.ts` | `.collab/tasks/T08.json` |
| `T09` | M3 | `Implementer-M3-UI` | `done` | `main` (`db7d4a0`) | `T05`, `T06` | `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/checkout/*`, `src/app/telemetry/page.tsx`, `src/app/compliance/page.tsx`, `src/app/privacy/page.tsx` | `.collab/tasks/T09.json` |
| `T10` | M3 | `Implementer-M3-UI` | `done` | `main` (`db7d4a0`) | `T05`, `T06` | `src/components/*`, `src/lib/analytics.ts` | `.collab/tasks/T10.json` |
| `T11` | M4 | `Implementer-M4` | `blocked` *(dry-run done; live blocked)* | `main` (`9fdb1dd`) | `T02` | `campaigns/README.md`, `campaigns/meta/*`, `scripts/publish_meta_ads.mjs` | `.collab/tasks/T11.json` |
| `T12` | M4 | `Implementer-M4` | `blocked` *(dry-run done; live blocked)* | `main` (`9fdb1dd`) | `T02` | `campaigns/google/*`, `scripts/publish_google_ads.mjs`, `scripts/validate_campaigns.mjs` | `.collab/tasks/T12.json` |
| `T13` | M5 | `TestWriter-M5` | `done` | `main` (`49e07ef`) | `T05`, `T11`, `T12` | `tests/compliance.test.ts`, `tests/campaigns.test.ts` | `.collab/tasks/T13.json` |
| `T14` | M5 | `TestWriter-M5` | `done` | `main` (`49e07ef`) | `T07`–`T10` | `tests/api.test.ts`, `tests/utm-analytics.test.ts`, `tests/ui.test.tsx` | `.collab/tasks/T14.json` |
| `T15` | M1/M4 | `PartnerResearch-BD` | `done` | `main` | `T02` | `partners/hk_sz_endpoints.json`, `partners/README.md`, `docs/PARTNER_NETWORK_HK_SZ.md` | `.collab/tasks/T15.json` |
