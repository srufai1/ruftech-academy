# Debugging lab — Yesterday’s config

From `~/projects/school-system` run `npx academy init m7-p5-debug`. Enter `~/academy-labs/m7-p5-debug/yesterdays-config`. Try each step for 30 minutes before opening its hint. This case runs without Docker.

1. Run `node worker.mjs` twice. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** The start time changes. Check whether the loaded filename and route also change.

2. In Tests, show how you distinguished cache, stale process and wrong source. Identify the actual file opened.

   **Hint.** Compare `mount.json` with both config files.

3. Point the mount at the approved config. Confirm a new worker reads it. Add Cause and Fix, then run `npx academy check m7-p5-debug`.

   **Hint.** Keep both configs available. The repair is the source pointer.
