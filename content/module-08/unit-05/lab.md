# Optional project — Verify a small number puzzle

Continue in `~/projects/school-system`. Factor small integers and verify the results independently. Try each step for 30 minutes before opening its hint.

1. In `src/lib/algorithms/factors.ts`, export `factors(n)` for integers from 2 through 1,000,000,000. Reject other inputs with `RangeError`.

   **Hint.** Check integer validity before the loop. The supported upper bound keeps all expected products exact.

2. Return prime factors in ascending order, with repetitions. The inputs 2, 36, 49 and 97 yield [2], [2,2,3,3], [7,7] and [97].

   **Hint.** Process the candidate when its square equals the remainder. A final prime greater than one still belongs in the array.

3. Verify reconstructing the input for 2 through 5,000. For a billion, expect nine 2s and nine 5s.

   **Hint.** Use an independent check for primality and multiply the returned factors. Sorting is a separate property.

4. Write `docs/algorithms/factors.md` with **Range**, **Stopping rule** and **Measurement**, each with at least 20 words. Commit it with the implementation.

   **Hint.** Warm with 97 and time 100 calls with the prime 999983. Explain the square-root bound and the limits of small-fixture timing (self-review).

## How to check your work

```sh
npx academy check m8-p5
```

A pass checks the bounded input contract, the trial outcomes, a loose 30-second computation budget and the proof notes.
