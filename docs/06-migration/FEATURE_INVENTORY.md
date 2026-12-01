# Feature inventory

Status: **audit 2026-12-01.** Evidence column: **code** = source files for the feature were found and read in the audit; **tests run** = its
tests were run in this work; **doc** = only the repository's own documents claim it (not counted as implemented until checked).
Target and action follow the classification in [LEGACY-NAMES](../LEGACY-NAMES.md). The the retired desktop hub column maps features to the engine's module files (`src-tauri/src`, `office-core/src`) by
name; each mapping is confirmed function by function in the Phase 4 parity work.

## Office and project management → AORMS-Hub

| Feature | AORMS web | the retired desktop hub | AORMS Server / Mobile | Evidence | Action |
|---|---|---|---|---|---|
| Clients | `app/(app)/clients` | `clients.rs` | `routes/clients.ts`, client mutations | code | Merge onto server |
| Projects, lifecycle | `projects`, `master-plans`, `pmc-*` | `practice.rs`, `stages.rs` (COA types, stages, payment schedules) | `project-lifecycle.ts`, live projects | code | Merge; port COA stage rules |
| Proposals and fees | `proposals` | fee proposals (`docs/help`) | — | code (web), doc (desktop) | Port web; verify desktop |
| Contracts, tenders | `contracts`, `tenders` | `subcontracts.rs` (office-core) | — | code | Merge |
| Invoices, receipts | `invoices`, `lib/receipts` | `billing.rs`, `receipts.rs` | — | code | Merge; desktop rules as spec |
| RA bills, steel certificates | `pmc-ra-bills`, `pmc-steel-certs` | — | — | code | Retain |
| Books: journals, ledgers, assets, salaries | `accounts`, `payslips` | `accounting.rs`, `ledger.rs`, `entries.rs` | — | code | Port desktop books (largest item) |
| Bank reconciliation | `reconcile` | `bank.rs` | — | code | Merge |
| Tax: GST, TDS, 26AS | `lib/tax` | `taxabstract.rs`, `tds26as.rs` | — | code | Merge |
| Documents, letters, templates (DOCX/PDF) | `letters`, `office-templates`, `lib/pdf` | `documents.rs`, `docx.rs`, `pdf.rs`, `template_engine.rs` | attachments | code | Merge; keep DOCX output |
| Drawing register, issues, transmittals | `drawings`, `document-issues`, `transmittals` | `transmittals.rs`, `registers.rs` | — | code | Retain web; Works publishes issues |
| Tasks | `tasks` | `boards.rs` | `routes/tasks.ts`, task actions | code | Use API model |
| Time book, workload | `workload` | `timebook.rs` | — | code | Merge |
| Team, staff, leave, attendance | `team-members`, `teams`, `job-applications` | `office.rs`, `admin.rs` | members, invitations | code | Merge |
| Site instructions, inspections, snags, progress | `site-instructions`, `snags`, `progress-reports` | `fieldwork.rs` | `routes/site-records.ts` | code | Merge (+ Mobile capture) |
| Approvals, decisions, revision impact | `approvals`, `lib/decisions.ts` | `approvals.rs` | — | code | Merge |
| Permits (BPAS, RERA, NOC, OC, CC) | `compliance` | permits (`docs/help`) | — | code (web), doc (desktop) | Merge |
| Knowledge bank, standards, spec catalogue, lessons | `knowledge-bank`, `standards`, `spec-*`, `lessons` | office library | — | code | Retain web |
| Reports, Pulse, dashboard, KPIs | `reports`, `pulse`, `dashboard` | reports | — | code | Retain web |
| Portals: client, contractor, collaborator | `(portal)`, `(contractor-portal)`, `(collab-portal)` | — | — | code | Retain; move to server |
| Platform: Studios, accounts, licences, admin | `(platform)`, `lib/platform` | — | organisation bootstrap | code | Replace by organisation-owned setup (ADR-0003; Q-10) |
| Leads / enquiries | `leads` | enquiries | — | code | Merge |
| Audit log | `audit-log` | `audit` (office-core) | `audit` schema | code | Merge into server audit |
| Company file, encryption, backups | — | company file, encryption, backups | — | code | Importer, then retire (ADR-0011) |
| Live updates | Supabase realtime (not verified) | — | long poll | code (API) | Keep API long poll |
| Notifications | email helpers (`lib/email`) | — | — | code (partial) | **New** service |
| Estimation inside the web hub (rate books, estimates, BBS, take-off) | `rate-books`, `estimates`, `bbs`, `takeoff`, `works` | CSV import of AORMS-Works estimates | — | code; frozen by AORMS decision D1 (2026-10-08) | Keep rate-book library; estimation moves to Works |

## Technical production → AORMS-Works

| Feature | Source | Evidence | Action |
|---|---|---|---|
| Command-based 2D drafting, layers, blocks, hatches, annotation, plot | AORMS-Works | code; tests run (engine 1,543) | Retain |
| DXF/DWG import, native `.acly` working copy | AORMS-Works | code; tests run | Retain |
| Take-off recording into the project file | AORMS-Works `takeoffrec` | code; tests run | Retain |
| Estimate, quantities, purchase orders, rate books, CPWD DSR | AORMS-Works | code; tests run (logic 17, CadImport 110) | Retain |
| BBS / steel (C++ engine) | AORMS-Works `bbs_engine` | code; `bbs_tests` 0 failures | Retain |
| One-window Drafting page, one save, Save as, conflicts, staleness marker | AORMS-Works `AORMS-Works/` | code; Linux tests run; **Windows not run** | Retain → rename |
| Smart blocks (RCC details) shown in estimation pages | AORMS-Works + AORMS-Works | code | Retain |
| AI assistant | AORMS-Works `agent`/`llm`, AORMS-Works `Office.Ai` | code (disconnected) | Refactor to AORMS-AI |
| MCP server for external agents | AORMS-Works `mcp` | code | Merge into AORMS-AI tools (not in the AORMS-Works engine copy yet) |
| Sign-in, pull, publish to the Hub | AORMS server side only (`/api/works/v1`) | code (server) | New in Works |

## Site and mobile → AORMS-Mobile

| Feature | AORMS-Mobile | AORMS android | Evidence | Action |
|---|---|---|---|---|
| Live company sign-in, MFA, permissions | yes | Supabase sign-in | code | Retain AORMS-Mobile |
| Dashboard, projects | yes | today, projects | code | Retain AORMS-Mobile |
| Tasks (Kanban), live tasks | yes | tasks | code | Retain AORMS-Mobile |
| Site visits, issues, Siteman, live site records | yes | site reports | code | Retain; add offline capture |
| Documents, private files, isolated previews | yes | documents | code | Retain |
| Measurements, measurement book | yes (local) | — | code | Retain; link to Works (Phase 6) |
| Fees, proposals, invoices, running bills (local) | yes (local Room) | — | code | Move to server data |
| Approvals | — | yes | code | Port into AORMS-Mobile |
| Leads | — | yes | code | Port |
| Local Wi-Fi portal | yes | — | code | Investigate (overlaps web portals) |
| Calculators (architect's, Āyādi) | separate apps | — | code | Investigate (Q-9) |
