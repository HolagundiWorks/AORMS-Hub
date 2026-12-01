# API architecture

Status: **Proposed** · Decisions: [ADR-0003](../08-decisions/ADR-0003-organisation-owned-backend.md), [ADR-0007](../08-decisions/ADR-0007-works-sync.md)

## Style

- **HTTP/JSON, resource-oriented, under `/v1`**, served by AORMS Server (Fastify). This is the style of the AORMS Server (`routes/v1.ts`,
  contracts per resource) and of the AORMS desktop API (`/api/works/v1`). The AORMS legacy `backend/` used tRPC; it is not carried forward,
  because native clients (Kotlin, C#) need a language-neutral contract.
- **Contracts first:** every request and response is a zod schema in `packages/contracts`; OpenAPI is generated from it (the AORMS Server
  already publishes OpenAPI); Kotlin and C# clients are generated from OpenAPI.
- **Errors:** one error format (the AORMS Server's `errors.ts`), with stable codes (`version_conflict`, `not_authorized`, `not_connected`…).
- **Pagination:** cursor based, at most 25–100 rows per page (AORMS Server pages hold 25 today).
- **Idempotency:** every write accepts an idempotency key; repeated publishes from Works return the existing version (AORMS does this by
  content hash today).
- **Live updates:** the authenticated long poll of the AORMS Server (pages, roles, permissions) is kept; a WebSocket or SSE channel is
  proposed only if measurements show the poll is not enough.

## Resource map (proposed)

| Area | Resources | Origin |
|---|---|---|
| Identity | `/auth/*` (Better Auth), `/me`, `/devices`, `/invitations` | AORMS Server |
| Organisation | `/organization`, `/members`, `/roles`, `/assignments` | AORMS Server |
| Parties | `/clients`, `/consultants`, `/contractors` | AORMS Server (clients); AORMS (others) |
| Projects | `/projects`, `/projects/{id}/stages`, `/levels`, `/settings` | AORMS Server + AORMS |
| Work | `/tasks`, `/milestones`, `/schedules` | AORMS Server (tasks) + AORMS (scheduling) |
| Site | `/site-records` (instructions, inspections, snags), `/progress-reports`, `/photos` | AORMS Server + AORMS |
| Documents | `/documents`, `/drawings` (register), `/transmittals`, `/files` | AORMS + the desktop hub attachments |
| Commercial | `/proposals`, `/contracts`, `/invoices`, `/receipts`, `/ra-bills`, `/rate-books` | AORMS + the retired desktop hub rules |
| Finance | `/accounts`, `/journals`, `/reconciliation`, `/tax` | the retired desktop hub (office-core) + AORMS |
| Works exchange | `/works/bindings`, `/works/projects/{id}/seed`, `/works/versions`, `/works/files` | AORMS `/api/works/v1` |
| Approvals | `/approvals`, `/releases` | AORMS + the desktop hub approvals |
| Portals | `/portal/*` views limited to the caller's projects and released items | AORMS portals |
| AI | `/ai/chat`, `/ai/search`, `/ai/tools` | AORMS ESTI + office-agent (proposed) |
| Live | `/live` long poll | AORMS Server |

```mermaid
sequenceDiagram
    participant W as AORMS-Works
    participant S as AORMS Server
    participant H as AORMS-Hub web
    W->>S: POST /works/versions {kind: estimate, contentHash, fromDrawingRev}
    S-->>W: 201 {version: 7} (or 200 {unchanged} on the same hash)
    H->>S: GET /projects/42/works/versions?kind=estimate
    S-->>H: [v7 by A. Rao, drawing r12, ₹ 1.24 Cr]
    H->>S: POST /releases {version: 7, to: client}
```
