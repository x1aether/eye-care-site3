# Eye Care - Full Project Audit, Cleanup & Production Prep

## Phase 1: Critical Bug Fixes & Security

### 1.1 Fix Middleware (BLOCKING BUG)
- **Problem**: `src/middleware.ts` redirects ALL unauthenticated users to `/login`, blocking `/shop`, `/product/*`, `/about`, `/contact` etc.
- **Fix**: Add public page routes (`/`, `/shop`, `/product/*`, `/about`, `/contact`, `/order-tracking`, `/compare`, `/wishlist`, `/cart`) to the allowed list. Only protect `/account/*`, `/dashboard`, `/checkout`, `/admin/*`.

### 1.2 Fix Home Page (BLOCKING BUG)
- **Problem**: `src/app/page.tsx` is just a redirect to login/account - no actual home page content renders.
- **Fix**: Replace with a proper home page that renders the existing home components (`HeroBanner`, `CollectionBanner`, `ShopByFrameShape`, `FeaturedBrands`, `CustomerReviews`, `InstagramGallery`, `Newsletter`).

### 1.3 Fix Admin Stats API
- **Problem**: `src/app/api/admin/stats/route.ts` reads from JSON files directly (`fs.readFile`) instead of using MongoDB via `src/lib/db.ts`.
- **Fix**: Rewrite to use `readCollection()` from `db.ts` for products, orders, users.

### 1.4 Fix Password Security
- **Problem**: `src/lib/auth.ts` uses `hashed_` prefix instead of real hashing.
- **Fix**: Install `bcryptjs` and implement proper password hashing/verification.

### 1.5 Fix Header Navigation
- **Problem**: Header doesn't differentiate guest/authenticated/admin users. Always shows dashboard link, no login/register for guests.
- **Fix**: Use `useAuth()` to conditionally render:
  - Guest: Home, Shop, Categories, Login, Register
  - Customer: Home, Shop, Account, Orders, Cart, Wishlist, Logout
  - Admin: Customer items + Admin Dashboard

### 1.6 Add Missing .env Variables
- Add `NEXT_PUBLIC_APP_URL` to `.env`

---

## Phase 2: Project Cleanup

### 2.1 Clean Data Files
- **`data/users.json`**: Remove test user "osam" (id: `user_MRKS6LLQJPB74Y`). Keep admin and one demo customer. Fix admin passwordHash to use bcryptjs format.
- **`data/products.json`**: Trim to one product per category (8 products max). Ensure valid image paths (all use `/images/products/placeholder.jpg`).
- **`data/orders.json`, `data/cart.json`, `data/wishlist.json`**: Clean or empty test data.

### 2.2 Clean src/data/products.ts
- Keep one product per category: Sunglasses (Ray-Ban Aviator), Prescription (Warby Parker Welty), Blue Light (Warby Parker Chamberlain), Fashion (Gentle Monster HER 01), Sports (Oakley Radar EV), Reading (Warby Parker Percey), Accessories (Premium Lens Cloth), and one more Sunglasses (Persol 649).
- Remove duplicates (keep IDs 1, 3, 5, 7, 9, 12, 15 = 7 products, one per unique category).

### 2.3 Remove Unused Imports/Dead Code
- Review all files for unused imports, dead code, and unnecessary eslint-disable comments.

### 2.4 Fix Account Sub-pages
- Account layout references `/account/orders`, `/account/profile`, `/account/addresses`, `/account/notifications` which don't exist.
- Create minimal placeholder pages for these routes, or simplify the sidebar to only show existing routes.

---

## Phase 3: Complete i18n System (Arabic/English)

### 3.1 Create Translation Files
- Create `src/locales/en/common.ts` and `src/locales/ar/common.ts` with comprehensive translations.
- Export as typed objects covering ALL UI text: nav, footer, pages, forms, buttons, errors, empty states, admin, etc.

### 3.2 Rewrite LanguageContext
- **Problem**: Current `LanguageContext.tsx` has limited translations inline, doesn't persist preference.
- **Fix**: 
  - Import from locale files
  - Save language to `localStorage` (`eyecare-language`)
  - Restore on mount
  - Support nested key lookup

### 3.3 Update All Components to Use `t()` 
- Every component with hardcoded text must use `useLanguage().t()`:
  - `Header.tsx` - nav links, menu labels
  - `Footer.tsx` - all section headers, links, newsletter
  - `page.tsx` (home) - all headings, CTAs
  - `ShopPageClient.tsx` - filters, sort labels, empty states
  - `cart/page.tsx` - all labels
  - `checkout/page.tsx` - all form labels, buttons
  - `login/page.tsx`, `register/page.tsx` - form labels, messages
  - `account/layout.tsx` - sidebar labels
  - `wishlist/page.tsx`, `compare/page.tsx` - all text
  - `admin/layout.tsx` - sidebar, topbar
  - `admin/dashboard/page.tsx` - stats, quick actions
  - `admin/products/page.tsx` - table headers, buttons
  - `admin/orders/page.tsx` - table headers, status labels
  - `admin/users/page.tsx` - table headers, labels
  - `admin/settings/page.tsx` - form labels
  - All UI components (Button, EmptyState, etc.)

