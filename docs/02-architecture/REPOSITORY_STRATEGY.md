# Repository strategy

Status: **Proposed — nothing is merged, renamed, deleted or moved until approved** · Decision: [ADR-0006](../08-decisions/ADR-0006-repository-strategy.md)

## Options compared

| Criterion | Monorepo (everything in one) | Independent repositories (one per app) | **Hybrid (recommended)** |
|---|---|---|---|
| Shared contracts and tokens | Easiest | Drift unless published | One source in `aorms`, published as versioned packages |
| Toolchains | Node, Rust, .NET, C++, Gradle, Python in one CI | One per repo | Web/server toolchain together; native platforms apart |
| Build time for a web change | Slow unless carefully filtered | Fast | Fast |
| Release cycles | Coupled | Independent | Web continuous; desktop and mobile versioned |
| Licences | Mixed in one tree | Clean per repo | Clean per repo (ADR-0012) |
| Cross-cutting change (an API field) | One PR | Several PRs | Contract PR in `aorms`, then client PRs pinning the new version |
| History | Imports needed | Kept | Kept (renames only) |

## Recommended layout

| Repository | From | Holds |
|---|---|---|
| `aorms` | AORMS (this repository) | AORMS Server, AORMS-Hub web, contracts, design tokens, suite docs |
| `aorms-works` | MynaWorks (rename on GitHub) | AORMS-Works; the WinUI implementation of AORMS-UI; engine crates |
| `aorms-mobile` | ArchiMan (rename) | AORMS-Mobile |
| `aorms-ai` | osas-ai (rename) | Model training, evaluation, export; the tool-call contract tests |
| Archived | MynaCAD, MynaOPS, MynaUI, MynaHub (after its code is moved into `aorms`), AORMS `android/` (after merge into Mobile) | Read-only history |

### `aorms` (proposed; `web/` keeps its path until the deploy moves with it, ADR-0006 amendment)

```
aorms/
├── apps/
│   ├── server/          AORMS Server (from MynaHub apps/api)
│   ├── hub-web/         AORMS-Hub web (from AORMS web/)
│   └── setup/           provisioning CLI (from MynaHub cloud/)
├── packages/
│   ├── contracts/       zod schemas of the /v1 API; generated clients for TS, Kotlin, C#
│   ├── ui-tokens/       AORMS-UI token source (DTCG JSON) and generators (CSS, XAML, Compose)
│   └── ai-tools/        tool schemas shared by AORMS-AI hosts
├── legacy/
│   └── hub-desktop/     MynaHub desktop + Rust office-core, frozen until ADR-0011 retires it
├── docs/                this plan
└── deploy/              container images, compose files
```

### `aorms-works` (from MynaWorks; the `ACLAYS/` folder becomes the root)

```
aorms-works/
├── engine/      Rust crates (drafting engine, project file, C ABI host)
├── app/         WinUI app, Office.Shared, AQC.CadImport, native BBS engine, tests
├── ui/          AORMS-UI WinUI package (from O.Ui), consuming generated tokens
├── installer/
└── docs/
```

## Package naming and boundaries

| Kind | Convention | Example |
|---|---|---|
| npm | `@aorms/<name>` | `@aorms/contracts`, `@aorms/ui-tokens` |
| Rust crates | `aorms-<name>` (renamed from `aad-*` only when touched; ADR-0010) | `aorms-engine` |
| .NET | `Aorms.<Area>` | `Aorms.Works.Shared` |
| Android | `in.aorms.<app>` (proposed; changing the application ID creates a new install, so it is decided in Phase 6) | `in.aorms.mobile` |

Dependency rules: applications depend on `contracts` and `ui-tokens` by published version, never by relative path into another
repository (the same rule MynaWorks enforces with `tools/check-layout.sh`). Server modules do not import UI; engines do not import UI.

## Versioning

Semantic versioning per repository. The API is versioned in the path (`/v1`) with additive changes only within a major version; contracts
carry a date tag as AORMS does today (`2026-10-aqc-1`). Desktop and mobile apps check the server's supported contract range at sign-in.
