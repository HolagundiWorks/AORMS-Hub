# ADR-0002: Product boundaries and data ownership

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

The audit found two office systems, two Android apps, two CAD/estimate apps and four AI runtimes covering overlapping ground
([EXISTING_SYSTEM_AUDIT](../06-migration/EXISTING_SYSTEM_AUDIT.md) §3).

## Decision

- **AORMS-Hub** (web) is the system of record for organisational and project-management data: organisation, people, roles, clients,
  consultants, contractors, projects and their phases, tasks, schedules, documents and drawing *register*, approvals, fees, invoices,
  receipts, finance, portals, notifications.
- **AORMS-Works** (Windows) owns technical production data: drawings (geometry), take-off, estimates, BOQ, rate analysis, BBS, material
  schedules, in its offline project file (`.acly`). It publishes versioned results to the Hub and reads project details from it.
- **AORMS-Mobile** (Android) owns no data: it is a client of the Hub's API with mobile workflows (site, tasks, approvals, photos).
- **AORMS-UI** owns design tokens and component specifications, not application code.
- **AORMS-AI** owns model runtimes, the tool-call contract and retrieval; it never owns business data and reaches it only through the
  application's own permission-checked tools.
- One business rule lives in one place: money and quantity maths in AORMS-Works' engines; office workflow rules in AORMS Server.

## Alternatives considered

Alternatives: Works as a web app (rejected: CAD needs native performance and offline work; principle 4); Mobile with its own store
(rejected by the brief).

## Consequences

Clear owners for every entity ([DATA_ARCHITECTURE](../02-architecture/DATA_ARCHITECTURE.md)); sync is needed only at the Works–Hub boundary.
