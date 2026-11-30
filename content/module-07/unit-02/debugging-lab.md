# Debugging lab — The inherited permission

From `~/projects/school-system` run `npx academy init m7-p2-debug`. Enter `~/academy-labs/m7-p2-debug/inherited-permission`. This is a synthetic catalogue file.

1. Run `node inspect.mjs` and compare the result with `catalogue.json`. Write Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare the role in the reported list with each recorded grant.

2. Use the Tests heading to record how you ruled out a stale export and checked effective rights.

   **Hint.** A grant to PUBLIC applies in the anonymous inventory. Keep the intended public read.

3. Repair `inspect.mjs` and the catalogue’s private grant. Record Cause and Fix and repeat the inventory.

   **Hint.** The private writer keeps its editor. The public reader stays visible in the inventory.

4. Run `npx academy check m7-p2-debug`.

   **Hint.** One public reader is expected.
