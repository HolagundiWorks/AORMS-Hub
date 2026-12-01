# System architecture

Status: **Proposed** · Part of the [AORMS Suite master plan](../README.md) · Decisions: ADR-0002, 0003, 0004, 0007, 0009

## Overview

```mermaid
flowchart TB
    subgraph Org["Organisation-owned deployment"]
        subgraph Server["AORMS Server (TypeScript · Fastify)"]
            REST["/v1 HTTP API<br/>contracts in packages/contracts"]
            AUTHN["Better Auth<br/>sessions, MFA, invitations"]
            AUTHZ["Authorisation<br/>role templates, project scopes, portal roles"]
            DOM["Domain modules<br/>projects, clients, fees, invoices, tasks,<br/>site, documents, approvals, finance"]
            SYNC["Works exchange<br/>bindings, pull seeds, published versions"]
            NOTIF["Notifications<br/>(proposed)"]
            AIS["AORMS-AI service<br/>model gateway, retrieval, tool host"]
        end
        PG[("PostgreSQL 16+<br/>Neon or self-hosted<br/>RLS by organisation & project")]
        S3[("S3-compatible<br/>object storage")]
        LLM["Model endpoint<br/>llama.cpp server / Ollama"]
    end
    WEB["AORMS-Hub web<br/>Next.js + Carbon"] --> REST
    PORT["Portals: client, contractor, consultant<br/>(part of AORMS-Hub web)"] --> REST
    MOB["AORMS-Mobile<br/>Kotlin + Compose"] --> REST
    subgraph PC["Windows PC"]
        WRK["AORMS-Works<br/>WinUI + Rust CAD engine + C++ BBS engine"]
        ACLY[(".acly project file<br/>SQLite")]
        LLML["Local model endpoint<br/>(optional)"]
    end
    WRK --- ACLY
    WRK -. "pull / publish (HTTPS)" .-> REST
    WRK -.-> LLML
    REST --> AUTHN & AUTHZ & DOM & SYNC & NOTIF & AIS
    DOM --> PG
    SYNC --> PG & S3
    AIS --> LLM
    AIS --> PG
```

## Application boundaries

| Application | Runs | Owns | Talks to |
|---|---|---|---|
| AORMS-Hub web | Browser; Next.js server rendering next to AORMS Server | No data of its own (UI and server actions) | AORMS Server `/v1` |
| AORMS-Mobile | Android | Only the encrypted credential (as AORMS-Mobile does today) | AORMS Server `/v1` |
| AORMS-Works | Windows | `.acly` files: drawing, take-off, estimate, BBS | AORMS Server (pull/publish), local model endpoint |
| AORMS Server | Organisation's server or HCW-hosted | Organisation and project management data, files, published Works versions, audit | PostgreSQL, object storage, model endpoint |

## Shared services (inside AORMS Server unless stated)

| Service | Purpose | Exists today as | Status |
|---|---|---|---|
| Identity | Accounts, sessions, MFA, invitations, devices | AORMS Server (Better Auth) | Implemented there; to be extended |
| Authorisation | Roles, project scopes, portal roles, RLS | AORMS Server (11 templates, scoped roles); AORMS RLS by `firm_id` and portal roles | Partly implemented in both; to be merged |
| Domain modules | Office and project workflows | AORMS `web/` (Supabase), the retired desktop hub engine (`office-core`) | To be ported into the server (Phase 4) |
| Files | Upload/download with size and hash checks, private by default | AORMS Server attachment store; AORMS Supabase Storage | Implemented separately; to be unified |
| Works exchange | Project binding, pull seeds, versioned publish | AORMS `/api/works/v1` | Implemented on Supabase; to be moved |
| Live updates | Pages refresh when data changes | AORMS Server long poll (1 s check, 20 s wait) | Implemented there |
| Notifications | In-app, email, push | Not found in the audit beyond email helpers in AORMS `web/lib/email` | Proposed |
| AI | Model gateway, retrieval, tool host | Four separate runtimes ([AORMS_AI](../03-products/AORMS_AI.md)) | Proposed consolidation |

## Cross-application communication

Applications never call each other. They meet only at AORMS Server's API (Hub, Mobile, Works) or through files the user moves (DXF/PDF
exports). AORMS-Hub's former habit of starting desktop apps by path (the desktop hub's bottom bar) is replaced by a link that opens AORMS-Works on a
project through a registered URL scheme (proposed, [AORMS_WORKS](../03-products/AORMS_WORKS.md)).

## Event handling

Proposed: domain events written in the same transaction as the change (an outbox table), consumed by notifications, live updates,
retrieval indexing and audit. AORMS Server already writes an audit schema and versioned rows; AORMS uses database triggers for some
derived data. One outbox replaces ad-hoc triggers as modules are ported.

## Deployment shapes

| Shape | Who runs it | Database | Notes |
|---|---|---|---|
| Self-hosted | The organisation | Its own PostgreSQL or its own Neon project | The default under principle 5 |
| HCW-managed | Human Centric Works for the organisation | One database per organisation | Optional (Q-10) |
| Single PC (small office) | The organisation | PostgreSQL on the same machine | Proposed; needs packaging work |

Details: [DEPLOYMENT_STRATEGY](../05-engineering/DEPLOYMENT_STRATEGY.md).
