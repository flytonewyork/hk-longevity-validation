# Multi-Agent Concurrent Handoff Protocol

**Repo**: `flytonewyork/hk-longevity-validation` | **Default Branch**: `main` | **Task Branches**: `task/<TASK_ID>`

## 1. Low-Token Resume Checklist (New Account / Agent)
1. Read **this file** (`HANDOFF.md`) and run `node scripts/collab.mjs status`.
2. Pick a `todo` or `handoff` task from `TASKS.md` (read **only** `.collab/tasks/<TASK_ID>.json` — do not scan unrelated files).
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
- **M1 (`T01`–`T03`)**: `done` — Repo, CI, HK compliance docs, and `.collab/` protocol initialized.
- **M2 (`T04`–`T06`)**: `in_progress` — Next.js scaffold, config, `en`/`zh-HK` i18n, storage, telemetry/CAPI.
- **M3 (`T07`–`T10`)**: `todo` — API routes + bilingual landing/checkout/telemetry UI.
- **M4 (`T11`–`T12`)**: `in_progress` — Meta/IG & Google Ads assets + dry-run/live scripts.
- **M5 (`T13`–`T14`)**: `todo` — Vitest compliance/API/UI suites & Vercel live verification.
- **External Credentials Boundary**: Live Stripe (`STRIPE_SECRET_KEY`), KV (`KV_REST_API_*`), Meta Ads, and Google Ads credentials are fail-closed until supplied; `sandbox_dry_run` never fakes live charges or spend.
