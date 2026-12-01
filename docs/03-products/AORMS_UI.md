# AORMS-UI

Status: **Proposed** · Shared design system · Decision: ADR-0008 · Details: [04-design](../04-design/DESIGN_SYSTEM.md)

AORMS-UI is the suite's design system: brand, tokens, component specifications and platform guidance. It is a foundation, not an
application. It is built from three existing implementations, which are audited before anything is replaced.

## Existing implementations (audit)

| Platform | Implementation | Key decisions already made |
|---|---|---|
| Windows (WinUI 3) | MynaUI `O.Ui`: neutral palettes light/dark, high contrast, four accents (Ember `#B83E16`, Midnight `#102C80`, Grove `#166040`, Dusk `#5630A0`), text styles, navigation, marks, fonts Apfel Grotezk and Mazius Display, generated theme variants (`tools/make-variants.mjs`) | Accents only for fills and marks; white text on accents; high-contrast theme |
| Web | AORMS `web/` (`docs/esti/AORMS-WEB-BRANDING-GUIDE.md`, tokens in `web/app/globals.scss`): IBM Carbon white theme, `--aorms-ink #161616`, `--aorms-rule #c6c6c6`, `--aorms-orange #FF4F18` for activity only, IBM Plex Sans and Mono, square corners, flat elevation, ink primary buttons, Carbon blue focus rings. (The older HCW-UI-Kit/MUI language with Urbanist is superseded for `web/`.) | "Black/white = structure, orange = activity"; light theme only today |
| Android | AORMS-Mobile: Material 3 with IBM Carbon colours, IBM Plex Sans, Carbon icons, light/dark | Carbon look on mobile |

## Proposed shape

- One **token source** (W3C design-tokens JSON) in the AORMS-UI repository (`design-tokens/`; owner decision 2026-12-01: every token for web,
  desktop and mobile lives in AORMS-UI), generating: CSS custom properties and a Carbon theme (web),
  XAML resource dictionaries (WinUI, replacing hand-kept variants), a Compose theme (Android).
- **Component specifications** (purpose, anatomy, states, keyboard and screen-reader behaviour) shared; implementations native per
  platform: Carbon React on the web, `O.Ui` controls on WinUI, Compose components on Android.
- **Application shell specifications:** navigation pattern per platform, status bar, page header, empty/loading/error states.

Deliverables and tokens: [DESIGN_SYSTEM](../04-design/DESIGN_SYSTEM.md), [DESIGN_TOKENS](../04-design/DESIGN_TOKENS.md),
[PLATFORM_GUIDELINES](../04-design/PLATFORM_GUIDELINES.md).
