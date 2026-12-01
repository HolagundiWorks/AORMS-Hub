# Migration plan: restructuring, rollback and order

Status: **Proposed.** Phases 1 (audit) and 2 (this documentation) are done; Phase 3 starts only after the owner answers D-1 to D-5 in
[DEFERRED-DECISIONS](DEFERRED-DECISIONS.md). Every step names its gate (what must pass) and its rollback.

## 1. Rules for every step

- Work on a branch per repository; nothing merges without its tests passing and the owner's review.
- No public repository rename, repository deletion or live-database drop without the owner's explicit approval of that step.
- Data first exported, then code paths removed, then (separately approved) data dropped.
- Each step updates [IMPLEMENTATION-STATUS](../07-roadmap/PROGRESS.md) with what was run.

## 2. Remove licensing and support (ADR-0013)

| Step | Change | Gate | Rollback |
|---|---|---|---|
| 2.1 | Export `licences`, `identity_licences`, `plan_pricing`, `licence_reminders`, `usage_heartbeats`, `payments`, `identity_payments`, `razorpay_webhook_events`, `support_tickets`, `support_ticket_replies` from `aorms-platform` to a private archive | Row counts match | none needed (read only) |
| 2.2 | AORMS-Works access: replace the licence gate (`web/lib/works/entitlement.ts`) with "signed-in member of the firm with `write`" | `web` tests; the `/api/works/v1` session test | revert the commit |
| 2.3 | Remove pages and actions: `(platform)/licences`, `admin/licences`, `admin/pricing`, `admin/payments` (licence part), `support`, `admin/helpdesk`, `lib/platform/licence-payment.ts`, `identity-payment.ts`, licence parts of `razorpay.ts` and the webhook, `platform-payments.ts`, `platform-usage.ts`, `support.ts`, usage heartbeats in the client; navigation and marketing copy that sells plans | `tsc`, ESLint, Vitest, `next build` | revert the commit |
| 2.4 | Drop the tables (separate approval, D-5) | Archive from 2.1 verified | restore from the archive |

ConnectDeX and its onboarding-fee payments stay unless the owner decides otherwise (D-2).

## 3. AORMS-Identity (ADR-0014, after D-1)

See [IDENTITY-ARCHITECTURE](IDENTITY-ARCHITECTURE.md) § Repository and code moves. Gate: the moved Better Auth tests (191 in AORMS Server
today, the identity share of them) pass in the new repository; each application switches behind a flag, rollback by switching back.

## 4. Engine and component names (after D-4)

| Repository | Change | Gate |
|---|---|---|
| AORMS-Works | Crates `aad-*` → `aorms-*` per [ENGINE-REGISTRY](ENGINE-REGISTRY.md); .NET `BBSApp` → `AormsWorks`, `AQC.CadImport` → `AormsWorks.Takeoff`, `O.Ui` → `Aorms.Ui`; C ABI `aad_host_*` → `aorms_host_*` | Rust workspace (baseline 1,547 passed, 4 ignored), `bbs_tests`, the three .NET suites (baseline 301/312 with 11 Windows-only failures, 17/17, 110/110), and the Windows build |
| AORMS-Hub | Done for the AORMS-Works connection (`works_*`, migration 0113); apply 0113 to the live project with the file-move script | migration verified on the live project |
| AORMS-Mobile | Package `com.holagundi.aorms.mobile`; application ID per D-3 | Gradle unit tests and an install on a device |
| AORMS-AI | Done (`aorms_ai`) | 28 passed, 5 skipped |
| AORMS-UI | Done (`Aorms.Ui`) | token tests 14/14 |

The paused AORMS-Works and AORMS-Mobile renames (local stashes) are re-applied under the answer to D-3, adding the compatibility readers it
calls for.

## 5. Standardisation (Phase 4)

Design system and UI rules, documentation, AI agent rules and repository configuration per [DEVELOPMENT-STANDARDS](DEVELOPMENT-STANDARDS.md);
keep [`docs/LEGACY-NAMES.md`](../LEGACY-NAMES.md) current; remove obsolete references.

## 6. Verification (Phase 5)

Build every application (Windows build of AORMS-Works and an Android build of AORMS-Mobile need machines this session does not have), run
every suite, sign in through AORMS-Identity from each client, check licences with each package manager's licence report, and grep every
repository for earlier names outside `LEGACY-NAMES.md`.
