# Platform guidelines

Status: **Proposed** · Same identity, native behaviour (principle 13)

| Topic | AORMS-Hub (web) | AORMS-Works (Windows) | AORMS-Mobile (Android) |
|---|---|---|---|
| Components | Carbon React | WinUI 3 + AORMS-UI WinUI package | Jetpack Compose (Material 3 structure, AORMS tokens) |
| Navigation | Side navigation with sections; project context in the header | Ribbon tabs per workspace (Drafting, Take-off, Estimate, BBS, Bills); command line in Drafting | Bottom navigation (Today, Projects, Tasks, Site, More); project screens as stacks |
| Input | Mouse and keyboard; full keyboard paths | Keyboard first for CAD: commands, aliases, Ctrl+S everywhere, Ctrl+0 Drafting, Escape cancels | Touch; camera; offline capture |
| Density | Office density, tables | High density, multiple panes | One task per screen |
| Windows/pages | Pages; dialogs for confirmation | One main window; tool windows stay windows (AORMS-Works decision R3) | Full-screen screens; sheets for actions |
| Files | Upload/download | Native file pickers; file associations (`.acly`) | Share sheet, camera, document picker |
| Offline | Not supported | Full | Site capture outbox (proposed) |
| Theme | Light; dark proposed | Light, dark, high contrast | Light, dark |
| Accessibility | Carbon a11y, focus rings | UI Automation names on every control (existing AORMS-Works practice) | TalkBack labels, 48 dp targets |

Shared regardless of platform: names ([BRAND_GUIDELINES](BRAND_GUIDELINES.md)), tokens, status vocabulary, money and quantity formats
(integer paise; units; Indian grouping), date format (dd MMM yyyy), and error-message style (what happened, what was kept, what to do).
