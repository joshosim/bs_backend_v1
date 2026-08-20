## 2024-05-24 - Mongoose Find Performance
**Learning:** This codebase uses Mongoose to fetch read-only data for the frontend (e.g., `Book.find({})`). By default, Mongoose hydrates these documents, which is expensive in terms of CPU and memory, even though the endpoints simply serialize the data to JSON immediately.
**Action:** Always append `.lean()` to Mongoose queries when the fetched data is read-only and will not be modified or saved back to the database.
