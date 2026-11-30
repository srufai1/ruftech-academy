# Debugging lab — The clock that never finishes

1. Run `npx academy init m5-p1-debug` and open `~/academy-labs/m5-p1-debug/lock-bug`. Run lock.mjs from a short local driver at 09:10 and 09:29 with the stored 09:30 deadline.

   **Hint.** Print the time, account label and returned deadline. Use a fake UTC timestamp instead of waiting.

2. Compare the attempted deadline after each retry. Record Observe, Possible causes, Tests, Cause and Fix in diagnosis.md.

   **Hint.** Confirm you are still testing the same account. A changing deadline with stable input rules rules out a bad clock.

3. Repair the lock calculation. Repeat both retries and test a valid login at 09:30. Run `npx academy check m5-p1-debug`.

   **Hint.** The test expects both retries to preserve the original time and the valid boundary attempt to pass.
