## 2024-06-25 - Use .lean() for Read-Only Mongoose Queries
**Learning:** Mongoose queries return full Mongoose Documents by default, which includes a lot of overhead (change tracking, getters/setters, etc.). For read-only operations where we only need to serialize data to JSON (like standard API endpoints), this overhead is unnecessary and significantly impacts performance.
**Action:** Always append `.lean()` to Mongoose `find()` or `findOne()` queries when the returned data is only being sent to the client and not updated.
