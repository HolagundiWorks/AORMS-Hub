# Decisions

Every architectural decision is an ADR in this folder: context, decision, alternatives, consequences. **All were accepted on 2026-12-01**: the owner approved the plan
"with your recommendations". An accepted ADR changes only by a new ADR that supersedes it.

| ADR | Decision | Status |
|---|---|---|
| [0001](ADR-0001-documentation-first-and-plan-location.md) | Documentation first; this plan lives in `AORMS-Hub/docs` | Accepted |
| [0002](ADR-0002-product-boundaries.md) | Product boundaries and data ownership | Accepted |
| [0003](ADR-0003-organisation-owned-backend.md) | One organisation-owned backend: AORMS Server (Fastify, Drizzle, Better Auth, PostgreSQL/Neon) | Accepted |
| [0004](ADR-0004-tenancy-and-isolation.md) | One organisation per database; organisation columns and RLS kept | Accepted |
| [0005](ADR-0005-identity-and-permissions.md) | One identity (Better Auth), role templates, project scopes, portal roles | Accepted |
| [0006](ADR-0006-repository-strategy.md) | Hybrid repository strategy | Accepted |
| [0007](ADR-0007-works-sync.md) | AORMS-Works offline-first; explicit pull, versioned publish | Accepted |
| [0008](ADR-0008-design-system.md) | One token source, native components; ink = structure, orange = activity | Accepted |
| [0009](ADR-0009-ai-architecture.md) | AI runtimes as services, tools owned by each app, RAG in the server | Accepted |
| [0010](ADR-0010-naming-and-file-types.md) | Official names; `.acly` kept; the desktop hub company file retired with it | Accepted |
| [0011](ADR-0011-desktop-hub-retirement.md) | the retired desktop hub retired after web parity | Accepted |
| [0012](ADR-0012-licensing.md) | Licences kept until decided; a proposal for one licence story | Accepted |
| [0013](ADR-0013-licensing-and-support-deferred.md) | Licensing and support platforms removed; replacement deferred | Accepted |
| [0014](ADR-0014-aorms-identity.md) | Identity in its own repository and service, AORMS-Identity | Accepted |

## Questions and the owner's answers (2026-12-01)

The owner approved the plan with its recommendations, so the recommendation column is the answer to each question.

| # | Question | Why it matters | Answer (= recommendation) |
|---|---|---|---|
| Q-1 | One licence story: may AORMS `web/` (proprietary today) be relicensed AGPL-3.0-or-later + commercial, like the desktop hub and AORMS-Works? | AORMS Server would combine AGPL the desktop hub code with AORMS code | Yes (ADR-0012) |
| Q-2 | Backend: AORMS Server on organisation-owned PostgreSQL with Better Auth, replacing the hosted Supabase projects? Are there **paying tenants or production data on aorms.in** that must be migrated, and on what timeline? | Largest change in the plan; decides Phase 4 | Yes, organisation-owned (ADR-0003). Owner, 2026-12-01: in development, no live site and no production tenants, so nothing to migrate |
| Q-3 | Copyright holder: are "Human Centric Works, Hospet", "Holagundi Consulting Works", "Holgundi Consulting Works" one entity, and may AORMS-Mobile (© Viswabhiram Holagundi) be assigned to it? | Relicensing and a single NOTICE | Confirm one entity |
| Q-4 | Retire the retired desktop hub after web parity, or keep a desktop Hub (offline office work)? | Phase 4 scope | Retire after parity (ADR-0011) |
| Q-5 | AORMS-Mobile platforms: Android only (today), or iOS too? | Mobile architecture (Kotlin-native vs cross-platform) | Android first; decide iOS later |
| Q-6 | One suite colour rule — ink is structure, Radiant Orange `#FF4F18` is activity only (the web's rule) — replacing AORMS-UI's per-app accent fills (Ember, Midnight, Grove, Dusk)? | Brand guidelines; orange fails AA as a text background (3.29:1), so the rule matters | Yes: adopt the web rule suite-wide |
| Q-7 | AORMS-Form (`AORMS-Form`, a Blender 5.2.3 copy) and TOQ-CAD-KIT: in the suite, kept separate, or retired? AORMS-Form's custom licence text conflicts with Blender's GPL | Scope and licence risk | Keep outside the suite; fix AORMS-Form's licence to GPL. **Superseded 2026-12-01:** the owner renamed the repository `AORMS-Form`, bringing it into the suite; the GPL licence fix still applies |
| Q-8 | Keep `.acly` as the AORMS-Works project file extension? | File association, migrations | Keep |
| Q-9 | ARCHICAL and AayadiCalculator: become tools inside AORMS-Mobile? Where is the `DesignSystem` repository Aayadi needs? | Mobile scope | Fold in as Mobile tools after Phase 6 |
| Q-10 | Hosting offer: will HCW host AORMS Server for organisations (managed instances), and is licensing then by subscription? | Deployment and the "login is the licence" model from AORMS | Yes, optional managed hosting; self-hosting free under the licence |
| Q-11 | AI: may organisations enable cloud models (which providers), or local-only by default? | Privacy, cost | Local by default; cloud per organisation policy |
| Q-12 | The earlier AORMS-Hub branch `claude/busy-wozniak-0vxchg` (the desktop hub imported under `hub/`): delete or keep? | Keeps the repository clean | Delete; redo per the approved strategy |
| Q-13 | Keep "ESTI" as the name of AORMS-Hub's assistant, or name the assistant after AORMS-AI everywhere? | User-facing naming | Keep ESTI as the assistant's name inside AORMS-Hub; AORMS-AI is the layer's name |

## Open questions from the architecture-consolidation brief (2026-12-01)

Answers pending: [ecosystem/DEFERRED-DECISIONS.md](../ecosystem/DEFERRED-DECISIONS.md) (D-1 to D-9, I-1 to I-3).
