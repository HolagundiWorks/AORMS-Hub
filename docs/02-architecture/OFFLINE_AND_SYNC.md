# Offline work and synchronisation

Status: **Proposed** · Decision: [ADR-0007](../08-decisions/ADR-0007-works-sync.md)

| App | Offline behaviour | Sync model |
|---|---|---|
| AORMS-Works | Fully offline: the `.acly` file is the working store | Explicit pull (with preview) and versioned publish |
| AORMS-Mobile | Read-only views need a connection today (company data is kept in memory only, by design); site capture offline is **proposed** with a small encrypted outbox | Queued writes sent with the version they started from |
| AORMS-Hub web | Online | — |

## AORMS-Works

```mermaid
sequenceDiagram
    participant U as User
    participant W as AORMS-Works (.acly)
    participant S as AORMS Server
    U->>W: Open online project
    W->>S: GET /works/projects/42/seed
    S-->>W: title block, parties, levels, settings (rev 5)
    W->>W: new .acly bound to project 42 (binding id, settings rev 5)
    Note over W: offline drafting, take-off, estimate
    U->>W: Publish
    W->>S: POST /works/versions (estimate, hash, drawing r12)
    S-->>W: version 7
    U->>W: Pull (settings changed on the Hub)
    W->>S: GET seed since rev 5
    S-->>W: levels changed (rev 6)
    W->>U: preview: 1 level renamed; geometry untouched
    U->>W: accept → configuration updated in one transaction
```

Rules:

1. One binding per project; several `.acly` files of one project are versions of one lineage (Save as keeps the project ID, implemented).
2. Pull changes configuration only (levels, title block, parties, rate book versions); it never changes geometry.
3. Publish is idempotent by content hash and carries the drawing revision it came from (`meta.revision` of the file).
4. A published version is immutable; the Hub shows the latest and the history.
5. Conflicts: if the server's settings moved since the last pull, publish still succeeds and says so; the Hub flags estimates made on old
   settings (the "measured before the drawing's last save" marker in Works is the same idea, implemented).

## AORMS-Mobile

Site capture (inspection, snag, photo, progress note) is the one place mobile needs offline writes. Proposed: an encrypted outbox of
pending records, each with an idempotency key and the base version; on reconnect they are sent in order; a conflict shows both versions to
the user. Everything else stays live-only, keeping MynaHub Mobile's rule that company data is not stored on the phone.

## Conflict resolution summary

| Data | Strategy |
|---|---|
| Server records (tasks, site records, clients…) | Optimistic versions; conflict → user chooses (implemented in the MynaHub API) |
| Works results | Append-only versions; no merge |
| Works configuration | Server wins on pull, after preview |
| Drawing geometry | Never synchronised; issued as DXF/PDF documents |
