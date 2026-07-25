---
kind: configuration_system
name: Environment & Runtime Configuration
category: configuration_system
scope:
    - '**'
source_files:
    - .env
    - src/lib/db.ts
    - src/middleware.ts
    - next.config.ts
    - tailwind.config.ts
    - data/settings.json
---

The application uses a minimal, Next.js-native configuration system with no dedicated config library. Configuration is split across three layers:

1. Environment variables (.env) — The only runtime secrets and service endpoints are declared in the root .env: MONGODB_URI, MONGODB_DB (MongoDB connection string and database name), NEXT_PUBLIC_APP_URL (public-facing base URL used by the root layout for canonical links). NODE_ENV is consumed indirectly via process.env.NODE_ENV === 'production' to control cookie security flags in src/lib/auth.ts. Variables are read directly from process.env at module load time in src/lib/db.ts and src/app/layout.tsx. Missing MONGODB_URI causes a hard error at startup.

2. Build-time framework configs (TypeScript files) — Static configuration lives in plain TS config files: next.config.ts declares allowed remote image hosts (images.unsplash.com, plus.unsplash.com); tailwind.config.ts extends Tailwind with brand tokens (luxury.* colors, fonts, shadows, animations) and sets darkMode: class; tsconfig.json, postcss.config.mjs, .eslintrc.json define project-wide compiler/lint/style rules. These files are committed to source and not intended to vary per environment.

3. Seed/runtime settings (data/settings.json) — Store-level business settings (store name, currency, shipping rates, social links, maintenance mode, registration toggle, email toggles) are persisted as a JSON fixture under data/settings.json. This file is treated as seed data that gets migrated into MongoDB on first run via ensureMigrated() in src/lib/db.ts; it is not loaded dynamically at request time.

Runtime behavior: On server start, src/lib/db.ts reads MONGODB_URI / MONGODB_DB, throws if the URI is absent, caches a single MongoClient and Db instance, and runs a one-shot migration that copies every known collection from data/*.json into Mongo if empty. src/middleware.ts enforces route-level access policy using cookies (eyecare_session) and a hardcoded whitelist of public prefixes. No feature-flag system, no config hot-reload, no per-environment file variants are referenced.

Conventions developers should follow: Add new secrets only to .env and consume them via process.env.X in server-side code; do not prefix with NEXT_PUBLIC_ unless the value must be available in the browser bundle. Keep build-time overrides (image hosts, theme tokens) in their respective *.config.ts files. Treat data/settings.json as immutable seed data; changes take effect after the next server restart once the migration has run. Do not introduce ad-hoc config loaders — rely on the existing src/lib/db.ts helpers and the middleware whitelist.