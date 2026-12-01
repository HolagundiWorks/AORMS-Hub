# Design tokens

Status: **Implemented 2026-12-01** in **AORMS-UI** (the AORMS-UI repository (formerly MynaUI), `design-tokens/`, branch `claude/aorms-ui-tokens`; owner decision: all tokens for web,
desktop and mobile live in AORMS-UI, ADR-0006 amendment 2) (source `design-tokens/tokens/aorms.tokens.json`, W3C Design Tokens;
generated CSS, XAML and Compose in `dist/`; 14 tests). Adopting it in each app is Phase 2's next step. Values below were checked against
`@carbon/themes` 11.86.0 and `web/app/globals.scss`; the token file adds `activity-text` (`#c2310a`, the web's `--aorms-orange-text`).

## Tiers

| Tier | Example | Rule |
|---|---|---|
| Reference (raw values) | `color.gray.100 = #161616`, `color.orange.60 = #FF4F18` | Never used by components directly |
| Semantic | `color.ink`, `color.rule`, `color.activity`, `color.activity.wash`, `color.text.primary`, `color.surface.layer-01`, `color.status.error` | What components use |
| Component | `button.primary.background = {color.ink}` | Only where a component needs its own name |

## Initial semantic set (values from the audit)

| Token | Light | Dark (proposed) | Source |
|---|---|---|---|
| `color.ink` | `#161616` | `#f4f4f4` | AORMS web; Carbon |
| `color.rule` | `#c6c6c6` | `#525252` | AORMS web; Carbon Gray 70 |
| `color.activity` | `#FF4F18` | `#FF4F18` | AORMS web |
| `color.activity.wash` | `rgba(255,79,24,.12)` | `rgba(255,79,24,.20)` | AORMS web |
| `color.focus` | Carbon `focus` | Carbon `focus` | Carbon |
| `color.text.*`, `color.layer.*`, `color.status.*` | Carbon white theme | Carbon g100 theme | Carbon |
| `font.family.sans` | IBM Plex Sans | | AORMS web, AORMS-Mobile |
| `font.family.mono` | IBM Plex Mono | | AORMS web |
| `font.label` | 0.6875 rem, 600, uppercase, tracking .06–.1 em | | AORMS web `.aorms-bigstat__label` |
| `radius.surface` | 0 | | AORMS web |
| `border.hairline` / `border.heavy` | 1 px rule / 2 px ink | | AORMS web |
| `space.*` | Carbon spacing scale (2, 4, 8, 12, 16, 24, 32, 40, 48 px) | | Carbon; MynaUI `SuiteScale` mapped onto it in Phase 2 |
| `motion.*` | Carbon productive/expressive curves; reduced-motion honoured | | AORMS web §3.5, MynaUI `SuiteMotion` |

## Generation

| Output | Consumer | Replaces |
|---|---|---|
| CSS custom properties + Carbon theme overrides | AORMS-Hub web | Hand-written `:root` in `globals.scss` |
| XAML `ResourceDictionary` (light, dark, high contrast) | AORMS-Works | Hand-kept and `make-variants.mjs` variants in MynaUI |
| Kotlin `ColorScheme`, `Typography`, dimensions | AORMS-Mobile | AORMS-Mobile's theme files |

Tokens are versioned with the package; a token's removal is a major version.
