---
kind: logging_system
name: No structured logging system — bare console output only
category: logging_system
scope:
    - '**'
---

This repository does not implement a logging system. There is no dedicated logger library (e.g., pino, winston, bunyan), no log-level configuration, no structured log fields, and no centralized logging module. The codebase contains zero `console.log` / `console.error` / `console.warn` / `console.info` / `console.debug` calls across all `.ts` and `.tsx` files, and no file or transport sinks are configured anywhere. The only logging-related dependency present is the third-party `debug` package, which is pulled in transitively by ESLint tooling (`eslint-import-resolver-node`, `eslint-plugin-import`) and is never imported or used by application code. Error handling in data-layer helpers (e.g., `src/lib/db.ts`) silently swallows exceptions via empty `catch` blocks rather than emitting any diagnostic output. In short, this project has no logging framework, conventions, or runtime output strategy.