# Debugging lab — The demo points behind the release

From `~/projects/school-system`, run `npx academy init m9-p5-debug` and enter `~/academy-labs/m9-p5-debug/behind-release`. Try each step for 30 minutes before opening its hint.

1. Run `node inspect.mjs` and compare its revision with `release.json`. Write Observe and Possible causes in `diagnosis.md`.

   **Hint.** Check both document titles in the fresh response.

2. Record Tests for browser cache, wrong build and wrong alias.

   **Hint.** The inspection reads the current revision pointer from `staging.json` each time.

3. Set the alias to the tested candidate. Record Cause and Fix, then run the inspection again.

   **Hint.** The candidate, report card and results slip must agree. Leave the older version available for rehearsal.

4. Run `npx academy check m9-p5-debug`.

   **Hint.** The checker reads the revision and both document titles.
