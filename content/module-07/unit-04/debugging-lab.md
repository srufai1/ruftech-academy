# Debugging lab — The old alias

From `~/projects/school-system` run `npx academy init m7-p4-debug`. Enter `~/academy-labs/m7-p4-debug/old-alias`. Try each step for 30 minutes before opening its hint.

1. Observe both versions with `node response.mjs staging` and `node response.mjs candidate`. Write Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare the revision and title of each response.

2. Record Tests and evidence that separate wrong build, cache and alias target.

   **Hint.** Read the synthetic `versions.json` and `aliases.json`. The response reads the current files on each run.

3. Staging returns the validated candidate repeatedly. Record Cause and Fix and run `npx academy check m7-p4-debug`.

   **Hint.** Keep the versions and candidate alias intact. Fix the staging pointer.
