---
kind: dependency_management
name: npm-based dependency management with lockfile pinning
category: dependency_management
scope:
    - '**'
source_files:
    - package.json
    - package-lock.json
---

This Next.js application uses npm as its package manager and follows a standard single-package dependency model. Dependencies are declared in `package.json` under two sections: runtime dependencies (e.g., `next`, `react`, `mongodb`, `framer-motion`) and development-only tooling (e.g., `typescript`, `tailwindcss`, `eslint`). A `package-lock.json` file is committed alongside the manifest, using lockfileVersion 3 to pin every transitive dependency to an exact resolved tarball URL and integrity hash from the public npm registry (`https://registry.npmjs.org/...`). This ensures deterministic installs across machines and CI.

There is no monorepo/workspace setup — no `pnpm-workspace.yaml`, no `lerna.json`, and no nested `package.json` files. All packages live at the repository root. There is no vendoring strategy (no `vendor/` or `node_modules/` committed), no private npm registry configuration, and no `.npmrc` overriding registries. The project also does not use any automated update tooling such as Dependabot, Renovate, or Greenkeeper; updates are expected to be performed manually via `npm install`.

Runtime vs. dev dependencies are cleanly separated, and TypeScript types for third-party libraries (e.g., `@types/bcryptjs`, `@types/react`, `@types/node`) are installed as explicit devDependencies rather than bundled with their packages.