# AORMS suite: implementation plan

Owner decisions and the recommendations taken: [DECISIONS.md](DECISIONS.md). Each task ends in a check someone can run; "Done" means that
check was run, and the row says where. Work lands on branch `claude/busy-wozniak-0vxchg` (S10).

## Where work can be verified

| Surface | Linux (cloud session) | Windows x64 | Live services |
|---|---|---|---|
| `web/` (Next.js, contracts, routes) | `pnpm` lint, types, vitest | Yes | Supabase migrations are applied to `aorms-web` by the owner, never from a session |
| `hub/` Rust engine, `office-core` | `cargo test` | Yes | — |
| `hub/native` WinUI desktop, installer | No (WinUI/XAML, NSIS) | Yes | — |
| `android/` | Gradle unit tests where the SDK is present | — | Device checks |
| AORMS-Works (MynaWorks) | Engine and .NET logic tests | App, installer | — |

## Phase F: one suite in one place (started 2026-12-01)

| Task | Work | Check | Status |
|---|---|---|---|
| F1 | Copy MynaOps' tag `aorms-bridge-d2` into MynaWorks (O3) | `git ls-remote --tags` of MynaWorks lists it | **Done** 2026-12-01 |
| F2 | Import MynaHub with its history under `hub/` | `git log -- hub` reaches MynaHub's first commit; 583 files | **Done** 2026-12-01 |
| F3 | Suite documents: this plan, [README.md](README.md), [DECISIONS.md](DECISIONS.md); `CLAUDE.md` and `README.md` say what the suite is and lift the web-only rule (S4) | Read | **Done** 2026-12-01 |
| F4 | Desktop sessions for `hub` and `works` (S8): `AQC_APPS` and migration `0113` | `web` vitest for the contract; migration applied by the owner | Contract and migration written; **not applied** |
| F5 | Product names in code: `AORMS_HUB`, `AORMS_WORKS` in the web nomenclature | Types build | **Done** 2026-12-01 (constants only; no page uses them yet) |
| F6 | AORMS-Hub desktop says AORMS-Hub: window titles, logos' names, installer display name, demo company; identifiers that stored data depends on stay (DPAPI entropy, install folder, company file marker) | Windows build; a user-visible string search finds no "MynaHub" in the desktop app | Strings changed 2026-12-01; **Windows build pending** |
| F7 | AORMS-Works in MynaWorks: the `ACLAYS` folder, program, installer and documents renamed | MynaWorks layout check, tests (its own plan) | 2026-12-01, see MynaWorks |
| F8 | Owner actions: archive `MynaCAD`, `MynaOPS`, and `MynaHub` (after F2 is merged); rename the `MynaWorks` repository to `AORMS-Works` (S7) | GitHub shows them archived / renamed | Owner |

## Phase H: one AORMS-Hub

| Task | Work | Check |
|---|---|---|
| H1 | **Feature map**: every MynaHub desktop module (Practice, Documents, Billing, Books, Reports and tax, Office, the company file) against the AORMS cloud tables and pages: present in both, desktop only, web only. For each record type, name its owner (cloud or company file) and its sync direction | Reviewed table in `docs/suite/HUB-FEATURE-MAP.md` |
| H2 | Port what the frozen company API (S3) has and the cloud lacks: role templates and scoped custom roles, project assignments, private attachments with size and hash checks, the live long-poll (or Supabase Realtime) | Supabase migrations with RLS tests; vitest |
| H3 | AORMS-Hub desktop signs in with the AORMS account (the shared `AORMS/Connect` credential, session `hub`) and shows the Studio's cloud projects and clients; signed out it works on the company file as today | Windows: sign in, list, sign out; two apps signed in at once (the unproven case in AORMS-SUITE-SIGNIN.md) |
| H4 | Company file ⇄ cloud sync, record type by record type in H1's order: read first, then edits with versions and conflict handling (the cloud's version columns; the company file's revision) | Round-trip tests per record type; offline edit then sync |
| H5 | Books (journals, ledgers, bank reconciliation, salaries, assets) — desktop-only in MynaHub. Recommendation: keep the books in the company file and send the cloud the totals its reports need, until the owner decides the cloud should hold the ledger | Owner decision, then tests |
| H6 | Android: `android/` named AORMS-Hub; MynaHub Mobile features (site records, tasks, private files) added if its source is found (S5) | Unit tests, device checks |

## Phase W: AORMS-Works joins the suite

| Task | Work | Check |
|---|---|---|
| W1 | Sign-in in AORMS-Works (session `works`, shared credential); signed out it is Community and fully local | Windows: sign in, restart, sign out; AORMS-Hub desktop signed in at the same time |
| W2 | Open an online project: the project list (`GET /projects`) and its seed (`GET /seed/{id}`) make a new `.acly` with the project's details, levels and title block; the binding is shared with any other app (one per AORMS project) | A seeded `.acly` opens with the portal's levels and client |
| W3 | Push results: the take-off as a `cad_bridge` version, the estimate/BOQ/BBS rows as in the AQC contract (`AQC-CLIENT-SPEC.md`), drawings as DXF (`POST /drawings`); nothing becomes client-visible without a staff release | Versions listed on the portal; idempotent repeat |
| W4 | Pull on request: settings and levels changed on the portal reach the `.acly` only through an explicit Pull with a preview; drawn geometry is never overwritten | Pull preview test |

## Phase R: release

| Task | Work | Check |
|---|---|---|
| R1 | Installers `AORMS-Hub-Setup-<v>.exe` and `AORMS-Works-Setup-<v>.exe`, signed; each installs beside the other and beside any old Myna program | Clean install, upgrade from MynaHub 1.x, uninstall |
| R2 | Downloads page and update channel on aorms.in (reverses the removed `/downloads`, S4) | Live page; update check finds a newer build |
| R3 | Public documents and the landing page describe the suite | Review |

## Open questions for the owner

1. S2/S3: is the AORMS cloud the backend of record, with MynaHub's company-owned Neon API frozen? (Taken as yes.)
2. S6: are "Human Centric Works, Hospet" and "Holagundi Consulting Works" the same copyright holder?
3. S5: where is MynaHub Mobile's source?
4. H5: should the cloud hold the accounting ledger, or only totals?
