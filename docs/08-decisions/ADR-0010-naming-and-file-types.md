# ADR-0010: Official names and file types

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Products have carried many names (O-Studio, OSAS, Kivo, Myna*, AQC, AAD, AORMS-Works, Falcon, Tren…). File types: `.osas` (company file),
`.acly` (project file, renamed from `.osp` on 2026-11-30).

## Decision

- Names: AORMS Suite, AORMS-Hub, AORMS-Works, AORMS-Mobile, AORMS-UI, AORMS-AI, and AORMS Server for the backend. Hyphenated, `AORMS` in
  capitals, never translated or abbreviated in user text.
- Identifiers that stored data depends on (install folders, registry keys, DPAPI entropy, file markers) keep their values until a
  migration replaces them deliberately.
- `.acly` stays the AORMS-Works project file. `.osas` is retired with the MynaHub desktop app (ADR-0011) after an import into AORMS Server.

## Alternatives considered

Renaming `.acly` again (rejected for now: changed one day ago; Q-8).

## Consequences

([BRAND_GUIDELINES](../04-design/BRAND_GUIDELINES.md), [REBRANDING_PLAN](../06-migration/REBRANDING_PLAN.md))
