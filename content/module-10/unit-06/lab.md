# Project — Decide whether to keep the additional service

Continue in `~/projects/school-system`. Compare the original Next.js computation or data read with the joined Python route. Keep the same synthetic class, term and ordered JSON in both. Try each step for 30 minutes before opening its hint.

1. Prove both paths return the same ordered IDs, decimal strings and null values. Keep the existing issue identity during a reprint (self-review).

   **Hint.** Use one fixed dataset. Compare the full public response before and after each timed run. See GPIS D-81 and D-218 for the calculation and issue boundaries.

2. Write `services/results/evidence.csv` with `path,case,run,elapsed_ms,row_count`. Pair `next` and `python` for at least ten `warm` runs and one separately labelled `cold` run.

   **Hint.** Use the same positive integer run number for both sides of a pair. Use fixed nonnegative integer row counts and nonnegative decimal milliseconds.

3. Compute warm medians and state what the cold case includes (self-review).

   **Hint.** Use the same revision, machine and runtime settings in both runs. Record startup separately and state why this rehearsal may differ from real report week.

4. Write `services/results/decision.md` with **Benefit**, **Cost**, **Failure**, **Decision** and **Reconsider**. Use 250–500 words overall and at least 20 per section.

   **Hint.** Include a teaching benefit, operating and support effort, an outage case, a decision and measurable evidence that could change it.

5. Commit the evidence and decision. Run the check.

   **Hint.** The checker validates pairing and document structure. Review the decision and observations yourself.

## How to check your work

```sh
npx academy check py-p6
```

A pass verifies ten warmed pairs, separate cold measurements and the written decision. The measurements and trade-off stay with your project.
