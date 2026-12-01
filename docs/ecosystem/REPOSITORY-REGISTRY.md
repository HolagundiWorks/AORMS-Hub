# Repository registry

Status: `AORMS-Identity` **approved** (D-1), not yet created; the others are verified. Owner of every repository: Human Centric Works
(`HolagundiWorks` on GitHub). Default branch `main` unless stated.

| Repository | Responsibility (and nothing else) | Contains | Licence | Working branch (2026-12-01) |
|---|---|---|---|---|
| `AORMS-Hub` | The web application, AORMS Server (business APIs), the suite plan and the ecosystem registries | `web/`, `apps/server/`, `platform/supabase/`, `docs/` | AGPL-3.0-or-later or commercial | `claude/aorms-suite-ui-tokens` (stacked on `-server-import` and `-master-plan`) |
| `AORMS-Identity` (proposed) | Accounts, organisations, roles, sessions, tokens, application access, security policies | to be moved from `apps/server` ([IDENTITY-ARCHITECTURE](IDENTITY-ARCHITECTURE.md)) | AGPL-3.0-or-later or commercial (proposed) | — |
| `AORMS-Works` | The Windows application and its engines | `app/`, `engine/`, `installer/` at the root | app AGPL + commercial; engine MIT OR Apache-2.0 | `claude/busy-wozniak-0vxchg` |
| `AORMS-Mobile` | The Android application | `app/`, `portal-ui/`, `demo/` | MIT (D-9) | `claude/aorms-mobile-naming` |
| `AORMS-UI` | Design tokens for every platform, the WinUI library, brand art | `design-tokens/`, `Aorms.Ui/`, `brand/`, `tools/` | MIT (code); marks reserved | `claude/aorms-ui-tokens` (default branch `master`) |
| `AORMS-AI` | Model training, evaluation, export, the local inference client contract | `src/aorms_ai/`, `configs/`, `tests/` | Apache-2.0 | `claude/aorms-ai-naming` |
| `AORMS-Form` | 3D/BIM (a Blender 5.2.3 copy) | Blender tree | GPL (licence text to be fixed, Q-7) | — |
| Outside the suite | `TOQ-CAD-KIT`, `PDF2MD`; three earlier product repositories to be archived by the owner ([LEGACY-NAMES](../LEGACY-NAMES.md) § 2) | | | |

## Dependencies between repositories

Allowed direction only: applications depend on foundations (AORMS-UI tokens, AORMS-AI contracts, AORMS-Identity, AORMS Server APIs); no
foundation depends on an application; no two applications depend on each other's source. See [DEPENDENCY-MAP](DEPENDENCY-MAP.md).

## GitHub details (owner to set)

This session cannot change repository settings (GitHub answered "Repository settings writes are not permitted through this proxy"). Set these
under each repository's **About** settings. Three of the current descriptions still carry earlier names, and AORMS-Mobile's description
("No cloud, no server") no longer holds.

| Repository | Description | Topics |
|---|---|---|
| `AORMS-Hub` | AORMS-Hub, the web application of the AORMS Suite (Architecture Operations & Resource Management System) with the ESTI assistant, plus AORMS Server and the suite plan. | aorms, architecture, construction |
| `AORMS-Works` | AORMS-Works: the Windows application of the AORMS Suite for drafting, take-off and estimating, with its Rust drafting engine and the .acly project file. | aorms, architecture, construction |
| `AORMS-UI` | AORMS-UI: the AORMS Suite design system. Design tokens for web, Windows and Android, the WinUI library Aorms.Ui and brand art. Code MIT; marks reserved. | aorms, design-system, design-tokens |
| `AORMS-Mobile` | AORMS-Mobile: the Android application of the AORMS Suite for projects, site records, snags and the measurement book, connected to AORMS Server. | aorms, android, kotlin, jetpack-compose, architecture, construction |
| `AORMS-AI` | AORMS-AI: the model layer of the AORMS Suite. Dataset preparation, LoRA training, evaluation and export of open models for local inference. | aorms, machine-learning, llm |
