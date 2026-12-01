# AORMS-Hub — agent instructions

This repository holds **AORMS-Hub** (`web/`) and **AORMS Server** (`apps/server/`) of the **AORMS Suite** (Architecture Operations &
Resource Management System) by Human Centric Works. Read the suite plan before architecture work: [`docs/README.md`](docs/README.md)
(decisions in [`docs/08-decisions/`](docs/08-decisions/README.md), progress in [`docs/07-roadmap/PROGRESS.md`](docs/07-roadmap/PROGRESS.md)).

## Names

Use only the current names: **AORMS Suite**, **AORMS-Hub** (web), **AORMS-Works** (Windows: drafting, take-off, estimating),
**AORMS-Mobile** (Android), **AORMS-UI** (design tokens), **AORMS-AI** (model layer), **AORMS-Form** (3D), **AORMS Server** (backend), and
**ESTI** for the assistant inside AORMS-Hub. Earlier names of products, repositories, files and identifiers are listed once in
[`docs/LEGACY-NAMES.md`](docs/LEGACY-NAMES.md); never use them anywhere else, in code, user text or documents. The only other places
they remain are the database migrations that were already applied to live projects (their text is replayed history) and migration
`0113_works_rename.sql`, which renames from them.

## Layout

| Path | What |
|---|---|
| `web/` | Next.js 16 + IBM Carbon + Supabase; not live: the suite is in development (owner, 2026-12-01); deployment reference for later: [`docs/hub/DEPLOY-HOSTINGER.md`](docs/hub/DEPLOY-HOSTINGER.md). Its own `package-lock.json`, ESLint and Vitest |
| `web/app/(app)` | The AORMS-Hub office app (Supabase project `aorms-web`, ref `aenacjqhmjlppmwodpar`, `ap-south-1`) |
| `web/app/(platform)` | The platform portals Identity, ConnectDeX, SysDeX (Supabase project `aorms-platform`, ref `qbgbnhthchhbammzeebg`). Before adding anything here read [`docs/hub/PLATFORM-ARCHITECTURE.md`](docs/hub/PLATFORM-ARCHITECTURE.md) |
| `web/app/api/works/v1` | The AORMS-Works connection: sign-in, sessions, project binding, row sync, versions, files, rate books (`lib/works/`, tables `works_*`, bucket `works`) |
| `apps/server/` | AORMS Server: Fastify, Drizzle, Better Auth, PostgreSQL (Neon); replaces the Supabase projects module by module (ADR-0003). Its own README |
| `platform/supabase/migrations/` | Migrations of `aorms-platform` |
| `docs/` | Suite plan (`01-vision` … `08-decisions`), current `web/` references (`docs/hub/`), practice documents, reference data |

## Checks

- `web/`: `npm run typecheck`, `npm run lint` (errors gate; warnings are backlog), `npm test`, `npm run build`. CI: `.github/workflows/ci.yml`.
- `apps/server/`: `npm run format && npm run lint && npm run typecheck && npm test` (PGlite). CI: `.github/workflows/server.yml`.

## Database changes (Supabase)

Write a new numbered file in `web/supabase/migrations/` (or `platform/supabase/migrations/`), then apply it with the Supabase Management
API (`POST https://api.supabase.com/v1/projects/{ref}/database/query`, a personal access token provided fresh each session, never
committed; the direct Postgres connection is IPv6-only). Verify every migration against the live project afterwards: tables, RLS policies,
and non-trivial logic with real rows. Never edit a migration that has been applied.

- **Tenancy.** Every tenant table carries `firm_id`, and every RLS policy checks `firm_id = current_firm_id()`. `profiles.firm_id` is the
  caller's *currently active* firm; `profile_firm_memberships`, `provision_firm()`, `join_firm()` and `switch_active_firm()` manage
  membership, and `/select-studio` picks the firm when there is more than one.
- **Update policies.** A `using` clause alone leaves columns unconstrained. For any policy that lets a row's owner update it, ask which
  columns the clause leaves open, check every UPDATE/ALL policy on the table, and guard immutable columns with a `BEFORE UPDATE` trigger
  (`platform/supabase/migrations/0005_membership_self_update_guard.sql` is the pattern).
- **Two Supabase sessions.** `web/lib/platform/client.ts` and `server.ts` set `cookieOptions: { name: "sb-platform-auth-token" }` so the
  platform session never shares a cookie with the office session; keep it.

## UI

`web/` is built from stock `@carbon/react` (UI Shell, DataTable, Modal, Tile, forms), with a small presentation layer approved on
2026-09-30: `BigStat`, `PlanGlyph`, `PhaseStrip`, `ProjectCard`, schedule-style tables and motion from `lib/motion/tokens.ts` with
`reducedMotion="user"`. White and black are structure; **Radiant Orange `#FF4F18` is activity only** (active navigation, current tab,
progress, selection), never decoration or body text; use `--aorms-orange-text` for small orange text. No MUI, no glass or soft surfaces, no
bespoke replacement for a Carbon component that exists. The rulebook is [`docs/hub/BRANDING-GUIDE.md`](docs/hub/BRANDING-GUIDE.md); read
it before changing a screen and update it in the same change. Design tokens for every app come from AORMS-UI (`design-tokens/` in
`HolagundiWorks/AORMS-UI`); never set a token value here that AORMS-UI does not define.

## ESTI

ESTI in `web/` (`lib/ai/*`, `lib/actions/ai.ts`, header "Ask ESTI") answers read-only questions through Ollama's HTTP API
(`OLLAMA_BASE_URL`, default `http://127.0.0.1:11434`, model `OLLAMA_MODEL`); every call is recorded in `ai_runs`. Data rules:
[`docs/hub/ESTI-AI-DATA-ARCHITECTURE.md`](docs/hub/ESTI-AI-DATA-ARCHITECTURE.md). The suite's AI direction is ADR-0009.

## Working rules

- Check a request against this file, the plan and `docs/hub/` before implementing; if they disagree, say so and settle it with the owner
  before writing code, then record the decision (ADR or a dated PROGRESS row) and fix every document it makes stale in the same change.
- Money is integer **paise**; format with `formatINR` / `formatINRShort`. Emails are trimmed and lower-cased on every write.
- Portable identity handles: `AORMS-U-` (person) and `AORMS-C-` (company) on the platform project ([`docs/hub/IDENTITY.md`](docs/hub/IDENTITY.md)).
- Say only what you built or ran. Commit messages end with: `Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>`
