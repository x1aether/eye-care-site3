# Frontend Architecture

<cite>
**Referenced Files in This Document**
- [layout.tsx](file://src/app/layout.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Footer.tsx](file://src/components/layout/Footer.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)
- [translation.ts](file://src/lib/translation.ts)
- [common.ts (en)](file://src/locales/en/common.ts)
- [common.ts (ar)](file://src/locales/ar/common.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [next.config.ts](file://next.config.ts)
- [middleware.ts](file://src/middleware.ts)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [ProductGrid.tsx](file://src/components/shared/ProductGrid.tsx)
- [QuickViewModal.tsx](file://src/components/shared/QuickViewModal.tsx)
- [SearchModal.tsx](file://src/components/shared/SearchModal.tsx)
- [Button.tsx](file://src/components/ui/Button.tsx)
- [Input.tsx](file://src/components/ui/Input.tsx)
- [Badge.tsx](file://src/components/ui/Badge.tsx)
- [Rating.tsx](file://src/components/ui/Rating.tsx)
- [Skeleton.tsx](file://src/components/ui/Skeleton.tsx)
- [EmptyState.tsx](file://src/components/ui/EmptyState.tsx)
- [HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [FeaturedBrands.tsx](file://src/components/home/FeaturedBrands.tsx)
- [CustomerReviews.tsx](file://src/components/home/CustomerReviews.tsx)
- [ShopByFrameShape.tsx](file://src/components/home/ShopByFrameShape.tsx)
- [CollectionBanner.tsx](file://src/components/home/CollectionBanner.tsx)
- [InstagramGallery.tsx](file://src/components/home/InstagramGallery.tsx)
- [Newsletter.tsx](file://src/components/home/Newsletter.tsx)
- [ProductDetail.tsx](file://src/components/product/ProductDetail.tsx)
- [ProductFAQ.tsx](file://src/components/product/ProductFAQ.tsx)
- [ProductGallery.tsx](file://src/components/product/ProductGallery.tsx)
- [ProductReviews.tsx](file://src/components/product/ProductReviews.tsx)
- [ShopFilters.tsx](file://src/components/shop/ShopFilters.tsx)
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
This document describes the frontend architecture of the Eye Care platform built with Next.js App Router and React. It covers:
- Component-based architecture: UI primitives, feature components, and layout containers
- Global state management using React Context for authentication, cart, wishlist, theme, language, compare, and recently viewed lists
- Next.js App Router patterns: server-side rendering, client components, dynamic routes, and API routes
- Composition patterns, prop interfaces, and event handling mechanisms
- Styling architecture with Tailwind CSS, custom themes, and responsive design
- Performance optimizations: code splitting, lazy loading, and image optimization
- Internationalization supporting Arabic and English with RTL support

## Project Structure
The application follows a feature-oriented structure under src/app with shared components under src/components, global contexts under src/context, localization under src/locales, and utilities under src/lib.

```mermaid
graph TB
subgraph "App Router"
RootLayout["Root Layout<br/>src/app/layout.tsx"]
HomePage["Home Page<br/>src/app/page.tsx"]
ShopPage["Shop Page Client<br/>src/app/shop/ShopPageClient.tsx"]
end
subgraph "Layout Components"
HeaderComp["Header<br/>src/components/layout/Header.tsx"]
FooterComp["Footer<br/>src/components/layout/Footer.tsx"]
ProvidersComp["Providers<br/>src/components/layout/Providers.tsx"]
end
subgraph "Contexts"
AuthCtx["AuthContext<br/>src/context/AuthContext.tsx"]
CartCtx["CartContext<br/>src/context/CartContext.tsx"]
WishCtx["WishlistContext<br/>src/context/WishlistContext.tsx"]
ThemeCtx["ThemeContext<br/>src/context/ThemeContext.tsx"]
LangCtx["LanguageContext<br/>src/context/LanguageContext.tsx"]
CompareCtx["CompareContext<br/>src/context/CompareContext.tsx"]
RecentCtx["RecentlyViewedContext<br/>src/context/RecentlyViewedContext.tsx"]
end
subgraph "UI Primitives"
Btn["Button<br/>src/components/ui/Button.tsx"]
Inp["Input<br/>src/components/ui/Input.tsx"]
Badge["Badge<br/>src/components/ui/Badge.tsx"]
Rating["Rating<br/>src/components/ui/Rating.tsx"]
Skeleton["Skeleton<br/>src/components/ui/Skeleton.tsx"]
Empty["EmptyState<br/>src/components/ui/EmptyState.tsx"]
end
subgraph "Feature Components"
Hero["HeroBanner<br/>src/components/home/HeroBanner.tsx"]
Brands["FeaturedBrands<br/>src/components/home/FeaturedBrands.tsx"]
Reviews["CustomerReviews<br/>src/components/home/CustomerReviews.tsx"]
Shape["ShopByFrameShape<br/>src/components/home/ShopByFrameShape.tsx"]
CollBanner["CollectionBanner<br/>src/components/home/CollectionBanner.tsx"]
Insta["InstagramGallery<br/>src/components/home/InstagramGallery.tsx"]
News["Newsletter<br/>src/components/home/Newsletter.tsx"]
PDetail["ProductDetail<br/>src/components/product/ProductDetail.tsx"]
PFaq["ProductFAQ<br/>src/components/product/ProductFAQ.tsx"]
PGal["ProductGallery<br/>src/components/product/ProductGallery.tsx"]
PRev["ProductReviews<br/>src/components/product/ProductReviews.tsx"]
Filters["ShopFilters<br/>src/components/shop/ShopFilters.tsx"]
PCard["ProductCard<br/>src/components/shared/ProductCard.tsx"]
PGrid["ProductGrid<br/>src/components/shared/ProductGrid.tsx"]
QV["QuickViewModal<br/>src/components/shared/QuickViewModal.tsx"]
Search["SearchModal<br/>src/components/shared/SearchModal.tsx"]
end
RootLayout --> HeaderComp
RootLayout --> FooterComp
RootLayout --> ProvidersComp
ProvidersComp --> AuthCtx
ProvidersComp --> CartCtx
ProvidersComp --> WishCtx
ProvidersComp --> ThemeCtx
ProvidersComp --> LangCtx
ProvidersComp --> CompareCtx
ProvidersComp --> RecentCtx
HomePage --> Hero
HomePage --> Brands
HomePage --> Reviews
HomePage --> Shape
HomePage --> CollBanner
HomePage --> Insta
HomePage --> News
ShopPage --> Filters
ShopPage --> PGrid
PGrid --> PCard
PCard --> Btn
PCard --> Badge
PCard --> Rating
PDetail --> PGal
PDetail --> PFaq
PDetail --> PRev
PDetail --> PCard
```

**Diagram sources**
- [layout.tsx](file://src/app/layout.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Footer.tsx](file://src/components/layout/Footer.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)
- [Button.tsx](file://src/components/ui/Button.tsx)
- [Input.tsx](file://src/components/ui/Input.tsx)
- [Badge.tsx](file://src/components/ui/Badge.tsx)
- [Rating.tsx](file://src/components/ui/Rating.tsx)
- [Skeleton.tsx](file://src/components/ui/Skeleton.tsx)
- [EmptyState.tsx](file://src/components/ui/EmptyState.tsx)
- [HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [FeaturedBrands.tsx](file://src/components/home/FeaturedBrands.tsx)
- [CustomerReviews.tsx](file://src/components/home/CustomerReviews.tsx)
- [ShopByFrameShape.tsx](file://src/components/home/ShopByFrameShape.tsx)
- [CollectionBanner.tsx](file://src/components/home/CollectionBanner.tsx)
- [InstagramGallery.tsx](file://src/components/home/InstagramGallery.tsx)
- [Newsletter.tsx](file://src/components/home/Newsletter.tsx)
- [ProductDetail.tsx](file://src/components/product/ProductDetail.tsx)
- [ProductFAQ.tsx](file://src/components/product/ProductFAQ.tsx)
- [ProductGallery.tsx](file://src/components/product/ProductGallery.tsx)
- [ProductReviews.tsx](file://src/components/product/ProductReviews.tsx)
- [ShopFilters.tsx](file://src/components/shop/ShopFilters.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [ProductGrid.tsx](file://src/components/shared/ProductGrid.tsx)
- [QuickViewModal.tsx](file://src/components/shared/QuickViewModal.tsx)
- [SearchModal.tsx](file://src/components/shared/SearchModal.tsx)

**Section sources**
- [layout.tsx](file://src/app/layout.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)

## Core Components
- UI Primitives: Button, Input, Badge, Rating, Skeleton, EmptyState provide consistent styling and behavior across the app. They are composed by higher-level components to build pages and features.
- Shared Feature Components: ProductCard, ProductGrid, QuickViewModal, SearchModal encapsulate reusable product interactions and modals.
- Home Features: HeroBanner, FeaturedBrands, CustomerReviews, ShopByFrameShape, CollectionBanner, InstagramGallery, Newsletter compose the marketing and discovery experience.
- Product Detail Features: ProductDetail, ProductGallery, ProductFAQ, ProductReviews render rich product information and social proof.
- Shop Features: ShopFilters integrates with global state to filter and display products.

Key composition patterns:
- Prop-driven configuration: Each component exposes typed props for content, variants, and behaviors.
- Event handling: Components emit callbacks (e.g., onClick, onChange) that are handled by parent components or context providers.
- State co-location: Local state is kept within components; cross-cutting state is lifted into contexts.

Styling approach:
- Utility-first via Tailwind CSS classes applied directly in JSX.
- Custom theme tokens defined in tailwind config for colors, spacing, typography, and breakpoints.
- Responsive design achieved through Tailwind’s responsive prefixes and container queries where appropriate.

Performance considerations:
- Code splitting at route level via Next.js App Router.
- Lazy loading of heavy components and images.
- Image optimization using Next.js Image component and static assets under public/images.

Internationalization:
- LanguageContext provides current locale and translation functions.
- Translation files under locales/en and locales/ar supply string resources.
- RTL support toggled based on selected language.

**Section sources**
- [Button.tsx](file://src/components/ui/Button.tsx)
- [Input.tsx](file://src/components/ui/Input.tsx)
- [Badge.tsx](file://src/components/ui/Badge.tsx)
- [Rating.tsx](file://src/components/ui/Rating.tsx)
- [Skeleton.tsx](file://src/components/ui/Skeleton.tsx)
- [EmptyState.tsx](file://src/components/ui/EmptyState.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [ProductGrid.tsx](file://src/components/shared/ProductGrid.tsx)
- [QuickViewModal.tsx](file://src/components/shared/QuickViewModal.tsx)
- [SearchModal.tsx](file://src/components/shared/SearchModal.tsx)
- [HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [FeaturedBrands.tsx](file://src/components/home/FeaturedBrands.tsx)
- [CustomerReviews.tsx](file://src/components/home/CustomerReviews.tsx)
- [ShopByFrameShape.tsx](file://src/components/home/ShopByFrameShape.tsx)
- [CollectionBanner.tsx](file://src/components/home/CollectionBanner.tsx)
- [InstagramGallery.tsx](file://src/components/home/InstagramGallery.tsx)
- [Newsletter.tsx](file://src/components/home/Newsletter.tsx)
- [ProductDetail.tsx](file://src/components/product/ProductDetail.tsx)
- [ProductFAQ.tsx](file://src/components/product/ProductFAQ.tsx)
- [ProductGallery.tsx](file://src/components/product/ProductGallery.tsx)
- [ProductReviews.tsx](file://src/components/product/ProductReviews.tsx)
- [ShopFilters.tsx](file://src/components/shop/ShopFilters.tsx)

## Architecture Overview
The root layout composes global providers and layout chrome. The home page assembles feature sections. The shop page uses a client component to manage interactive filtering and product grid rendering.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js Server"
participant Root as "Root Layout<br/>src/app/layout.tsx"
participant Providers as "Providers<br/>src/components/layout/Providers.tsx"
participant Home as "Home Page<br/>src/app/page.tsx"
participant Shop as "Shop Page Client<br/>src/app/shop/ShopPageClient.tsx"
Browser->>Next : Request "/"
Next-->>Root : Render Root Layout (SSR)
Root->>Providers : Wrap children with Context Providers
Providers-->>Home : Provide Auth, Cart, Wishlist, Theme, Language, Compare, RecentlyViewed
Home-->>Browser : HTML + JS bundle (SSR)
Browser->>Next : Request "/shop"
Next-->>Shop : Hydrate ShopPageClient (CSR)
Shop->>Shop : Initialize filters and fetch data
Shop-->>Browser : Interactive product grid
```

**Diagram sources**
- [layout.tsx](file://src/app/layout.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)

## Detailed Component Analysis

### Global State Management with React Context
The application centralizes cross-cutting state using multiple contexts wrapped by a single provider component.

```mermaid
classDiagram
class Providers {
+children
+render()
}
class AuthContext {
+user
+login()
+logout()
+isAuthenticated()
}
class CartContext {
+items
+addItem()
+removeItem()
+updateQuantity()
+clearCart()
}
class WishlistContext {
+items
+addToWishlist()
+removeFromWishlist()
+isInWishlist()
}
class ThemeContext {
+theme
+toggleTheme()
}
class LanguageContext {
+locale
+setLocale()
+t(key)
}
class CompareContext {
+items
+addToCompare()
+removeFromCompare()
}
class RecentlyViewedContext {
+items
+addRecentlyViewed()
+clearRecentlyViewed()
}
Providers --> AuthContext : "wraps"
Providers --> CartContext : "wraps"
Providers --> WishlistContext : "wraps"
Providers --> ThemeContext : "wraps"
Providers --> LanguageContext : "wraps"
Providers --> CompareContext : "wraps"
Providers --> RecentlyViewedContext : "wraps"
```

**Diagram sources**
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)

Implementation notes:
- Provider composition: A single Providers component wraps all contexts to minimize nesting and simplify consumption.
- Data persistence: Contexts may persist critical state (e.g., cart, wishlist, theme, language) to localStorage or cookies depending on requirements.
- Type safety: All contexts expose typed values and actions to ensure consistent usage across components.

**Section sources**
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [ThemeContext.tsx](file://src/context/ThemeContext.tsx)
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [RecentlyViewedContext.tsx](file://src/context/RecentlyViewedContext.tsx)

### Authentication Flow
Authentication integrates with Next.js API routes and middleware to protect routes and maintain session state.

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "Login Page"
participant AuthCtx as "AuthContext"
participant API as "API /api/auth/login"
participant Middleware as "Middleware<br/>src/middleware.ts"
participant Protected as "Protected Route"
User->>Login : Submit credentials
Login->>AuthCtx : login(credentials)
AuthCtx->>API : POST /api/auth/login
API-->>AuthCtx : Session token
AuthCtx-->>Login : Update user state
User->>Protected : Navigate to protected route
Protected->>Middleware : Check auth
Middleware-->>Protected : Allow/Deny access
Protected-->>User : Render protected content
```

**Diagram sources**
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [middleware.ts](file://src/middleware.ts)

**Section sources**
- [AuthContext.tsx](file://src/context/AuthContext.tsx)
- [middleware.ts](file://src/middleware.ts)

### Shopping Cart Workflow
The cart context manages items, quantities, and totals. Components interact via provided actions.

```mermaid
flowchart TD
Start(["Add to Cart"]) --> ReadCtx["Read Cart from Context"]
ReadCtx --> Exists{"Item Exists?"}
Exists --> |Yes| UpdateQty["Update Quantity"]
Exists --> |No| AddItem["Add New Item"]
UpdateQty --> Persist["Persist to Storage"]
AddItem --> Persist
Persist --> Notify["Notify UI Updates"]
Notify --> End(["Cart Updated"])
```

**Diagram sources**
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [ShopFilters.tsx](file://src/components/shop/ShopFilters.tsx)

**Section sources**
- [CartContext.tsx](file://src/context/CartContext.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [ShopFilters.tsx](file://src/components/shop/ShopFilters.tsx)

### Wishlist and Compare
Wishlist and Compare contexts enable users to save favorites and compare multiple products.

```mermaid
sequenceDiagram
participant User as "User"
participant Card as "ProductCard"
participant WishCtx as "WishlistContext"
participant CompCtx as "CompareContext"
User->>Card : Click "Add to Wishlist"
Card->>WishCtx : addToWishlist(product)
WishCtx-->>Card : Updated wishlist state
User->>Card : Click "Add to Compare"
Card->>CompCtx : addToCompare(product)
CompCtx-->>Card : Updated compare state
```

**Diagram sources**
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)

**Section sources**
- [WishlistContext.tsx](file://src/context/WishlistContext.tsx)
- [CompareContext.tsx](file://src/context/CompareContext.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)

### Internationalization and RTL Support
LanguageContext coordinates locale selection and translation lookup. Translation files are organized per language.

```mermaid
flowchart TD
Init(["Initialize LanguageContext"]) --> Detect["Detect Preferred Locale"]
Detect --> SetLocale["Set Locale (en|ar)"]
SetLocale --> ApplyRTL{"Locale is 'ar'?"}
ApplyRTL --> |Yes| EnableRTL["Enable RTL Classes"]
ApplyRTL --> |No| DisableRTL["Use LTR"]
EnableRTL --> Translate["Translate Keys via t()"]
DisableRTL --> Translate
Translate --> Render(["Render i18n Content"])
```

**Diagram sources**
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [translation.ts](file://src/lib/translation.ts)
- [common.ts (en)](file://src/locales/en/common.ts)
- [common.ts (ar)](file://src/locales/ar/common.ts)

**Section sources**
- [LanguageContext.tsx](file://src/context/LanguageContext.tsx)
- [translation.ts](file://src/lib/translation.ts)
- [common.ts (en)](file://src/locales/en/common.ts)
- [common.ts (ar)](file://src/locales/ar/common.ts)

### Styling Architecture with Tailwind CSS
Tailwind configuration defines custom theme tokens and plugin integrations. PostCSS processes styles.

```mermaid
graph TB
Config["tailwind.config.ts"] --> Tokens["Custom Colors, Spacing, Typography"]
Tokens --> Utilities["Generated Utility Classes"]
PostCSS["postcss.config.mjs"] --> Build["Build Pipeline"]
Build --> Utilities
Utilities --> Components["Components Use Tailwind Classes"]
```

**Diagram sources**
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)

**Section sources**
- [tailwind.config.ts](file://tailwind.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)

### Next.js App Router Implementation
- Root layout sets up global providers and layout chrome.
- Pages under src/app define routes; some pages are server-rendered while others use client components for interactivity.
- Dynamic routing is supported via folder naming conventions (e.g., product/[slug]).
- API routes under src/app/api handle backend logic integration.

```mermaid
graph TB
Root["Root Layout<br/>src/app/layout.tsx"] --> Pages["Pages<br/>src/app/*"]
Pages --> SSR["Server-Side Rendering"]
Pages --> CSR["Client Components"]
Pages --> API["API Routes<br/>src/app/api/*"]
```

**Diagram sources**
- [layout.tsx](file://src/app/layout.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)

**Section sources**
- [layout.tsx](file://src/app/layout.tsx)
- [page.tsx](file://src/app/page.tsx)
- [ShopPageClient.tsx](file://src/app/shop/ShopPageClient.tsx)

## Dependency Analysis
Component dependencies reflect a layered architecture:
- UI primitives are consumed by shared and feature components.
- Feature components consume contexts for global state.
- Layout components wrap the application with providers and navigation.

```mermaid
graph TB
UI["UI Primitives"] --> Shared["Shared Components"]
Shared --> Features["Feature Components"]
Features --> Contexts["Contexts"]
Layout["Layout Components"] --> Contexts
Layout --> Features
```

**Diagram sources**
- [Button.tsx](file://src/components/ui/Button.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)

**Section sources**
- [Button.tsx](file://src/components/ui/Button.tsx)
- [ProductCard.tsx](file://src/components/shared/ProductCard.tsx)
- [HeroBanner.tsx](file://src/components/home/HeroBanner.tsx)
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [AuthContext.tsx](file://src/context/AuthContext.tsx)

## Performance Considerations
- Code Splitting: Next.js automatically splits code by route boundaries. Ensure heavy components are imported dynamically when needed.
- Lazy Loading: Defer non-critical components and images to improve initial load time.
- Image Optimization: Use Next.js Image component and store optimized assets under public/images. Configure sizes and formats in next.config.ts if necessary.
- Memoization: Memoize expensive computations and context consumers to prevent unnecessary re-renders.
- Caching: Leverage browser caching for static assets and consider ISR for frequently updated pages.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Context not found errors: Ensure all required contexts are wrapped by Providers and used within their scope.
- Hydration mismatches: Avoid rendering different content on server vs client; defer client-only logic to useEffect or mark components as client components.
- RTL misalignment: Verify language context updates DOM direction and Tailwind supports logical properties.
- API route failures: Check middleware for auth checks and validate request payloads.

**Section sources**
- [Providers.tsx](file://src/components/layout/Providers.tsx)
- [middleware.ts](file://src/middleware.ts)

## Conclusion
The Eye Care frontend leverages a robust component-based architecture with clear separation between UI primitives, shared features, and page-specific components. Global state is centralized via React Context, while Next.js App Router enables efficient SSR and CSR strategies. Tailwind CSS provides a flexible styling system with custom themes and responsive design. Internationalization supports Arabic and English with RTL capabilities. Performance is addressed through code splitting, lazy loading, and image optimization.

[No sources needed since this section summarizes without analyzing specific files]