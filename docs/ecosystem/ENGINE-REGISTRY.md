# Engine registry

Status: names **approved and applied 2026-12-01** (owner answer D-4) · **verified** (what exists). Every engine below was found in source on 2026-12-01; line counts are from `wc`.
Proposed AORMS names follow [BRANDING-STANDARDS](BRANDING-STANDARDS.md): display name `AORMS <Name>`, package id `aorms-<name>` (Rust, npm),
namespace `Aorms.<Name>` (.NET) or `aorms.<name>` (Kotlin, Python). The AORMS-Works names are applied; the AORMS-Hub and other names describe the area and need no rename. Status words: **implemented** (code exists), **experimental**, **planned** (no code),
**deprecated**, **external** (third-party, never rebranded).

## Engines in AORMS-Works (repository `AORMS-Works`)

| Name | Code | Purpose | Language · size | Public interface | Licence | Consumers | Status |
|---|---|---|---|---|---|---|---|
| AORMS Geometry | crate `aorms-geometry` | f64 vectors, curves, arcs, splines, intersections, offsets, snaps | Rust · 3,265 | Rust API | MIT OR Apache-2.0 | all drafting crates | implemented |
| AORMS Drawing | crate `aorms-drawing` | Drawing database: entities, symbol tables, blocks, layouts, copy-on-write store | Rust · 6,016 | Rust API | MIT OR Apache-2.0 | engine, io, render | implemented |
| AORMS CAD | crate `aorms-cad` | Sessions, commands, command line, snaps, selection, undo | Rust · 93,126 | Rust API; commands | MIT OR Apache-2.0 | host | implemented |
| AORMS Render | crate `aorms-render` (+ optional `aorms-render-vello`) | Display lists, linetypes, hatches, text, dimensions, CPU rasteriser; Vello path experimental | Rust · 10,347 + 281 | Rust API | MIT OR Apache-2.0 | host, io | implemented (Vello experimental) |
| AORMS Exchange | crates `aorms-exchange`, `aorms-dxf`, `aorms-dwg` | DXF read/write, SVG/PNG/PDF export; DWG via `acadrust` | Rust · 12,944 + 834 + 580 | Rust API | MIT OR Apache-2.0 (`acadrust` MPL-2.0, external) | engine, host | implemented |
| AORMS Text | crate `aorms-text` | Built-in single-stroke font, TEXT/MTEXT layout | Rust · 2,710 | Rust API | MIT OR Apache-2.0 | render, io | implemented |
| AORMS Colour | crate `aorms-colour` | ACI palette, true colour, ByLayer/ByBlock | Rust · 268 | Rust API | MIT OR Apache-2.0 | doc, render | implemented |
| AORMS Takeoff (drawing side) | crate `aorms-takeoff` | Geometry database in millimetres; rule-based wall classification | Rust · 6,027 | Rust API | MIT OR Apache-2.0 | engine, take-off export | implemented |
| AORMS Graph | crate `aorms-graph` | Parametric graph: typed nodes and ports, units, formulas, incremental evaluation | Rust · 2,720 | Rust API | MIT OR Apache-2.0 | engine | implemented |
| AORMS Project File | crate `aorms-project-file`; C# `Office.Shared` (`OdpFile`, leases, sessions) | The `.acly` SQLite project file: drawing, take-off, estimate, assets, revisions, leases | Rust · 4,327; C# | Rust and C# APIs; file format (`docs/ACLY-PROJECT-FILE.md` in AORMS-Works) | Rust MIT OR Apache-2.0; C# AGPL | host, app | implemented |
| AORMS CAD Host | crate `aorms-cad-host` → `aorms_cad_host.dll` | Windows shell host: canvas, sessions, C ABI for the WinUI app | Rust · 9,974 | C ABI (`aorms_cad_host_*`) | MIT OR Apache-2.0 | AORMS-Works app | implemented (Windows only) |
| AORMS Auditor | crate `aorms-auditor` | Detect-only drawing, command/menu parity and UI-token checks | Rust · 650 | CLI/Rust API | MIT OR Apache-2.0 | CI tooling | implemented |
| AORMS BBS | C++ `app/src/core` (`bbs_engine`) | Bar bending schedules to IS 2502/IS 456: cutting lengths, shapes, `.bbsproj` JSON | C++ · 2,722 | C API (`bbs_c_api.h`) | AGPL-3.0-or-later | AORMS-Works app | implemented (verified: `bbs_tests` 0 failures) |
| AORMS Estimate | C# `Office.Shared` (rate books, estimate, CSV export), app `Services` | Rate books, BOQ, estimate markups, running bills, CSV export | C# · part of 6,314 + app | .NET API | AGPL-3.0-or-later | AORMS-Works app | implemented (verified: 301/312, 11 Windows-only) |
| AORMS Takeoff (import) | C# `AormsWorks.Takeoff` | Imports drawing take-off into the estimate; level mapping; bridge file | C# · 1,265 | .NET API; bridge JSON | AGPL-3.0-or-later | AORMS-Works app | implemented (verified: 110/110) |
| AORMS AI (desktop runtime) | crates `aorms-ai-runtime`, `aorms-ai-tools`; C# `Office.Ai` | Local LLM (llama.cpp, GGUF), allow-listed tool calls, AI host process | Rust · 908 + 2,047; C# · 1,092 | Rust/.NET APIs; loopback HTTP | Rust MIT OR Apache-2.0; C# AGPL | AORMS-Works | implemented |

