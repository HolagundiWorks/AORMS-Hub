# Component registry

Status: **verified** (exists) unless marked. Engines are in [ENGINE-REGISTRY](ENGINE-REGISTRY.md); this file lists reusable components,
libraries, SDKs, clients, models and shared services.

| Component | Kind | Repository · path | Language | Consumers | Status |
|---|---|---|---|---|---|
| AORMS-UI design tokens | Design tokens (CSS, XAML, Compose) | AORMS-UI `design-tokens/` | JSON + JS generator | intended: all apps | implemented, not adopted |
| `Aorms.Ui` | WinUI controls, themes, widgets (Pomodoro, Calculator), navigation | AORMS-UI `Aorms.Ui/`; copy in AORMS-Works `app/Aorms.Ui` | C#/XAML | AORMS-Works | implemented (two copies, D-6-style duplication) |
| Brand art and generator | Marks, icons, tiles, AI orb | AORMS-UI `brand/`, `tools/Brand` | C# | all apps | implemented |
| Carbon presentation layer | `BigStat`, `PlanGlyph`, `PhaseStrip`, `ProjectCard`, `PanelSlide`, schedule tables | AORMS-Hub `web/components/aorms` | TSX | AORMS-Hub | implemented |
| Mobile UI kit | `AormsField`/`AormsCard` (today `Archi*`), Carbon colour system, typography | AORMS-Mobile `ui/theme` | Kotlin | AORMS-Mobile | implemented |
| Works API contract and client | zod schemas, routes `/api/works/v1`; client in AORMS-Works | AORMS-Hub `web/lib/works`; AORMS-Works `Office.Shared` | TS, C# | AORMS-Works ↔ AORMS-Hub | implemented |
| Mobile API contract | `mobile-connection-v1.json`, route schemas | AORMS-Hub `apps/server/contracts`, `src/*-contract.ts` | TS | AORMS-Mobile | implemented |
| Supabase clients and auth bridge | office/platform clients, cookie separation, identity bridge | AORMS-Hub `web/lib/supabase`, `lib/platform`, `lib/auth` | TS | AORMS-Hub | implemented; bridge retired by ADR-0014 |
| Data models | Drizzle schemas (`core`, `studio`, `access`, `auth`, `audit`); Supabase migrations (114 office + 55 platform, including 0113); `.acly` schema; Room schema 34 | each repository | TS, SQL, Rust/C#, Kotlin | owners | implemented |
| Project file library | `.acly` open/save, leases, sessions, revisions, backups | AORMS-Works `Office.Shared`, crate `aorms-project-file` | C#, Rust | AORMS-Works | implemented |
| AI tool layers | allow-listed tools: ESTI tools (`web/lib/ai/tools`), `aorms-ai-tools`, AORMS-AI tool catalogue | three repositories | TS, Rust, Python | ESTI, AORMS-Works | implemented; one contract proposed (ADR-0009) |
| Email, calendar, Drive connectors | `lib/email`, `lib/calendar` (ICS), `lib/drive` | AORMS-Hub | TS | AORMS-Hub | implemented |
| Payments (Razorpay) | order/webhook handling | AORMS-Hub `lib/platform/razorpay.ts`, `app/api/razorpay` | TS | licences (removed by ADR-0013), ConnectDeX (D-2) | implemented |
