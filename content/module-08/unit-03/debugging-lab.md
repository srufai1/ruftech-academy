# Debugging lab — The newest arrear wins

Start in `~/projects/school-system`. Run `npx academy init m8-p3-debug` and enter `~/academy-labs/m8-p3-debug/newest-arrear`. Try each step for 30 minutes before opening its hint.

1. Run `node sample.mjs` and identify which debt is prioritised. Write Observe and Possible causes in `diagnosis.md`.

   **Hint.** Check balances, posting times and original terms separately.

2. Swap the posting times in a scratch case without changing the original terms. Record Tests.

   **Hint.** An order keyed to the posting date alone can change while the periods stay fixed.

3. Repair `order(charges)` in `debts.mjs`. Record Cause and Fix. Confirm the correct first charge in both arrangements.

   **Hint.** Use the original year and term before comparing posting times. Follow the tie rule in GPIS D-124.

4. Run `npx academy check m8-p3-debug`.

   **Hint.** Both arrangements should put charge 1 ahead of charge 2.
