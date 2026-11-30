# Lesson — Share office time with clear request budgets

## 1. Define a budget for one operation

**In simple words**

Several classes share time with the school secretary. One class needs copies and another needs a simple answer. The office can reserve different time for each kind of work.

**The technical way**

A **rate limit** defines the identity, operation, period and allowance. Login, search and export can have different budgets. A shared network address may represent several people.

**See it**

An Admin can have a search budget and an export budget. A search should consume only its own allowance. Record the case reason for choosing each limit.

**Learn more (free)**

- [Choose a rate-limiting policy](https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern) (read · 3255 words · about 17 min)

## 2. Calculate the exact window boundary

**In simple words**

Two desks each have two print credits until the next bell. When the bell rings, each desk receives a fresh pair. A request just before the bell uses the old allowance.

**The technical way**

Use a millisecond clock and count attempts per key and **fixed window**. At a new boundary the previous window expires. Test immediately before the boundary and exactly at it.

**See it**

With two allowed requests, attempts at 0 and 9998 ms pass. At 9999 ms the third waits one millisecond. At 10000 ms the window resets.

**Learn more (free)**

- [Fixed-window rate counters](https://redis.io/docs/latest/commands/incr/#pattern-rate-limiter) (read · 545 words · about 3 min)

## 3. Give a clear retry time

**In simple words**

A queue sign says the desk opens in ten seconds. It does not reveal anyone else’s bookings. The person waiting knows when another attempt makes sense.

**The technical way**

Return generic temporary-limit feedback with safe retry timing. HTTP 429 can include Retry-After in whole seconds. The D-170 account lock is a separate control after five failed logins.

**See it**

Convert 10,500 ms to 11 displayed seconds. An endpoint allowance can reset in seconds. The school’s failed-login lock still lasts 30 minutes under D-170.

**Learn more (free)**

- [Return HTTP 429 and Retry-After](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429) (read · 281 words · about 2 min)

**Temporary budget**

```text
Verified identity + operation + time window → allowance → retry time
```
