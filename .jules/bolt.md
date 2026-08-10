## 2026-08-10 - Read-Only Mongoose Queries
**Learning:** Read-only Mongoose queries without `.lean()` unnecessarily hydrate full Mongoose documents. Since the data is only being serialized to JSON and sent over the API, full documents waste memory and increase processing time.
**Action:** Always add `.lean()` to Mongoose queries that are strictly read-only and don't require Mongoose instance methods, virtuals, or save capabilities.
