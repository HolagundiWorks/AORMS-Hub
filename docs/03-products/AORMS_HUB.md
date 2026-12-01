# AORMS-Hub

Status: **Proposed** · Web ERP and project management for architectural practices · Decisions: ADR-0002, 0003, 0005, 0011

AORMS-Hub is the suite's administrative and collaborative centre and the source of truth for organisational and project management data.
It is a web application (Next.js + IBM Carbon, from AORMS `web/`) on AORMS Server (from the AORMS Server).

## Scope and current state

"Exists in" names where working code was read in the audit; it says nothing about the target stack. Everything moves onto AORMS Server.

| Capability (brief) | Exists in (audit) | Gap / proposed work |
|---|---|---|
| Office and organisation management | AORMS (firm settings, teams, users, office templates, letters); the retired desktop hub (firm profile, office library, security) | Merge; organisation settings on the server |
| Project lifecycle | AORMS (projects, master plans, PMC milestones/packages); AORMS Server (create, edit, retained deletion with versions); the retired desktop hub (COA consultancy types, stages, payment schedules) | Port COA stage logic; one lifecycle model |
| Employee and team management | AORMS (team members, payslips, job applications, workload); the retired desktop hub (staff, leave, attendance, salaries) | Merge HR features, payroll included |
| Task management and assignment | AORMS Server (tasks, up to 20 assignees, status); AORMS (tasks) | Use the API's model |
| Scheduling and milestones | AORMS (scheduling lib, PMC milestones) | Port |
| Document and drawing management | AORMS (drawings register, document issues, transmittals, spec sheets); the desktop hub (transmittal log, attachments) | Merge; Works publishes issues into the register |
| Billing and invoicing | AORMS (invoices, receipts, RA bills, GST/TDS profile); the retired desktop hub (invoices, receipts, write-offs, ledgers) | Port the desktop accounting rules (office-core) |
| Project financial monitoring | AORMS (reports, reconcile, accounts); the retired desktop hub (books, bank reconciliation, reports, 26AS) | Port; decide the general ledger home (it stays in the server) |
| Client, contractor, consultant management | AORMS (clients, contractors, consultants, tenders, contracts); AORMS Server (clients with project links) | Merge |
| Construction progress monitoring | AORMS (progress reports, site instructions, snags); AORMS Server (site records) | Merge with Mobile capture |
| Approvals and revision management | AORMS (approvals, decisions, revision impact); the desktop hub (approvals ABI) | Merge; releases to portals |
| Reports and analytics | AORMS (reports, pulse, dashboard, KPIs) | Port |
| Role-based access control | AORMS Server (11 templates, scopes); AORMS (roles, RLS, portal roles) | ADR-0005 |
| Notifications and communication | AORMS (email helpers, messages in portals); none central | **New**: notification service (in-app, email, push) |
| Client, contractor and consultant portals | AORMS `(portal)`, `(contractor-portal)`, `(collab-portal)` | Retain; move to server API; enforce release rules |
| AI (lightweight) | AORMS ESTI (Ollama, RAG, phraser, agent loop) | Move into AORMS-AI service ([AORMS_AI](AORMS_AI.md)) |

## Architecture

```mermaid
flowchart LR
    B[Browser] --> N[Hub web<br/>Next.js, Carbon]
    N -- "server actions call" --> S[AORMS Server /v1]
    P[Portal user] --> N
    S --> DB[(PostgreSQL)]
    S --> O[(Object storage)]
```

The web app does not talk to the database directly (today it talks to Supabase from the browser and server); every read and write goes
through AORMS Server so that Mobile, Works and the web share one set of rules.

## Not in scope

General ERP (inventory, retail, manufacturing), contractor-side execution accounting (out of scope in AORMS `README.md`), BIM viewing.
