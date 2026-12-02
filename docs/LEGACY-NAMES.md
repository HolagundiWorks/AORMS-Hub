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
| `HolagundiWorks/MynaHub`, `MynaCAD`, `MynaOPS` | deleted by the owner on 2026-12-01; their full history is in AORMS-Hub `main` and AORMS-Works `main` |

## 3. Files and formats

| Earlier | Current |
|---|---|
| `.osp` project file | `.acly` (`.osp` still imported, § 5) |
| Project `meta.format` `osp`, `osas-project`; active-project pointer `osas-active-project`; project-info key `osp_path` | `acly`; `studio-active-project`; `acly_path` (earlier values read, § 5) |
| Formats `osas-smartblocks`, block-description key `osas-smartblock`, `osas-company-pack`, `osas-indian-spec-index`, `osas-estimate-csv/1`; component type `osas.wall` | `aorms-smartblocks`, `aorms-smartblock`, `aorms-company-pack`, `aorms-indian-spec-index`, `aorms-estimate-csv/1`; `aorms.wall` (user-held values read, § 5) |
| `.osas` company file (marker `AOSENC1`) | retired with the desktop hub; importer planned |
| `.aqcdb`, `.aqcbridge`, bridge format `hcw-aqc-bridge` | `.worksdb`, `.worksbridge`, `aorms-works-bridge` |
| `.archimansecure` | `.aormssecure` |

## 4. Identifiers and stored values

| Earlier | Current | State |
|---|---|---|
| AORMS-Hub tables `aqc_*`, column `aqc_project_id`, functions `aqc_*`, bucket `aqc`, route `/api/aqc/v1`, header `x-aqc-session` | `works_*`, `works_project_id`, `works_*`, `works`, `/api/works/v1`, `x-works-session` | Code done; migration `0113_works_rename.sql` not yet applied to `aorms-web`; old files moved by `web/scripts/move-works-files.mjs aqc --apply` |
| AORMS Server role `myna_runtime`, variables `MYNA_*`, bucket `mynahub-attachments` | `aorms_runtime`, `AORMS_*`, `aorms-attachments` | Code done. Existing database: `ALTER ROLE myna_runtime RENAME TO aorms_runtime;` and rename the variables in the host |
| Wire value `service: "myna-api"` | `product: "aorms-server"` | Both sent for one release (§ 5) |
| Android application ID `com.holagundi.archiman` | kept (D-3) | Kotlin package renamed to `com.holagundi.aorms.mobile`; the application ID stays for store continuity |
| AORMS-Mobile database `archiman.db`, DataStore `archiman_session`, Keystore aliases `mynahub_company_api_session`, `mynahub_cloud_session`, `archiman.recovery.aes.v1`, file markers `ARCHISEC`, `ARCHIREC1`, formats `archiman-backup`, `archiman-company`, item codes `ARCHI-STD-n`, signing variables `ARCHIMAN_*` | `aorms.db`, `aorms_session`, aliases kept, `AORMSSEC`, `AORMSREC1`, `aorms-backup`, `aorms-company`, `AORMS-STD-n`, `AORMS_MOBILE_*` | Done; database and DataStore moved once, aliases kept, earlier markers and formats still read (§ 5) |
| AORMS-Works crates `aad-geom`, `aad-doc`, `aad-engine`, `aad-render`, `aad-vello`, `aad-io`, `aad-dxf`, `aad-dwg`, `aad-fonts`, `aad-color`, `aad-geodb`, `aad-param`, `aad-odp`, `aad-host`, `aad-auditor`, `aad-llm`, `aad-agent` | `aorms-geometry`, `-drawing`, `-cad`, `-render`, `-render-vello`, `-exchange`, `-dxf`, `-dwg`, `-text`, `-colour`, `-takeoff`, `-graph`, `-project-file`, `-cad-host`, `-auditor`, `-ai-runtime`, `-ai-tools` | Done |
| `aad_host.dll`, C ABI `aad_host_*`, env `AAD_*` | `aorms_cad_host.dll`, `aorms_cad_host_*`, `AORMS_*` | Done |
| .NET `BBSApp`, `BBSApp.Logic.Tests`, `AQC.CadImport` (namespace `Aqc.CadImport`), `O.Ui`; `AqcSqliteStore`, `.aqcdb`, `.aqcbridge`; `FalconCsvExport` | `AormsWorks`, `AormsWorks.Logic.Tests`, `AormsWorks.Takeoff`, `Aorms.Ui`; `WorksSqliteStore`, `.worksdb`, `.worksbridge`; `EstimateCsvExport` | Done |
| Stored in `.acly` and drawings: app ids `mynaops`, `mynacad`; opening blocks `AADOPEN-*`; header variables `AADDISPUNITS`, `AADOBER`, `AADOBERW/H`, `AADPLOTSCALE`, `AADPAPERW/H`, `AADTEXTS/M/L`; revision sidecar `<drawing>.aadrev.json`; bridge format `hcw-aqc-bridge` | `works`, `works-cad`; `AORMSOPEN-*`; `AORMS…` variables; `<drawing>.aormsrev.json`; `aorms-works-bridge` | Done; earlier values still read (§ 5) |
| AORMS-Works environment variables `OSTUDIO_*` (company, ticket, user, project, AI host, leases, local folder, model, update channel) | `AORMS_*` | Done; the earlier names are read when the new one is unset (§ 5) |
| Take-off row source tag `hcwcad:<drawing id>` | `aorms-cad:<drawing id>` | Done; earlier rows matched on re-import (§ 5) |
| Update-channel product id `o-coreop`; development certificate `o-coreop-dev.pfx` | `aorms-works`; `aorms-works-dev.pfx` | Done (no channel was published; a new development certificate is made on first use) |
| Settings folders `O-CoreOp`, `BOQCore`; suite folder `O-Studio`, `OSAS` | `AORMS-Works`; `AORMS` | Done; the earlier settings folder copied once (§ 5) |
| AORMS-Works theme keys `Hcw*`, theme files `OUiTheme.xaml`, `OUiFluentBridge.xaml`, XAML prefix `ouiroot`; `SuiteApp.Studio`, `Metra`, `Draft` and suite name "Open Source Architecture Suit" in its `Aorms.Ui` copy | `Aorms*`, `AormsTheme.xaml`, `AormsFluentBridge.xaml`, `aormsui`; `SuiteApp.Hub`, `Works`, `Form`, "AORMS Suite" | Done |
| Drawing blocks `ODRAFT$LVL$…`, `ODRAFT$VIEW$…`, `ODRAFT$ANN$…`, layer `ODRAFT-STORES`; sample title `O-DRAFT SAMPLE`; take-off review author `tren` | `AORMS$LVL$…`, `AORMS$VIEW$…`, `AORMS$ANN$…`, `AORMS-STORES`; `AORMS-WORKS SAMPLE`; `aorms-works` | Done; drawings saved with the earlier names are renamed on read (§ 5) |
| AORMS-Works drafting commands `hcwlayers`, `hcwreset`, `hcwinfo`, `hcwlock`, `hcwunlock`, `hcwaudit2`, `hcwbyblock`, `hcwmove`, `hcwschedule`, `hcwlegend`, 27 `hcw*` aliases (`hcwwall`, `hcwdoor`, …) and the layer-set name `hcw`, from the CAD toolkit's earlier name (`hcwCAD-KIT`) | `stdlayers`, `stdreset`, `stdinfo`, `stdlock`, `stdunlock`, `stdaudit`, `stdbyblock`, `stdmove`, `stdschedule`, `stdlegend`; the plain command names; `standard` | Done; the earlier names still reach the commands (§ 5) |
| Accent palette names Ember, Midnight, Grove, Dusk | Orange, Mirage, Sea, Sand (accent files) | Done in AORMS-UI |

