# Own build — Stop on a type error

Continue from `~/projects/school-system`. Use a disposable copy for the failed input.

1. Save a clean `bash scripts/ci.sh` run in `notes/ci-clean.txt`. Add its actual exit as `exit=0`.

   **Hint.** Capture stdout and stderr and read the status immediately after running.

2. In a separate local checkout, add a real TypeScript mismatch. Record the failed output and exit in `notes/ci-type-error.txt` in your original project.

   **Hint.** Use a number variable assigned a string. Check for the TS diagnostic and verify that build and tests were skipped.

3. Keep the original project clean. Write at least 25 words on the input, result and difference from GPIS in `notes/m7-u3.md`. Commit the notes.

   **Hint.** Read the two guards in GPIS .github/workflows/ci.yml, job check. Compare how the commands report stage failures.

4. Run `npx academy check m7-p3-own`.

   **Hint.** The evidence must include the clean test count and the failing type diagnostic.
