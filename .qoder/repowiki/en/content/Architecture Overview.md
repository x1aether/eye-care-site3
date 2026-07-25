# Architecture Overview

<cite>
**Referenced Files in This Document**
- [next.config.ts](file://next.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [tsconfig.json](file://tsconfig.json)
- [package.json](file://package.json)
- [src/app/layout.tsx](file://src/app/layout.tsx)
- [src/middleware.ts](file://src/middleware.ts)
- [src/lib/auth.ts](file://src/lib/auth.ts)
- [src/lib/db.ts](file://src/lib/db.ts)
- [src/lib/translation.ts](file://src/lib/translation.ts)
- [src/lib/utils.ts](file://src/lib/utils.ts)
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
- [src/components/home/HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [src/components/product/ProductDetail.tsx](file://src/components/product/ProductDetail.tsx)
- [src/components/shared/ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [src/app/api/auth/login/route.ts](file://src/app/api/auth/login/route.ts)
- [src/app/api/auth/register/route.ts](file://src/app/api/auth/register/route.ts)
- [src/app/api/auth/logout/route.ts](file://src/app/api/auth/logout/route.ts)
- [src/app/api/auth/me/route.ts](file://src/app/api/auth/me/route.ts)
- [src/app/api/products/[id]/route.ts](file://src/app/api/products/[id]/route.ts)
- [src/app/api/orders/route.ts](file://src/app/api/orders/route.ts)
- [src/app/api/admin/users/route.ts](file://src/app/api/admin/users/route.ts)
- [src/app/api/admin/settings/route.ts](file://src/app/api/admin/settings/route.ts)
- [src/app/shop/page.tsx](file://src/app/shop/page.tsx)
- [src/app/product/[slug]/page.tsx](file://src/app/product/[slug]/page.tsx)
- [src/app/account/profile/page.tsx](file://src/app/account/profile/page.tsx)
- [src/app/admin/dashboard/page.tsx](file://src/app/admin/dashboard/page.tsx)
- [src/app/globals.css](file://src/app/globals.css)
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

## Introduction
This document describes the architecture of the Eye Care e-commerce platform built with Next.js App Router and full-stack capabilities. It explains the component-based architecture, context-driven state management, file-based routing, separation between frontend components, API routes, and data layer, as well as technology stack decisions including React Server Components, TypeScript integration, and Tailwind CSS styling. It also covers directory organization, naming conventions, architectural patterns, system boundaries, interactions, data flow diagrams, cross-cutting concerns (authentication middleware, internationalization, theme management), scalability considerations, performance optimization strategies, and deployment topology.

## Project Structure
The project follows a feature-oriented layout under src/app for pages and layouts, src/components for reusable UI, src/context for client-side state, src/lib for shared utilities and server helpers, src/locales for i18n resources, and public for static assets. API routes are colocated under src/app/api to leverage Next.js Route Handlers.

```mermaid
graph TB
subgraph "App Shell"
RootLayout["src/app/layout.tsx"]
GlobalCSS["src/app/globals.css"]
end
subgraph "Pages & Routes"
ShopPage["src/app/shop/page.tsx"]
ProductPage["src/app/product/[slug]/page.tsx"]
AccountProfile["src/app/account/profile/page.tsx"]
AdminDashboard["src/app/admin/dashboard/page.tsx"]
end
subgraph "Components"
Header["src/components/layout/Header.tsx"]
Footer["src/components/layout/Footer.tsx"]
Providers["src/components/layout/Providers.tsx"]
Hero["src/components/home/HeroBanner.tsx"]
ProductDetail["src/components/product/ProductDetail.tsx"]
ProductCard["src/components/shared/ProductCard.tsx"]
end
subgraph "Client State"
AuthCtx["src/context/AuthContext.tsx"]
CartCtx["src/context/CartContext.tsx"]
WishlistCtx["src/context/WishlistContext.tsx"]
CompareCtx["src/context/CompareContext.tsx"]
LangCtx["src/context/LanguageContext.tsx"]
ThemeCtx["src/context/ThemeContext.tsx"]
RecentCtx["src/context/RecentlyViewedContext.tsx"]
end
subgraph "API Routes"
AuthLogin["src/app/api/auth/login/route.ts"]
AuthRegister["src/app/api/auth/register/route.ts"]
AuthLogout["src/app/api/auth/logout/route.ts"]
AuthMe["src/app/api/auth/me/route.ts"]
OrdersAPI["src/app/api/orders/route.ts"]
ProductAPI["src/app/api/products/[id]/route.ts"]
AdminUsers["src/app/api/admin/users/route.ts"]
AdminSettings["src/app/api/admin/settings/route.ts"]
end
subgraph "Data Layer"
DB["src/lib/db.ts"]
AuthLib["src/lib/auth.ts"]
Utils["src/lib/utils.ts"]
I18N["src/lib/translation.ts"]
end
RootLayout --> Header
RootLayout --> Footer
RootLayout --> Providers
ShopPage --> ProductCard
ProductPage --> ProductDetail
AccountProfile --> AuthCtx
AdminDashboard --> AdminUsers
AdminDashboard --> AdminSettings
Header --> AuthCtx
ProductDetail --> CartCtx
ProductDetail --> WishlistCtx
ProductDetail --> CompareCtx
ProductDetail --> RecentCtx
ProductDetail --> ProductAPI
OrdersAPI --> DB
AuthLogin --> AuthLib
AuthRegister --> AuthLib
AuthLogout --> AuthLib
AuthMe --> AuthLib
AuthLib --> DB
I18N --> LangCtx
ThemeCtx --> GlobalCSS
```

**Diagram sources**
- [src/app/layout.tsx:1-200](file://src/app/layout.tsx#L1-L200)
- [src/app/globals.css:1-200](file://src/app/globals.css#L1-L200)
- [src/components/layout/Header.tsx:1-200](file://src/components/layout/Header.tsx#L1-L200)
- [src/components/layout/Footer.tsx:1-200](file://src/components/layout/Footer.tsx#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)
- [src/app/shop/page.tsx:1-200](file://src/app/shop/page.tsx#L1-L200)
- [src/app/product/[slug]/page.tsx:1-200](file://src/app/product/[slug]/page.tsx#L1-L200)
- [src/app/account/profile/page.tsx:1-200](file://src/app/account/profile/page.tsx#L1-L200)
- [src/app/admin/dashboard/page.tsx:1-200](file://src/app/admin/dashboard/page.tsx#L1-L200)
- [src/components/home/HeroBanner.tsx:1-200](file://src/components/home/HeroBanner.tsx#L1-L200)
- [src/components/product/ProductDetail.tsx:1-200](file://src/components/product/ProductDetail.tsx#L1-L200)
- [src/components/shared/ProductCard.tsx:1-200](file://src/components/shared/ProductCard.tsx#L1-L200)
- [src/context/AuthContext.tsx:1-200](file://src/context/AuthContext.tsx#L1-L200)
- [src/context/CartContext.tsx:1-200](file://src/context/CartContext.tsx#L1-L200)
- [src/context/WishlistContext.tsx:1-200](file://src/context/WishlistContext.tsx#L1-L200)
- [src/context/CompareContext.tsx:1-200](file://src/context/CompareContext.tsx#L1-L200)
- [src/context/LanguageContext.tsx:1-200](file://src/context/LanguageContext.tsx#L1-L200)
- [src/context/ThemeContext.tsx:1-200](file://src/context/ThemeContext.tsx#L1-L200)
- [src/context/RecentlyViewedContext.tsx:1-200](file://src/context/RecentlyViewedContext.tsx#L1-L200)
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/app/api/auth/register/route.ts:1-200](file://src/app/api/auth/register/route.ts#L1-L200)
- [src/app/api/auth/logout/route.ts:1-200](file://src/app/api/auth/logout/route.ts#L1-L200)
- [src/app/api/auth/me/route.ts:1-200](file://src/app/api/auth/me/route.ts#L1-L200)
- [src/app/api/orders/route.ts:1-200](file://src/app/api/orders/route.ts#L1-L200)
- [src/app/api/products/[id]/route.ts:1-200](file://src/app/api/products/[id]/route.ts#L1-L200)
- [src/app/api/admin/users/route.ts:1-200](file://src/app/api/admin/users/route.ts#L1-L200)
- [src/app/api/admin/settings/route.ts:1-200](file://src/app/api/admin/settings/route.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/utils.ts:1-200](file://src/lib/utils.ts#L1-L200)
- [src/lib/translation.ts:1-200](file://src/lib/translation.ts#L1-L200)

**Section sources**
- [src/app/layout.tsx:1-200](file://src/app/layout.tsx#L1-L200)
- [src/app/globals.css:1-200](file://src/app/globals.css#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)
- [src/app/shop/page.tsx:1-200](file://src/app/shop/page.tsx#L1-L200)
- [src/app/product/[slug]/page.tsx:1-200](file://src/app/product/[slug]/page.tsx#L1-L200)
- [src/app/account/profile/page.tsx:1-200](file://src/app/account/profile/page.tsx#L1-L200)
- [src/app/admin/dashboard/page.tsx:1-200](file://src/app/admin/dashboard/page.tsx#L1-L200)

## Core Components
- Application shell and providers: The root layout composes global styles and wraps the app with Providers to inject client contexts such as authentication, cart, wishlist, compare, language, theme, and recently viewed.
- Layout components: Header and Footer provide navigation, branding, and site-wide actions. They consume auth and language contexts to render localized labels and user-specific controls.
- Feature pages: Shop and product detail pages orchestrate data fetching via API routes and compose product-related components.
- Contexts: Client-side state is centralized through React contexts, enabling cross-component synchronization without prop drilling.

Key responsibilities:
- Providers: Initialize and supply contexts to the React tree.
- Header/Footer: Render persistent UI and integrate with contexts.
- Pages: Implement file-based routes, fetch data, and compose components.
- Contexts: Manage ephemeral or persisted client state.

**Section sources**
- [src/app/layout.tsx:1-200](file://src/app/layout.tsx#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)
- [src/components/layout/Header.tsx:1-200](file://src/components/layout/Header.tsx#L1-L200)
- [src/components/layout/Footer.tsx:1-200](file://src/components/layout/Footer.tsx#L1-L200)
- [src/app/shop/page.tsx:1-200](file://src/app/shop/page.tsx#L1-L200)
- [src/app/product/[slug]/page.tsx:1-200](file://src/app/product/[slug]/page.tsx#L1-L200)
- [src/context/AuthContext.tsx:1-200](file://src/context/AuthContext.tsx#L1-L200)
- [src/context/CartContext.tsx:1-200](file://src/context/CartContext.tsx#L1-L200)
- [src/context/WishlistContext.tsx:1-200](file://src/context/WishlistContext.tsx#L1-L200)
- [src/context/CompareContext.tsx:1-200](file://src/context/CompareContext.tsx#L1-L200)
- [src/context/LanguageContext.tsx:1-200](file://src/context/LanguageContext.tsx#L1-L200)
- [src/context/ThemeContext.tsx:1-200](file://src/context/ThemeContext.tsx#L1-L200)
- [src/context/RecentlyViewedContext.tsx:1-200](file://src/context/RecentlyViewedContext.tsx#L1-L200)

## Architecture Overview
The platform uses Next.js App Router with a clear separation between server-rendered pages, client components, and API routes. Authentication is enforced via middleware that protects certain routes and normalizes session handling. Data access is abstracted behind lib modules, while API routes implement CRUD operations over the data layer.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Middleware as "src/middleware.ts"
participant Page as "Next.js Page/Route Handler"
participant API as "API Route Handler"
participant LibAuth as "src/lib/auth.ts"
participant DB as "src/lib/db.ts"
Browser->>Middleware : HTTP Request
Middleware->>Middleware : Check session / role
alt Protected route
Middleware-->>Browser : Redirect to login or 401/403
else Allowed
Middleware-->>Page : Forward request
Page->>API : Call API endpoint
API->>LibAuth : Validate token / permissions
LibAuth-->>API : Result
API->>DB : Read/Write data
DB-->>API : Data
API-->>Page : JSON response
Page-->>Browser : HTML/JSON payload
end
```

**Diagram sources**
- [src/middleware.ts:1-200](file://src/middleware.ts#L1-L200)
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/app/api/auth/register/route.ts:1-200](file://src/app/api/auth/register/route.ts#L1-L200)
- [src/app/api/auth/logout/route.ts:1-200](file://src/app/api/auth/logout/route.ts#L1-L200)
- [src/app/api/auth/me/route.ts:1-200](file://src/app/api/auth/me/route.ts#L1-L200)
- [src/app/api/orders/route.ts:1-200](file://src/app/api/orders/route.ts#L1-L200)
- [src/app/api/products/[id]/route.ts:1-200](file://src/app/api/products/[id]/route.ts#L1-L200)
- [src/app/api/admin/users/route.ts:1-200](file://src/app/api/admin/users/route.ts#L1-L200)
- [src/app/api/admin/settings/route.ts:1-200](file://src/app/api/admin/settings/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)

## Detailed Component Analysis

### Authentication Flow
Authentication is implemented via API endpoints and enforced by middleware. Clients call login/register to obtain a session token, then include it in subsequent requests. The me endpoint returns current user info; logout clears the session.

```mermaid
sequenceDiagram
participant Client as "Client"
participant LoginAPI as "POST /api/auth/login"
participant RegisterAPI as "POST /api/auth/register"
participant MeAPI as "GET /api/auth/me"
participant LogoutAPI as "POST /api/auth/logout"
participant AuthLib as "src/lib/auth.ts"
participant DB as "src/lib/db.ts"
Client->>RegisterAPI : {email, password}
RegisterAPI->>AuthLib : hash + create user
AuthLib->>DB : insert user
DB-->>AuthLib : success
AuthLib-->>RegisterAPI : token
RegisterAPI-->>Client : {token}
Client->>LoginAPI : {email, password}
LoginAPI->>AuthLib : verify credentials
AuthLib->>DB : find user
DB-->>AuthLib : user
AuthLib-->>LoginAPI : token
LoginAPI-->>Client : {token}
Client->>MeAPI : Authorization header
MeAPI->>AuthLib : decode token
AuthLib-->>MeAPI : user
MeAPI-->>Client : {user}
Client->>LogoutAPI : Authorization header
LogoutAPI->>AuthLib : invalidate session
AuthLib-->>LogoutAPI : ok
LogoutAPI-->>Client : {ok}
```

**Diagram sources**
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/app/api/auth/register/route.ts:1-200](file://src/app/api/auth/register/route.ts#L1-L200)
- [src/app/api/auth/me/route.ts:1-200](file://src/app/api/auth/me/route.ts#L1-L200)
- [src/app/api/auth/logout/route.ts:1-200](file://src/app/api/auth/logout/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)

**Section sources**
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/app/api/auth/register/route.ts:1-200](file://src/app/api/auth/register/route.ts#L1-L200)
- [src/app/api/auth/me/route.ts:1-200](file://src/app/api/auth/me/route.ts#L1-L200)
- [src/app/api/auth/logout/route.ts:1-200](file://src/app/api/auth/logout/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)

### Product Detail Data Flow
Product pages fetch details via an API route and render them using a dedicated component. The component may interact with cart, wishlist, compare, and recently viewed contexts.

```mermaid
flowchart TD
Start(["Render Product Page"]) --> Fetch["Call GET /api/products/:id"]
Fetch --> Parse["Parse JSON Response"]
Parse --> Render["Render ProductDetail Component"]
Render --> Interact{"User Actions?"}
Interact --> |Add to Cart| UpdateCart["Update CartContext"]
Interact --> |Add to Wishlist| UpdateWishlist["Update WishlistContext"]
Interact --> |Add to Compare| UpdateCompare["Update CompareContext"]
Interact --> |View Product| UpdateRecent["Update RecentlyViewedContext"]
UpdateCart --> End(["UI Updated"])
UpdateWishlist --> End
UpdateCompare --> End
UpdateRecent --> End
```

**Diagram sources**
- [src/app/product/[slug]/page.tsx:1-200](file://src/app/product/[slug]/page.tsx#L1-L200)
- [src/app/api/products/[id]/route.ts:1-200](file://src/app/api/products/[id]/route.ts#L1-L200)
- [src/components/product/ProductDetail.tsx:1-200](file://src/components/product/ProductDetail.tsx#L1-L200)
- [src/context/CartContext.tsx:1-200](file://src/context/CartContext.tsx#L1-L200)
- [src/context/WishlistContext.tsx:1-200](file://src/context/WishlistContext.tsx#L1-L200)
- [src/context/CompareContext.tsx:1-200](file://src/context/CompareContext.tsx#L1-L200)
- [src/context/RecentlyViewedContext.tsx:1-200](file://src/context/RecentlyViewedContext.tsx#L1-L200)

**Section sources**
- [src/app/product/[slug]/page.tsx:1-200](file://src/app/product/[slug]/page.tsx#L1-L200)
- [src/app/api/products/[id]/route.ts:1-200](file://src/app/api/products/[id]/route.ts#L1-L200)
- [src/components/product/ProductDetail.tsx:1-200](file://src/components/product/ProductDetail.tsx#L1-L200)
- [src/context/CartContext.tsx:1-200](file://src/context/CartContext.tsx#L1-L200)
- [src/context/WishlistContext.tsx:1-200](file://src/context/WishlistContext.tsx#L1-L200)
- [src/context/CompareContext.tsx:1-200](file://src/context/CompareContext.tsx#L1-L200)
- [src/context/RecentlyViewedContext.tsx:1-200](file://src/context/RecentlyViewedContext.tsx#L1-L200)

### Admin Dashboard Access Control
Admin features are protected by middleware and exposed via admin API routes. The dashboard page consumes admin-only endpoints.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Middleware as "src/middleware.ts"
participant Dashboard as "src/app/admin/dashboard/page.tsx"
participant AdminUsers as "GET /api/admin/users"
participant AdminSettings as "GET /api/admin/settings"
participant AuthLib as "src/lib/auth.ts"
participant DB as "src/lib/db.ts"
Browser->>Middleware : Request /admin/dashboard
Middleware->>AuthLib : Verify admin role
AuthLib-->>Middleware : Role check result
alt Not admin
Middleware-->>Browser : Redirect or 403
else Admin
Middleware-->>Dashboard : Allow
Dashboard->>AdminUsers : Fetch users
AdminUsers->>DB : Query users
DB-->>AdminUsers : Users list
AdminUsers-->>Dashboard : JSON
Dashboard->>AdminSettings : Fetch settings
AdminSettings->>DB : Query settings
DB-->>AdminSettings : Settings
AdminSettings-->>Dashboard : JSON
Dashboard-->>Browser : Render dashboard
end
```

**Diagram sources**
- [src/middleware.ts:1-200](file://src/middleware.ts#L1-L200)
- [src/app/admin/dashboard/page.tsx:1-200](file://src/app/admin/dashboard/page.tsx#L1-L200)
- [src/app/api/admin/users/route.ts:1-200](file://src/app/api/admin/users/route.ts#L1-L200)
- [src/app/api/admin/settings/route.ts:1-200](file://src/app/api/admin/settings/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)

**Section sources**
- [src/middleware.ts:1-200](file://src/middleware.ts#L1-L200)
- [src/app/admin/dashboard/page.tsx:1-200](file://src/app/admin/dashboard/page.tsx#L1-L200)
- [src/app/api/admin/users/route.ts:1-200](file://src/app/api/admin/users/route.ts#L1-L200)
- [src/app/api/admin/settings/route.ts:1-200](file://src/app/api/admin/settings/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)

### Internationalization and Theme Management
Internationalization is provided via locale files and a translation utility. Language context toggles active locale and updates UI strings. Theme context manages light/dark mode, reflected in global styles.

```mermaid
classDiagram
class LanguageContext {
+activeLocale
+setLocale(locale)
+t(key) string
}
class ThemeContext {
+themeMode
+toggleTheme()
}
class TranslationUtil {
+loadTranslations(locale)
+resolve(key, locale)
}
class Providers {
+wrap(children)
}
Providers --> LanguageContext : "provides"
Providers --> ThemeContext : "provides"
LanguageContext --> TranslationUtil : "uses"
```

**Diagram sources**
- [src/context/LanguageContext.tsx:1-200](file://src/context/LanguageContext.tsx#L1-L200)
- [src/context/ThemeContext.tsx:1-200](file://src/context/ThemeContext.tsx#L1-L200)
- [src/lib/translation.ts:1-200](file://src/lib/translation.ts#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)

**Section sources**
- [src/context/LanguageContext.tsx:1-200](file://src/context/LanguageContext.tsx#L1-L200)
- [src/context/ThemeContext.tsx:1-200](file://src/context/ThemeContext.tsx#L1-L200)
- [src/lib/translation.ts:1-200](file://src/lib/translation.ts#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)

## Dependency Analysis
The application separates concerns across layers:
- Presentation: Pages and components under src/app and src/components.
- State: Contexts under src/context.
- API: Route handlers under src/app/api.
- Data: Utilities and database access under src/lib.
- Configuration: Next.js, Tailwind, PostCSS, TypeScript configs at the repository root.

```mermaid
graph LR
Pages["Pages (src/app/*)"] --> Components["Components (src/components/*)"]
Pages --> API["API Routes (src/app/api/*)"]
Components --> Contexts["Contexts (src/context/*)"]
API --> LibAuth["Auth Lib (src/lib/auth.ts)"]
API --> LibDB["DB Lib (src/lib/db.ts)"]
Contexts --> Utils["Utils (src/lib/utils.ts)"]
Config["Config (next.config.ts, tailwind.config.ts, tsconfig.json)"] --> Pages
Config --> Components
```

**Diagram sources**
- [next.config.ts:1-200](file://next.config.ts#L1-L200)
- [tailwind.config.ts:1-200](file://tailwind.config.ts#L1-L200)
- [tsconfig.json:1-200](file://tsconfig.json#L1-L200)
- [src/app/layout.tsx:1-200](file://src/app/layout.tsx#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)
- [src/lib/utils.ts:1-200](file://src/lib/utils.ts#L1-L200)

**Section sources**
- [next.config.ts:1-200](file://next.config.ts#L1-L200)
- [tailwind.config.ts:1-200](file://tailwind.config.ts#L1-L200)
- [tsconfig.json:1-200](file://tsconfig.json#L1-L200)
- [src/app/layout.tsx:1-200](file://src/app/layout.tsx#L1-L200)
- [src/components/layout/Providers.tsx:1-200](file://src/components/layout/Providers.tsx#L1-L200)
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)
- [src/lib/utils.ts:1-200](file://src/lib/utils.ts#L1-L200)

## Performance Considerations
- Leverage React Server Components where possible to reduce client bundle size and improve initial load.
- Use code splitting and dynamic imports for heavy components like modals and galleries.
- Prefer static generation or incremental regeneration for catalog pages when data is not highly dynamic.
- Cache API responses appropriately and use efficient queries in the data layer.
- Optimize images and fonts; consider Next.js image optimization.
- Minimize re-renders by memoizing expensive computations and stabilizing context values.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common areas to inspect:
- Authentication: Ensure tokens are correctly set and validated; verify middleware guards and error responses.
- API errors: Check route handler status codes and payloads; validate input and handle edge cases.
- Database connectivity: Confirm connection parameters and query correctness.
- Styling issues: Inspect Tailwind classes and global CSS overrides.
- Internationalization: Verify locale keys exist and translations are loaded.

**Section sources**
- [src/middleware.ts:1-200](file://src/middleware.ts#L1-L200)
- [src/app/api/auth/login/route.ts:1-200](file://src/app/api/auth/login/route.ts#L1-L200)
- [src/app/api/auth/register/route.ts:1-200](file://src/app/api/auth/register/route.ts#L1-L200)
- [src/app/api/auth/me/route.ts:1-200](file://src/app/api/auth/me/route.ts#L1-L200)
- [src/app/api/auth/logout/route.ts:1-200](file://src/app/api/auth/logout/route.ts#L1-L200)
- [src/app/api/orders/route.ts:1-200](file://src/app/api/orders/route.ts#L1-L200)
- [src/app/api/products/[id]/route.ts:1-200](file://src/app/api/products/[id]/route.ts#L1-L200)
- [src/app/api/admin/users/route.ts:1-200](file://src/app/api/admin/users/route.ts#L1-L200)
- [src/app/api/admin/settings/route.ts:1-200](file://src/app/api/admin/settings/route.ts#L1-L200)
- [src/lib/auth.ts:1-200](file://src/lib/auth.ts#L1-L200)
- [src/lib/db.ts:1-200](file://src/lib/db.ts#L1-L200)
- [src/app/globals.css:1-200](file://src/app/globals.css#L1-L200)
- [src/lib/translation.ts:1-200](file://src/lib/translation.ts#L1-L200)

## Conclusion
The Eye Care e-commerce platform adopts a modern, scalable architecture using Next.js App Router with clear separation between presentation, state, API, and data layers. Authentication middleware secures sensitive routes, while contexts manage client-side state efficiently. The design supports internationalization and theme management, and the configuration enables TypeScript and Tailwind CSS. With careful attention to performance and maintainability, the system can scale to support growing product catalogs and user bases.

[No sources needed since this section summarizes without analyzing specific files]