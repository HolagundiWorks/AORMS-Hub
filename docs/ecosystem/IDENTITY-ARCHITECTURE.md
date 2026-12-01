# Identity architecture: AORMS-Identity

Status: **Proposed** (ADR-0014, awaiting the owner's approval). Supersedes, when accepted, the part of ADR-0003 and ADR-0005 that places identity
inside AORMS Server.

## Today (verified)

Three identity stores exist ([EXISTING-STATE-AUDIT](EXISTING-STATE-AUDIT.md) § 2): the platform identity in Supabase `aorms-platform`, the office
identity in Supabase `aorms-web` (bridged to the platform), and Better Auth in AORMS Server (organisations, eleven role templates, project
scopes, invitations, sessions, administrator MFA). The Better Auth implementation is the most complete and is the one the suite plan chose.

## Target

A separate repository and service, **AORMS-Identity**, owns who a person is and what they may access. Applications own their business data
and enforce their own record-level rules using the claims AORMS-Identity issues.

```mermaid
flowchart LR
    subgraph Clients
        HUB[AORMS-Hub web]
        WORKS[AORMS-Works]
        MOB[AORMS-Mobile]
    end
    ID["AORMS-Identity<br/>accounts · organisations · roles<br/>sessions · tokens · MFA · policies"]
    SRV["AORMS Server<br/>business APIs"]
    HUB -- sign-in (OIDC) --> ID
    WORKS -- sign-in (OIDC + PKCE) --> ID
    MOB -- sign-in (OIDC + PKCE) --> ID
    HUB & WORKS & MOB -- "API calls with access token" --> SRV
    SRV -- "verify token (JWKS), read roles" --> ID
```

| Responsibility | AORMS-Identity | Applications and AORMS Server |
|---|---|---|
| Accounts, passwords, MFA, recovery | yes | no |
| Organisations (tenants) and membership | yes | read only |
| Roles, role templates, application access | yes | read claims; enforce |
| Project-level scopes | issues the assignment claims (proposal; see open question I-2) | enforce in RLS / queries |
| Sessions and tokens | issues access/refresh tokens; JWKS for verification | verify only |
| Business data, audit of business actions | no | yes |
| Licensing, billing, support | no (deferred, ADR-0013) | no |

## Contract (proposed)

- **Protocols:** OpenID Connect for sign-in (authorization code + PKCE for desktop and mobile), short-lived JWT access tokens signed with keys
  published as JWKS, refresh tokens bound to a device session.
- **Claims:** `sub` (account id), `org` (active organisation), `roles`, `app` (the application the token is for), `amr` (MFA used).
- **Management API:** `/v1/organizations`, `/v1/members`, `/v1/invitations`, `/v1/roles`, `/v1/apps`, `/v1/sessions` — moved from AORMS Server
  with their existing tests.
- **Versioning:** URL major version (`/v1`), a contract file per version (as AORMS Server's `contracts/mobile-connection-v1.json`), additive
  changes only within a version, a deprecation window of two releases before a major change.
- **Security boundaries:** its own database (or schema with its own role) that no application reads directly; rate limits; audit of every
  identity event; secrets only from the operator's secret store.

## Repository and code moves (Phase 3, after approval)

1. The owner creates `HolagundiWorks/AORMS-Identity` (this session cannot create repositories).
2. Move AORMS Server's identity modules (`auth.ts`, `auth-options.ts`, `identity.ts`, `organization.ts`, `members.ts`, `invitations.ts`,
   `authz/`, `tokens.ts`, the `auth`/`access` schemas and their migrations and tests) into it with history, add the OIDC layer, keep
   AORMS Server's business modules verifying tokens.
3. Migrate accounts: platform accounts and office users are matched by verified email into AORMS-Identity accounts; organisations are created
   from Studios/firms; the bridge code (`web/lib/auth/bridge.ts`) is retired after cut-over.
4. Point AORMS-Hub, AORMS-Works and AORMS-Mobile at AORMS-Identity one at a time, each behind a switch, with rollback to the current sign-in.

## Open questions (in [DEFERRED-DECISIONS](DEFERRED-DECISIONS.md))

- I-1 Hosting: the same organisation-owned PostgreSQL as AORMS Server (separate schema and role) or its own database.
- I-2 Whether project-level scopes live in AORMS-Identity (claims) or stay in AORMS Server (looked up per request). Recommendation: roles and
  organisation in Identity, project assignments in AORMS Server, so tokens stay small and assignments change without re-issuing tokens.
- I-3 The fate of the platform portals (Identity profile, ConnectDeX, SysDeX) once licensing and support are removed.
