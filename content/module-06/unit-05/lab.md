# Project — Rate limits and retry feedback

Continue in `~/projects/school-system`. Build a local model. The case budgets are hypothetical.

1. Write docs/design/limits.md. Use Login, Search, Export and Limit response as level-two headings. Put at least 25 words under each. Name the key, allowance, window, false-positive cost and retry message for each operation.

   **Hint.** Label your numbers as dated case assumptions. Keep the consecutive-failure account lock in D-170 separate.

2. In src/lib/design/limiter.mjs export createLimiter({limit,windowMs}). Return an object with take(key,nowMs). Store independent counters by key and window.

   **Hint.** The clock is an argument. Use a new allowance when the time reaches the next interval.

3. For a two-request ten-second case, test key A at 0, 9998, 9999 and 10000 ms. Key B at 9999 ms keeps its own allowance. Try a second limiter instance.

   **Hint.** The third A call should return allowed false and retryAfterMs 1. The other three A calls are allowed.

4. Commit the model and document. Run `npx academy check m6-p5`.

   **Hint.** The tests use a fake clock and exercise separate operation scopes. Review your responses for safe content yourself.

## How to check your work

Run `npx academy check m6-p5` from the school repository. The checker verifies the clock boundary, separate keys and the four rationale sections.
