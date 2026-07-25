---
kind: external_dependency
name: MongoDB Atlas Cloud Database
slug: mongodb-atlas
category: external_dependency
category_hints:
    - vendor_identity
    - client_constraint
scope:
    - '**'
---

### MongoDB Atlas Cloud Database
- Primary data store for all collections (users, products, orders, sessions, etc.)
- Connection configured via MONGODB_URI environment variable in .env
- One-time migration system auto-transfers JSON files to MongoDB collections on first run
- Client connection cached globally to avoid reconnection overhead
- Collection names match JSON file names in data/ directory
- Uses id field as primary key instead of MongoDB's _id for compatibility with existing code