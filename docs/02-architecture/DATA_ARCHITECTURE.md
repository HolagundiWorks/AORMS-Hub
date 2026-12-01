# Data architecture

Status: **Proposed** · Decisions: [ADR-0002](../08-decisions/ADR-0002-product-boundaries.md), [ADR-0003](../08-decisions/ADR-0003-organisation-owned-backend.md), [ADR-0004](../08-decisions/ADR-0004-tenancy-and-isolation.md)

## Stores

| Store | Technology | Holds | Today |
|---|---|---|---|
| Organisation database | PostgreSQL 16+ (Neon by default, or the organisation's own), Drizzle migrations | All organisation and project management data, published Works versions, audit, AI indexes | AORMS Server schemas `auth`, `core`, `studio`, `access`, `audit` (16 migrations); AORMS `aorms-web` (123 tables, Supabase) |
| Object storage | S3-compatible, private, chosen by the organisation | Documents, drawings issued, photos, published Works files | AORMS Server private attachments; AORMS Supabase Storage |
| Works project file | `.acly` (SQLite, WAL, transactional writes, revisions) | Drawing, take-off, estimate, BBS, configuration, project record | Implemented (AORMS-Works) |
| Mobile | Memory only for company data; encrypted credential | Nothing persistent beyond the credential | Implemented for live modules (AORMS-Mobile); legacy Room modules to migrate |
| Legacy company file | Desktop hub company file (SQLite, optionally encrypted) | the retired desktop hub records | Imported into the database, then retired (ADR-0011) |

## Ownership of the major entities

| Entity | Owner (single source of truth) | Written by | Read by |
|---|---|---|---|
| Organisation, offices, settings | Server | Hub | all |
| People, accounts, roles, project assignments | Server | Hub | all |
| Clients, consultants, contractors | Server | Hub, Mobile (scoped) | all |
| Projects, phases, stages, levels, project settings | Server | Hub | Works (pull), Mobile |
| Tasks, schedules, milestones | Server | Hub, Mobile | all |
| Proposals, fees, contracts, invoices, receipts, finance, books | Server | Hub | Mobile (view) |
| Documents and the drawing register (issues, revisions, transmittals) | Server | Hub; Works publishes issues | all |
| Site records: instructions, inspections, snags, progress, photos | Server | Mobile, Hub | all; portals when released |
| Approvals and revision decisions | Server | Hub, Mobile | portals for their items |
| Drawing geometry, layers, blocks | `.acly` | Works | Hub sees published DXF/PDF only |
| Take-off, estimate, BOQ, rate analysis, BBS, material schedules | `.acly` (computed by Works' engines) | Works | Hub sees published versions; never recomputes |
| Rate books | Server (firm library) | Hub | Works (pull) |
| AI indexes (embeddings, summaries) | Server, derived | AORMS-AI | AORMS-AI only, filtered by the caller's permissions |
| Audit log | Server | every module | administrators |

```mermaid
erDiagram
    ORGANIZATION ||--o{ PERSON : employs
    ORGANIZATION ||--o{ PROJECT : runs
    ORGANIZATION ||--o{ PARTY : "clients, consultants, contractors"
    PROJECT ||--o{ ASSIGNMENT : "people and parties with roles"
    PROJECT ||--o{ TASK : has
    PROJECT ||--o{ DOCUMENT : "register, issues"
    PROJECT ||--o{ SITE_RECORD : "inspections, snags, photos"
    PROJECT ||--o{ FEE_ITEM : "proposal, invoices"
    PROJECT ||--o| WORKS_BINDING : "one .acly lineage"
    WORKS_BINDING ||--o{ PUBLISHED_VERSION : "take-off, estimate, BBS, drawings"
    PUBLISHED_VERSION ||--o{ RELEASE : "released to a portal"
```

## Versions and revisions

- Server rows carry a version number; edits send the version they started from and get a conflict when it moved (implemented in the
  AORMS Server for projects, tasks, clients and site records).
- Deletion is retained (soft) where records are referenced (implemented in the AORMS Server: "confirmed retained deletion").
- Works versions are immutable: a published take-off or estimate is a new version with its content hash, the drawing revision it came
  from and the publishing person (the AORMS `/versions` model, implemented on Supabase today).

## Migration of existing data

| Source | Into | How (proposed) |
|---|---|---|
| aorms.in Supabase (`aorms-web`, `aorms-platform`) | One AORMS Server database per organisation (Studio) | Export per `firm_id`, transform, import; storage objects copied with hashes checked; identities re-invited or migrated (Q-2) |
| AORMS Server demo database | AORMS Server | Already the target schema |
| Desktop hub company files | AORMS Server | Importer built on `office-core` reading the file (Phase 4) |
| AORMS-Mobile local Room modules | AORMS Server | Per module as it moves to the API (Phase 6) |
| `.acly` (and the earlier extension) | unchanged; files with the earlier extension imported to `.acly` (implemented) | — |
