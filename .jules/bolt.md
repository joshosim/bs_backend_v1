## 2024-08-13 - Mongoose .lean() Optimization
**Learning:** For read-only Mongoose queries where the result is simply returned as JSON (e.g., `res.json(books)`), the Mongoose Document overhead (hydration, change tracking, getters/setters) is unnecessary.
**Action:** Always append `.lean()` to `Model.find()` or `Model.findOne()` when the resulting documents are purely for reading and won't be modified/saved, to reduce memory consumption and execution time.
