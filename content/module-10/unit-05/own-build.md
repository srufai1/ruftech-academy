# Own build — Measure a slow read and recovery

Continue in `~/projects/school-system`. Try each step for 30 minutes before opening its hint.

1. Use an injected slow fetch and record the observed unavailable time. Record the configured deadline and observed elapsed milliseconds in `notes/py-service-recovery.json` as `deadlineMs` and `elapsedMs`.

   **Hint.** Use a monotonic timer and an abort signal. The adapter uses 2000 ms. The exercise allows scheduling overhead up to 2700 ms.

2. Add `stopped` as Results unavailable and `restarted` as string 75.25 after observing the practice view.

   **Hint.** Keep Next.js running while restarting the service. Use the same authorised local route (self-review).

3. Write at least 25 words in `notes/py-u5.md` about the input, outcome and difference from GPIS. Commit both files.

   **Hint.** Compare the blank-mark rule under D-10 and the server claim boundary in GPIS AGENTS.md, security rule 8.

4. Run `npx academy check py-p5-own`.

   **Hint.** The harness tests one bounded failure and a successful read afterward.
