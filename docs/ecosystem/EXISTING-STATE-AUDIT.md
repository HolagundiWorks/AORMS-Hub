# Existing-state audit (Phase 1)

Status: **read from source on 2026-12-01** in the five suite repositories, at the heads of the working branches listed in
[REPOSITORY-REGISTRY](REPOSITORY-REGISTRY.md). Counts are lines of source read with `wc`; "implemented" means the code exists, "verified"
names the tests that were run in this session. Nothing here is taken from older documentation without checking the code.

## 1. Applications and where they run

| Application | Repository · path | Stack (verified versions) | Runs today |
|---|---|---|---|
| AORMS-Hub | `AORMS-Hub` · `web/` | Next.js ^16.3.6, React ^19.2, IBM Carbon `@carbon/react` ^1.115, Supabase (`@supabase/supabase-js` ^2.115, `@supabase/ssr` ^0.12), zod 4, Vitest 5, TypeScript 5.9 | In development, not live (owner, 2026-12-01); Supabase projects `aorms-web` (office) and `aorms-platform` (identity, licensing, marketplace) |
| AORMS Server | `AORMS-Hub` · `apps/server/` | Fastify ^5.12, Drizzle ^0.45, Better Auth 1.7.25, `pg` ^8.23, PostgreSQL (Neon), PGlite 0.5 for tests, TypeScript 6 | Not deployed for customers; AORMS-Mobile's company API; demo Neon branch |
| AORMS-Works | `AORMS-Works` · `AORMS-Works/` | WinUI 3 (Windows App SDK 1.6), .NET 8 C# (33,441 lines in the app shell), C++ BBS engine (2,722 lines), Rust drafting engine (17 crates, ~155,000 lines, edition 2024, Rust 1.90), SQLite project file `.acly` | Windows; not released |
| AORMS-Mobile | `AORMS-Mobile` | Kotlin 2.0.21, Jetpack Compose (BOM 2024.10.01), Room 2.6.1, Hilt 2.52, AGP 8.7.3, minSdk 26 / target 35, local HTTPS portal (Carbon web components) | Android; in development (1.2.0 not published) |
| AORMS-UI | `AORMS-UI` | W3C design tokens + dependency-free Node generator (CSS, XAML, Compose); WinUI 3 library; brand generator (.NET, System.Drawing) | Library; tokens not yet adopted by the apps |
| AORMS-AI | `AORMS-AI` | Python ≥3.11, pydantic, PyYAML, jsonschema; optional torch/transformers/peft/trl | Training and evaluation pipeline; no shipped model |

## 2. Identity: three separate systems today

| Store | Where | Who signs in | Notes |
|---|---|---|---|
| Platform identity | Supabase `aorms-platform`: `accounts`, `companies`, `company_memberships`, `memberships`, studios, `platform_staff`, MFA (`lib/platform/mfa.ts`) | The Identity, ConnectDeX and SysDeX portals (`web/app/(platform)`) | Portable `AORMS-U-` / `AORMS-C-` handles |
| Office identity | Supabase Auth in `aorms-web`: `profiles`, `profile_firm_memberships`, `firms` | AORMS-Hub office users and portals; AORMS-Works through `/api/works/v1/auth/login` | Bridged to the platform account both ways (`web/lib/auth/bridge.ts`) |
| Server identity | AORMS Server: Better Auth (`auth` schema), organisations, eleven role templates, project scopes, invitations, administrator MFA | AORMS-Mobile | The suite plan's chosen identity (ADR-0003, ADR-0005) |

Finding: one person can hold three accounts. The brief's AORMS-Identity repository is the place to make them one.

## 3. Licensing and support platforms (to be removed, brief § 2)

