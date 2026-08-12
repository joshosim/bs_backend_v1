## 2024-08-12 - Mongoose read performance
**Learning:** For read-only endpoints (e.g., retrieving lists of books), returning Mongoose Document objects carries significant overhead.
**Action:** Always append `.lean()` to Mongoose queries when the endpoint only reads and returns data as JSON, skipping the document hydration step for better execution speed and lower memory usage.
