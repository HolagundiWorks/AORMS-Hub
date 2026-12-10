# AORMS-Hub

The web application and the backend of the **AORMS Suite** (Architecture Operations & Resource Management System), by Human Centric Works.
The suite includes **AORMS-Hub** (web), **AORMS-Works** (Windows drafting, take-off and estimating), **AORMS-Mobile** (Android), and
**AORMS-Form** (3D modelling and BIM). Its shared foundations include **AORMS-UI** (design tokens) and **AORMS-AI** (the model layer). **ESTI** is the assistant
inside AORMS-Hub. Master plan: [docs/README.md](docs/README.md); progress: [docs/07-roadmap/PROGRESS.md](docs/07-roadmap/PROGRESS.md).

See the [AORMS Suite naming standards](docs/ecosystem/BRANDING-STANDARDS.md) for current product and service names.

| Folder | What it is |
|---|---|
| [`web/`](web/) | AORMS-Hub: Next.js + IBM Carbon + Supabase, in development (not live) — the office app (`app/(app)`), platform portals Identity, ConnectDeX and SysDeX (`app/(platform)`), client, contractor and collaborator portals, and the AORMS-Works connection (`/api/works/v1`) |
| [`apps/server/`](apps/server/README.md) | AORMS Server: Fastify, Drizzle, Better Auth, PostgreSQL (Neon) — the organisation-owned backend that replaces the Supabase projects module by module |
| [`platform/supabase/`](platform/supabase/) | Migrations of the platform (identity and licensing) Supabase project |
| [`docs/`](docs/README.md) | The suite plan, ADRs, and the current `web/` references in [`docs/hub/`](docs/hub/) |

## What AORMS-Hub does

Clients and enquiries, projects with phase plans, COA-aware fee proposals, GST invoicing (SAC 9983xx, TDS u/s 194J), reconciliation,
statutory permits, the drawing register and transmittals, site supervision (instructions, inspections, snags, progress reports), team and
HR, the knowledge library, the client, contractor and collaborator portals, and ESTI. Estimation and costing are done in AORMS-Works;
AORMS-Hub stores and shows what AORMS-Works publishes. India profile (INR, FY April–March, lakh/crore format, GST systems):
[docs/hub/INDIA-PROFILE.md](docs/hub/INDIA-PROFILE.md).

## Develop

```bash
cd web && npm ci && npm run dev                      # AORMS-Hub on http://localhost:3000 (needs web/.env, see web/.env.example)
cd web && npm run typecheck && npm run lint && npm test
cd apps/server && npm ci && npm test                 # AORMS Server (PGlite)
```

Nothing is deployed: the suite is in development (2026-12-01). Database changes: a new numbered migration in
`web/supabase/migrations/`, applied to the live project and verified there.

## Licence

AGPL-3.0-or-later, or a commercial licence from Human Centric Works ([LICENSING.md](LICENSING.md), [NOTICE](NOTICE)).
Repository: <https://github.com/HolagundiWorks/AORMS-Hub>.
