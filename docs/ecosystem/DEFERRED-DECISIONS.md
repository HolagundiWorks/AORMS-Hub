# Deferred decisions and questions for the owner

Status: D-1 to D-4 **answered 2026-12-01** (the recommendations); the rest open until the owner answers. Each item says why it matters and gives a recommendation; nothing listed here is implemented until
it is answered.

## Deferred — Architecture Decision Pending

| # | Decision | State |
|---|---|---|
| DD-1 | **Licensing infrastructure** (plans, entitlements, payments for software licences) | Deferred. Existing platform removed (ADR-0013). Future options: custom-built, AWS, GCP or another provider, evaluated later. Applications must not depend on a licence check; access is decided by AORMS-Identity roles only |
| DD-2 | **Customer support infrastructure** (tickets, helpdesk) | Deferred. Existing support tickets removed (ADR-0013). Until a decision, support is by email (`support@hcworks.in`, already in NOTICE) |
| DD-3 | Hosting provider for AORMS Server and AORMS-Identity | Organisation-owned PostgreSQL/Neon today (ADR-0003); provider-independent by design |

## Questions that block Phase 3

| # | Question | Why it matters | Recommendation |
|---|---|---|---|
| D-1 | Approve the AORMS-Identity repository and target ([IDENTITY-ARCHITECTURE](IDENTITY-ARCHITECTURE.md))? You would need to create `HolagundiWorks/AORMS-Identity` | Changes ADR-0003/0005; one identity instead of three | Yes; move AORMS Server's Better Auth modules into it |
| D-2 | Scope of the removal: licences, plans, pricing, usage tracking, licence payments, support tickets and the AORMS-Works licence gate. **ConnectDeX** (supplier marketplace with a Razorpay onboarding fee) is neither licensing nor support: keep, remove, or defer? | Decides which tables and pages go | Remove licensing and support as listed in [MIGRATION-PLAN](MIGRATION-PLAN.md) § 2; **keep ConnectDeX** and its payments for now, record it as its own product decision |
| D-3 | **Compatibility rule.** Your earlier answer was "rename all stored identifiers, no compatibility"; the brief asks for backward compatibility wherever reasonably achievable. Which governs the paused renames (AORMS-Works and AORMS-Mobile stashes, migration 0113)? | Existing installs, files and accounts | The brief: rename code and text everywhere, but keep compatibility for data users already hold: AORMS-Works opens older project files and reads the old settings folder once; AORMS-Mobile **keeps its application ID** (a new ID means a new store listing and no updates for current users); AORMS Server accepts the old service value for one release. Old values appear only in [`docs/LEGACY-NAMES.md`](../LEGACY-NAMES.md) and in the small compatibility readers it lists |
| D-4 | Approve the engine and component names in [ENGINE-REGISTRY](ENGINE-REGISTRY.md) and [BRANDING-STANDARDS](BRANDING-STANDARDS.md) | Package and namespace renames in AORMS-Works | Approve; rename crates and namespaces in one change per repository, with the Rust and .NET suites as the gate |
| D-5 | Removing licence and support tables from the live `aorms-platform` database is irreversible | Data loss | Export to a private archive, drop the code paths first, then drop the tables only after a second confirmation |
| D-6 | Hub copies of AORMS-Works rules (BBS, take-off, CPM, running bills in `web/lib`) | Duplication | Keep frozen; remove once AORMS-Works publishes those results to the Hub |
| D-7 | AORMS-Hub PDF generation depends on a worker that no longer runs | A feature is silently broken | Decide: render PDFs in `web/` (it already has `@react-pdf/renderer`) or restore a worker on AORMS Server |
| D-8 | QuestPDF runs under its Community licence in AORMS-Works (free only below its revenue threshold) | Licence compliance once sold | Confirm eligibility or budget the commercial licence ([LICENSE-COMPLIANCE](LICENSE-COMPLIANCE.md)) |
| D-9 | AORMS-Mobile is MIT, © an individual; the rest of the suite is AGPL + commercial by Human Centric Works (Q-3 answered "one entity") | Licence story | Record the assignment and relicense Mobile in a separate change |

## Identity questions

| # | Question | Recommendation |
|---|---|---|
| I-1 | AORMS-Identity database: shared PostgreSQL (separate schema and role) or its own | Separate schema and role in the same organisation-owned PostgreSQL to start; own database when a tenant needs it |
| I-2 | Project scopes in Identity tokens or in AORMS Server | Roles in Identity; project assignments in AORMS Server |
| I-3 | Platform portals after the removal | Identity profile moves to AORMS-Identity; SysDeX keeps only staff tools that remain; ConnectDeX per D-2 |

## Answers (2026-12-01)

| # | Answer |
|---|---|
| D-1 | Approved: AORMS-Identity as its own repository and service (ADR-0014 accepted). The owner creates `HolagundiWorks/AORMS-Identity` |
| D-2 | Remove licensing and support; **keep ConnectDeX** and its onboarding-fee payments (ADR-0013 accepted) |
| D-3 | The brief's rule: current names everywhere; compatibility readers for data users already hold; AORMS-Mobile keeps its application ID; AORMS Server keeps the earlier service value for one release |
| D-4 | Engine and component names approved as in [ENGINE-REGISTRY](ENGINE-REGISTRY.md) |
