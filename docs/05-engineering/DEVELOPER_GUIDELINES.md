# Developer guidelines

Status: **Proposed** · Applies to every AORMS-Hub repository once approved

## Working rules (carried over from the existing repositories, where they already hold)

1. **Document first, then implement** (AORMS-Works, the desktop hub `CLAUDE.md`): write or update the design or contract, implement to it,
   then record what was built and what was run. A change without its documentation is not finished.
2. **Say only what was run.** "Works" or "tested" requires the check and the commit. Implemented vs proposed is always explicit
   ([../README.md](../README.md) conventions).
3. **Check against existing documentation before implementing** (AORMS `CLAUDE.md`, 2026-09-24); fix stale documents when found.
4. **The owner decides** file formats, names, defaults and scope; ADRs record them.
5. **Clean up after testing:** remove temporary builds and files you created; never delete user data or another session's caches.
6. **Never crash on input** in engines and parsers (AORMS-Works rules: no panics in non-test code, bounded input, regression test per crash fix).
7. **One rule, one place:** business rules live in AORMS Server or in AORMS-Works' engines, never in a UI.

## Branches and reviews

`main` is releasable. Work happens on short-lived branches; every change lands by pull request with CI green and one review. Contract
changes (`packages/contracts`) need a review from each consuming app's owner.

## Where things go

| Change | Repository (after ADR-0006) |
|---|---|
| API, server rule, migration | `AORMS-Hub` · `apps/server` |
| Web page or portal | `AORMS-Hub` · `apps/hub-web` |
| Token or component specification | `AORMS-UI` · `design-tokens/` (tokens), `docs/04-design` here (specifications) |
| Drafting, take-off, estimate, BBS | `AORMS-Works` |
| Mobile screen | `AORMS-Mobile` |
| Model training, evaluation | `AORMS-AI` |

## Agents (AI coding assistants)

Each repository keeps a `CLAUDE.md`/`AGENTS.md` that points to this plan, states the repository's rules and its build and test commands.
Agents follow the same rules as people: document first, run before claiming, no destructive actions without approval.
