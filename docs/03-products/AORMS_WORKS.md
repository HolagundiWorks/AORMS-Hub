# AORMS-Works

Status: **Proposed** (the combined app exists on a branch) · Windows desktop technical production · Decisions: ADR-0002, 0007, 0009, 0010

AORMS-Works is AORMS-Works as one Windows application: drafting, take-off and estimation are workspaces of one window on one
project file (`.acly`). That combination already exists on AORMS-Works branch `claude/busy-wozniak-0vxchg` as `AORMS-Works/` (built and tested on
Linux; **never built or run on Windows**).

## Scope and current state

| Capability (brief) | Exists in (audit) | Gap / proposed work |
|---|---|---|
| 2D CAD drafting, command-based workflow | AORMS-Works engine (every action is a command; command line, menus, scripts reach the same commands); Drafting page in `AORMS-Works/` | Windows verification |
| Architectural drawing production, layers | AORMS-Works (layers, blocks, hatches, linetypes, annotation, plot) | — |
| Technical documentation, drawing metadata | AORMS-Works (title blocks, sheet numbering, project configuration) | Pull title block from the Hub |
| Quantity take-off | AORMS-Works `takeoff.record` into the project file; AORMS-Works take-off page | — |
| Estimation and costing, BOQ | AORMS-Works (estimate, quantities, purchase orders) | — |
| Rate analysis | AORMS-Works (rate books, CPWD DSR catalogue in `Office.Shared`) | Firm rate-book library pulled from the Hub |
| Material schedules, BBS | AORMS-Works native `bbs_engine` (C++) | — |
| Drawing-linked estimation | Take-off rows link to drawing objects; reference estimate test (`AormsWorks.Logic.Tests`) | — |
| Live quantity synchronisation | Partial: the estimate is marked stale when the drawing changed after the take-off (implemented) | Proposed: re-record on save, with preview |
| Drawing and estimation revision management | `.acly` revisions, backups, Save as, history | Publish versions to the Hub (ADR-0007) |
| AI-assisted drawing interpretation | AORMS-Works `agent` (validated tool calls), MCP server; local model hosts (Qwen3-1.7B, OLMo 3 7B) — bundled assistant disconnected | AORMS-AI local runtime + Works tools |
| Technical calculations | AORMS-Works calculators; AORMS-Works measurement commands | Inventory in Phase 5 |
| Integration with AORMS-Hub | None today in AORMS-Works; AORMS has the server side for "AORMS-Works/AORMS-Works" | Sign-in, pull, publish (Phase 5) |

## Architecture

```mermaid
flowchart TB
    subgraph W[AORMS-Works process]
        SHELL[WinUI 3 shell<br/>pages: Drafting, Take-off, Estimate, BBS, Bills]
        HOST[aorms_cad_host.dll<br/>Rust drafting engine]
        BBS[bbs_engine.dll<br/>C++ steel / BBS]
        SH[Office.Shared<br/>project file, saves, leases]
    end
    SHELL --> HOST & BBS & SH
    HOST --> F[(.acly)]
    SH --> F
    SHELL -. sign-in, pull, publish .-> S[AORMS Server]
    SHELL -. tools via MCP .-> AI[Local model endpoint]
```

Kept as they are: the engine's never-crash rules, clean-room assets, the one-transaction save, conflict detection, failure-injection
tests, and the rule that an import never edits a foreign drawing in place.

## Not in scope

BIM authoring; 3D modelling (that belongs to AORMS-Form, AORMS-Form, if anywhere; Q-7); macOS/Linux builds (the engine is portable, the
shell is WinUI).
