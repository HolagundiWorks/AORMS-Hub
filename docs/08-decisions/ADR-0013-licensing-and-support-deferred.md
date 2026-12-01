# ADR-0013: Remove the software-licensing and support platforms; defer their replacement

Status: **Proposed 2026-12-01** (owner brief "Architecture Consolidation"; awaiting approval of the scope, DEFERRED-DECISIONS D-2 and D-5) ·
Index: [README.md](README.md)

## Context

AORMS-Hub's platform project holds software licences and plans, pricing, usage tracking, licence payments (Razorpay), support tickets and
a licence gate that AORMS-Works' connected mode passes through ([EXISTING-STATE-AUDIT](../ecosystem/EXISTING-STATE-AUDIT.md) § 3). The owner
wants these removed and the replacement left open (custom, AWS, GCP or other).

## Decision

Remove the licensing and support code, routes, integrations and configuration from the suite; export their data before any table is dropped,
and drop tables only on a separate approval. Access to applications is decided by AORMS-Identity roles alone. Licensing and support
infrastructure is **Deferred — Architecture Decision Pending** ([DEFERRED-DECISIONS](../ecosystem/DEFERRED-DECISIONS.md) DD-1, DD-2).
Open-source licences, copyright notices and third-party compliance are not affected. ConnectDeX is outside this decision (D-2).

## Consequences

AORMS-Works connected mode no longer checks a paid plan. ADR-0012's commercial licence option stays as a legal offer, without software
enforcement. The steps and rollback are in [MIGRATION-PLAN](../ecosystem/MIGRATION-PLAN.md) § 2.
