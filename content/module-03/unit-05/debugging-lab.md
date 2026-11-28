# Debugging lab — The mark that came back

1. Run `npx academy init m3-p5-debug`. Enter `~/academy-labs/m3-p5-debug/entry-bug`. Run `npm install` and `npm run dev -- -p 3035`. Open http://localhost:3035. Type 15, then 150.

   **Hint.** Inspect practice-mark in browser storage while the warning is visible. Record the raw string and the stored string separately.

2. Reload and compare the first server HTML with the first browser render. Observe the hydration message in developer tools with the saved draft present.

   **Hint.** A typeof window guard prevents a missing-global error. It can still produce different first renders.

3. Write diagnosis.md with five level-two headings: Observe, Possible causes, Tests, Cause and Fix. Repair the write order and first render. Validate stored values as you restore.

   **Hint.** Repeat the same sequence. The valid 15 survives reload. Also try a pre-existing invalid stored draft.

4. Leave the local server running and run `npx academy check m3-p5-debug`.

   **Hint.** The check repeats the rejected input, reloads the page and checks the initial-render path.
