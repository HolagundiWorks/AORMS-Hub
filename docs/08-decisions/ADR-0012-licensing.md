# ADR-0012: Licensing: keep each part's licence until the owner decides

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

The suite's parts carry proprietary (AORMS), AGPL-3.0 or commercial (the desktop hub, AORMS-Works), MIT (AORMS-Works, AORMS-UI, AORMS-Mobile, TOQ-CAD-KIT),
Apache-2.0 (AORMS-AI) and a Blender-derived tree (AORMS-Form, GPL). The brief asks to preserve the open-source philosophy.

## Decision

- Until decided: nothing is relicensed, no code is copied between differently licensed parts, and the AGPL network clause is respected
  for AORMS Server (its source must be offered to users of a modified hosted version).
- Proposed for decision: AORMS Server, Hub and Works under AGPL-3.0-or-later with HCW's commercial option (as the desktop hub and AORMS-Works are);
  AORMS-UI tokens and AORMS-Mobile under MIT; AORMS-AI under Apache-2.0. This requires the owner to relicense AORMS `web/`.

## Alternatives considered

Keep AORMS proprietary (conflicts with the open-source philosophy and with combining it with AGPL code).

## Consequences

A clear, single licence story per repository ([RISKS_AND_DEPENDENCIES](../07-roadmap/RISKS_AND_DEPENDENCIES.md)).
