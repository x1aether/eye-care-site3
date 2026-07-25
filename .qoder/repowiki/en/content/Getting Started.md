# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/app/page.tsx](file://src/app/page.tsx)
- [src/middleware.ts](file://src/middleware.ts)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/context/WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [src/context/CompareContext.tsx](file://src/context/CompareContext.tsx)
- [src/context/LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [src/context/ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [src/context/RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)
- [src/components/layout/Footer.tsx](file://src/components/layout/Footer.tsx)
- [src/components/layout/Providers.tsx](file://src/components/layout/Providers.tsx)
- [src/app/admin/dashboard/page.tsx](file://src/app/admin/dashboard/page.tsx)
- [src/app/shop/page.tsx](file://src/app/shop/page.tsx)
- [src/app/product/[slug]/page.tsx](file://src/app/product/[slug]/page.tsx)
- [src/app/cart/page.tsx](file://src/app/cart/page.tsx)
- [src/app/login/page.tsx](file://src/app/login/page.tsx)
- [src/app/register/page.tsx](file://src/app/register/page.tsx)
- [src/app/account/profile/page.tsx](file://src/app/account/profile/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/app/api/auth/logout/route.ts](file://src/app/api/auth/logout/route.ts)
- [src/app/api/auth/me/route.ts](file://src/app/api/auth/me/route.ts)
- [src/app/api/auth/register/route.ts](file://src/app/api/auth/register/route.ts)
- [src/app/api/orders/route.ts](file://src/app/api/orders/route.ts)
- [src/app/api/orders/[id]/route.ts](file://src/app/api/orders/[id]/route.ts)
- [src/app/api/users/route.ts](file://src/app/api/users/route.ts)
- [src/app/api/notifications/route.ts](file://src/app/api/notifications/route.ts)
- [src/app/api/admin/products/route.ts](file://src/app/api/admin/products/route.ts)
- [src/app/api/admin/products/[id]/route.ts](file://src/app/api/admin/products/[id]/route.ts)
- [src/app/api/admin/settings/route.ts](file://src/app/api/admin/settings/route.ts)
- [src/app/api/admin/stats/route.ts](file://src/app/api/admin/stats/route.ts)
- [src/app/api/admin/images/route.ts](file://src/app/api/admin/images/route.ts)
- [src/app/api/admin/images/[id]/route.ts](file://src/app/api/admin/images/[id]/route.ts)
- [src/app/api/admin/users/route.ts](file://src/app/api/admin/users/route.ts)
</cite>

## Table of Contents
1. Introduction
2. Project Structure
3. Core Components
4. Architecture Overview
5. Detailed Component Analysis
6. Dependency Analysis
7. Performance Considerations
8. Troubleshooting Guide
9. Conclusion
10. Appendices

## Introduction
This guide helps you get started with the Eye Care e-commerce platform, a Next.js-based eyewear store application. It covers project goals, key features, installation requirements, environment setup, and step-by-step instructions to run the app locally. You will also learn how to navigate the storefront, access the admin dashboard, and perform common tasks. The technology stack includes Next.js (App Router), React, TypeScript, Tailwind CSS, and Context API for client state management.

Key goals:
- Provide a modern, responsive eyewear shopping experience
- Offer an admin dashboard for product, order, user, and settings management
- Support authentication, cart, wishlist, compare, notifications, and multi-language/theme capabilities
- Use file-based routing and server routes for APIs

Key features:
- Storefront pages: Home, Shop, Product Detail, Cart, Checkout, Compare, Wishlist, Account, Contact, About
- Admin Dashboard: Products, Orders, Users, Images, Settings, Stats
- Authentication: Login, Register, Logout, Me endpoints
- Client state via Context API: Auth, Cart, Wishlist, Compare, Language, Theme, Recently Viewed
- Server-side APIs under src/app/api for orders, users, notifications, and admin operations
- Styling with Tailwind CSS and PostCSS configuration

[No sources needed since this section doesn't analyze specific files]

## Project Structure
The repository follows Next.js App Router conventions:
- src/app: Pages and layouts using file-based routing
- src/components: Reusable UI components grouped by feature
- src/context: Global client state via Context API
- src/lib: Utilities, database helpers, auth utilities, translations
- src/locales: i18n strings for English and Arabic
- data: Static JSON datasets used by the app
- public/images: Static assets for avatars, banners, brands, categories, hero, icons, logos, products
- Configuration files at root: package.json, next.config.ts, tailwind.config.ts, postcss.config.mjs, tsconfig.json, .eslintrc.json

```mermaid
graph TB
A["src/app"] --> B["Pages & Layouts"]
A --> C["API Routes"]
D["src/components"] --> E["UI & Feature Components"]
F["src/context"] --> G["Global State (Context API)"]
H["src/lib"] --> I["DB, Auth, Utils, Translations"]
J["data"] --> K["Static JSON Data"]
L["public/images"] --> M["Static Assets"]
N["Config Files"] --> O["Next.js, Tailwind, PostCSS, TS, ESLint"]
```

**Diagram sources**
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/app/page.tsx](file://src/app/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)
- [src/components/layout/Footer.tsx](file://src/components/layout/Footer.tsx)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

**Section sources**
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/app/page.tsx](file://src/app/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)
- [src/components/layout/Footer.tsx](file://src/components/layout/Footer.tsx)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

## Core Components
- Application shell and layout: Root layout defines global structure and providers
- Header and Footer: Navigation and site-wide UI elements
- Providers: Centralized context providers for theme, language, auth, cart, wishlist, compare, recently viewed
- Context modules:
  - AuthContext: Manages login state and session
  - CartContext: Manages cart items and totals
  - WishlistContext: Manages saved items
  - CompareContext: Manages comparison list
  - LanguageContext: Manages locale selection
  - ThemeContext: Manages light/dark mode
  - RecentlyViewedContext: Tracks recently viewed products
- Database and Auth utilities:
  - db.ts: Data access helpers
  - auth.ts: Authentication helpers and middleware integration

**Section sources**
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)
- [src/components/layout/Footer.tsx](file://src/components/layout/Footer.tsx)
- [src/components/layout/Providers.tsx](file://src/components/layout/Providers.tsx)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/context/WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [src/context/CompareContext.tsx](file://src/context/CompareContext.tsx)
- [src/context/LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [src/context/ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [src/context/RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)

## Architecture Overview
High-level architecture:
- Frontend: Next.js App Router pages and components
- Client state: Context API for shared UI state
- APIs: Route handlers under src/app/api for REST-like endpoints
- Data layer: Local JSON data and optional persistence via lib/db
- Middleware: Request processing and route protection
- Styling: Tailwind CSS with PostCSS

```mermaid
graph TB
subgraph "Frontend"
P["Pages (src/app)"]
C["Components (src/components)"]
X["Context (src/context)"]
end
subgraph "Backend"
R["Route Handlers (src/app/api)"]
M["Middleware (src/middleware.ts)"]
L["Lib (src/lib)"]
end
subgraph "Data"
J["JSON Data (data/)"]
IMG["Images (public/images)"]
end
P --> C
P --> X
P --> R
R --> L
R --> J
M --> R
C --> X
P --> IMG
```

**Diagram sources**
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/app/page.tsx](file://src/app/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/middleware.ts](file://src/middleware.ts)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)

## Detailed Component Analysis

### Installation and Environment Setup
- Prerequisites:
  - Node.js version as specified in package.json engines or recommended by Next.js
  - npm or your preferred package manager
- Steps:
  1. Clone the repository
  2. Install dependencies using your package manager
  3. Configure environment variables if required by the app (e.g., secrets, database URLs)
  4. Run the development server
- Notes:
  - Tailwind CSS is configured via tailwind.config.ts and postcss.config.mjs
  - TypeScript is enabled via tsconfig.json
  - ESLint is configured via .eslintrc.json

**Section sources**
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

### Running the Application Locally
- Development server:
  - Start the dev server using the script defined in package.json
  - Open the local URL shown in the terminal
- Build and preview:
  - Build the production bundle
  - Serve the build output locally to verify production behavior

**Section sources**
- [package.json](file://package.json)

### Basic Usage Examples
- Navigate the storefront:
  - Home page: Visit the root route
  - Shop: Browse products and filters
  - Product detail: Click a product to view details
  - Cart: Add items and proceed to checkout
  - Account: Manage profile, addresses, orders, notifications
- Access the admin dashboard:
  - Go to the admin area and use the dashboard to manage products, orders, users, images, settings, and stats
- Authentication flows:
  - Login/Register: Create accounts and sign in
  - Protected routes: Some areas require authentication

**Section sources**
- [src/app/page.tsx](file://src/app/page.tsx)
- [src/app/shop/page.tsx](file://src/app/shop/page.tsx)
- [src/app/product/[slug]/page.tsx](file://src/app/product/[slug]/page.tsx)
- [src/app/cart/page.tsx](file://src/app/cart/page.tsx)
- [src/app/login/page.tsx](file://src/app/login/page.tsx)
- [src/app/register/page.tsx](file://src/app/register/page.tsx)
- [src/app/account/profile/page.tsx](file://src/app/account/profile/page.tsx)
- [src/app/admin/dashboard/page.tsx](file://src/app/admin/dashboard/page.tsx)

### Authentication Flow
Client-to-server flow for login:
- User submits credentials on the login page
- Client calls the login API route
- Server validates credentials and returns session/token
- Client updates AuthContext and redirects to protected routes

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "Login Page"
participant API as "Auth Login Route"
participant AUTH as "Auth Lib"
participant CTX as "AuthContext"
U->>FE : "Enter email/password"
FE->>API : "POST /api/auth/login"
API->>AUTH : "Validate credentials"
AUTH-->>API : "Result"
API-->>FE : "Session/token"
FE->>CTX : "Update auth state"
FE-->>U : "Redirect to protected route"
```

**Diagram sources**
- [src/app/login/page.tsx](file://src/app/login/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)

**Section sources**
- [src/app/login/page.tsx](file://src/app/login/page.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/app/api/auth/logout/route.ts](file://src/app/api/auth/logout/route.ts)
- [src/app/api/auth/me/route.ts](file://src/app/api/auth/me/route.ts)
- [src/app/api/auth/register/route.ts](file://src/app/api/auth/register/route.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)

### Shopping Flow
End-to-end flow from browsing to cart:
- User browses shop and selects a product
- Adds item to cart via CartContext
- Reviews cart and proceeds to checkout

```mermaid
flowchart TD
Start(["Open Shop"]) --> Browse["Browse Products"]
Browse --> Select["Select Product"]
Select --> AddCart["Add to Cart"]
AddCart --> UpdateCtx["Update CartContext"]
UpdateCtx --> Review["Review Cart"]
Review --> Checkout["Proceed to Checkout"]
Checkout --> End(["Complete Order"])
```

**Diagram sources**
- [src/app/shop/page.tsx](file://src/app/shop/page.tsx)
- [src/app/product/[slug]/page.tsx](file://src/app/product/[slug]/page.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/app/cart/page.tsx](file://src/app/cart/page.tsx)

**Section sources**
- [src/app/shop/page.tsx](file://src/app/shop/page.tsx)
- [src/app/product/[slug]/page.tsx](file://src/app/product/[slug]/page.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/app/cart/page.tsx](file://src/app/cart/page.tsx)

### Admin Operations
Admin actions such as managing products and viewing stats:
- Admin pages call corresponding API routes
- APIs interact with data layer and return results to the UI

```mermaid
sequenceDiagram
participant A as "Admin UI"
participant API as "Admin API"
participant DB as "Data Layer"
A->>API : "GET /api/admin/stats"
API->>DB : "Fetch stats"
DB-->>API : "Stats data"
API-->>A : "Return stats"
A->>API : "POST /api/admin/products"
API->>DB : "Create product"
DB-->>API : "Success"
API-->>A : "Product created"
```

**Diagram sources**
- [src/app/admin/dashboard/page.tsx](file://src/app/admin/dashboard/page.tsx)
- [src/app/api/admin/stats/route.ts](file://src/app/api/admin/stats/route.ts)
- [src/app/api/admin/products/route.ts](file://src/app/api/admin/products/route.ts)
- [src/lib/db.ts](file://src/lib/db.ts)

**Section sources**
- [src/app/admin/dashboard/page.tsx](file://src/app/admin/dashboard/page.tsx)
- [src/app/api/admin/products/route.ts](file://src/app/api/admin/products/route.ts)
- [src/app/api/admin/products/[id]/route.ts](file://src/app/api/admin/products/[id]/route.ts)
- [src/app/api/admin/settings/route.ts](file://src/app/api/admin/settings/route.ts)
- [src/app/api/admin/stats/route.ts](file://src/app/api/admin/stats/route.ts)
- [src/app/api/admin/images/route.ts](file://src/app/api/admin/images/route.ts)
- [src/app/api/admin/images/[id]/route.ts](file://src/app/api/admin/images/[id]/route.ts)
- [src/app/api/admin/users/route.ts](file://src/app/api/admin/users/route.ts)
- [src/lib/db.ts](file://src/lib/db.ts)

### Context API Overview
Client state is managed through multiple contexts:
- AuthContext: Session and user info
- CartContext: Items, quantities, totals
- WishlistContext: Saved items
- CompareContext: Comparison list
- LanguageContext: Locale switching
- ThemeContext: Light/dark mode
- RecentlyViewedContext: History of viewed products

```mermaid
classDiagram
class AuthContext {
+state
+actions
}
class CartContext {
+items
+add/remove/update
}
class WishlistContext {
+items
+toggle
}
class CompareContext {
+items
+toggle
}
class LanguageContext {
+locale
+setLocale
}
class ThemeContext {
+theme
+toggle
}
class RecentlyViewedContext {
+history
+add
}
```

**Diagram sources**
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/context/WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [src/context/CompareContext.tsx](file://src/context/CompareContext.tsx)
- [src/context/LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [src/context/ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [src/context/RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)

**Section sources**
- [src/context/AuthContext.tsx](file://src/context/AuthContext.tsx)
- [src/context/CartContext.tsx](file://src/context/CartContext.tsx)
- [src/context/WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [src/context/CompareContext.tsx](file://src/context/CompareContext.tsx)
- [src/context/LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [src/context/ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [src/context/RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)

## Dependency Analysis
Technology stack and configuration:
- Next.js: App Router, server routes, middleware
- React: UI framework
- TypeScript: Type safety across the codebase
- Tailwind CSS: Utility-first styling
- PostCSS: Processing Tailwind styles
- ESLint: Code quality checks

```mermaid
graph TB
Pkg["package.json"] --> NX["Next.js"]
Pkg --> RT["React"]
Pkg --> TS["TypeScript"]
Pkg --> TW["Tailwind CSS"]
Pkg --> PC["PostCSS"]
CFG["next.config.ts"] --> NX
TWC["tailwind.config.ts"] --> TW
PCC["postcss.config.mjs"] --> PC
TSC["tsconfig.json"] --> TS
ESL[".eslintrc.json"] --> ESLINT["ESLint"]
```

**Diagram sources**
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

**Section sources**
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

## Performance Considerations
- Use Next.js built-in optimizations: image optimization, static generation where appropriate, and server components for data-heavy pages
- Keep client state minimal; prefer server-side data fetching for initial loads
- Leverage Tailwind’s utility classes to avoid heavy custom CSS bundles
- Avoid unnecessary re-renders by memoizing expensive computations and splitting contexts when needed
- Monitor bundle size and tree-shake unused libraries

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables: Ensure all required variables are set before running the dev server
- Port conflicts: Change the port if the default is already in use
- Build errors: Check TypeScript and ESLint configurations for errors
- API failures: Verify route handler paths and request payloads
- Authentication problems: Confirm session handling and middleware configuration

**Section sources**
- [src/middleware.ts](file://src/middleware.ts)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/app/api/auth/logout/route.ts](file://src/app/api/auth/logout/route.ts)
- [src/app/api/auth/me/route.ts](file://src/app/api/auth/me/route.ts)
- [src/app/api/auth/register/route.ts](file://src/app/api/auth/register/route.ts)
- [src/app/api/orders/route.ts](file://src/app/api/orders/route.ts)
- [src/app/api/orders/[id]/route.ts](file://src/app/api/orders/[id]/route.ts)
- [src/app/api/users/route.ts](file://src/app/api/users/route.ts)
- [src/app/api/notifications/route.ts](file://src/app/api/notifications/route.ts)

## Conclusion
You now have the essentials to install, configure, and run the Eye Care e-commerce platform. Use the provided navigation examples to explore the storefront and admin dashboard. For advanced customization, refer to the component and context modules, and extend the API routes as needed.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Technology Stack Summary
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- PostCSS
- ESLint

**Section sources**
- [package.json](file://package.json)
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [.eslintrc.json](file://.eslintrc.json)

### API Endpoints Overview
- Authentication:
  - POST /api/auth/login
  - POST /api/auth/logout
  - GET /api/auth/me
  - POST /api/auth/register
- Orders:
  - GET/POST /api/orders
  - GET/PUT/DELETE /api/orders/[id]
- Users:
  - GET/POST /api/users
- Notifications:
  - GET/POST /api/notifications
- Admin:
  - Products: /api/admin/products, /api/admin/products/[id]
  - Settings: /api/admin/settings
  - Stats: /api/admin/stats
  - Images: /api/admin/images, /api/admin/images/[id]
  - Users: /api/admin/users

**Section sources**
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/app/api/auth/logout/route.ts](file://src/app/api/auth/logout/route.ts)
- [src/app/api/auth/me/route.ts](file://src/app/api/auth/me/route.ts)
- [src/app/api/auth/register/route.ts](file://src/app/api/auth/register/route.ts)
- [src/app/api/orders/route.ts](file://src/app/api/orders/route.ts)
- [src/app/api/orders/[id]/route.ts](file://src/app/api/orders/[id]/route.ts)
- [src/app/api/users/route.ts](file://src/app/api/users/route.ts)
- [src/app/api/notifications/route.ts](file://src/app/api/notifications/route.ts)
- [src/app/api/admin/products/route.ts](file://src/app/api/admin/products/route.ts)
- [src/app/api/admin/products/[id]/route.ts](file://src/app/api/admin/products/[id]/route.ts)
- [src/app/api/admin/settings/route.ts](file://src/app/api/admin/settings/route.ts)
- [src/app/api/admin/stats/route.ts](file://src/app/api/admin/stats/route.ts)
- [src/app/api/admin/images/route.ts](file://src/app/api/admin/images/route.ts)
- [src/app/api/admin/images/[id]/route.ts](file://src/app/api/admin/images/[id]/route.ts)
- [src/app/api/admin/users/route.ts](file://src/app/api/admin/users/route.ts)