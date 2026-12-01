# Technology registry

Status: **verified** from manifests on 2026-12-01 (`package.json`, `Cargo.toml`, `*.csproj`, `libs.versions.toml`, `pyproject.toml`).
Versions are the declared ranges. "Why" records the reason the technology is used; changing any row needs an ADR (principle 12).

| Repository · part | Languages | Frameworks and runtimes | Data | Rendering / UI | Build | Tests | Why |
|---|---|---|---|---|---|---|---|
| AORMS-Hub `web/` | TypeScript 5.9 | Next.js ^16.3.6, React ^19.2, Node 20 | Supabase Postgres (RLS), Supabase Storage | IBM Carbon `@carbon/react` ^1.115, Sass; `@react-pdf/renderer` | npm, Next build | Vitest 5, ESLint 9 | Server-rendered web app with RLS-enforced multi-tenancy; Carbon for accessible stock components |
| AORMS-Hub `apps/server/` | TypeScript 6 | Fastify ^5.12, Better Auth 1.7.25, Drizzle ^0.45, zod 4, Node 22 | PostgreSQL (Neon), `pg` ^8.23 | — | npm, `tsc`; Neon Functions bundle | Vitest 5 with PGlite 0.5, ESLint 10, Prettier | Organisation-owned backend (ADR-0003) |
| AORMS-Works app | C# (.NET 8), C++17, XAML | WinUI 3, Windows App SDK 1.6, CommunityToolkit 8.2 | SQLite (`Microsoft.Data.Sqlite` 8.0.10, `SQLitePCLRaw` 2.1.11), `.acly` | WinUI; QuestPDF 2025.7.1 (Community licence) | `dotnet`, CMake, Inno Setup, MSIX | xUnit 2.9 | Native Windows performance for drafting and estimating |
| AORMS-Works engine | Rust (edition 2024, 1.90) | — | SQLite (`rusqlite`) | CPU rasteriser; optional Vello CPU | Cargo | `cargo test` (1,547 tests) | Memory-safe, fast geometry and drawing engine |
| AORMS-Mobile | Kotlin 2.0.21 | Jetpack Compose (BOM 2024.10.01), Hilt 2.52, Coroutines | Room 2.6.1 (legacy modules), encrypted credential only for company data | Compose + Carbon colours and IBM Plex; Carbon web components for the local portal | Gradle, AGP 8.7.3 | JUnit, instrumented device checks | Native Android |
| AORMS-UI | JSON (W3C tokens), JavaScript, C#, XAML | Node (no dependencies); WinUI 3 | — | CSS, XAML, Compose outputs | `npm run build`; `dotnet` | `node --test` (14) | One token source for every platform (ADR-0008) |
| AORMS-AI | Python ≥ 3.11 | pydantic 2, PyYAML, jsonschema; optional PyTorch, Transformers, PEFT, TRL, Accelerate | Parquet datasets | — | setuptools | pytest (28 + 5 needing torch) | Training and evaluation of the suite's model |
| Runtimes outside the repositories | — | Ollama (AORMS-Hub ESTI), llama.cpp (AORMS-Works), OLMo 3 7B Instruct (AORMS-AI default), Qwen3 GGUF (AORMS-Works) | — | — | — | — | Local inference (ADR-0009) |
| Hosting | — | Hostinger Managed App Hosting (web), Supabase cloud (2 projects), Neon (AORMS Server demo) | — | — | — | — | Current operations; provider-independent target (DD-3) |
