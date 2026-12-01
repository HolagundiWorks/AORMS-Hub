# ADR-0008: AORMS-UI: one token source, platform-native components

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Three design implementations exist: IBM Carbon + HCW tokens on the web, Aorms.Ui on WinUI, Material 3 with Carbon colours on Android. The
web accent Radiant Orange `#FF4F18` gives 3.29:1 with white text (fails WCAG AA for text); the desktop hub's Ember `#B83E16` gives 5.62:1
(computed in the audit).

## Decision

- One token source (W3C design-tokens JSON), kept in AORMS-UI for every platform (ADR-0006 amendment 2), generating CSS variables (web/Carbon theme), XAML resource dictionaries (WinUI) and a Compose
  theme (Android). Components stay native per platform; specifications are shared.
- IBM Carbon is the structural base (already used on web and mobile), with IBM Plex Sans and IBM Plex Mono.
- The web's existing colour rule becomes the suite rule: **ink and white are structure; Radiant Orange `#FF4F18` is activity only**
  (selected navigation item, selected tab, progress, live states, selection wash) and **never carries text, links or buttons**; primary
  buttons are ink `#161616` (`AORMS-WEB-BRANDING-GUIDE.md` §3). Used this way the orange's 3.29:1 contrast with white text never arises.
- AORMS-UI's per-app accent fills (Ember, Midnight, Grove, Dusk) are retired in favour of the one activity colour; an app is recognised by
  its name and mark — **owner choice** (Q-6).
- Existing decisions that stay: square corners and flat elevation (web), tabular numerals, Plex Mono for identifiers, light and dark
  themes (dark is new for the web), high contrast on Windows.

## Alternatives considered

A single cross-platform component framework (rejected: forces incompatible platforms into one implementation, which the brief forbids).

## Consequences

Consistent identity, accessible contrast, native behaviour ([DESIGN_SYSTEM](../04-design/DESIGN_SYSTEM.md)).
