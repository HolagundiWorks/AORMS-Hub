# Deployment strategy

Status: **Proposed** · Organisation-owned by default (principle 5)

```mermaid
flowchart LR
    subgraph OrgInfra[Organisation's infrastructure]
        C[AORMS Server container] --> PG[(PostgreSQL / Neon)]
        C --> S3[(Object storage)]
        C --> W[Hub web container]
        C --> M[Model endpoint<br/>llama.cpp / Ollama]
        RP[Reverse proxy + TLS] --> W & C
    end
    U[Browsers, phones] --> RP
    PC[AORMS-Works PCs] --> RP
```

| Component | Packaging | Today |
|---|---|---|
| AORMS Server | OCI container; also a Neon Functions bundle (prepared in the desktop hub, publication deferred) | AORMS Server Dockerfile + Neon Functions adapter |
| AORMS-Hub web | Next.js container (or static + server functions) | Not deployed while the suite is in development (2026-12-01); hosting is decided before the first deployment |
| Database | Neon project or any PostgreSQL 16+; migrations applied by a separate owner role; the runtime role is limited (the desktop hub BYON tooling) | the desktop hub `cloud/` setup/check/apply |
| Object storage | Any S3-compatible service | the desktop hub private attachments |
| Model endpoint | llama.cpp server or Ollama container; optional GPU | ESTI uses Ollama |
| AORMS-Works | Signed Windows installer (Inno Setup), per-user | AORMS-Works `installer/` |
| AORMS-Mobile | Signed APK/AAB; Play Store and direct download | AORMS-Mobile `docs/store` |

Setup path for an organisation: `npm run setup` in `apps/server` (the desktop hub's BYON setup, implemented: `setup -- apply` / `check`) creates the database roles, applies migrations, checks
grants, bootstraps the owner account (one-time token), and prints the URLs to give staff. HCW-managed hosting (Q-10) runs the same steps.
