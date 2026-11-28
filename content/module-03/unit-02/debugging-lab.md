# Debugging lab — The last row

1. Run `npx academy init m3-p2-debug` and enter `~/academy-labs/m3-p2-debug/shell-bug`. Install the dependencies and Playwright. Start the app with `npm run dev -- -p 3005`.

   **Hint.** Reproduce each report at 360px.

2. Open /list and scroll to the bottom. Record how many rows exist and whether the last row is fully visible. Compare the bottom of its box with the top of the bar.

   **Hint.** Disable the bar temporarily in the inspector.

3. Open /reports/term-1. Inspect which link has aria-current. Trace the matching condition for Home and Reports.

   **Hint.** Every absolute path begins with the same character.

4. Write `diagnosis.md` with five level-two headings: Observe, Possible causes, Tests, Cause and Fix. Make one focused repair for each fault and repeat both observations.

   **Hint.** Measure the repaired layout after scrolling all the way down again.

5. With the server still running, run `npx academy check m3-p2-debug`. It measures row 30 against the bar and checks the nested report’s current link.
