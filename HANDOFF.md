# Multi-Agent Concurrent Handoff Protocol

**Repo**: `flytonewyork/hk-longevity-validation` | **Default Branch**: `main` | **Task Branches**: `task/<TASK_ID>`

## 1. Low-Token Resume Checklist (New Account / Agent)
1. Read **this file** (`HANDOFF.md`) and run `node scripts/collab.mjs status`.
2. Pick a `todo`, `handoff`, or unblocked task from `TASKS.md` (read **only** `.collab/tasks/<TASK_ID>.json` — do not scan unrelated files).
3. Claim the task atomically before editing:
   - New task: `node scripts/collab.mjs claim <TASK_ID> --account <ACCT> --sync`
   - Takeover (`status === "handoff"` or expired lease): `node scripts/collab.mjs claim <TASK_ID> --account <ACCT> --takeover --sync`
4. Work on branch `task/<TASK_ID>` and edit **only** `owned_paths` listed in `.collab/tasks/<TASK_ID>.json`.
5. Push incremental checkpoints as work progresses:
   `node scripts/collab.mjs checkpoint <TASK_ID> --summary "<what changed>" --sha <SHA> --sync`
6. On rate/token limit or blocker, hand off cleanly without losing work:
   `git push origin task/<TASK_ID>`
   `node scripts/collab.mjs handoff <TASK_ID> --next "<exact next step>" --sync`
7. On completion, merge/push to `main` (or open PR) and release lease:
   `node scripts/collab.mjs complete <TASK_ID> --sha <SHA> --sync`

## 2. Concurrency & Merge-Conflict Invariants
- **Disjoint Ownership**: Each task owns non-overlapping paths (`.collab/tasks/<TASK_ID>.json`). Never stage blindly (`git add -A` / `git add .` forbidden during concurrent work); stage explicit paths only.
- **Atomic Lease Sync**: `--sync` runs `git pull --rebase origin main`, writes only `.collab/tasks/<TASK_ID>.json` and `.collab/leases/<TASK_ID>.lock.json`, and retries `git push origin main` up to 3 times. Omit `--sync` for local/offline runs.
- **Takeover Guard**: `--takeover` succeeds **only** when `status === "handoff"` or `Date.now() > Date.parse(expires_at)`.

## 3. Current Milestone Status (2026-12-28 HKT)
- **M1 (`T01`–`T03`, `T15`)**: `done` (`c1c1d16`, `cb8eeff`, partner sync) — Repo, CI, HK compliance docs, GTM playbook, 113-entry HK/SZ partner directory (`partners/`), and `.collab/` protocol.
- **M2 (`T04`–`T06`)**: `done` (`bf8ccef`, `cb8eeff`, i18n sync) — Next.js 15 scaffold, config, `en`/`zh-HK` PMF-first physical-endpoint copy, KV/tmp storage, telemetry/CAPI.
- **M3 (`T07`, `T09`, `T10`)**: `done` (`db7d4a0` + Gate 2 SSR fix) — Health/telemetry APIs, bilingual SSR UI (`/`, `/privacy`, `/compliance`, `/telemetry`), checkout pages.
- **M3 (`T08`)**: `blocked` (`db7d4a0` + PDPO fix) — Waitlist, Stripe/sandbox checkout (`PDPO_CONSENT_REQUIRED` enforced even when omitted), status & webhook code verified; live charge blocked on `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` (+ optional `KV_REST_API_*` for durable Vercel persistence).
- **M4 (`T11`–`T12`)**: `blocked` (`9fdb1dd` + `cb8eeff`) — Meta & Google Ads EN/`zh-HK` specs (120 RSA headlines, 48 descriptions, 50 CSV rows) & `--dry-run` verified; live publish blocked on `META_*` and `GOOGLE_ADS_*` credentials (or interactive execution via local `Muse.app`/Chrome).
- **M5 (`T13`–`T14`)**: `done` (`49e07ef` + Gate 2 regressions) — All 5 Vitest suites, `lint`, `typecheck`, `campaigns:dry-run`, and `next build` passed.
- **Vercel Production Deploy**: Pending external step — global `vercel 28.18.1` failed during upload (`Cannot read properties of undefined (reading 'includes')`); `npx vercel@latest deploy --prod --yes` requires user approval (`npm i -g vercel@latest` or Vercel Git integration deploy).
