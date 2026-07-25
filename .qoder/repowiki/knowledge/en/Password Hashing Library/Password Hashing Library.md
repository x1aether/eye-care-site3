---
kind: external_dependency
name: Password Hashing Library
slug: bcryptjs
category: external_dependency
category_hints:
    - framework_behavior
scope:
    - '**'
---

### bcryptjs Password Hashing
- Used for secure password hashing in user authentication system
- Salt rounds set to 10 for security balance
- Supports legacy 'hashed_' prefix format for backwards compatibility during migration
- Synchronous methods used (hashSync, compareSync) for simplicity in API routes
- Replaces plain-text password storage with cryptographically secure hashing