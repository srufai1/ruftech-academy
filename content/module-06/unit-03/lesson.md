# Lesson — Measure the read and give it the right identity

## 1. Measure three reads on equal data

**In simple words**

A clerk fetches a register, sorts a results list and opens a printed report. Each task uses the same pupils. The work at the desk still differs for all three.

**The technical way**

Measure a roster lookup, ranking and reprint against the same synthetic school. Record data size, request mix and latency units. Measure a cold read separately from repeat reads.

**See it**

Use a case of 400 pupils per school. Compare the row and buffer counts for a filtered roster, a ranked list and one direct issue lookup.

**Learn more (free)**

- [Understand EXPLAIN ANALYZE](https://www.postgresql.org/docs/current/using-explain.html#USING-EXPLAIN-ANALYZE) (read · 2985 words · about 15 min)

## 2. Choose the cache key

**In simple words**

A copied timetable works until a lesson moves rooms. A timetable from another term looks similar but can send someone to the wrong classroom. Every copy needs its own label.

**The technical way**

A **cache key** identifies the value and the allowed request scope. Use the school, role scope, class, term and issue where relevant. Authenticate before serving private data. Expiry limits how long an old copy survives.

**See it**

Reprint uses the named immutable issue (D-218). A current-ranking key includes term. If Term 1 is updated, invalidate its current ranking without evicting Term 2.

**Learn more (free)**

- [How Vary affects a cache key](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#vary) (read · 304 words · about 2 min)

## 3. Read both query plans

**In simple words**

A librarian can walk a shelf from end to end or use its index. On a small shelf the walk may be quicker. Either way they should find the same book.

**The technical way**

EXPLAIN ANALYZE measures a query’s actual execution. Compare rows, execution time and buffers before and after an index. The planner may choose a sequential scan on small tables.

**See it**

Compare the IDs from a school-and-term filter before and after an index on school, term and id. Different returned IDs signal a changed input or comparison.

**Learn more (free)**

- [Use multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) (read · 960 words · about 5 min)

**Cache read**

```text
Verified read → Scoped key → Cache hit or database read
                ↑
           Invalidation event
```
