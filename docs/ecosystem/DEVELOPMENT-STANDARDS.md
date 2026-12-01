# Development standards and repository governance

Status: **Proposed.** Applies to every AORMS repository. Details for code style and tests stay in
[DEVELOPER_GUIDELINES](../05-engineering/DEVELOPER_GUIDELINES.md), [CODING_STANDARDS](../05-engineering/CODING_STANDARDS.md) and
[TESTING_STRATEGY](../05-engineering/TESTING_STRATEGY.md).

| Area | Standard |
|---|---|
| Repository naming | The product name ([BRANDING-STANDARDS](BRANDING-STANDARDS.md)); one responsibility per repository ([REPOSITORY-REGISTRY](REPOSITORY-REGISTRY.md)) |
| Layout | Root: `README.md`, `CLAUDE.md` (agent rules), `AGENTS.md` (points to `CLAUDE.md`), `LICENSE`, `LICENSING.md`, `NOTICE`, `THIRD_PARTY_NOTICES.md`, `docs/`, `.github/workflows/`. Source under the product folder (`web/`, `apps/<service>/`, `app/`, `engine/`, `src/`) |
| Packages and namespaces | `aorms-<name>` / `Aorms.<Name>` / `aorms.<name>` |
| Versioning | Semantic versions per application; APIs version by URL major and a contract file; database changes only by new numbered migrations |
| Dependencies | Lock files committed; a new framework, provider or language needs an ADR; no source dependency between applications |
| Branching | `main` (or `master` in AORMS-UI) protected; short-lived feature branches; merges by pull request after review and green checks |
| Commits | Imperative subject, body says what and why and what was run; one logical change per commit |
| Releases | Tag `<product>-v<semver>`; changelog section per release in the repository's `CHANGELOG.md` (to be added) |
| CI | Each repository runs its build and tests on every push; required checks on the default branch (blocked today by GitHub billing) |
| Security scanning | Dependency audit (`npm audit`, `cargo audit`, `dotnet list package --vulnerable`, Gradle dependency check), secret scanning, no secrets in repositories |
| Licence checks | Generated third-party notices; CI fails on licences outside the allowed list ([LICENSE-COMPLIANCE](LICENSE-COMPLIANCE.md)) |
| Documentation | Ecosystem-wide documents live in AORMS-Hub `docs/ecosystem/`; each repository documents only itself and links here; a change updates the docs in the same pull request |
| Cross-repository compatibility | Contract files are the interface; a breaking change ships a new major version and keeps the old one for two releases |

## AI agent rules — hierarchy

1. **Ecosystem rules**: [AORMS-ARCHITECTURE](AORMS-ARCHITECTURE.md) and the registries in this folder (names, boundaries, design rules).
2. **Repository rules**: each repository's `CLAUDE.md` (and `AGENTS.md`, `GEMINI.md`, `.cursor/rules/`, Copilot instructions where present,
   all pointing to `CLAUDE.md` instead of repeating it); it may narrow the ecosystem rules, never contradict them.
3. **Module rules**: a `CLAUDE.md` or `AGENTS.md` inside a folder (for example `web/AGENTS.md`, which Next.js generates) for that folder only.

A lower level that conflicts with a higher one is fixed in the same change that finds it. User-level memories, credentials and configuration
are never edited by repository work.
