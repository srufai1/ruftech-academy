# Own build — Compare with a slow ranking oracle

Continue in `~/projects/school-system`. Check a small case independently of the faster implementation.

1. Write `notes/ranking-variation.json` as an array of 50 finite totals with at least three distinct totals and one exactly three-way tie.

   **Hint.** Count strictly higher totals to build the expected answer for each item.

2. Compare your faster ranks with the slow oracle. Warm Node and measure two input sizes (self-review).

   **Hint.** Prepare the data outside the timer. Include repeated and distinct totals.

3. Record **Input**, **Result** and **Difference from GPIS** in `notes/m8-u1.md` with at least 20 words under each heading. Commit both files.

   **Hint.** After a pass or a written 30-minute attempt, compare GPIS src/lib/assessments/rank.ts, function competitionRanks.

4. Run `npx academy check m8-p1-own`.

   **Hint.** The test computes the expected result by counting higher totals.
