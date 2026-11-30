# Debugging lab — False empty success

From `~/projects/school-system`, run `npx academy init py-p5-debug` and enter `~/academy-labs/py-p5-debug/false-empty-success`. Try each step for 30 minutes before opening its hint.

1. Run `node sample.mjs`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare the status and row list behind the first two messages.

2. Record Tests for an empty class, an expired credential and an unavailable server.

   **Hint.** A 503 and an authorised empty 200 are different inputs.

3. Repair `interpret(status,rows)` in `status.mjs`. Record Cause and Fix. Run the sample and `npx academy check py-p5-debug`.

   **Hint.** Read three distinct messages in order. The known empty class still says No results.
