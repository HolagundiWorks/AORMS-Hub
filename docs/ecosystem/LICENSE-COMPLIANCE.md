# Licence compliance

Status: **verified** declarations (licence files and manifests read on 2026-12-01). This is about open-source and third-party licences, not the
removed software-licensing platform (ADR-0013). It is not legal advice.

## Suite code

| Repository · part | Licence | Copyright holder (as declared) |
|---|---|---|
| AORMS-Hub (`web/`, `apps/server/`, docs) | AGPL-3.0-or-later or commercial | Human Centric Works, Hospet |
| AORMS-Works app (`app/`) | AGPL-3.0-or-later or commercial | Human Centric Works, Hospet |
| AORMS-Works engine (`engine/`) and its `Aorms.Ui` copy | MIT OR Apache-2.0 (engine); MIT (UI library) | Human Centric Works |
| AORMS-UI | MIT (code); brand marks reserved (`brand/LICENSE.md`) | Human Centric Works |
| AORMS-AI | Apache-2.0 | AORMS-AI contributors |
| AORMS-Mobile | MIT | an individual (D-9) |
| AORMS-Form | Blender is GPL-2.0-or-later; the repository carries a custom text that conflicts (Q-7) | — |

## Third-party obligations to watch

| Item | Licence | Obligation / risk |
|---|---|---|
| `acadrust` (DWG, used unmodified by the engine) | MPL-2.0 | Keep its notices; modifications to its files must be published |
| QuestPDF (AORMS-Works PDF export) | QuestPDF Community licence, set in code | Free only under its revenue threshold; commercial licence needed above it (D-8) |
| LGPL packages in AORMS-Hub's production tree (10, e.g. image codecs via `sharp`/libvips) | LGPL-3.0-or-later | Dynamic linking; keep notices |
| Fonts (IBM Plex, Apfel Grotezk, Mazius Display) | OFL-1.1 | Keep licence files beside the fonts |
| Models (OLMo 3 7B Instruct, Qwen3) | Apache-2.0 | Keep model cards and notices with any shipped weights |
| Training data `markov-ai/cad-environments` | CC BY-NC 4.0 | Not for commercial training; enforced in `aorms_ai.datasets.licence` |

## Reports

- AORMS-Hub: `THIRD_PARTY_NOTICES.md`, generated from the two lock files (regenerate on dependency change).
- AORMS-Works engine: `ATTRIBUTION.md`, `THIRD_PARTY_LICENSES.md`.
- Each repository's CI should fail on a dependency whose licence is not on an allowed list (proposed in [DEVELOPMENT-STANDARDS](DEVELOPMENT-STANDARDS.md)).
