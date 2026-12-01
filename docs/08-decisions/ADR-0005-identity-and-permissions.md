# ADR-0005: Identity and permissions: Better Auth sessions, role templates, project scopes

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Identity today: Supabase Auth (AORMS web, AORMS Android), Better Auth (MynaHub API, MynaHub Mobile), the `.osas` file's own users
(MynaHub desktop), none (AORMS-Works).

## Decision

- Better Auth on AORMS Server is the one identity: email + password, MFA, device sessions, invitations (implemented in the MynaHub API).
  Organisations may add SSO later through Better Auth plugins (proposed, not evaluated).
- Authorisation: the MynaHub API's eleven role templates, scoped custom roles and project assignments, extended with AORMS web's portal
  roles (client, contractor, collaborator/consultant). Every API call checks permission server-side; RLS repeats it in the database.
- Desktop and mobile sign in with the same account (OAuth-style device flow or password + MFA), each app with its own session (the AORMS
  per-app session rule, `AORMS-SUITE-SIGNIN.md`).

## Alternatives considered

Supabase Auth: rejected with ADR-0003.

## Consequences

One account across the suite; portal users never see internal data ([AUTH_AND_PERMISSIONS](../02-architecture/AUTH_AND_PERMISSIONS.md)).
