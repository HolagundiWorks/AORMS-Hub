# ADR-0007: AORMS-Works stays offline-first and syncs through versioned publish and explicit pull

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Technical production must work offline (principle 4). AORMS already defines a desktop contract (`/api/works/v1`: project binding, seed,
versions, `cad_bridge` take-off, files) and AORMS-Works a project file whose writes are transactional.

## Decision

- The `.acly` file is the working store of AORMS-Works; it is never a live database connection to the server.
- Pull: an explicit, previewed pull of project details (title block, parties, levels, settings) into the file.
- Publish: versioned, idempotent uploads of results (take-off, estimate, BOQ, BBS, drawings as DXF/PDF) to AORMS Server; the Hub shows
  them and never recomputes them.
- Conflicts: versions, not merges; the drawing is never overwritten by the server.

## Alternatives considered

Live two-way sync of geometry (rejected: complexity, risk to drawings).

## Consequences

Works keeps working on a plane; the Hub sees published, attributable versions ([OFFLINE_AND_SYNC](../02-architecture/OFFLINE_AND_SYNC.md)).
