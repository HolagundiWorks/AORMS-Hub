# Security architecture

Status: **Proposed** · Principle 10 · Related: [AUTH_AND_PERMISSIONS](AUTH_AND_PERMISSIONS.md)

## Threats and controls

| Area | Control | Exists today |
|---|---|---|
| Accounts | Better Auth, MFA, device sessions, revocation, password policy (12+ chars in MynaHub) | MynaHub API |
| Authorisation | Server-side checks on every call; RLS by organisation and project; runtime DB role without schema rights | MynaHub API (both); AORMS (RLS) |
| Portals | Portal principals only see their projects and released items; separate route groups | AORMS portals |
| Files | Private by default; size and hash checks; signed, short-lived download URLs; isolated rendering of previews on mobile | MynaHub API, AORMS-Mobile |
| Desktop files | `.acly` writes in transactions with backups; hostile-input rules in the engine (no panics, bounded input) | MynaCAD/AORMS-Works |
| At rest | Organisation's database encryption; optional `AOSENC1`-style protection for local files (from `.osas`) | MynaHub desktop |
| AI | Models see only tool results the caller may see; tool results marked untrusted; writes need confirmation; audit of every call | MynaCAD `agent`, MynaHub `office-agent` |
| Secrets | Never on devices except the user's own credential; server secrets in the organisation's secret store | MynaHub Mobile, MynaHub API |
| Audit | Append-only audit schema for sign-ins, permission changes, releases, AI tool calls | MynaHub API (`audit`), AORMS audit-log page |
| Supply chain | Locked dependencies, licence checks (MynaCAD `cargo xtask licenses`), dependency audit (MynaHub API) | Partly |

## Data protection

- Organisation-owned data: the organisation chooses where the database and storage live, and can export everything (proposed export
  tool in Phase 4).
- Personal data (staff, clients) is limited to what the workflows need; deletion follows retained-deletion rules with legal holds where
  invoices and tax records must be kept (Indian tax record periods apply).
- AI: no data leaves the organisation unless it enables a cloud model (Q-11); prompts and tool calls are logged for audit, not for training,
  unless the organisation opts in.

## Security validation (Phase 8)

Threat model review per app; permission tests per role and project scope (the MynaHub API's RLS tests are the pattern); portal leakage
tests; file access tests; AI prompt-injection tests against the tool layer; penetration test of AORMS Server before a public release.
Earlier AORMS security audits (`docs/esti/SECURITY-AUDIT-2026-10-02.md`, `-10-06.md`) are inputs.
