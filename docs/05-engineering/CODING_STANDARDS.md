# Coding standards

Status: **Proposed** · Per language, based on what the repositories already enforce

| Language | Standard | Existing enforcement |
|---|---|---|
| TypeScript (server, web) | `strict` TypeScript; zod at every boundary; ESLint; no `any` in contracts; Drizzle for SQL with reviewed migrations | AORMS `web/` (eslint, tsc), AORMS Server (lint, types, 191 tests) |
| Rust (Works engine, legacy office-core) | `cargo fmt`, `clippy -D warnings`; no `unwrap`/`expect`/`panic!` in non-test code; `unsafe` forbidden except the C ABI host; layering checked | AORMS-Works `cargo xtask ci` (fmt, clippy, tests, assets, layers, licences, UI, wasm) |
| C# (.NET 8, WinUI 3) | Nullable enabled; async all the way; UI thin over services; AutomationIds on interactive controls | AORMS-Works practice |
| C++ (BBS engine) | C++17; warnings as errors under MSVC `/W3 /permissive-`; tests in `bbs_tests` | AORMS-Works `CMakeLists.txt` |
| Kotlin (Mobile) | Kotlin 17, Compose, Hilt; ktlint (proposed); no business rules in view models beyond input validation | AORMS-Mobile |
| Python (AI) | Type hints, pytest, pinned training locks | AORMS-AI |

Cross-cutting:

- **Money** as integer paise; **quantities** with explicit units; never floating money in storage (AORMS web rule).
- **Dates** stored in UTC with the organisation's time zone for display; financial year 1 April–31 March (India profile).
- **Errors** carry a stable code and a user message saying what happened, what was kept and what to do.
- **Logs** never contain secrets or personal data beyond identifiers.
- **Licence headers** (SPDX) on every source file, matching the repository licence (ADR-0012).
