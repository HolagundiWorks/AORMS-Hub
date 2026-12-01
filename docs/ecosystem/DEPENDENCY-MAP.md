# Dependency map

Status: **verified** for today, **proposed** for the target. Arrows point from the user of something to what it uses.

## Today

```mermaid
flowchart LR
    HUBWEB[AORMS-Hub web] --> SBW[(Supabase aorms-web)]
    HUBWEB --> SBP[(Supabase aorms-platform<br/>identity · licences · payments · support · ConnectDeX)]
    HUBWEB -. "PDF jobs (worker gone)" .-> GW[job gateway]
    WORKS[AORMS-Works] -- "/api/works/v1 + licence gate" --> HUBWEB
    MOB[AORMS-Mobile] --> SRV[AORMS Server<br/>Better Auth] --> NEON[(PostgreSQL / Neon)]
    UI[AORMS-UI tokens] -. "not consumed yet" .-> HUBWEB & WORKS & MOB
    WORKS -- "own copy" --> UIL[Aorms.Ui library]
```

| From | To | Kind | Note |
|---|---|---|---|
| AORMS-Works | AORMS-Hub `/api/works/v1` | HTTP API (sign-in, sync, versions, files, rate books) | Contract `web/lib/works/contract.ts`, version `2026-12-works-1` |
| AORMS-Works | `aorms-platform` licences | indirect, through the licence gate | Removed by ADR-0013 |
| AORMS-Mobile | AORMS Server `/v1/mobile/*`, Better Auth | HTTP API | Contract `apps/server/contracts/mobile-connection-v1.json` |
| AORMS-Hub web | `aorms-web`, `aorms-platform` | Supabase clients | Two cookies kept apart (`sb-platform-auth-token`) |
| AORMS-Works app | its own engine (`aorms_cad_host.dll`, `bbs_engine`) and its own `Aorms.Ui` copy | in-repository | No cross-repository build dependency |
| AORMS-AI | none at run time | trains models consumed through a contract | |

No circular dependency exists today. The coupling to remove is AORMS-Works → Hub licence data.

## Target

```mermaid
flowchart LR
    HUB[AORMS-Hub] & WORKS[AORMS-Works] & MOB[AORMS-Mobile] --> ID[AORMS-Identity]
    HUB & WORKS & MOB --> SRV[AORMS Server]
    SRV --> ID
    UI[AORMS-UI tokens] --> HUB & WORKS & MOB
    AI[AORMS-AI models + contract] --> HUB & WORKS
```

Rules: foundations (AORMS-UI, AORMS-AI, AORMS-Identity) never depend on applications; applications share code only through a foundation or a
versioned API, never through each other's source; a shared rule lives in one place (D-6 for the duplicated estimation rules).
