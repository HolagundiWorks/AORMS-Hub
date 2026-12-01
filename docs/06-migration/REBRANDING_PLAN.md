# Rebranding plan

Status: **In progress (approved 2026-12-01; see [PROGRESS](../07-roadmap/PROGRESS.md))** · Decision: [ADR-0010](../08-decisions/ADR-0010-naming-and-file-types.md)

## Mapping

| Existing | New | Action |
|---|---|---|
| Myna Suite (also O-Studio, OSAS, Kivo) | AORMS Suite | Consolidate and rebrand |
| MynaHub (O-Studio, Adms) | AORMS-Hub | Rebrand and expand (web); desktop retired after parity |
| AORMS Office Hub (web) | AORMS-Hub | Renamed in user text 2026-12-01 |
| MynaCAD (AAD, O-Draft, ODraft) | AORMS-Works | Merge |
| MynaOps (AQC, AQC-Core, O-CoreOp, Falcon) | AORMS-Works | Merge |
| ACLAYS (combined app on the MynaWorks branch) | AORMS-Works | Renamed 2026-12-01 |
| MynaHub Mobile ("Myno Mobile", repository ArchiMan) | AORMS-Mobile | Rebrand and integrate |
| MynaUI (O.Ui, HCW.ui) | AORMS-UI | Rebrand and standardise |
| Myna AI (repository osas-ai), ESTI's runtime, Office.Ai | AORMS-AI | Rebrand and consolidate |
| MynaHub company API | AORMS Server | Rename and extend |

## Order and scope

Rename **user-visible** text first, identifiers later, stored identifiers last and only with a migration:

| Layer | Examples | When | Rule |
|---|---|---|---|
| User text | Window titles, menus, About, installers' display names, store listings, docs, websites | Phase 2 (after approval) | Do it all at once per app; no mixed names in one release |
| Code identifiers | Namespaces, crate names, package names, repository names | When the code is touched in Phases 3–7 | Rename with the move, not separately |
| Stored identifiers | Install folders and registry keys, `%LOCALAPPDATA%` folders, DPAPI entropy, file markers (`AOSENC1`), mutex and pipe names, Android application ID | Only with an explicit migration and an upgrade test | Otherwise keep the old value forever |

## Per product checklist

- **AORMS-Works (done 2026-12-01, ACLAYS never shipped):** `ACLAYS` strings → AORMS-Works (title, branding constants, installer, MSIX identity, app-data folder with a copy from the
  MynaOps folder on first start, pipe and AI host names, docs); `.acly` kept (Q-8).
- **AORMS-Hub web:** product constants (`web/lib/marketing-content.ts`), landing and SEO copy, emails, PDF footers; ESTI name per Q-13.
- **AORMS-Mobile:** app name, launcher icon, store listing; application ID change decided in Phase 6.
- **AORMS-UI:** package and namespace names (`O.Ui` → `Aorms.Ui`) with the token generator.
- **AORMS-AI:** repository and package (`myna_ai` → `aorms_ai`), model card names.
- **Repositories:** GitHub renames per ADR-0006 — **done by the owner 2026-12-01** ([docs/README.md](../README.md) § Repository names); GitHub
  redirects old URLs; remotes and CI are updated as each repository is touched.
- **MynaHub desktop (`legacy/hub-desktop`):** not renamed. It is frozen and retired after parity (ADR-0011), and its catalogue names programs
  installed under their old names; see its README.
