---
kind: frontend_style
name: Tailwind-based Luxury Design System with CSS Variables and Dark Mode
category: frontend_style
scope:
    - '**'
source_files:
    - tailwind.config.ts
    - src/app/globals.css
    - postcss.config.mjs
    - src/app/layout.tsx
---

The Eye Care eyewear app uses a Tailwind CSS–driven design system built around a luxury aesthetic. Styling is centralized in `tailwind.config.ts` and `src/app/globals.css`, with component-level classes composed from shared tokens rather than ad-hoc styles.

**Core approach**
- **Tailwind v3 + PostCSS + Autoprefixer** (`postcss.config.mjs`) as the build pipeline.
- **Design tokens via CSS custom properties** (`--background`, `--foreground`, `--card`, `--border`, `--muted`, `--accent`) defined under `:root` and `.dark` in `globals.css`, enabling runtime theme switching without rebuilds.
- **Dark mode via class strategy** (`darkMode: "class"` in `tailwind.config.ts`), toggled by applying the `dark` class on `<html>`/`<body>`.
- **Google Fonts injected as CSS variables** — `Inter` → `--font-inter`, `Playfair_Display` → `--font-playfair` — referenced through `theme.extend.fontFamily` so components use `font-sans` / `font-display` utilities.

**Theme palette**
A bespoke `luxury.*` color scale is extended in Tailwind:
- `luxury.black (#0A0A0A)`, `luxury.white (#FAFAFA)`, `luxury.gray (#1A1A1A)`, `luxury.silver (#C0C0C0)`, `luxury.gold (#C9A962)`, `luxury.gold-light (#E8D5A3)`.
These are used consistently across pages and components for backgrounds, text, borders, and accents (e.g., `bg-luxury-gold`, `text-luxury-gold`, `border-luxury-black`).

**Shared component layer**
`globals.css @layer components` defines reusable composition classes that encapsulate common UI patterns:
- Glass-morphism: `.glass`, `.glass-dark`
- Buttons: `.btn-primary`, `.btn-secondary`, `.btn-gold`
- Layout helpers: `.section-padding`, `.container-luxury`
- Typography: `.heading-display`, `.heading-section`, `.text-gradient-gold`
- Loading states: `.skeleton`, `.shimmer`
Components throughout the app compose these classes instead of writing inline style blocks.

**Responsive & RTL strategy**
- Breakpoint-driven responsive classes (`sm:`, `md:`, `lg:`, `xl:`) applied directly in JSX.
- Utility classes like `.responsive-grid`, `.responsive-container`, `.responsive-text`, `.responsive-padding` standardize spacing and grid layouts.
- Full RTL support via `[dir="rtl"]` selectors in `@layer utilities` (flipped transforms, reversed margins, right-aligned text, Arabic font fallback).

**Animation system**
Custom keyframes and animations are declared in `tailwind.config.ts` (`fadeIn`, `slideUp`, `shimmer`) and consumed via utility classes (`animate-fade-in`, `animate-slide-up`, `animate-shimmer`).

**Conventions developers should follow**
1. Use `luxury.*` tokens for all colors; avoid hard-coded hex values in components.
2. Compose UI from `@layer components` classes (`.btn-*`, `.glass`, `.section-padding`) rather than re-typing long Tailwind chains.
3. Apply dark-mode variants with the `dark:` prefix on every tokenized class.
4. Prefer `font-sans` / `font-display` over direct font-family strings.
5. Use `.responsive-*` utilities for consistent spacing and grid behavior across breakpoints.
6. For RTL-aware components, rely on the provided `[dir="rtl"]` utilities instead of manual overrides.