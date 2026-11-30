# Project — Review the report-week design

Prepare a design and a written defence for a fictional 50-school report week. Your reviewer should be able to trace one report all the way to a later reprint. Run from `~/projects/school-system` with units 6.1–6.5 finished. Reuse those written assumptions.

1. Create `docs/design/review.md` and `docs/design/defence.md`. Use the exact headings below.

   **Hint.** Create each heading before filling it.

2. Write **Goal**, **Capacity**, **Isolation**, **Reads**, **Jobs**, **Limits**, **Failure** and **Decision** in the review. Give each at least 25 words. Link your units 6.1–6.5 docs and trace a request through checks, queue, issue and reprint.

   **Hint.** Find the measure or boundary you chose in each earlier unit. Use its path and show where it affects the report.

3. Write **Alternative**, **Evidence**, **Reversal** and **Self-review** in the defence. Give each at least 25 words. Compare one rejected option and include a checked item for each prior unit.

   **Hint.** Answer these challenges: restore one school, reject a stale read and reconcile a duplicate job. Record a number and who gathers it.

4. Commit the design and run the check. Use the review checklist for the links and the walkthrough.

   **Hint.** Compare the starting numbers with the final totals. Keep private values out of the commit.

## How to check your work

```sh
npx academy check m6-p6
```

A pass checks your files, history and the eight design and four defence sections. The review checks the argument and cross-links.
