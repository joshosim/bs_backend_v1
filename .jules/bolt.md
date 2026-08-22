## 2024-05-24 - Mongoose Read Performance
**Learning:** Returning full Mongoose documents for read-only endpoints (like fetching all books or favourites) introduces unnecessary memory and CPU overhead.
**Action:** Use `.lean()` on Mongoose read queries (e.g., `find()`, `findOne()`) when the data is only being sent to the client (e.g., `res.json()`) and doesn't require Mongoose document features like virtuals or saving.
