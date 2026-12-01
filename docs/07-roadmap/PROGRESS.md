# Implementation progress

The running record of what has been built against the [roadmap](IMPLEMENTATION_ROADMAP.md). Each row says what was done, what was run, and
where it is. "Done" needs the check to have been run.

| Date | Phase | Work | Verified | Where |
|---|---|---|---|---|
| 2026-12-01 | 0, 1 | Audit and master plan written; owner approved the plan with its recommendations; ADR-0001…0012 accepted; Q-1…Q-13 answered | Documents and links checked | `AORMS` · `claude/aorms-suite-master-plan` |
| 2026-12-01 | 1 | AORMS `CLAUDE.md` corrected (web-only rule superseded by the suite), history entry | Read | same |
| 2026-12-01 | 1 | Superseded branch `claude/busy-wozniak-0vxchg` (the first desktop hub import) to be deleted (Q-12): **not done** — branch deletion is refused for this session (git push and the API both rejected); **owner action** in GitHub (Branches → delete) | `git ls-remote` still lists it | `AORMS` |
| 2026-12-01 | 3 | The desktop hub repository imported with its history (319 commits); its company API moved to `apps/server/` (package `@aorms/server`; lock file changed only in its name); CI workflow moved to `.github/workflows/server.yml` | `apps/server`: `npm ci`, format, lint, typecheck, build, **191/191 tests** (PGlite) | `AORMS` · `claude/aorms-suite-server-import` |
| 2026-12-01 | 3 | Repository relicensed AGPL-3.0-or-later + commercial (Q-1, Q-3): `LICENSE`, `LICENSING.md`, `NOTICE`, README | Read | same |
| 2026-12-01 | 1 | Plan corrected: the desktop hub's provisioning is the `setup` command inside the API; its `cloud/` folder is the old desktop connector (deprecated with the desktop app) | Read | same |
| 2026-12-01 | 2 | AORMS-UI token package `packages/ui-tokens`: one W3C token file, a dependency-free generator to CSS (Hub), XAML light/dark (Works) and Compose (Mobile), committed `dist/`, CI workflow | 14/14 tests (parity, WCAG contrast, source values, outputs, freshness); XAML parsed as XML. **Not run:** Kotlin compile (no `kotlinc` here), use inside the three apps | first `AORMS` · `claude/aorms-suite-ui-tokens`, then moved (next row) |
| 2026-12-01 | 2 | Owner: all UI tokens live in AORMS-UI. The token package moved with its commit to the AORMS-UI repository as `design-tokens/` (+ CI workflow, README and `CLAUDE.md` notes) and was removed from AORMS; ADR-0006 amendment 2 | 14/14 tests in the new location | `AORMS-UI` · `claude/aorms-ui-tokens` |
| 2026-12-01 | 2 | Suite naming completed in every repository: products, repositories, code identifiers and stored identifiers use only the AORMS names; the earlier names are listed once in [LEGACY-NAMES](../LEGACY-NAMES.md) (owner: rename all, no compatibility) | Per repository below | all |
| 2026-12-01 | 2 | AORMS-Hub: old stack removed (`backend/`, `frontend/`, `worker/`, `gateway/`, `device-gateway/`, `packages/`, `vendor/`, `android/`, `e2e/`, `deploy/`, compose files, root pnpm workspace) with the frozen desktop hub and the stale `docs/esti` history; current web references kept in `docs/hub/`. The desktop connection is `works_*` (migration 0113, `/api/works/v1`, bucket `works`) | `web/`: vitest 167/167, `tsc` clean, eslint 0 errors; migrations 0105–0113 run in order on PGlite with a smoke test of every function; `apps/server`: 191/191 tests. **0113 not applied to the live project** (needs a Supabase token); file move script not run | `AORMS-Hub` |
