# AORMS Suite — ecosystem architecture

Status: **Proposed** target (ADR-0013, ADR-0014 pending); the current state is in [EXISTING-STATE-AUDIT](EXISTING-STATE-AUDIT.md). This is the
master document; the suite plan ([../README.md](../README.md)) and its ADRs remain the decision record.

```mermaid
flowchart TB
    subgraph Apps["Applications"]
        HUB["AORMS-Hub<br/>web · office, projects, portals, ESTI"]
        WORKS["AORMS-Works<br/>Windows · drafting, take-off, estimating"]
        MOB["AORMS-Mobile<br/>Android · site, tasks, approvals"]
    end
    subgraph Foundations
        ID["AORMS-Identity<br/>accounts · organisations · roles · tokens"]
        UI["AORMS-UI<br/>design tokens · WinUI library · brand"]
        AI["AORMS-AI<br/>models · evaluation · tool contract"]
    end
    SRV["AORMS Server<br/>business APIs · sync · files · audit"]
    DB[("Organisation-owned PostgreSQL")]
    HUB & WORKS & MOB --> ID
    HUB & WORKS & MOB --> SRV --> DB
    SRV --> ID
    UI -. tokens .-> HUB & WORKS & MOB
    AI -. models, tools .-> HUB & WORKS
```

| Principle (brief § 10) | How it is applied |
|---|---|
| Modular, independently maintainable | One responsibility per repository; contracts between them ([REPOSITORY-REGISTRY](REPOSITORY-REGISTRY.md)) |
| Separation of concerns | Identity, business data, design and AI are separate foundations; licensing and support are deferred, not mixed in |
| Native performance | WinUI + Rust/C++ on Windows, Kotlin/Compose on Android, the web only for AORMS-Hub |
| Minimal dependencies | The registries list every dependency; new ones need an ADR |
| Reuse without over-abstraction | One copy of each rule ([ENGINE-REGISTRY](ENGINE-REGISTRY.md)); shared tokens, not shared UI code across platforms |
| Provider independence | Standard PostgreSQL, OIDC, S3-compatible storage; Supabase and Hostinger are current operations, not lock-in |
| Consistent brand | [BRANDING-STANDARDS](BRANDING-STANDARDS.md), [DESIGN_SYSTEM](../04-design/DESIGN_SYSTEM.md) |
| Backward compatibility | Compatibility readers for data users already hold (D-3) |
| Security and privacy | Tokens verified against AORMS-Identity; RLS on business data; audit; local AI by default |
| Documentation-driven | This folder is the source of truth; changes update it in the same pull request |
| Licence compliance | [LICENSE-COMPLIANCE](LICENSE-COMPLIANCE.md) |
| Extensibility without premature work | Licensing, support and hosting are recorded in [DEFERRED-DECISIONS](DEFERRED-DECISIONS.md), not built |