| Part | Code | Data (`aorms-platform`) |
|---|---|---|
| Licences and plans | `web/app/(platform)/licences`, `admin/licences`, `admin/pricing`, `lib/platform/licence-payment.ts`, `lib/actions/platform-payments.ts`, `platform-usage.ts` | `licences`, `identity_licences`, `plan_pricing`, `licence_reminders`, `usage_heartbeats` |
| Payments for licences | `lib/platform/razorpay.ts`, `identity-payment.ts`, `app/api/razorpay/webhook`, `admin/payments` | `payments`, `identity_payments`, `razorpay_webhook_events` |
| Licence gate in AORMS-Works | `web/lib/works/entitlement.ts` ("the login is the licence": paid Studio plan required for connected mode), used by `lib/works/auth.ts` | reads `licences` |
| Customer support | `web/app/(platform)/support`, `admin/helpdesk`, `lib/actions/support.ts` | `support_tickets`, `support_ticket_replies` |
| Not licensing or support (needs a decision) | ConnectDeX supplier marketplace with a Razorpay onboarding fee (`connectdex*`, `quotes`, `materials`) | `connectdex_applications`, `connectdex_payments`, `connectdex_settings`, `products`, … |

## 4. Engines found in the code

The full list with interfaces is [ENGINE-REGISTRY](ENGINE-REGISTRY.md). In short: the drafting engine (17 Rust crates), the BBS engine (C++),
estimating, take-off import and CSV export (C#), the AI host and local LLM runtimes (C#, Rust, Python), and in AORMS-Hub TypeScript ports of
the BBS, take-off, CPM scheduling and running-bill rules, the GST/TDS rules, payment reconciliation, the KPI engine ("Pulse") and retrieval.

Finding: BBS, take-off, CPM and running-bill rules exist twice (AORMS-Works C#/C++ and AORMS-Hub TypeScript). AORMS-Hub's estimation is
already frozen by an earlier decision; the copies should not both evolve.

## 5. Naming state

> **Resolved later on 2026-12-01** (see [PROGRESS](../07-roadmap/PROGRESS.md)): both paused renames were completed under the owner's answer
> D-3 with compatibility readers, and AORMS Server answers both the earlier `service` value and `product`, so the cross-branch break below
> no longer exists. The table records the state at the audit.

| Repository | State |
|---|---|
| AORMS-Hub | Old stack, frozen desktop hub and stale docs removed; old names renamed (branch `claude/aorms-suite-ui-tokens`, commit 882f529). Migration `0113_works_rename.sql` written and tested on PGlite, **not applied** to the live project |
| AORMS-UI, AORMS-AI | Renamed and pushed (`claude/aorms-ui-tokens`, `claude/aorms-ai-naming`) |
| AORMS-Works | Product folder renamed and pushed; the full identifier rename (crates, namespaces, stored identifiers, removal of old-file compatibility) is **paused as a local stash**, not pushed: Rust baseline 1,547 passed; after the rename .NET 301/312 with 11 failures still to compare against the baseline list |
| AORMS-Mobile | User text renamed and pushed; the package and application-ID rename is **paused as a local stash** (not built: no Android SDK here) |

**Cross-branch break to resolve before merging:** the AORMS Server branch answers `service: "aorms-server"`, while the pushed
AORMS-Mobile branch still expects the earlier value (its matching change is in the paused stash). Merge them together, or have the server
accept both values for one release (D-3).

The renames so far followed the owner's earlier answer "rename all, no compatibility". The brief now asks for backward compatibility wherever
reasonably achievable; [DEFERRED-DECISIONS](DEFERRED-DECISIONS.md) D-3 asks which rule governs the paused work.

## 6. Other inconsistencies

- AORMS-Hub's PDF generation calls a job gateway and Python worker that ran on a VPS that was cancelled; the code path remains in `web/lib/jobs/`.
- AORMS-UI's `Aorms.Ui` library has no consumer outside AORMS-Works, which keeps its own copy; the tokens are not consumed by any app yet.
- CI is blocked in every repository by GitHub billing, so no repository has a green pipeline today.
