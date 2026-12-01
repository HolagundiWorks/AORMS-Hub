# Legacy names

The one place where the earlier names of AORMS Suite products, repositories, files and identifiers are kept (owner instruction,
2026-12-01). No other document or code uses them, except the database migrations already applied to live projects and the compatibility
readers listed in § 5. Current names: [ecosystem/BRANDING-STANDARDS.md](ecosystem/BRANDING-STANDARDS.md).

## 1. Products

| Earlier name(s) | Current name |
|---|---|
| Myna suite; O-Studio suite; OSAS ("Open Source Architecture Suit"); Kivo | AORMS Suite |
| AORMS Office Hub; Office Hub (web) | AORMS-Hub |
| MynaHub (Windows desktop, O-Studio, Adms) | retired desktop hub (successor AORMS-Hub) |
| MynaHub company API; Myna API | AORMS Server |
| MynaCAD (AAD, AADT, O-Draft, ODraft, Tren) | AORMS-Works (drafting) |
| MynaOps (AQC, AQC-Core, AQCCore, O-CoreOp, BOQCore, Metra, Falcon) | AORMS-Works (take-off, estimating, billing) |
| ACLAYS (combined app, 30 Nov – 1 Dec 2026) | AORMS-Works |
| MynaHub Mobile; Myno Mobile; ArchiMan | AORMS-Mobile |
| MynaUI; O-UI; O.Ui; HCW.ui / Hcw.Ui | AORMS-UI (library `Aorms.Ui`) |
| Myna AI; osas-ai; `myna_ai` | AORMS-AI (`aorms_ai`) |
| Myna3D; MynaMod; Finch; O-Form | AORMS-Form |
| AStudio, AConsulting, AProc, ADraft, ShilpiDB, AORMS Connect, EOMS | retired, no successor |

## 2. Repositories (renamed by the owner, 2026-12-01)

| Earlier | Current |
|---|---|
| `HolagundiWorks/AORMS` | `AORMS-Hub` |
| `HolagundiWorks/MynaWorks` | `AORMS-Works` |
| `HolagundiWorks/MynaUI` | `AORMS-UI` |
| `HolagundiWorks/ArchiMan` | `AORMS-Mobile` |
| `HolagundiWorks/osas-ai` | `AORMS-AI` |
| `HolagundiWorks/o-form` | `AORMS-Form` |
| `HolagundiWorks/hcwCAD-KIT` | `TOQ-CAD-KIT` (outside the suite) |
| `HolagundiWorks/hcw-markdown-tool` | `PDF2MD` (outside the suite) |
| `HolagundiWorks/MynaHub`, `MynaCAD`, `MynaOPS` | to be archived by the owner |

## 3. Files and formats

| Earlier | Current |
|---|---|
| `.osp` project file | `.acly` |
| `.osas` company file (marker `AOSENC1`) | retired with the desktop hub; importer planned |
| `.aqcdb`, `.aqcbridge`, bridge format `hcw-aqc-bridge` | `.worksdb`, `.worksbridge`, `aorms-works-bridge` (in the paused AORMS-Works rename) |
| `.archimansecure`, `archiman-backup`, `archiman-company` | `.aormssecure`, `aorms-backup`, `aorms-company` (in the paused AORMS-Mobile rename) |

## 4. Identifiers and stored values

| Earlier | Current | State |
|---|---|---|
| AORMS-Hub tables `aqc_*`, column `aqc_project_id`, functions `aqc_*`, bucket `aqc`, route `/api/aqc/v1`, header `x-aqc-session` | `works_*`, `works_project_id`, `works_*`, `works`, `/api/works/v1`, `x-works-session` | Code done; migration `0113_works_rename.sql` not yet applied to `aorms-web`; old files moved by `web/scripts/move-works-files.mjs aqc --apply` |
| AORMS Server role `myna_runtime`, variables `MYNA_*`, bucket `mynahub-attachments` | `aorms_runtime`, `AORMS_*`, `aorms-attachments` | Code done. Existing database: `ALTER ROLE myna_runtime RENAME TO aorms_runtime;` and rename the variables in the host |
| Wire value `service: "myna-api"` | `product: "aorms-server"` | Both sent for one release (§ 5) |
| Android application ID `com.holagundi.archiman` | kept (D-3) | Kotlin package renamed to `com.holagundi.aorms.mobile`; the application ID stays for store continuity |
| AORMS-Works crates `aad-*`, C ABI `aad_host_*`, `aad_host.dll`; .NET `BBSApp`, `AQC.CadImport`; app ids `mynaops`, `mynacad` in `.acly` leases; header variables `AADTEXTS/M/L`; block prefix `AADOPEN-`; settings folders `O-CoreOp`, `BOQCore`, `O-Studio`, `OSAS` | `aorms-*`, `aorms_host_*`, `aorms_host.dll`, `AormsWorks`, `AormsWorks.Takeoff`, `works`, `works-cad`, `AORMSTEXT*`, `AORMSOPEN-`, `AORMS-Works` | Paused (local stash), D-3 and D-4 |
| Accent palette names Ember, Midnight, Grove, Dusk | Orange, Mirage, Sea, Sand (accent files) | Done in AORMS-UI |

## 5. Compatibility readers

The only code that still carries earlier values (owner answer D-3, 2026-12-01):

| Where | What it keeps | Until |
|---|---|---|
| AORMS Server `apps/server/src/compat.ts` | Answers `service: "myna-api"` next to `product: "aorms-server"` on `/health` and `/v1/mobile/connection` | the minimum supported AORMS-Mobile build reads `product` |
| AORMS-Mobile | Application ID `com.holagundi.archiman` (store continuity); reads the earlier database, settings and keystore names once and moves them | permanent for the application ID; one release for the rest |
| AORMS-Works | Opens `.osp` project files (imported to `.acly`); copies the earlier settings folders once; reads earlier app ids, block prefix and header variables in existing project files and drawings | permanent for reading old files |
