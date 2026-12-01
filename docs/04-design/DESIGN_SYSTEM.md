# Design system

Status: **Proposed** · Product: [AORMS_UI](../03-products/AORMS_UI.md) · Decision: [ADR-0008](../08-decisions/ADR-0008-design-system.md)

## Layers

```mermaid
flowchart TB
    T[Design tokens<br/>DTCG JSON, one source] --> G1[CSS variables + Carbon theme<br/>AORMS-Hub web]
    T --> G2[XAML resource dictionaries<br/>AORMS-Works WinUI]
    T --> G3[Compose theme<br/>AORMS-Mobile]
    S[Component specifications<br/>anatomy, states, a11y, content] --> C1[Carbon React components]
    S --> C2[Aorms.Ui / WinUI controls]
    S --> C3[Compose components]
```

## Audit summary (before any replacement)

| Topic | Web (AORMS) | Windows (AORMS-UI) | Android (AORMS-Mobile) | Consolidated direction |
|---|---|---|---|---|
| Base system | IBM Carbon | WinUI Fluent with Aorms.Ui styles | Material 3 with Carbon colours | Carbon semantics; native controls |
| Colour | Ink, rule, orange activity, Carbon white | Neutral palettes + four accents | Carbon colours | Ink/orange rule everywhere |
| Type | Plex Sans/Mono | Apfel Grotezk, Mazius Display + system | Plex Sans | Plex Sans/Mono |
| Corners, elevation | Square, flat, rules | WinUI defaults with card styles | Material defaults | Square and flat where the platform allows; native dialogs keep their shape |
| Themes | Light | Light, dark, high contrast | Light, dark | Light, dark, high contrast on all |
| Icons | Carbon icons | Segoe Fluent + drawn glyphs | Carbon icons | Carbon icons; Segoe on Windows where the OS expects it |
| Numbers | Tabular, mono for ids, integer paise | — | — | Web rule everywhere |

## Component specifications (to write in Phase 2)

Application shell (navigation, header, status bar), page header, data table (sorting, selection, numeric alignment), form field and
validation, dialog and confirmation, notification/toast, empty/loading/error states, file and drawing preview, approval card, money and
quantity display, project switcher, sign-in. Each specification lists: purpose, anatomy, states, keyboard, screen reader, content rules,
platform notes.

## Data visualisation

Carbon Charts palette for series (never the activity orange as a series colour, web guide §3.2), tabular figures, units always shown,
Indian number grouping (lakh/crore) where the India profile applies (`INDIA-PROFILE.md`).

## States

Loading (skeletons, no spinners for under 300 ms), empty (what it is, why empty, one action), error (what happened, what was kept, what to
do), offline (Works and Mobile: what works without a connection), conflict (both versions shown).

## Accessibility

WCAG 2.2 AA on every platform: contrast, focus visible, keyboard paths, screen-reader names, target sizes (48 dp on Android). Existing
audits are inputs: the desktop hub `docs/wcag-audit.md`, AORMS-Works `docs/WCAG-AUDIT.md`.
