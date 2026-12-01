# Release management

Status: **Proposed**

| Product | Cadence | Version scheme | Channel |
|---|---|---|---|
| AORMS Server + AORMS-Hub web | Continuous to a staging instance; tagged monthly releases for self-hosters | SemVer; API `/v1` additive | Container registry; release notes |
| AORMS-Works | Every 4–6 weeks; hotfixes as needed | SemVer; `.acly` format version in `meta.format` stays compatible | Signed installer; update channel checked by the app |
| AORMS-Mobile | Every 4–6 weeks | SemVer + versionCode | Play Store; APK |
| AORMS-UI tokens | When changed | SemVer (token removal = major) | npm + generated artefacts |
| AORMS-AI models | When evaluated better | Model card version + GGUF hash | Download with checksum |

Compatibility: each client sends its contract version; the server publishes the supported range; a client outside the range offers to
update and keeps local work (Works keeps working offline regardless).

Release checklist (per product): tests green incl. platform-only suites; migration dry-run on a copy of a real database; upgrade from the
previous version; signed artefacts; release notes saying what changed, what was verified, known limitations; rollback package kept.
Signing material is held only in CI secrets (none exist yet; AORMS-Works CI is blocked by GitHub billing, confirmed 2026-12-01).
