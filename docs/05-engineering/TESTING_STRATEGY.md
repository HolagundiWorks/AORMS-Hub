# Testing strategy

Status: **Proposed** · Existing test suites are kept and extended

## Existing suites (audit)

| Repository | Suites | Last run in this work |
|---|---|---|
| AORMS `web/` | vitest (17 files, 168 tests), tsc, eslint | 2026-12-01: 168/168 pass |
| AORMS Server | vitest 191 tests, lint, types | Reported by the desktop hub; not run here |
| the desktop hub engine | `cargo test` in `src-tauri`, `office-core` | Not run here |
| AORMS-Mobile | 210 Android unit tests | Reported; not run here |
| AORMS-Works / AORMS-Works | Rust engine (1,543), Office.Shared (301 + 11 Windows-only), logic (17, incl. reference estimate), CadImport (110), native `bbs_tests` | 2026-11-30/12-01 on Linux |
| AORMS-AI | pytest (unit, CPU vertical slice) | Not run here |

## Levels

| Level | What | Where it runs |
|---|---|---|
| Unit | Rules, engines, parsers, contracts | Every PR (Linux; Windows-only tests on a Windows runner) |
| Contract | Each API route against its zod schema; generated Kotlin/C# clients compile against OpenAPI | Every PR touching contracts |
| Database | Migrations up on an empty database; RLS tests per role and project scope (AORMS Server pattern) | Every PR touching migrations |
| Integration | Server + PostgreSQL in containers; Works publish/pull against a test server; Mobile against a test server | Nightly and before release |
| End-to-end | Scripted journeys: create project in Hub → seed in Works → publish estimate → see in Hub → release to client portal → view on Mobile | Before release (Phase 8) |
| UI | Web: Playwright; Windows: UI Automation scripts (AORMS-Works `tests/e2e`); Android: Compose UI tests | Before release |
| Security | Permission matrix tests, portal leakage tests, AI prompt-injection tests against tool layers | Phase 8, then nightly |
| Reference data | Small-house estimate baseline (AORMS-Works), demo company (the desktop hub), demo data seed (AORMS) | With the suites above |

Rule: a bug fix lands with a test that fails without it (AORMS-Works practice). Tests that need Windows or a device are listed in a checklist
until automated (AORMS-Works `docs/WINDOWS-CHECKLIST.md`).
