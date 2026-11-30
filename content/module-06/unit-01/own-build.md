# Own build — A second release hour

Continue in `~/projects/school-system`.

1. Write docs/design/cache-release.csv with header pupils,reads_per_report,window_s,hit_fraction,front_rps,origin_rps. Include two one-hour cases with the same number of pupils and reads.

   **Hint.** Use a fraction from 0 to 1. The front rate includes cache hits.

2. Vary only hit_fraction. Calculate origin_rps as front_rps multiplied by the fraction that misses.

   **Hint.** A cache cannot change how many requests arrive at the front door in this model.

3. In notes/m6-u1.md explain the observation that would replace the guessed hit rate. Record the case date and how it differs from the single-school GPIS system. Commit the variation.

   **Hint.** Measure both hits and misses during the release. Use a ratio and state the time window.

4. Run `npx academy check m6-p1-own`.

   **Hint.** The check verifies that both rows reconcile and only the hit fraction changes.