## 5. Compatibility readers

The only code that still carries earlier values (owner answer D-3, 2026-12-01):

| Where | What it keeps | Until |
|---|---|---|
| AORMS Server `apps/server/src/compat.ts` | Answers `service: "myna-api"` next to `product: "aorms-server"` on `/health` and `/v1/mobile/connection` | the minimum supported AORMS-Mobile build reads `product` |
| AORMS-Mobile `compat/LegacyIds.kt` | Application ID `com.holagundi.archiman` (store continuity, permanent); moves the earlier database and DataStore once; keeps the Keystore aliases; reads `ARCHISEC`/`ARCHIREC1` files and the earlier backup and package formats; accepts the earlier server `service` value | Aliases and application ID permanent; the rest until no earlier data remains |
| AORMS-Works: `engine/crates/odp/src/legacy.rs`, `engine/crates/param/src/schema.rs` (`LEGACY_WALL_TYPE`), `engine/crates/io/src/levels_file.rs` (`LEGACY_PREFIX`), `engine/crates/engine/src/cmd/legacy.rs` (earlier command names), `Office.Shared/LegacyFiles.cs`, `LegacyProjectImport.cs`, `BridgeFile.LegacyFormat` and `LegacySourcePrefix`, the drawing crate's `Header` | Imports `.osp` project files; reads the earlier `meta.format` values, `OSTUDIO_*` variables, smart-block library format and block key, company-pack format, wall component type, take-off source tag and project-info key; reads the earlier app ids, opening blocks, header variables, revision sidecar and bridge format; copies the earlier settings folder once | Permanent for reading old files |
