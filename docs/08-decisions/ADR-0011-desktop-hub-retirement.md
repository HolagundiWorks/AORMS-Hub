# ADR-0011: the retired desktop hub is retired after web parity

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

The brief defines AORMS-Hub as web-based. the retired desktop hub holds features the web hub lacks (double-entry books, salaries, assets,
bank reconciliation details, letters and templates with DOCX output, TDS/26AS checks, offline company file).

## Decision

- No new features in the desktop app. Each of its features is mapped ([FEATURE_INVENTORY](../06-migration/FEATURE_INVENTORY.md)) and
  ported to AORMS-Hub; the Rust `office-core` rules are the specification and its tests the acceptance data.
- An importer moves a desktop hub company file into an organisation's AORMS Server.
- The desktop app is withdrawn only when its features exist on the web and a company file has been imported successfully.

## Alternatives considered

Keep a Windows Hub client (doubles UI work for one product; possible later as a wrapper of the web app if offline office work is required, Q-4).

## Consequences

One Hub; nothing lost: parity gate before withdrawal.
