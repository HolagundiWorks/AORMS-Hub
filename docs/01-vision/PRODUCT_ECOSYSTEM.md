# Product ecosystem

Status: **Proposed** · Part of the [AORMS Suite master plan](../README.md) · Decision: [ADR-0002](../08-decisions/ADR-0002-product-boundaries.md)

**Three applications. Two technology foundations. One ecosystem.**

| Product | Primary responsibility | Platform | Built from (audit) |
|---|---|---|---|
| **AORMS-Hub** | Manage the practice and its projects; external portals | Web | AORMS `web/` (pages, portals) + the desktop hub (company API, office features) |
| **AORMS-Works** | Produce drawings, quantities and estimates | Windows desktop | AORMS-Works + AORMS-Works, already combined on the AORMS-Works branch (`AORMS-Works/`) |
| **AORMS-Mobile** | Connect the office and the construction site | Android | AORMS-Mobile; AORMS `android/` merged in |
| **AORMS-UI** | Unify the user experience | Shared foundation | AORMS-UI (`Aorms.Ui`), AORMS web tokens and Carbon theme, Mobile's Compose theme |
| **AORMS-AI** | Enable intelligence and automation | Shared foundation | AORMS-AI (`AORMS-AI`), AORMS-Works `Office.Ai`, AORMS-Works `agent`/`llm`/`mcp`, the desktop hub `office-agent`, AORMS ESTI |
| **AORMS Server** | Shared API, database, auth, storage and sync | Organisation-owned service | AORMS Server (now `apps/server`, including its `setup` command) |

```mermaid
flowchart TB
    subgraph clients[Applications]
        HUB[AORMS-Hub<br/>web]
        MOB[AORMS-Mobile<br/>Android]
        WRK[AORMS-Works<br/>Windows]
    end
    subgraph server[AORMS Server · organisation-owned]
        API[HTTP API<br/>Fastify]
        AUTH[Better Auth]
        DB[(PostgreSQL<br/>Neon or own)]
        OBJ[(Object storage)]
        AIS[AORMS-AI services<br/>model endpoint, retrieval]
    end
    HUB --> API
    MOB --> API
    WRK -- "pull / publish" --> API
    WRK --- LOCAL[(.acly project file)]
    WRK --- LAI[Local model endpoint]
    API --> AUTH & DB & OBJ & AIS
    UI[AORMS-UI tokens] -.-> HUB & MOB & WRK
```

## How the products relate

| From → To | What flows | Mechanism |
|---|---|---|
| Hub → Works | Project details, parties, levels, title block, rate books | Explicit pull into `.acly` ([OFFLINE_AND_SYNC](../02-architecture/OFFLINE_AND_SYNC.md)) |
| Works → Hub | Drawing issues (DXF/PDF), take-off, estimate, BOQ, BBS versions | Versioned publish; Hub never recomputes |
| Mobile ⇄ Hub | Tasks, site records, photos, approvals, notifications | The same API and permissions as the web |
| Portals ← Hub | Released documents, estimates, bills | Staff release per version; portal roles see only their projects |
| AI ↔ apps | Proposals for tool calls; retrieval results | Each app's own tools, checked and audited ([AORMS_AI](../03-products/AORMS_AI.md)) |

AORMS-Form (AORMS-Form, a Blender copy) joined the suite by the owner's repository rename on 2026-12-01, with its licence to become GPL (Q-7); its product role is not yet planned. Products not in the suite (audit §1): TOQ-CAD-KIT; the language, devotional, school and device projects are unrelated.
