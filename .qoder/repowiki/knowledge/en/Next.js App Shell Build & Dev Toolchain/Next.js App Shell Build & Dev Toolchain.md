---
kind: build_system
name: Next.js App Shell Build & Dev Toolchain
category: build_system
scope:
    - '**'
source_files:
    - package.json
    - next.config.ts
    - tsconfig.json
    - tailwind.config.ts
    - .eslintrc.json
---

This project uses a minimal, Next.js-centric build system with no custom Makefiles, Dockerfiles, or CI pipelines. The entire build and development workflow is driven by the Next.js framework and npm scripts.

Build toolchain:
- Framework: Next.js 15 (App Router) — next dev, next build, next start are the only entry points defined in package.json.
- TypeScript: Strict mode enabled (strict: true, noEmit: true), ES2017 target, bundler module resolution, path alias @/* to ./src/*, incremental compilation via the Next plugin.
- Styling pipeline: Tailwind CSS 3 + PostCSS + Autoprefixer; theme extensions define a luxury color palette, glassmorphism shadows/animations, and Inter/Playfair font families.
- Linting: ESLint extends next/core-web-vitals and next/typescript; no-explicit-any and no-require-imports are disabled, unused vars warned with _ prefix ignored.

Runtime configuration:
- next.config.ts whitelists Unsplash image domains for Image optimization.
- .env holds environment variables (e.g., MongoDB URI); data layer reads from flat JSON fixtures under data/ at runtime rather than a live database.

What is NOT present:
- No Dockerfile, docker-compose.yml, Makefile, shell build scripts, or GitHub Actions / CI YAML files were found anywhere in the repository.
- No monorepo tooling (Turborepo, Nx, pnpm workspaces) — single package.json at the root.
- No separate staging/prod build variants; next build produces the production artifact directly.

Developer conventions implied by the config:
- All source lives under src/ and is imported via the @/ alias.
- TypeScript must compile cleanly under strict rules before running next build.
- Styling changes go through Tailwind utility classes plus the centralized tailwind.config.ts theme extensions.
- Linting is enforced via next lint but does not block builds.