### 3.4 RTL Support
- Add RTL CSS utilities to `globals.css`
- Ensure `document.documentElement.dir` updates correctly on language switch
- Fix layout issues for RTL in Header, Footer, admin sidebar, forms, tables

---

## Phase 4: Admin Dashboard Redesign

### 4.1 Admin Layout (`admin/layout.tsx`)
- Modern sidebar with gradient/brand header
- Active route highlighting with accent color
- Better icon sizing and spacing
- Collapsible mobile sidebar with smooth animation
- User avatar + name in sidebar footer
- Notification badge indicator

### 4.2 Dashboard Page (`admin/dashboard/page.tsx`)
- Redesign stat cards with gradients and better visual hierarchy
- Add recent orders table preview
- Add top products section
- Better quick action cards with icons
- Revenue chart placeholder section
- Improve loading skeleton

### 4.3 Products Page
- Better card-based grid option alongside table
- Improved action buttons with tooltips
- Better empty state
- Better mobile responsiveness (card layout on mobile)

### 4.4 Orders Page
- Improved status badges
- Better modal design
- Status update dropdown in modal
- Better mobile table (card layout)

### 4.5 Users Page
- Improved user cards
- Better modal design
- Role management controls

### 4.6 Settings Page
- Clean form layout with sections
- Better save/cancel buttons
- Input validation feedback

---

## Phase 5: Frontend UI Improvements

### 5.1 Fix Responsive Issues
- Review and fix mobile layouts (320px-480px) across all pages
- Ensure tablet layouts work (768px)
- Fix any overflow issues

### 5.2 Improve Home Page Design
- Hero section with proper CTA
- Featured categories grid
- Best sellers section
- Brand showcase
- Newsletter signup

### 5.3 Fix Navbar UX
- Add language switcher visible on mobile
- Better mobile menu with all navigation options
- Smooth transitions

### 5.4 Improve Empty States
- Cart, Wishlist, Compare, Orders - all need proper empty states with CTAs

---

## Phase 6: Build & Final Verification

### 6.1 TypeScript & Build
- Run `npm run build` and fix all errors
- Fix all TypeScript strict mode errors
- Fix all ESLint warnings

### 6.2 Verify All Routes
- Test every page route works
- Verify auth flow (register, login, session, logout)
- Verify admin protection
- Verify cart/checkout flow

### 6.3 Final Checklist
- No broken imports
- No broken image paths
- No hardcoded untranslated text
- RTL works correctly
- Admin dashboard fully functional
- Build passes clean

---

## Key Files to Modify (Summary)
- `src/middleware.ts` - Fix route protection
- `src/app/page.tsx` - Proper home page
- `src/app/layout.tsx` - RTL/lang attribute support
- `src/components/layout/Header.tsx` - Role-based nav + i18n
- `src/components/layout/Footer.tsx` - i18n
- `src/context/LanguageContext.tsx` - Full i18n system
- `src/lib/auth.ts` - bcryptjs
- `src/lib/translation.ts` - Remove (replaced by locale files)
- `src/app/api/admin/stats/route.ts` - Use MongoDB
- `src/app/admin/layout.tsx` - Redesign
- `src/app/admin/dashboard/page.tsx` - Redesign
- `src/app/admin/products/page.tsx` - Redesign
- `src/app/admin/orders/page.tsx` - Redesign
- `src/app/admin/users/page.tsx` - Redesign
- `src/app/admin/settings/page.tsx` - Redesign
- `data/users.json` - Clean + bcryptjs hashes
- `data/products.json` - Trim duplicates
- `package.json` - Add bcryptjs
- `src/locales/en/common.ts` - NEW
- `src/locales/ar/common.ts` - NEW
- `src/app/globals.css` - RTL utilities

## Files to Create
- `src/locales/en/common.ts`
- `src/locales/ar/common.ts`
- `src/app/account/orders/page.tsx` (if missing)
- `src/app/account/profile/page.tsx` (if missing)

## Files to Delete (unused)
- `src/lib/translation.ts` (replaced by new i18n system)
- `data/image-library.json` (if unused by API)
- `data/coupons.json` (already in constants.ts)

## Not Changing
- Keep Next.js App Router architecture
- Keep MongoDB + JSON migration approach
- Keep all context providers (Auth, Cart, Wishlist, Compare, Theme, Language, RecentlyViewed)
- Keep all existing API routes
- Keep public/images folder structure
