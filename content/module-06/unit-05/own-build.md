# Own build — A report-week export budget

Continue in `~/projects/school-system`.

1. Write docs/design/export-budget.json with integer limit, windowMs, deniedAtMs and retryAfterSeconds. Set deniedAtMs inside the first window after the allowance is used.

   **Hint.** The model uses milliseconds. Show a whole-second retry value rounded up.

2. Record the dated budget and a fairness cost in notes/m6-u5.md. State what legitimate usage you would measure. Commit the variation.

   **Hint.** Compare the export budget with D-170’s consecutive sign-in failures. These controls protect different work.

3. Run `npx academy check m6-p5-own`.

   **Hint.** The check fills the export allowance and recomputes the delay.
