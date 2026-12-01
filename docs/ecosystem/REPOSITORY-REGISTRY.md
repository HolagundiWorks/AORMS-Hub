# Repository registry

Status: **Proposed** for `AORMS-Identity` (does not exist yet); the others are verified. Owner of every repository: Human Centric Works
(`HolagundiWorks` on GitHub). Default branch `main` unless stated.

| Repository | Responsibility (and nothing else) | Contains | Licence | Working branch (2026-12-01) |
|---|---|---|---|---|
| `AORMS-Hub` | The web application, AORMS Server (business APIs), the suite plan and the ecosystem registries | `web/`, `apps/server/`, `platform/supabase/`, `docs/` | AGPL-3.0-or-later or commercial | `claude/aorms-suite-ui-tokens` (stacked on `-server-import` and `-master-plan`) |
| `AORMS-Identity` (proposed) | Accounts, organisations, roles, sessions, tokens, application access, security policies | to be moved from `apps/server` ([IDENTITY-ARCHITECTURE](IDENTITY-ARCHITECTURE.md)) | AGPL-3.0-or-later or commercial (proposed) | — |
| `AORMS-Works` | The Windows application and its engines | `AORMS-Works/` (app, engine, installer); archived `MynaCAD/`, `MynaOPS/`, `MynaUI/` folders still present on the branch | app AGPL + commercial; engine MIT OR Apache-2.0 | `claude/busy-wozniak-0vxchg` |
| `AORMS-Mobile` | The Android application | `app/`, `portal-ui/`, `demo/` | MIT (D-9) | `claude/aorms-mobile-naming` |
| `AORMS-UI` | Design tokens for every platform, the WinUI library, brand art | `design-tokens/`, `Aorms.Ui/`, `brand/`, `tools/` | MIT (code); marks reserved | `claude/aorms-ui-tokens` (default branch `master`) |
| `AORMS-AI` | Model training, evaluation, export, the local inference client contract | `src/aorms_ai/`, `configs/`, `tests/` | Apache-2.0 | `claude/aorms-ai-naming` |
| `AORMS-Form` | 3D/BIM (a Blender 5.2.3 copy) | Blender tree | GPL (licence text to be fixed, Q-7) | — |
| Outside the suite | `TOQ-CAD-KIT`, `PDF2MD`; MynaHub, MynaCAD, MynaOPS to be archived by the owner | | | |

## Dependencies between repositories

Allowed direction only: applications depend on foundations (AORMS-UI tokens, AORMS-AI contracts, AORMS-Identity, AORMS Server APIs); no
foundation depends on an application; no two applications depend on each other's source. See [DEPENDENCY-MAP](DEPENDENCY-MAP.md).