## Engines in AORMS-Hub (repository `AORMS-Hub`, `web/lib`)

| Name | Code | Purpose | Size (TS lines) | Status |
|---|---|---|---|---|
| AORMS Tax | `lib/tax` | GST systems, place of supply, FY, money in paise | 535 | implemented |
| AORMS Reconcile | `lib/reconcile` | Bank / 26AS / AIS / GSTR matching | 245 | implemented |
| AORMS Pulse | `lib/pulse`, `lib/dashboard` | Practice KPIs and snapshots | 867 + 509 | implemented |
| AORMS AI (web) | `lib/ai`, `lib/rag` | ESTI: Ollama client, providers, tool layer, retrieval | 1,029 + 149 | implemented (read-only Q&A) |
| AORMS Sync (Works ↔ Hub) | `lib/works`, `/api/works/v1`, tables `works_*` (after migration 0113) | Project binding, row sync with leases, versions, files, rate books | 308 + routes | implemented on Supabase |
| Duplicates of AORMS-Works rules | `lib/bbs`, `lib/takeoff`, `lib/scheduling/cpm.ts`, `lib/billing/ra-bill.ts` | TypeScript ports of BBS, take-off, CPM and running-bill rules | 1,465 + 727 + 99 + 135 | implemented; **frozen** (estimation belongs to AORMS-Works); proposed **deprecated** after AORMS-Works publishes these results to the Hub |

## Engines in AORMS Server, AORMS-Mobile, AORMS-AI

| Name | Code | Status |
|---|---|---|
| AORMS Identity | AORMS Server `auth.ts`, `identity.ts`, `organization.ts`, `authz/`, `invitations.ts`, `members.ts` (Better Auth) | implemented; proposed to move to `AORMS-Identity` ([IDENTITY-ARCHITECTURE](IDENTITY-ARCHITECTURE.md)) |
| AORMS Sync (server) | AORMS Server live long-poll, version-checked edits, retry receipts | implemented for projects, tasks, clients, site records |
| AORMS Compute (mobile) | AORMS-Mobile `domain/AormsCalcEngine` (calculator), ledger rules | implemented |
| AORMS AI (training) | AORMS-AI `aorms_ai` package: dataset preparation, LoRA/QLoRA training, evaluation, export, local inference client | implemented; verified 28 passed, 5 skipped (need torch) |

## Names from the brief with no engine today

| Name | Finding |
|---|---|
| AORMS Document | No document-processing engine in the suite. PDF→Markdown is the separate `PDF2MD` repository; PDF export is part of AORMS Exchange (drafting); AORMS-Hub depends on `@react-pdf/renderer` and its document PDFs are queued to a job gateway whose worker no longer runs (`web/lib/jobs/`). **Planned** only if needed. |
| AORMS Search | No search or indexing engine beyond database queries and ESTI retrieval. **Planned** only if needed. |
| AORMS Validation | Validation lives in each contract (zod schemas in AORMS-Hub and AORMS Server, JSON schema in AORMS-AI). No separate engine. |

## External engines (never rebranded)

Carbon Design System, Next.js, React, Supabase, Better Auth, Drizzle, Fastify, PostgreSQL, SQLite, `acadrust` (DWG), llama.cpp, Ollama,
OLMo and Qwen models, QuestPDF, Windows App SDK, Jetpack Compose, Room, Hilt, PyTorch/Transformers. See [TECHNOLOGY-REGISTRY](TECHNOLOGY-REGISTRY.md).
