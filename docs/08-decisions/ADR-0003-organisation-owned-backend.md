# ADR-0003: One organisation-owned backend: AORMS Server on PostgreSQL with self-managed auth

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Two office backends exist: AORMS `web/` on a hosted, shared Supabase project (multi-tenant by `firm_id`, live at aorms.in) and the MynaHub
company API (Fastify + Drizzle + Better Auth on a company-owned PostgreSQL, Neon by default). The brief requires organisation-owned
infrastructure, databases and authentication (principle 5) and asks that PostgreSQL, Neon and self-managed Better Auth be evaluated before
anything new is introduced.

## Decision

- **AORMS Server** is the single backend of the suite: the MynaHub company API (`apps/api`) grown to cover the Hub's domain. TypeScript,
  Fastify, Drizzle, Better Auth, plain PostgreSQL. Neon is the default managed PostgreSQL; any PostgreSQL 16+ works (bring your own
  database), so an organisation can run everything on its own infrastructure.
- AORMS web keeps its pages and domain model; its data layer moves from the Supabase client to AORMS Server's API, module by module
  ([CONSOLIDATION_PLAN](../06-migration/CONSOLIDATION_PLAN.md)). The Supabase schema (123 tables, RLS) is the reference for AORMS Server's
  schema; RLS is kept as defence in depth.
- Files go to S3-compatible object storage chosen by the organisation (the MynaHub API's private attachment store already checks size and hash).
- Human Centric Works may host instances for organisations that do not want to (the same server, one database per organisation).

## Alternatives considered

- *Keep Supabase hosted, multi-tenant* — least work, but the organisation does not own its database or auth; rejected by principle 5.
- *Self-hosted Supabase per organisation* — keeps the code, but asks each organisation to run a large stack (GoTrue, PostgREST, Realtime,
  Storage, Kong); heavier than needed. Kept as the fallback if Q-2 is answered "keep Supabase".
- *A new framework* — rejected: no justification beyond what exists.

## Consequences

One identity, one API and one database per organisation for web, mobile and desktop. Cost: porting AORMS web's data access (the largest
item in the roadmap, Phase 4) and migrating any production tenants on aorms.in (Q-2).
