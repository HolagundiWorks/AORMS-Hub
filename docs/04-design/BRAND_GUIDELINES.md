# Brand guidelines

Status: **Proposed — consolidates existing decisions; no new colours, fonts or logos are introduced** · Decision: [ADR-0008](../08-decisions/ADR-0008-design-system.md), [ADR-0010](../08-decisions/ADR-0010-naming-and-file-types.md)

## Character

Architectural precision, professionalism, engineering discipline, clarity, reliability, minimalism, long-term usability. In practice this
is the AORMS web guide's existing discipline: square geometry, flat surfaces, ink rules, one activity colour, numbers set in tabular
figures, identifiers in a monospaced face.

## Names

| Official name | Use | Never |
|---|---|---|
| **AORMS Suite** | The ecosystem | "AORMS suite" in titles, "Aorms" |
| **AORMS-Hub** | The web ERP | "AORMS Hub", "Hub app", "AORMS-Hub" (old web name) in new text |
| **AORMS-Works** | The Windows production app | "AORMS-Works", "AORMS-Works", "AORMS-Works" in user text |
| **AORMS-Mobile** | The Android app | "AORMS-Mobile", "AORMS-Mobile" |
| **AORMS-UI** | The design system | "AORMS-UI", "O.Ui" in user text (the code namespace may stay until renamed) |
| **AORMS-AI** | The intelligence layer | "AORMS-AI", "ESTI" for the suite layer (whether "ESTI" stays as the name of the Hub assistant is Q-13) |
| **AORMS Server** | The organisation's backend | "Supabase", "Neon" in user text (they are implementation details) |

Expansion, used once per document or page where helpful: *AORMS — Architecture Operations & Resource Management System.*
Capitalisation: `AORMS` always in capitals; product suffix with a capital initial after a hyphen. Developer: **Human Centric Works**
(owner to confirm the legal name, Q-3).

## Colour (existing, consolidated)

| Role | Value | Source |
|---|---|---|
| Ink (structure, primary buttons, heavy rules, display numerals) | `#161616` | AORMS web `--aorms-ink` (= Carbon Gray 100) |
| Rule (hairlines) | `#c6c6c6` | AORMS web `--aorms-rule` |
| Activity (selected, progress, live) | Radiant Orange `#FF4F18`; wash 12% | AORMS web `--aorms-orange` |
| Surfaces, text, status | Carbon white theme (light), Carbon Gray 100 theme (dark, proposed) | Carbon |
| Focus | Carbon focus blue | AORMS web guide (accessibility) |

The orange never carries text, links or buttons (3.29:1 with white text fails WCAG AA). AORMS-UI's per-app accents are retired (Q-6).

## Type

IBM Plex Sans for interface text, IBM Plex Mono for identifiers, codes, references and numeric columns (AORMS web, AORMS-Mobile). AORMS-UI's
display faces (Apfel Grotezk, Mazius Display) are reviewed in Phase 2: kept only for the wordmark if the owner prefers; otherwise retired.

## Marks

The AORMS wordmark used on aorms.in is the suite mark. Product marks (Hub, Works, Mobile) are drawn in Phase 2 from the same wordmark;
AORMS-UI's marks and `tools/Brand` generator are the reference for the drawing process, not for the shapes.

## Where the brand appears

Applications, installers (names, icons, publisher), websites, portals, documentation, repository READMEs, generated PDFs (letterheads keep
the practice's own identity; AORMS appears only as "prepared with AORMS-Hub" if enabled).
