# AORMS-Mobile

Status: **Proposed** · Android companion of AORMS-Hub · Decisions: ADR-0002, 0005

AORMS-Mobile is AORMS-Mobile ("AORMS-Mobile", repository `AORMS-Mobile`, v1.2.0) renamed, connected to AORMS Server with the same account,
permissions and data as the Hub. AORMS's own small Android app (`android/`, Supabase) is merged into it and retired.

## Scope and current state

| Capability (brief) | Exists in (audit) | Gap / proposed work |
|---|---|---|
| Project dashboards | AORMS-Mobile (dashboard, KPIs, fees overview, project mix); AORMS android (today) | Role-specific dashboards from the server |
| Task management | AORMS-Mobile (Kanban tiles; live tasks via the company API); AORMS android (tasks) | — |
| Site progress, inspections, observations | AORMS-Mobile (site visits and issues, Siteman, live site records); AORMS android (site reports) | Offline capture outbox ([OFFLINE_AND_SYNC](../02-architecture/OFFLINE_AND_SYNC.md)) |
| Site photographs and documentation | AORMS-Mobile (documents, private attachments upload/view) | Photo capture with metadata |
| Drawing and document viewing | AORMS-Mobile (isolated previews), AORMS android (documents) | View published drawings from Works |
| Billing and financial information viewing | AORMS-Mobile (fees, proposals, contracts, invoices, running bills — local records) | Move to server data |
| Approvals | AORMS android (approvals) | Port into AORMS-Mobile |
| Notifications | none found | Push via the server's notification service |
| Client communication, contractor coordination | AORMS-Mobile (coordination, local Wi-Fi portal) | Use portal roles and server messages |
| Role-specific dashboards | partial | From server permissions |
| Measurements / measurement book | AORMS-Mobile (record + measurement book) | Keep; decide link to Works quantities (Phase 6) |

## Rules carried over

- Company data in memory only; only the encrypted credential is stored (AORMS-Mobile today).
- No separate business logic: all rules live on AORMS Server; the app validates input only for usability.
- Candidates to fold in as tools (Q-9): the architect's calculator (`ARCHICAL`) and the Āyādi calculator (`AayadiCalculator`).

## Open

Q-5 (iOS). The application ID is `com.holagundi.aorms.mobile` (changed 2026-12-01; the earlier ID is in [LEGACY-NAMES](../LEGACY-NAMES.md)).
