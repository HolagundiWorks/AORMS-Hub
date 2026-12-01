# ADR-0004: Tenancy: one organisation per database, organisation columns kept

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Organisation-owned deployment means one organisation per installation; HCW-hosted instances need isolation too. AORMS already scopes
every tenant table by `firm_id`; the AORMS Server has `organizations` and project-scoped RLS.

## Decision

- One organisation per database (self-hosted or HCW-hosted). The schema keeps an `organization_id` on business tables and row-level
  security so a mistake in a query cannot cross organisations or projects.
- Project-level permissions on top (ADR-0005). External parties (clients, contractors, consultants) are principals of the organisation
  scoped to their projects.

## Alternatives considered

Shared multi-tenant database (today's aorms.in): rejected for ownership reasons; dormant per-tenant work in AORMS
(`DATABASE-PER-TENANT-ARCHITECTURE.md`) shows the same direction was explored before.

## Consequences

Physical isolation by default, logical isolation as a second line.
