# AORMS suite: decisions

## Owner decisions (2026-12-01)

| # | Decision |
|---|---|
| O1 | **AORMS is a suite.** Its products are **AORMS-Hub** (the office) and **AORMS-Works** (drafting to estimate). The earlier products (MynaHub, MynaCAD, MynaOps, ACLAYS) are part of it under these two names. |
| O2 | **MynaHub moves into AORMS** and is merged with it: MynaHub becomes AORMS-Hub, in this repository. |
| O3 | The MynaCAD and MynaOps repositories are archived by the owner. Their `main` histories are in `HolagundiWorks/MynaWorks`; MynaOps' one tag that was not (`aorms-bridge-d2`, the AORMS bridge spike of 2026-08-07) was copied there on 2026-12-01. |
| O4 | Where a choice is open, implementation proceeds on the recommendations below; the owner can reverse any of them. |

## Recommendations taken (2026-12-01)

Each is reversible; none deletes code or data.

| # | Question | Recommendation taken | Why |
|---|---|---|---|
| S1 | What is AORMS-Hub? | The office product on every surface: the web hub and portals (`web/`), the Windows desktop app (`hub/`, from MynaHub) and Android (`android/`) | One product name for one job; the web Office Hub and MynaHub covered the same records (clients, projects, proposals, invoices, GST, TDS/26AS, permits, site records) |
| S2 | Which backend is the system of record? | **The AORMS cloud** (Supabase `aorms-web` for office data, `aorms-platform` for identity and Studios) | It is live and multi-tenant (RLS by `firm_id`), already serves the portals, and already has the desktop sign-in, licence and project API that AORMS-Works needs. One backend means one login and one place for a project. MynaHub's company API was never published (deployment deferred) and holds only demo data |
| S3 | What happens to MynaHub's company API (`hub/apps/api`, Neon, Better Auth) and its setup tools (`hub/cloud`)? | **Frozen**: kept in `hub/`, not deployed, not extended. What it does better is ported to the AORMS cloud where AORMS lacks it (plan H2): the role templates and scoped custom roles, project assignments, private attachments with size/hash checks, and the live long-poll | Two clouds would mean two sign-ins and two copies of a project. Freezing instead of deleting keeps the "company owns its database" option open for the owner (S2 is the decision to revisit if that matters more) |
| S4 | Desktop apps and installers | **Back in scope.** AORMS-Hub desktop and AORMS-Works ship as Windows installers (`AORMS-Hub-Setup`, `AORMS-Works-Setup`); a downloads page returns in plan R | O1 makes two desktop apps part of the suite; this reverses the "web-only, no installers" rule of `CLAUDE.md` (updated with this decision) |
| S5 | Mobile | **`android/` (`com.aorms.mobile`) is AORMS-Hub's Android app.** MynaHub Mobile's source is not in the MynaHub repository or any repository this work could reach; until the owner points to it, MynaHub Mobile is not continued | Only the AORMS app's source is available, and it already uses the AORMS sign-in |
| S6 | Licences | **Kept apart.** `hub/` stays AGPL-3.0 or commercial; the rest of this repository stays proprietary; nothing is copied between them, and `hub/` talks to the cloud only over HTTP. The copyright holder is written "Human Centric Works, Hospet" in `hub/` and MynaWorks and "Holagundi Consulting Works" in AORMS: **the owner confirms these are the same entity** before any relicensing or copying | Combining AGPL and proprietary code in one program is only safe when the owner decides it on purpose |
| S7 | Repository names | Product folders are renamed now (`AORMS-Works/` in MynaWorks). Renaming the GitHub repository `MynaWorks` to `AORMS-Works`, and archiving `MynaHub` once `hub/` is merged here, are owner actions in GitHub settings (GitHub redirects the old URL) | Repository renames and archiving are account settings, not code |
| S8 | Desktop sessions | The per-app session list gains `hub` and `works` (`aqc` and `aad` stay valid for clients built before) | A user can have AORMS-Hub desktop and AORMS-Works open at once without one signing the other out ([AORMS-SUITE-SIGNIN.md](../esti/AORMS-SUITE-SIGNIN.md), D8) |
| S9 | File types | AORMS-Works keeps `.acly` (decided 2026-11-30); AORMS-Hub desktop keeps `.osas` (legacy `.adms`, `.aorms` still open) | A second extension change in two days would churn every reader; the extension is not the product name |
| S10 | Where the work lands | Branch `claude/busy-wozniak-0vxchg` in this repository and in MynaWorks; nothing is merged to `main` or deployed without the owner's review | The live site deploys from `main` |
