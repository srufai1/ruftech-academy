# Debugging lab — The endless last page

From `~/projects/school-system`, with Python active, run `npx academy init py-p3-debug` and enter `~/academy-labs/py-p3-debug/endless-page`.

1. Run `python trace_export.py trace.json prior.csv`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** The scratch trace uses two successful page responses. Its attempt cap keeps this reproduction finite.

2. Record Tests for the termination marker, rate-limit loop and cursor sequence.

   **Hint.** Check which cursor follows A and which follows B.

3. Repair the cursor handling in `trace_export.py`. Keep the request lines on stderr and give a repeated cursor diagnostic. Record Cause and Fix.

   **Hint.** The fixed run logs request A and request B once each, exits nonzero and leaves prior.csv unchanged.

4. Run `npx academy check py-p3-debug`.

   **Hint.** The check counts requests and compares the previous export.
