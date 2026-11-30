# Debugging lab — The square left behind

From `~/projects/school-system` run `npx academy init m8-p5-debug` and enter `~/academy-labs/m8-p5-debug/square-left-behind`. Try each step for 30 minutes before opening its hint.

1. Run `node sample.mjs 49` and write Observe and Possible causes in `diagnosis.md`.

   **Hint.** A prime result and a composite remainder can both appear as one number. Check whether the number is prime.

2. Compare with `node sample.mjs 47` and `node sample.mjs 51`. Record Tests.

   **Hint.** Find the loop guard when divisor is 7 and the remainder is 49.

3. Repair `split(n)` in `puzzle.mjs`. Record Cause and Fix, then run `npx academy check m8-p5-debug`.

   **Hint.** The three cases should print 47, then 7,7, then 3,17.
