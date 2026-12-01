# ADR-0001: Documentation first; where this plan lives

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

The brief requires investigation and documentation before any implementation. The plan needs a home before the repository strategy
(ADR-0006) is approved.

## Decision

- No implementation, renaming, repository restructuring or migration happens until the owner approves this plan.
- The plan lives in `HolagundiWorks/AORMS-Hub` under `docs/`, on branch `claude/aorms-suite-master-plan`, because AORMS is the suite's name and
  the proposed home of AORMS-Hub. The folders `docs/01-vision` to `docs/08-decisions` sit beside the existing AORMS documents
  (the earlier `web/` design notes, removed on 2026-12-01 and kept in Git history).
- After approval the plan moves with the repository strategy (it stays here under ADR-0006 as proposed).

## Alternatives considered

Alternatives: a new `aorms-docs` repository (adds a repository before the strategy is decided); AORMS-Works (wrong product).

## Consequences

A plan everyone can read in one place; one move later if ADR-0006 changes.
