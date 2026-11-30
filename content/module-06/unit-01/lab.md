# Project — Capacity estimate

Work in `~/projects/school-system`. GPIS AGENTS.md, What this project is, describes one school. This design exercise considers 50 schools on paper.

1. Create docs/design/capacity.md with four level-two headings: Schools, Peak window, Storage and Sensitivity. Include at least 25 words under each. Label every case assumption with a date and a unit.

   **Hint.** Separate the count of staff accounts from a guess about staff online at the same time.

2. Write docs/design/capacity.csv using the header below. Use base inputs 50, 400, 20, 8, 3, 12000 and 600 in that order. Calculate outputs in the remaining five columns.

   **Hint.** Use seconds for the window and bytes for storage. Write plain numeric cells without thousands separators.

3. Write a second row with the same inputs except window_s=300. Recompute each output. Explain which limit changes first and what measurement can test it.

   **Hint.** Halving the window increases reads per second even with the same number of issued reports. Keep the storage calculation separate.

4. Commit the worksheet and assumptions with a descriptive message. Run `npx academy check m6-p1`.

   **Hint.** The check recomputes the numbers. Explain the assumptions and the actual traffic uncertainty in self-review.

```text
schools,pupils_per_school,staff_per_school,rows_per_report,reads_per_report,bytes_per_report,window_s,pupils,staff,rows,rps,bytes
```

## How to check your work

Run `npx academy check m6-p1` in the school repository. The check compares the base and short-window rows to the specified inputs and reads the four headings.
