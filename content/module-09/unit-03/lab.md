# Project — Plan the capstone implementation

Continue in `~/projects/school-system`. Use the stories from unit 9.2. Sequence visible slices and prove the risk before touching the capstone code. Try each step for 30 minutes before opening its hint.

1. Write `docs/capstone/plan.md` with **Risk trial**, **Order**, **Estimates**, **Proof** and **Revision**. Give each at least 25 words.

   **Hint.** Name the riskiest assumption and a separate scratch experiment. Write what you will choose based on its result (self-review).

2. Write `docs/capstone/tasks.csv` with exact header `id,depends,hours,proof` and at least five sequential IDs, T1 through Tn.

   **Hint.** T1 is the risk trial with an empty dependency field. Each later task has semicolon-separated predecessors and ultimately depends on the trial. Use positive hours and a short observable phrase without commas.

3. Validate the graph. Every predecessor exists, and each task has a time and evidence.

   **Hint.** Follow the predecessor links. A cycle means no order can satisfy every task in it.

4. Commit the complete plan before touching `src/lib/capstone/` or `src/app/capstone/`. Use separate commits for the small implementation slices in the next unit.

   **Hint.** Git history must contain the complete plan as a strict ancestor. The acceptance tests from unit 9.2 already exist.

## How to check your work

```sh
npx academy check m9-p3
```

A pass checks the written plan, acyclic dependencies, positive hours and committed plan order.
