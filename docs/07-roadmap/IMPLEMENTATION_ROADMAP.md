# Implementation roadmap

Status: **Proposed — implementation starts only after approval of this plan** · Milestones: [MILESTONES](MILESTONES.md) · Risks: [RISKS_AND_DEPENDENCIES](RISKS_AND_DEPENDENCIES.md)

## Sequence (revised after the audit)

The brief's phase order holds, with two changes the audit requires: **AORMS Server is a prerequisite of Hub, Mobile and AI work**, so the
server consolidation begins in Phase 3 and continues through Phase 4; and **Windows verification of AORMS-Works does not depend on the
server**, so it runs in parallel from Phase 2.

```mermaid
gantt
    dateFormat  YYYY-MM-DD
    axisFormat  %b
    section Plan
    P0 Audit                         :done,    p0, 2026-12-01, 1d
    P1 Vision & architecture docs    :active,  p1, 2026-12-01, 14d
    section Foundations
    P2 Brand & design system         :         p2, after p1, 30d
    P3 Infrastructure & repositories :         p3, after p1, 30d
    section Products
    P5a Works Windows verification   :         p5a, after p1, 21d
    P4 Hub consolidation             :         p4, after p3, 120d
    P5b Works ↔ Server integration   :         p5b, after p3, 45d
    P6 Mobile integration            :         p6, after p3, 60d
    P7 AI integration                :         p7, after p5b, 45d
    section Release
    P8 Testing & security            :         p8, after p4, 30d
    P9 Packaging & release           :         p9, after p8, 21d
```

Durations are planning placeholders for discussion, not estimates; the owner sets dates.

## Phases

| Phase | Objectives | Deliverables | Dependencies | Acceptance criteria | Risks | Rollback |
|---|---|---|---|---|---|---|
| **0 Audit** | Know what exists | [EXISTING_SYSTEM_AUDIT](../06-migration/EXISTING_SYSTEM_AUDIT.md), [FEATURE_INVENTORY](../06-migration/FEATURE_INVENTORY.md) | Access to repositories | Every repository classified | Missed repositories (private ones not listed) | n/a |
| **1 Vision & architecture** | Agree boundaries and architecture | This plan; ADRs; answers to Q-1…Q-13 | Phase 0 | Owner approval recorded in each ADR | Decisions deferred | Revise ADRs |
| **2 Brand & design system** | One identity, one token source | Token package, generators, component specifications, brand guidelines final, product marks | Q-6, Q-13 | Generated tokens build for web, WinUI, Compose; contrast checks pass | Visual churn in three apps | Tokens versioned; apps pin the old version |
| **3 Infrastructure & repositories** | Repositories and server foundation per ADR-0006/0003 | `AORMS-Hub` monorepo layout; MynaHub API moved to `apps/server` with history; contracts package; CI per repo; container deployment; `aorms setup` | Q-1, Q-2, Q-3 approved | Server deploys from CI to a staging Neon branch; layout check passes | Licence questions unresolved | Moves are renames/imports; old repos archived, not deleted |
| **4 Hub consolidation** | AORMS-Hub on AORMS Server with all office features | Ported modules, portals on the server, notifications, `.osas` importer, tenant migration tooling | Phase 3 | Every FEATURE_INVENTORY Hub row is done or explicitly dropped; RLS tests per role; one real company file imported | Largest scope; data migration | Module flags; Supabase kept read-only 90 days; desktop hub kept until parity |
| **5 AORMS-Works** | One production app, connected | (a) Windows verification of the AORMS-Works branch (its checklist); rename; (b) sign-in, pull, publish | (a) none; (b) Phase 3 server | (a) Windows checklist passes; (b) a Hub project round-trips | WinUI/XAML issues only visible on Windows | Branch not merged until (a) passes; file format unchanged |
| **6 Mobile** | AORMS-Mobile on the server | Renamed app; AORMS android features ported; local modules moved; offline capture | Phase 3; Phase 4 modules it uses | AORMS android retired; device checks pass | App ID change | Keep the old app ID until the migration is proven |
| **7 AI** | One AI layer | Runtime contract; Hub gateway (ESTI moved); Works local runtime + tools; training repo renamed; evaluation set | Phases 4–5 tool surfaces | Same contract in all apps; prompt-injection tests pass; no AI write without confirmation | Model quality; hardware | AI features behind per-organisation switches |
| **8 Testing & security** | Prove the suite | End-to-end journeys, permission matrix, portal leakage, pen test | Phases 4–7 | All suites green; findings fixed or accepted | Late findings | Release held |
| **9 Packaging & release** | Ship | Signed installers, store listings, container images, docs site, migration guides | Phase 8 | Clean install and upgrade pass on each platform | Signing, store review | Previous versions remain downloadable |
