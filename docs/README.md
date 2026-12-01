# AORMS Suite — master plan

**Status: APPROVED 2026-12-01** — the owner approved the plan with its recommendations; every ADR is accepted and every question answered
([08-decisions](08-decisions/README.md)). Implementation follows [07-roadmap](07-roadmap/IMPLEMENTATION_ROADMAP.md); its progress is recorded in
[07-roadmap/PROGRESS.md](07-roadmap/PROGRESS.md). Prepared 2026-12-01 from a read of every accessible repository
([06-migration/EXISTING_SYSTEM_AUDIT.md](06-migration/EXISTING_SYSTEM_AUDIT.md)).

AORMS Suite brings the practice's architecture, estimation, office and site software into one ecosystem: **three applications and two
shared foundations**.

```mermaid
flowchart TB
    subgraph Suite["AORMS Suite"]
        direction TB
        subgraph Apps["Applications"]
            HUB["AORMS-Hub<br/>Web · ERP<br/>office, projects, portals"]
            WORKS["AORMS-Works<br/>Windows desktop<br/>CAD, take-off, estimation"]
            MOBILE["AORMS-Mobile<br/>Android<br/>site, tasks, approvals"]
        end
        subgraph Foundations["Shared foundations"]
            UI["AORMS-UI<br/>design system"]
            AI["AORMS-AI<br/>intelligence layer"]
        end
        SERVER["AORMS Server (organisation-owned)<br/>API · PostgreSQL · Auth · Storage · Sync"]
    end
    HUB --> SERVER
    MOBILE --> SERVER
    WORKS -. "controlled sync" .-> SERVER
    UI -. tokens & specs .-> HUB & WORKS & MOBILE
    AI -. services & tools .-> HUB & WORKS & MOBILE
```

## Reading order

| Section | Documents |
|---|---|
| [01 Vision](01-vision/) | [PRODUCT_VISION](01-vision/PRODUCT_VISION.md) · [PRODUCT_ECOSYSTEM](01-vision/PRODUCT_ECOSYSTEM.md) · [PRODUCT_PRINCIPLES](01-vision/PRODUCT_PRINCIPLES.md) |
| [02 Architecture](02-architecture/) | [SYSTEM_ARCHITECTURE](02-architecture/SYSTEM_ARCHITECTURE.md) · [REPOSITORY_STRATEGY](02-architecture/REPOSITORY_STRATEGY.md) · [DATA_ARCHITECTURE](02-architecture/DATA_ARCHITECTURE.md) · [API_ARCHITECTURE](02-architecture/API_ARCHITECTURE.md) · [AUTH_AND_PERMISSIONS](02-architecture/AUTH_AND_PERMISSIONS.md) · [OFFLINE_AND_SYNC](02-architecture/OFFLINE_AND_SYNC.md) · [SECURITY_ARCHITECTURE](02-architecture/SECURITY_ARCHITECTURE.md) |
| [03 Products](03-products/) | [AORMS_HUB](03-products/AORMS_HUB.md) · [AORMS_WORKS](03-products/AORMS_WORKS.md) · [AORMS_MOBILE](03-products/AORMS_MOBILE.md) · [AORMS_UI](03-products/AORMS_UI.md) · [AORMS_AI](03-products/AORMS_AI.md) |
| [04 Design](04-design/) | [BRAND_GUIDELINES](04-design/BRAND_GUIDELINES.md) · [DESIGN_SYSTEM](04-design/DESIGN_SYSTEM.md) · [DESIGN_TOKENS](04-design/DESIGN_TOKENS.md) · [PLATFORM_GUIDELINES](04-design/PLATFORM_GUIDELINES.md) |
| [05 Engineering](05-engineering/) | [DEVELOPER_GUIDELINES](05-engineering/DEVELOPER_GUIDELINES.md) · [CODING_STANDARDS](05-engineering/CODING_STANDARDS.md) · [TESTING_STRATEGY](05-engineering/TESTING_STRATEGY.md) · [DEPLOYMENT_STRATEGY](05-engineering/DEPLOYMENT_STRATEGY.md) · [RELEASE_MANAGEMENT](05-engineering/RELEASE_MANAGEMENT.md) |
| [06 Migration](06-migration/) | [EXISTING_SYSTEM_AUDIT](06-migration/EXISTING_SYSTEM_AUDIT.md) · [FEATURE_INVENTORY](06-migration/FEATURE_INVENTORY.md) · [REBRANDING_PLAN](06-migration/REBRANDING_PLAN.md) · [CONSOLIDATION_PLAN](06-migration/CONSOLIDATION_PLAN.md) · [MIGRATION_CHECKLIST](06-migration/MIGRATION_CHECKLIST.md) |
| [07 Roadmap](07-roadmap/) | [IMPLEMENTATION_ROADMAP](07-roadmap/IMPLEMENTATION_ROADMAP.md) · [MILESTONES](07-roadmap/MILESTONES.md) · [RISKS_AND_DEPENDENCIES](07-roadmap/RISKS_AND_DEPENDENCIES.md) |
| [08 Decisions](08-decisions/README.md) | Architecture Decision Records ADR-0001 to ADR-0012 and the **questions that need the owner's answer** |

## Conventions used in every document

- **Status words.** *Implemented* means the code exists in a repository today and was read; *verified* adds that its tests were run (the
  audit says which); *proposed* means planned in this document and not built. A feature named only in older documentation is not counted as
  implemented ([FEATURE_INVENTORY](06-migration/FEATURE_INVENTORY.md) marks each one).
- **Official names:** AORMS Suite, AORMS-Hub, AORMS-Works, AORMS-Mobile, AORMS-UI, AORMS-AI, and AORMS Server for the shared backend
  ([BRAND_GUIDELINES](04-design/BRAND_GUIDELINES.md), naming).
- **Location.** This plan lives in the `HolagundiWorks/AORMS` repository, branch `claude/aorms-suite-master-plan`, as a provisional home
  (ADR-0001); its final home follows the approved repository strategy.

## Work done before this brief (for transparency)

Two branches already exist from the day before this brief; neither is merged, and both stop here until the plan is approved:

| Repository · branch | What it holds | Proposed handling |
|---|---|---|
| `MynaWorks` · `claude/busy-wozniak-0vxchg` | MynaCAD and MynaOps combined into one Windows app (then named ACLAYS) in `ACLAYS/`, with its own engine copy, installer and tests; MynaOps restored as a separate product | The basis of AORMS-Works ([AORMS_WORKS](03-products/AORMS_WORKS.md)); keep for review |
| `AORMS` · `claude/busy-wozniak-0vxchg` | MynaHub imported under `hub/`, an earlier short suite plan, a sessions migration file (not applied) and two name constants | Superseded by this plan; **delete or keep on the owner's word** (Q-12) |
