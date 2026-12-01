# Authentication and permissions

Status: **Proposed** · Decision: [ADR-0005](../08-decisions/ADR-0005-identity-and-permissions.md)

## Today (audit)

| App | Identity | Authorisation |
|---|---|---|
| AORMS web + Android | Supabase Auth on `aorms-platform`; Studio membership; plan is the licence | RLS by `firm_id`, app roles, portal roles; desktop sessions per app |
| AORMS Server + AORMS-Mobile | Better Auth 1.7 (self-managed): bootstrap owner, invitations, password, MFA, device sessions, revocation | 11 role templates, scoped custom roles and delegation, project assignments, RLS on project and business tables |
| the retired desktop hub | Company file users and admin password (12+ chars), recovery code | In-file roles |
| AORMS-Works | None | None |

## Proposed

```mermaid
sequenceDiagram
    actor U as User
    participant A as App (Hub web / Mobile / Works)
    participant S as AORMS Server (Better Auth)
    participant DB as PostgreSQL (RLS)
    U->>A: Sign in (email, password, MFA)
    A->>S: /auth/sign-in (+ app = hub | mobile | works)
    S-->>A: session (httpOnly cookie on web; token in OS keystore on desktop and Android)
    A->>S: GET /v1/projects
    S->>S: permission check (role template + project assignment)
    S->>DB: query as the caller (organisation_id, project scope in RLS)
    DB-->>S: rows the caller may see
    S-->>A: data
```

- **One account per person per organisation**; the same account signs in to all three apps. Each app holds its own session, so signing in
  to Works does not sign out the Hub (the AORMS per-app session rule).
- **Desktop and Android** keep only the credential/refresh material in the OS store (Windows Credential Manager, Android Keystore), as both
  AORMS-Mobile and the AORMS desktop design already do.
- **Roles:** the AORMS Server's eleven immutable system templates (`apps/api/src/authz/catalogue.ts`, `docs/project-authorization.md`):
  organisation scope — Owner, Administrator, Principal, Accounts, Auditor; assigned-project scope — Project Manager, Architect / Engineer,
  Site Supervisor, Staff, Viewer, Document editor. Added from AORMS: portal roles Client, Contractor, Consultant (collaborator). Custom
  roles are scoped and bounded as the AORMS Server allows (an administrator cannot grant more than they hold). Note: the desktop hub's Accounts role
  has no cloud finance permission yet; finance permissions arrive with the finance modules (Phase 4).
- **Project-level permissions:** every project-scoped read and write checks an assignment; portal principals have assignments only to their
  projects and see only released items.
- **Defence in depth:** the server checks permissions; RLS repeats organisation and project scope in the database; the server's runtime
  database role cannot change the schema (implemented in the AORMS Server: it refuses owner credentials at start).
- **Licence check (if Q-10 adopts subscriptions):** an organisation-level entitlement read at sign-in, never a per-user key.
