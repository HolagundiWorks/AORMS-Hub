# The AORMS suite

Status: **owner decision 2026-12-01; implementation started** ([IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)). Decisions and the
recommendations taken where the owner left a choice open: [DECISIONS.md](DECISIONS.md).

AORMS (Architecture Operations & Resource Management System) is now a **suite** of two products under one sign-in:

| Product | What it does | Surfaces | Source |
|---|---|---|---|
| **AORMS-Hub** | Runs the office: clients, projects, proposals, invoices and receipts, books and tax, team, permits, site records, documents, and the client, contractor and collaborator portals | Web (the AORMS Office Hub at aorms.in, `web/`), Windows desktop (`hub/`, from MynaHub), Android (`android/`) | This repository |
| **AORMS-Works** | Does the project's technical work in one Windows window: drafting, quantity take-off, estimating, bar bending schedules and bills, on one project file (`.acly`) | Windows desktop | `HolagundiWorks/MynaWorks`, folder `AORMS-Works/` (until the repository is renamed, [DECISIONS.md](DECISIONS.md) S7) |

**ESTI** stays the built-in AI agent of the web hub. The earlier suite names are retired as products: MynaHub becomes AORMS-Hub's desktop
app; ACLAYS (MynaCAD and MynaOps in one window) becomes AORMS-Works; MynaCAD, MynaOps and MynaUI live on only as code inside AORMS-Works
(their repositories are archived). "AQC" and "AAD" in this repository's earlier documents name the desktop apps that AORMS-Works replaces.

## How the pieces connect

```
                         one AORMS sign-in (the licence)
          ┌──────────────────────────┼───────────────────────────┐
  AORMS-Hub web (aorms.in)   AORMS-Hub desktop + Android     AORMS-Works (Windows)
  web/  Next.js + Supabase   hub/ WinUI + Rust; android/     MynaWorks: WinUI + Rust drafting engine
          │                          │                           │
          └──────────── AORMS cloud: Supabase `aorms-web` (office data, portals)
                                       `aorms-platform` (identity, Studios, licences)
                                       desktop API  /api/aqc/v1/* (projects, seed, files, versions)
```

- **Identity and licence.** One AORMS account. Each desktop app signs in with it and starts its own session
  ([AORMS-SUITE-SIGNIN.md](../esti/AORMS-SUITE-SIGNIN.md)); the Studio's plan is the licence. Signed out, a desktop app keeps working
  locally (Community).
- **Office data** lives in the AORMS cloud. AORMS-Hub's desktop app keeps its local company file (`.osas`) for offline work and syncs it
  (plan phase H3).
- **Project technical data** lives in the AORMS-Works project file (`.acly`: drawing, take-off, estimate). AORMS-Works pulls the project's
  details from the cloud (title block, parties, levels) and pushes its results back (take-off and estimate versions), using the desktop
  API already built for AQC/AAD.

## Folders of this repository

| Folder | Part | Licence |
|---|---|---|
| `web/`, `backend/`, `frontend/`, `worker/`, `packages/`, `android/` and the rest of the repository | AORMS cloud, web hub, portals, Android | Proprietary ([LICENSE](../../LICENSE)) |
| `hub/` | AORMS-Hub desktop (WinUI 3 app, Rust engine, company file), the company API kept frozen (D3), tools | AGPL-3.0 or commercial ([hub/LICENSE](../../hub/LICENSE), [hub/LICENSING.md](../../hub/LICENSING.md)) |

The licences stay apart: no code is copied between `hub/` and the proprietary folders, and `hub/` reaches the cloud only over its
documented HTTP API ([DECISIONS.md](DECISIONS.md) S6).
