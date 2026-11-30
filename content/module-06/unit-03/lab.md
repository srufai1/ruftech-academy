# Project — Measure three reads and design their cache policies

Continue in `~/projects/school-system`. Measure only synthetic data in your marked learner database. The paper case has 50 schools.

1. Write docs/design/reads.md with the level-two headings Measurements, Keys, Expiry and Invalidation. Use at least 25 words in each. Measure roster, ranking and document reprint under a stated synthetic load.

   **Hint.** Use the same data size for all three. Record the request mix, elapsed units and whether each result was warm or cold.

2. For each read give the full cache key, the freshness budget and the event that removes a stale entry. Include the immutable issue ID when reprinting under D-218.

   **Hint.** Class IDs alone can collide between schools. Terms and caller permissions also affect the result.

3. Write docs/design/plans.md with Before, After and Limits, using at least 25 words per heading. Capture the same query on equal data before and after a matching index. Include both plans and compare returned IDs.

   **Hint.** Run ANALYZE after populating the fixture. Do not force a plan. Compare scanned rows and buffers before concluding the index helped.

4. Commit the two reports. Run `npx academy check m6-p3` with the learner database configured.

   **Hint.** The checker creates its own 10,000-row comparison in a transaction. It verifies both EXPLAIN results and the same 67 matching IDs.

## How to check your work

Run `npx academy check m6-p3` in the school repository. The before-and-after evidence in your Markdown is self-reviewed. The SQL check verifies equality on its own synthetic rows without requiring a particular planner choice.
