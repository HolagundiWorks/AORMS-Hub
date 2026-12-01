# Risks and dependencies

Status: **Proposed** · Reviewed at each milestone

## Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Production tenants on aorms.in depend on Supabase; migration disrupts them | None today: no live site or production tenants (owner, 2026-12-01) | High | Answer Q-2 first; per-tenant dry runs; read-only fallback period |
| R2 | Licence incompatibility (proprietary AORMS + AGPL the desktop hub; Blender-derived AORMS-Form under a custom text) | High until decided | High | ADR-0012; no code crosses licences before Q-1/Q-3; AORMS-Form outside the suite (Q-7) |
| R3 | Porting ~120 tables and ~45 page areas takes longer than planned | High | High | Module flags; port by usage; drop unused modules explicitly |
| R4 | AORMS-Works never built on Windows; WinUI/XAML errors only appear there | Medium | Medium | Phase 5a first; Windows CI once GitHub billing is fixed |
| R5 | CI unavailable (GitHub "recent account payments have failed or your spending limit needs to be increased") | Certain today | Medium | Owner fixes billing; meanwhile manual runs with recorded results |
| R6 | Two Android apps with different auth during transition | Medium | Medium | Mobile moves to the server early (Phase 6 can start after M3) |
| R7 | AI quality or hardware limits for local models | Medium | Medium | Features behind switches; evaluation set in `AORMS-AI`; cloud only by organisation choice |
| R8 | Loss of working features during consolidation | Medium | High | Feature inventory as the parity checklist; nothing retired before parity (principle 12) |
| R9 | Single maintainer bandwidth across five stacks (TS, Rust, C#, C++, Kotlin, Python) | High | High | Sequence strictly; freeze features in apps being consolidated |
| R10 | Stale documents mislead (AORMS has many "stale-doc corrections") | High | Medium | This plan is canonical; older docs marked historical when touched |

## Dependencies

```mermaid
flowchart LR
    Q[Owner answers Q-1…Q-13] --> P3[Phase 3 server & repos]
    P2[Phase 2 tokens] --> UIa[UI adoption in all apps]
    P3 --> P4[Phase 4 Hub]
    P3 --> P5b[Phase 5b Works sync]
    P3 --> P6[Phase 6 Mobile]
    P5a[Phase 5a Works on Windows] --> P5b
    P4 --> P7[Phase 7 AI]
    P5b --> P7
    P4 & P6 & P7 --> P8[Phase 8 testing]
    P8 --> P9[Phase 9 release]
    B[GitHub billing fixed] --> CI[CI for all repos]
    CI --> P8
```

External: GitHub Actions billing (R5); Neon account and region for staging; code-signing certificate; Google Play developer account;
hardware for local model tests (GPU optional).
