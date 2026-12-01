# Branding and naming standards

Status: **Proposed** (D-4). Extends [BRAND_GUIDELINES](../04-design/BRAND_GUIDELINES.md), which keeps the visual brand.

## Names

| Level | Form | Examples |
|---|---|---|
| Suite | `AORMS Suite` | |
| Applications and foundations (products) | `AORMS-<Name>`, hyphenated, `AORMS` in capitals | AORMS-Hub, AORMS-Works, AORMS-Mobile, AORMS-UI, AORMS-AI, AORMS-Identity, AORMS-Form |
| Backend service | `AORMS Server` | |
| Engines and components | `AORMS <Name>` in text | AORMS Geometry, AORMS Render, AORMS Estimate, AORMS Takeoff, AORMS Graph, AORMS Sync ([ENGINE-REGISTRY](ENGINE-REGISTRY.md)) |
| Repositories | the product name | `AORMS-Identity` |
| Rust crates, npm packages | `aorms-<name>` | `aorms-geometry`, `@aorms/server` |
| .NET namespaces and assemblies | `Aorms.<Name>` | `Aorms.Ui`, `Aorms.Works.Takeoff` |
| Kotlin and Python packages | `aorms.<name>` / `aorms_<name>` | `com.holagundi.aorms.mobile`, `aorms_ai` |
| Database objects | `<area>_<thing>`, no product prefix unless shared | `works_projects` |
| Assistant inside AORMS-Hub | ESTI (Q-13) | |

## Rules

- Only internally developed technology carries an AORMS name. Third-party technology keeps its own name and attribution (Carbon, Next.js,
  Supabase, Better Auth, `acadrust`, llama.cpp, QuestPDF, OLMo, Qwen …) and is never described as AORMS technology.
- A name in the brief's table that has no implementation today is not created to fill the table (ENGINE-REGISTRY § "Names with no engine").
- Earlier names are listed once, in [`docs/LEGACY-NAMES.md`](../LEGACY-NAMES.md), with the compatibility readers that still accept them (D-3).
- User-visible text, documents, packages and namespaces use only current names; a stored identifier changes only with a migration step and a
  compatibility reader when D-3 calls for one.
