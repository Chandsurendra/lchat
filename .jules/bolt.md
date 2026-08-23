## 2025-05-18 - ISO Timestamp Sorting Allocation Optimization

**Learning:** Using `new Date(timestamp).getTime()` inside `Array.prototype.sort()` comparison callbacks allocates two `Date` objects on every comparison ($O(N \log N)$ allocations). `Date.parse(timestamp)` parses ISO date strings directly into Unix timestamp numbers without instantiating objects.

**Action:** Prefer `Date.parse(a.updated_at)` over `new Date(a.updated_at).getTime()` in array sort comparators when sorting string ISO timestamps.
