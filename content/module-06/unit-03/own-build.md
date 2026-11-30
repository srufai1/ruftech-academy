# Own build — Measure a fourth read

Continue in `~/projects/school-system`.

1. Choose a fourth read and record its measurement in notes/m6-u3.md under Fourth read. Add Freshness budget and Observed invalidation, with at least 20 words each.

   **Hint.** A possible read is the pointer to the current issued report. D-218 keeps an older issue under a separate identity.

2. Write src/lib/design/reads-cache.mjs. Export createReadCache({now,ttlMs}) returning get(key,read) and invalidate(key). Use an injected millisecond clock.

   **Hint.** Return the cached value while it is fresh. Expiry or selective invalidation means reading again.

3. Show the affected value before and after one invalidating event. Compare a different key and explain how it remains available. Commit the example.

   **Hint.** The checker advances a fake clock. Document how you would measure the expiry and invalidation behaviour with real reads.

4. Run `npx academy check m6-p3-own`.

   **Hint.** The check observes both selective invalidation and natural expiry.
