# ADR-0014: Identity in its own repository and service, AORMS-Identity

Status: **Proposed 2026-12-01** (owner brief "Architecture Consolidation"; awaiting approval, DEFERRED-DECISIONS D-1, I-1 to I-3).
When accepted it supersedes the part of [ADR-0003](ADR-0003-organisation-owned-backend.md) and [ADR-0005](ADR-0005-identity-and-permissions.md)
that places identity inside AORMS Server · Index: [README.md](README.md)

## Context

Three identity stores exist (platform Supabase, office Supabase, AORMS Server's Better Auth). The owner wants identity isolated in an
independently maintained repository, free of business logic, licensing and support.

## Decision

Create `HolagundiWorks/AORMS-Identity`, seeded with AORMS Server's Better Auth modules and tests, offering OpenID Connect sign-in, JWT access
tokens with published keys, and management APIs for organisations, members, invitations, roles, applications and sessions. Applications and
AORMS Server verify tokens and keep business data and record-level rules. Accounts from the other two stores are migrated by verified email.
Details: [IDENTITY-ARCHITECTURE](../ecosystem/IDENTITY-ARCHITECTURE.md).

## Alternatives considered

Keep identity inside AORMS Server (fewer moving parts, but couples every application's sign-in to the business API's releases); adopt a
hosted identity provider (conflicts with organisation-owned infrastructure, ADR-0003).

## Consequences

One account per person across the suite; a new service to deploy and monitor; AORMS Server keeps its business APIs and loses its auth module.
