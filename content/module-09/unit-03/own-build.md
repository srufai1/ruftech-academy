# Own build — Replan after a delay

Continue in `~/projects/school-system`. Try each step for 30 minutes before opening its hint.

1. Write `notes/capstone-delay.json` with `delayed`, `addHours`, `before`, `after` and `smaller`. Use delayed T1 and a positive numeric delay.

   **Hint.** Compute finish time by adding each task’s hours to the latest finish of its predecessors. The largest value is the critical duration.

2. Record the original and delayed critical hours. In smaller, list at least two unique task IDs and all their prerequisites.

   **Hint.** Choose fewer tasks than the main plan. Explain what smaller result can still be shown (self-review).

3. Write at least 25 words on the input, result and difference from GPIS in `notes/m9-u3.md`. Commit both files.

   **Hint.** Compare the risk you chose with GPIS D-218 or the decision for the selected workstream.

4. Run `npx academy check m9-p3-own`.

   **Hint.** The check recalculates both durations and validates the smaller path.
