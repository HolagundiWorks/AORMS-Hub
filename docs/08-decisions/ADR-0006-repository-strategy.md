# ADR-0006: Repository strategy: hybrid

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Platforms differ (TypeScript web/server, Kotlin Android, Rust + C# + C++ Windows), release cycles differ (web continuously, desktop and
mobile in versioned releases), and build toolchains do not overlap.

## Decision

Hybrid: one monorepo for the web side and shared contracts, separate repositories per native platform.
`AORMS-Hub` (Hub web, AORMS Server, contracts, docs; formerly `AORMS`), `AORMS-Works` (formerly MynaWorks), `AORMS-Mobile` (formerly ArchiMan),
`AORMS-AI` (formerly osas-ai), `AORMS-UI` (formerly MynaUI; all design tokens, amendment 2). AORMS-UI's token source lives in `AORMS-Hub` (`packages/ui-tokens`) and is published as versioned per-platform
packages; the WinUI implementation of AORMS-UI moves into `AORMS-Works`. Details and directory layouts:
[REPOSITORY_STRATEGY](../02-architecture/REPOSITORY_STRATEGY.md).

## Alternatives considered

Single monorepo for everything (one place, but Windows and Android builds would slow every web change and mix licences); fully independent
repositories (shared contracts and tokens would drift).

## Amendment (2026-12-01, at the start of implementation)

AORMS `web/` stays at `web/` instead of moving to `apps/hub-web` until its deploy (Hostinger Managed App Hosting builds from `web/`,
`docs/esti/WEB-DEPLOY-HOSTINGER.md`) is changed in the same pass as the move; moving it first would break the next deploy of aorms.in. New
code goes to `apps/` and `packages/` as planned.

## Amendment 2 (2026-12-01, owner): design tokens live in AORMS-UI

All UI tokens, for web, desktop and mobile, live in **AORMS-UI** (the AORMS-UI repository (formerly MynaUI), to be renamed `AORMS-UI`), not in
`AORMS-Hub/packages/ui-tokens` (moved to AORMS-UI). The token package moved there with its commit as `design-tokens/` (MynaUI branch `claude/aorms-ui-tokens`).
AORMS-UI also keeps its WinUI implementation (`O.Ui`) instead of moving it into `AORMS-Works`. Each app repository copies a pinned version
of the generated files (CSS for AORMS-Hub, XAML for AORMS-Works, Compose for AORMS-Mobile) and keeps no token values of its own.

## Consequences

Contracts and tokens have one source; each platform keeps its own toolchain. Nothing moves before approval.
