---
kind: error_handling
name: Next.js Route-Level Error Handling with Centralized Middleware
category: error_handling
scope:
    - '**'
source_files:
    - src/middleware.ts
    - src/app/not-found.tsx
    - src/lib/db.ts
    - src/lib/auth.ts
    - src/app/api/auth/login/route.ts
    - src/app/api/admin/products/route.ts
---

This Next.js e-commerce application implements error handling primarily at the API route level using try/catch blocks with consistent HTTP status code responses, combined with a centralized middleware for authentication-based access control.

Core Approach:
- API Route Error Pattern: Each API handler wraps its logic in try/catch blocks and returns NextResponse.json() with appropriate HTTP status codes (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error)
- Centralized Authentication Middleware: The src/middleware.ts file handles route protection by checking for eyecare_session cookies and redirecting unauthenticated users to /login
- Environment Validation: The database layer throws immediate errors for missing critical environment variables like MONGODB_URI, failing fast during module initialization

Key Files and Patterns:
- Route Handlers: All src/app/api/**/*.ts files follow the same error response pattern with descriptive error messages
- Authentication Layer: src/lib/auth.ts uses try/catch around user/session operations, returning null on failure rather than throwing
- Global 404 Page: src/app/not-found.tsx provides a branded error page for unmatched routes
- Middleware Protection: src/middleware.ts centralizes auth checks before route handlers execute

Conventions Observed:
1. Defensive Input Parsing: Routes read raw text first, then parse JSON separately to provide specific error messages for malformed input
2. Consistent Error Response Shape: All error responses use { error: "descriptive message" } format
3. Silent Failures in Utilities: Helper functions like getCurrentUser() catch and swallow errors, returning null instead of propagating exceptions
4. Migration Error Tolerance: Database migration silently continues through individual collection failures
5. No Custom Error Types: The codebase uses plain string error messages rather than custom error classes or sentinel errors

Gaps and Inconsistencies:
- No global error boundary component for React client-side errors
- Mixed error handling approaches between API routes (try/catch) and utility functions (silent catches)
- No structured logging framework - errors logged via console.error only
- No centralized error response formatter or error type definitions