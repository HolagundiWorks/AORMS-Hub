# Consolidation plan

Status: **Proposed** · How the existing systems become the suite, step by step, without losing working features (principle 12)

```mermaid
flowchart LR
    subgraph Today
        A1[AORMS web<br/>Supabase]
        A2[AORMS android]
        M1[MynaHub desktop<br/>.osas]
        M2[MynaHub API<br/>Neon, Better Auth]
        M3[MynaHub Mobile]
        W1[MynaWorks<br/>MynaCAD + MynaOps]
        U1[MynaUI]
        I1[AORMS-AI, Office.Ai,<br/>agent/llm, office-agent, ESTI]
    end
    subgraph Suite
        S[AORMS Server]
        H[AORMS-Hub web]
        MO[AORMS-Mobile]
        WK[AORMS-Works]
        UI[AORMS-UI]
        AI[AORMS-AI]
    end
    M2 --> S
    A1 -- "data layer ported" --> S
    A1 -- "pages, portals" --> H
    M1 -- "rules ported, .osas importer" --> S
    M3 --> MO
    A2 -- "features ported" --> MO
    W1 --> WK
    U1 --> UI
    A1 -- "web tokens" --> UI
    M3 -- "Compose theme" --> UI
    I1 --> AI
```

## Streams

| Stream | Steps | Exit criterion |
|---|---|---|
| **Server** | 1. MynaHub API becomes `apps/server` in `AORMS-Hub` (history kept). 2. Port the AORMS schema module by module (projects and parties first, finance last) with RLS tests. 3. Move the desktop exchange (`/api/aqc/v1`) to `/v1/works`. 4. Add notifications and the AI gateway | Every Hub page reads and writes through the server |
| **Hub web** | 1. Introduce a typed server client in `web/`. 2. Switch pages per module from Supabase to the server (feature flags per module). 3. Portals last, with leakage tests. 4. Remove the Supabase client | No Supabase dependency left in `web/` |
| **Desktop hub retirement** | 1. Map every desktop feature (FEATURE_INVENTORY). 2. Port missing ones. 3. Build the `.osas` importer. 4. Parallel run with one practice. 5. Withdraw | Parity signed off; a real company file imported |
| **Works** | 1. Windows verification of the AORMS-Works branch. 2. Rename to AORMS-Works. 3. Sign-in, pull, publish. 4. AI tools through AORMS-AI | A Hub project round-trips through Works |
| **Mobile** | 1. Rename. 2. Point to AORMS Server. 3. Port approvals and leads from AORMS android. 4. Move local modules to the server. 5. Offline capture | AORMS android retired |
| **UI** | 1. Token source from the audit values. 2. Generators. 3. Adopt in web, Works, Mobile | All three apps use generated tokens |
| **AI** | 1. Runtime contract. 2. Hub gateway (from ESTI). 3. Works local runtime + tools. 4. Training repo renamed | One runtime contract in all apps |
| **Data migration** | Per organisation on aorms.in (Q-2): export, transform, import, verify counts and hashes, cut over | Zero data loss in a dry run |

## Rollback

Every stream keeps the old path working until its exit criterion is met: module feature flags in the web, the desktop hub kept until parity,
Works' file format unchanged, the old Android app kept installed until its features are ported, Supabase kept read-only for 90 days after
a tenant's cut-over (proposed).
