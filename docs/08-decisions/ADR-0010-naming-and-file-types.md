# ADR-0010: Official names and file types

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Products had carried many names before the suite (listed in [LEGACY-NAMES](../LEGACY-NAMES.md)). File types: the desktop hub's company file,
and `.acly` (the AORMS-Works project file, 2026-11-30).

## Decision

- Names: AORMS Suite, AORMS-Hub, AORMS-Works, AORMS-Mobile, AORMS-UI, AORMS-AI, AORMS-Form, and AORMS Server for the backend. Hyphenated, `AORMS` in
  capitals, never translated or abbreviated in user text.
- Identifiers that stored data depends on (install folders, registry keys, DPAPI entropy, file markers, database roles, application IDs)
  were renamed with the products on 2026-12-01 by the owner's decision, without compatibility code; the upgrade steps for an existing
  installation are in [LEGACY-NAMES](../LEGACY-NAMES.md).
- `.acly` stays the AORMS-Works project file. The desktop hub's company file is retired with the desktop hub (ADR-0011) after an import into AORMS Server.

## Alternatives considered

Renaming `.acly` again (rejected for now: changed one day ago; Q-8).

## Consequences

([BRAND_GUIDELINES](../04-design/BRAND_GUIDELINES.md), [LEGACY-NAMES](../LEGACY-NAMES.md))
