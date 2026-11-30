# Debugging lab — Always denied

From `~/projects/school-system` run `npx academy init m7-p1-debug`. Enter `~/academy-labs/m7-p1-debug/always-denied`.

1. Observe the result of a read with `missing.json` and the same read with `access.json`.

   **Hint.** Try the known staff catalogue read as well as the visitor decision.

2. Write Observe, Possible causes and Tests in `diagnosis.md`. Check the path, identity and decision independently.

   **Hint.** A missing input is evidence of a setup problem. The expected output of an actual visitor read is deny.

3. Repair `decision(path, key)` in `reader.mjs`. Keep the documented allowed and refused outputs. Add Cause and Fix to the diagnosis.

   **Hint.** Let the file read report the missing input. Prove one allowed and one denied case with the real file.

4. Run `npx academy check m7-p1-debug` from the scratch folder.

   **Hint.** Check the named missing-input and positive controls.
