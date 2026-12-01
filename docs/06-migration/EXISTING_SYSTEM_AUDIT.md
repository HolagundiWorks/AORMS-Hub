# Existing system audit (Phase 0)

Status: **audit as read on 2026-12-01.** Sources: every repository the owner's GitHub account lists, read from their default branches
(shallow clones), plus the two working branches named in [../README.md](../README.md). "Implemented" below means the code exists; tests that
were **run** during this audit are named; everything else is reported from the repositories' own documents and is marked so.

## 1. Repositories and their place in the ecosystem

| Repository | What it is (from its code) | Last commit | Stack | Licence (as declared) | In AORMS Suite? |
|---|---|---|---|---|---|
| `AORMS-Hub` (read as `AORMS`) | AORMS web office hub and portals (`web/`), dormant older stack (`backend/`, `frontend/`), Python `worker/`, its own Android app (`android/`) | 2026-10-11 | Next.js 16 + IBM Carbon + Supabase (Postgres, Auth, Storage); Kotlin | Proprietary, "Holagundi Consulting Works" | **Yes** → AORMS-Hub |
| `MynaHub` | Office desktop app for Windows (WinUI 3 over a Rust engine, `.osas` company file), company API (`apps/api`), Neon setup tools (`cloud/`), governed AI tool server (`office-agent`) | 2026-11-17 | C#/WinUI 3, Rust, TypeScript (Fastify 5, Drizzle, Better Auth 1.7, `pg`) on PostgreSQL/Neon | AGPL-3.0 or commercial, "Human Centric Works" | **Yes** → AORMS-Hub |
| `AORMS-Mobile` (read as `ArchiMan`) | **MynaHub Mobile** ("Myno Mobile"), native Android, live company API plus older local modules | 2026-11-17 | Kotlin, Jetpack Compose, Material 3 with Carbon colours/Plex, Hilt, Room (schema 32) | MIT, "Viswabhiram Holagundi" | **Yes** → AORMS-Mobile |
| `AORMS-Works` (read as `MynaWorks`) | Monorepo with MynaCAD, MynaOps, MynaUI imported with history; branch `claude/busy-wozniak-0vxchg` adds the combined app (then `ACLAYS/`, now `AORMS-Works/`) | 2026-12-01 (branch) | Rust (17 engine crates), C#/WinUI 3, C++ (`bbs_engine`), SQLite | Per folder: MIT OR Apache-2.0 (MynaCAD), AGPL-3.0 or commercial (MynaOps, AORMS-Works), MIT (MynaUI) | **Yes** → AORMS-Works, AORMS-UI |
| `MynaCAD`, `MynaOPS` | Original repositories, fully contained in AORMS-Works (checked 2026-12-01: `main` heads and the one tag) | 2026-11-17 | as above | as above | Archived by the owner |
| `AORMS-UI` (read as `MynaUI`) | WinUI 3 library `O.Ui`: palettes, accents per app, text styles, navigation, marks | 2026-11-11 | C#/XAML | MIT, "Human Centric Works" | **Yes** → AORMS-UI |
| `AORMS-AI` (read as `osas-ai`) | **Myna AI**: training, evaluation, compression and export pipeline to fine-tune OLMo 3 7B Instruct for tool calls | 2026-11-11 | Python (Transformers ≥ 4.57.1, PEFT/LoRA, bitsandbytes), llama.cpp GGUF export | Apache-2.0 | **Yes** → AORMS-AI |
| `AORMS-Form` (read as `o-form`) | **Myna3D**: a full copy of Blender 5.2.3 LTS (20,120 files) | 2026-11-11 | C/C++/Python (Blender) | Custom "O-Form open-source license" text; Blender is GPL-2.0-or-later — **conflict to investigate** | Investigate (not in the brief's product list); **in the suite by the owner's rename, 2026-12-01** (Q-7) |
| `TOQ-CAD-KIT` (read as `hcwCAD-KIT`) | Plugin for AutoCAD, BricsCAD, ZWCAD: layers, permission sheets, labels, take-off, area fields | 2026-10-11 | .NET plugin | MIT, "Holgundi Consulting Works" | Investigate (MynaOps' docs call it dropped) |
| `ARCHICAL` (private) | Offline Android architect's calculator (feet-inches, area, volume, metric/imperial) | 2026-10-19 | Kotlin/Compose | — | Investigate: candidate AORMS-Mobile tool |
| `AayadiCalculator` (private) | Offline Android Āyādi house-size calculator (Shodashavarga table); needs a `DesignSystem` repository that is not accessible | 2026-11-20 | Kotlin/Compose | — | Investigate: candidate AORMS-Mobile tool |
| `HCW-ERP` | Empty Android project skeleton (one commit) | 2026-09-14 | Gradle | — | No (deprecate) |
| `PaperDesk`, `LEOS-…`, `Benne`, `Dvija`, `MadhvaNidhi`, `Panchanga-API-Engine`, `Sarala-Kannada`, `MIXTape-Launcher`, `PDF2MD` | Device launcher, school OS, language and devotional apps, a panchanga engine, a PDF-to-Markdown tool | various | various | various | **No** — unrelated; not consolidated. (`PDF2MD`'s PDF analysis is noted only as prior art for AORMS-AI document understanding) |

## 2. Components and their classification

Classification vocabulary from the brief: Retain · Rename · Merge · Refactor · Replace · Deprecate · Requires further investigation.

### AORMS-Hub candidates

| Component | Implemented (read) | Classification | Reason |
|---|---|---|---|
| AORMS `web/` office hub: ~45 page areas (`app/(app)/*`: projects, clients, proposals, invoices, accounts, contracts, tenders, drawings, transmittals, site instructions, snags, tasks, teams, payslips, reconcile, reports, knowledge bank, AQC estimates…) and portals `(portal)`, `(contractor-portal)`, `(collab-portal)`, `(platform)` | Yes; 123 tables across 114 Supabase migrations; **web vitest 168/168 run 2026-12-01** | **Retain** UI and domain; **Refactor** data layer (ADR-0003) | Richest office feature set; portals already built; data layer is bound to Supabase |
| AORMS Supabase projects `aorms-web` (office data, RLS by `firm_id`) and `aorms-platform` (identity, Studios, licences) | Yes (live per AORMS docs; not inspected live) | **Requires further investigation** → proposed Replace by AORMS Server (ADR-0003) | Hosted multi-tenant SaaS conflicts with the organisation-owned principle; production data and tenants unknown (Q-2) |
| AORMS desktop API `/api/aqc/v1/*` (sessions per app, project seed, rows, versions, files, `cad_bridge`) | Yes (contract + tests) | **Retain** as contract, **Refactor** onto AORMS Server | The only built bridge between the web hub and the desktop apps |
| AORMS `backend/` (Fastify + tRPC + Drizzle) and `frontend/` (React + MUI/Carbon SPA) | Code present; `backend` does not run (its DB dependencies were removed 2026-09-05, per AORMS `CLAUDE.md`) | **Deprecate** | Superseded by `web/`; keep in history only |
| AORMS `worker/` (Python: drawings, PDF, reconciliation) | Code present; not run in this audit | **Requires further investigation** | Unclear which `web/` features still call it |
| MynaHub company API `apps/api` (Fastify 5, Drizzle 0.45, Better Auth 1.7.25, `pg`; schemas `auth`, `core`, `studio`, `access`, `audit`; 16 migrations; routes: clients, projects lifecycle, tasks, task actions, site records, attachments, authorization, live projects) | Yes; 191 API tests reported by MynaHub (not run here) | **Retain** and **Refactor** into AORMS Server (ADR-0003) | Organisation-owned (BYON), self-managed auth with MFA, RBAC with scoped roles, already serves Mobile |
| MynaHub `cloud/` and root `package.json`/`neon.ts` (the earlier desktop cloud connector: verify and auth-smoke scripts). The organisation-owned setup (`setup`, `bootstrap` commands) is part of `apps/api` | Yes | **Deprecate** with the desktop app (ADR-0011) | Corrected 2026-12-01 during the import: the provisioning tooling lives in the API, not in `cloud/` |
| MynaHub Windows desktop (`native/Adms.Desktop`, Rust `src-tauri` engine, `office-core`, `.osas` company file): practice, documents, invoices and receipts, bank reconciliation, books (journals, ledgers, salaries, assets), tax (TDS/26AS, GST), letters and templates, PDF/DOCX output | Yes; not built in this audit (Windows) | **Requires further investigation** → proposed **Deprecate after parity** (ADR-0011) | The brief defines AORMS-Hub as web; the accounting engine and Indian tax rules are the most valuable parts to port |
| MynaHub `office-agent` (governed read-only tools + MCP server over office records) | Yes | **Merge** into AORMS-AI tool layer | Same pattern as MynaCAD's agent crate |
| AORMS `android/` (`com.aorms.mobile`, Supabase; today, projects, tasks, approvals, documents, site reports, leads; 28 Kotlin files, v1.0) | Yes | **Merge** into AORMS-Mobile, then **Deprecate** | Two Android apps for the same office; AORMS-Mobile is far larger |

### AORMS-Works candidates

| Component | Implemented | Classification | Reason |
|---|---|---|---|
| AORMS-Works `AORMS-Works/` (branch): one WinUI window with the Drafting page (embedded `aad_host.dll`), take-off, estimate, BBS, bills; own engine copy; `.acly` project file; installer | Yes on the branch; **Linux tests run 2026-11-30/12-01** (engine 1,543 pass; .NET 301 + 11 Windows-only, 17/17, 110/110); **never built on Windows** | **Rename** → AORMS-Works | Already the integrated workspace the brief asks for |
| MynaCAD engine crates (geometry, document, DXF/DWG, render, project file `aad-odp`, take-off, C ABI host) | Yes | **Retain** (inside AORMS-Works) | Command-based drafting, never-crash rules, clean-room assets |
| MynaCAD WinUI shell, egui UI, `aad-cli`, MCP server, `xtask` | Yes | **Merge** what AORMS-Works needs (CLI, MCP into AORMS-AI); **Deprecate** the standalone shells | One CAD product |
| MynaOps app (`BBSApp`), `Office.Shared` (project file, saves, leases), `AQC.CadImport`, native `bbs_engine` (C++) | Yes | **Retain** (inside AORMS-Works) | Spreadsheet-like estimation, BBS maths |
| `.acly` project file (SQLite, shared contract) | Yes | **Retain** | Offline-first technical file |

### AORMS-Mobile, AORMS-UI, AORMS-AI candidates

| Component | Implemented | Classification | Reason |
|---|---|---|---|
| AORMS-Mobile (MynaHub Mobile 1.2.0): dashboard, projects, project workspace (brief, Kanban tasks, documents/drawings/letters, site visits and issues, coordination, measurements/measurement book, fees, levels), live company sync with MFA, local Wi-Fi portal | Yes; 210 unit tests reported (not run here) | **Rename** → AORMS-Mobile; **Refactor** remaining local modules onto AORMS Server | The brief names it the mobile base |
| ARCHICAL, AayadiCalculator | Yes (small) | **Requires further investigation** | Possible tools inside AORMS-Mobile |
| MynaUI `O.Ui` (WinUI): neutral palettes, four accents, text styles, high contrast, navigation, marks, fonts Apfel Grotezk and Mazius Display | Yes | **Rename** → AORMS-UI (WinUI package); **Refactor** to generated tokens | Desktop implementation of the design system |
| AORMS web design (IBM Carbon, HCW-UI-Kit tokens `src/tokens.ts`, Radiant Orange `#FF4F18`, Urbanist) | Yes | **Merge** into AORMS-UI token source | Web implementation |
| MynaHub Mobile design (Material 3 + Carbon colours + IBM Plex) | Yes | **Merge** into AORMS-UI token source | Mobile implementation |
| AORMS-AI (Myna AI training pipeline; smoke run only, `olmo_7b_trained: false` per its README) | Yes | **Rename** → AORMS-AI (training) | Model work for Works |
| MynaOps `Office.Ai` (local OLMo 3 7B via `llama-server` on 127.0.0.1:8742, shared with MynaCAD) | Yes | **Refactor** into the AORMS-AI local runtime | One local model host |
| MynaCAD `llm` (Qwen3-1.7B in-process via llama.cpp) and `agent` (strict tool-call validation, confirmation, audit) | Yes; the bundled assistant was disconnected in favour of external MCP agents (AORMS-Works 2026-11-28) | **Merge** the `agent` pattern into AORMS-AI; **Requires further investigation** for the in-process model | Two local models in one product is not wanted |
| AORMS `web/lib/ai` (ESTI: Ollama provider, default `llama3.2`, agent loop, tools, RAG, phraser) | Yes | **Merge** into AORMS-AI service | Hub's lightweight AI |

## 3. Cross-cutting findings

| Area | Finding |
|---|---|
| Duplication | Two office backends (Supabase `aorms-web`; MynaHub API on Neon), two identity systems (Supabase Auth; Better Auth) plus the `.osas` file's own users, two Android apps, three design implementations (Carbon web, O.Ui WinUI, Compose), four AI runtimes (Ollama/llama3.2, OLMo 3 7B llama-server, Qwen3-1.7B in-process, training pipeline) |
| Gaps | No shared identity between Hub and Works today; AORMS-Works has no sign-in; no shared token source for the three UI stacks; no notifications service; no end-to-end test across apps; CI for AORMS-Works does not start (GitHub billing, confirmed 2026-12-01) |
| Licensing | Five licence regimes (proprietary, AGPL+commercial, MIT, Apache-2.0, GPL via Blender) and three spellings of the owner ("Human Centric Works", "Holagundi Consulting Works", "Holgundi Consulting Works") plus one personal copyright (AORMS-Mobile) — Q-1, Q-3 |
| Philosophy conflict | AORMS `CLAUDE.md` mandates web-only hosted SaaS on one shared Supabase project; MynaHub mandates bring-your-own-Neon and organisation-owned data; the brief requires the latter (principle 5) — resolved in ADR-0003, pending approval |
| Technical debt (named by the repositories themselves) | AORMS: many "stale-doc corrections", dormant `backend/`, a stale root `pnpm-lock.yaml` for `web/` (install with the lockfile fails; found in this audit). MynaHub: metadata RLS hardening, desktop API integration and public deployment pending. AORMS-Works: Windows build and manual checks pending; 16 Windows-only tests unrun |
