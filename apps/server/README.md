# AORMS Server

The organisation-owned backend of the AORMS Suite (ADR-0003 in [`../../docs/08-decisions/`](../../docs/08-decisions/README.md)): authentication
(Better Auth), organisations, role templates and project scopes, live projects, tasks, clients, site records and attachments, in front of the
organisation's own PostgreSQL (Neon). AORMS-Mobile talks to it today; AORMS-Hub and AORMS-Works move onto it module by module
([roadmap](../../docs/07-roadmap/IMPLEMENTATION_ROADMAP.md)). Clients never reach the database directly.

## What is built

- Sign-in, bootstrap of the first organisation and its Owner, invitations, sessions and administrator two-factor.
- Custom roles, eleven system role templates, project assignments and transaction-local row-level security on project data.
- Online edits of projects, tasks, clients and site records with expected-version checks, idempotent retry receipts and tombstones.
- Private project attachments.
- Mobile discovery: `GET /v1/mobile/connection` returns API version 1, the minimum app version, the Better Auth base path and the
  capabilities; the public contract is [`contracts/mobile-connection-v1.json`](contracts/mobile-connection-v1.json), checked by its test.
  Mobile reads live projects from `GET /v1/mobile/projects/live`.

The `setup` command creates a local configuration with a random signing secret (`init`), validates the two database roles and the migration
history without writing (`check`), or applies the shipped migrations and grants readiness access (`apply`). It does not provision cloud
resources.

## Run it

Needs Node 22 or newer and a PostgreSQL database (Neon).

```bash
npm ci
cp .env.example .env        # fill in; never commit .env
npm run build
npm run migrate             # with DIRECT_DATABASE_URL (the schema owner)
npm start                   # with DATABASE_URL (the runtime role)
```

These commands expect variables injected by the host. For a local `.env`, use
`node --env-file=.env dist/server.js` and `node --env-file=.env dist/bootstrap-cli.js`.
`npm run setup` loads `.env` itself (existing process variables take precedence).

| Variable                                | Needed                | Meaning                                                                |
| --------------------------------------- | --------------------- | ---------------------------------------------------------------------- |
| `PUBLIC_API_URL`                        | yes                   | The address clients use. Must be `https://` when `NODE_ENV=production` |
| `DATABASE_URL`                          | yes                   | Runtime connection, role `aorms_runtime`                               |
| `DIRECT_DATABASE_URL`                   | for `npm run migrate` | Schema owner connection; keep it out of the server's environment       |
| `PORT`, `HOST`, `LOG_LEVEL`, `NODE_ENV` | no                    | Defaults 3000, 0.0.0.0, info, production                               |

The server refuses to start on a missing or invalid value and names the variable, never its value. It also refuses an environment containing `DIRECT_DATABASE_URL` and verifies that the connected runtime role has no ownership, elevated privileges or inherited roles before listening. Keep migration settings in the operator environment; inject only runtime settings into the server.

### Two database roles (guidelines section 7.5)

Create the runtime role **before** migrating, so the migration can grant it data access (it only runs the grants if the role exists):

```sql
CREATE ROLE aorms_runtime LOGIN PASSWORD '<a long random password>';
```

The runtime role can read and write data tables, can only insert and read `audit.events`, and owns nothing. Create it before migrating so all shipped grants apply. If it already exists without those grants, review both `drizzle/0001_guards.sql` and `drizzle/0004_phase2_guards.sql` with the schema owner. `npm run setup -- apply` additionally grants `USAGE` on `drizzle` and `SELECT` on its migration journal, which `/health/ready` needs. It never grants writes to that journal.

## First start: create the company and its administrator

No default account exists and public sign-up is off. After migrating:

```bash
npm run bootstrap:token            # prints a one-time setup token ONCE (valid 60 minutes, single use)
```

Then, from the person who will own the company:

```bash
curl -X POST https://api.company.example/v1/bootstrap -H "content-type: application/json" -d '{
  "setupToken": "<the token>", "organizationName": "Sample Architects", "slug": "sample-architects",
  "adminName": "Asha Owner", "adminEmail": "owner@company.example", "adminPassword": "<12 or more characters>" }'
```

This creates the organisation, eleven system role templates and the Owner, and closes bootstrap for good (a second attempt, even with a fresh token, is refused). The Owner then signs in (`POST /api/auth/sign-in/email`), **turns on two-factor** (`POST /api/auth/two-factor/enable`, then `/two-factor/verify-totp`; verifying issues a new session token, so keep the one in the response), and can invite people: `POST /v1/invitations` returns a single-use token **once**; the person sends it to `POST /v1/invitations/accept` with their name and a password. Invitations last 7 days and can be revoked. `POST /v1/members/{id}/suspend` ends that person's sessions immediately.

### Limits of this phase (read before relying on it)

- **No email is sent.** The invitation token is shown to the administrator, who must pass it on. Email delivery and email verification are not built yet; until then possession of the token is the only proof of identity.
- **Rate limits** are configured and a live oversized sign-in batch was refused with 429. Full rate-limit/proxy behavior remains unverified; the store is in memory, so each container counts separately.
- **One company per deployment**; every request resolves the single organisation.
- Roles can be assigned at invitation and through the protected role-management endpoints; owner management screens are still pending.
- Automated tests use PGlite. Manual checks also passed setup/migrations, authentication, scoped project reads and runtime RLS on the real Neon demo branch; The Docker deployment has not been run.

## Checks

```bash
npm run format && npm run lint && npm run typecheck && npm test
```

`npm test` applies the real SQL migrations to PostgreSQL compiled to WebAssembly (PGlite) and tests the API with injected requests. CI
(`.github/workflows/server.yml`) runs the same checks.

## Changing the schema

Edit `src/db/schema/*.ts`, run `npm run db:generate`, review the SQL in `drizzle/`, and add a test. Hand-written SQL goes in a `--custom`
migration (`npx drizzle-kit generate --custom --name=...`). Migrations already applied to a database are not run again.

## Neon Functions hosting

The Fetch entry (`src/function.ts`) and `npm run build:function` prepare the server for Neon Functions; publication is not done yet.
