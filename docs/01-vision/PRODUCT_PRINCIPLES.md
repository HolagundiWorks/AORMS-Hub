# Product principles

Status: **Proposed** · Part of the [AORMS Suite master plan](../README.md)

The fourteen engineering principles of the brief, with what each means in practice for this suite and where the plan applies it.

| # | Principle | In practice | Applied in |
|---|---|---|---|
| 1 | Single source of truth for shared business data | Each entity has one owner: Hub/Server for organisation and project management data; Works' file for technical production data | [DATA_ARCHITECTURE](../02-architecture/DATA_ARCHITECTURE.md), ADR-0002 |
| 2 | Clear separation of application responsibilities | Hub manages, Works produces, Mobile connects the site; foundations own no business data | [PRODUCT_ECOSYSTEM](PRODUCT_ECOSYSTEM.md) |
| 3 | Shared infrastructure without unnecessary coupling | One server and contract; apps couple only through the published API and versioned file formats | [API_ARCHITECTURE](../02-architecture/API_ARCHITECTURE.md) |
| 4 | Offline-first technical production | AORMS-Works works fully without a network; sync is explicit | ADR-0007 |
| 5 | Organisation-owned infrastructure and data | Any PostgreSQL (Neon by default), self-managed auth, own storage; export at any time | ADR-0003 |
| 6 | Consistent design language | One token source, shared specifications | ADR-0008 |
| 7 | Modular, maintainable, testable | Engines and rules are libraries with tests; UIs are thin | [CODING_STANDARDS](../05-engineering/CODING_STANDARDS.md) |
| 8 | Backward compatibility | Old files open (older project files import into `.acly`; a desktop hub company-file importer is planned); stored identifiers kept | ADR-0010 |
| 9 | No unnecessary duplication | One backend, one identity, one Android app, one model runtime contract | [LEGACY-NAMES](../LEGACY-NAMES.md) |
| 10 | Security and privacy by design | Permission checks server-side and in RLS; AI only through permissioned tools; audit logs | [SECURITY_ARCHITECTURE](../02-architecture/SECURITY_ARCHITECTURE.md) |
| 11 | Documentation-driven development | Contract and design first, then code, then docs updated with what was run | [DEVELOPER_GUIDELINES](../05-engineering/DEVELOPER_GUIDELINES.md) |
| 12 | Preservation of existing working features | Nothing retired before parity is shown; feature inventory is the checklist | [FEATURE_INVENTORY](../06-migration/FEATURE_INVENTORY.md) |
| 13 | Platform-appropriate experiences | Native components on each platform; mobile workflows designed for the site | [PLATFORM_GUIDELINES](../04-design/PLATFORM_GUIDELINES.md) |
| 14 | Avoid unnecessary complexity | Reuse what exists (Fastify, Drizzle, Better Auth, PostgreSQL, llama.cpp/Ollama, Carbon); no new framework without an ADR | all ADRs |

Three product rules carried over from the existing repositories because they are already proven there:

- **The engine computes; the AI proposes; a person approves.** (AORMS-Works `agent`, the desktop hub `office-agent`, AORMS AORMS-Works plan D1.)
- **A drawing is never edited in place by an import, and never overwritten by a sync.** (AORMS-Works `NATIVE-OPEN.md`, AORMS suite sign-in.)
- **Nothing becomes client-visible without a staff release.** (AORMS AORMS-Works plan D10.)
