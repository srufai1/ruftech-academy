# Own build — Reconcile a partial payment

Continue in `~/projects/school-system`. Use at least two synthetic original periods. Try each step for 30 minutes before opening its hint.

1. Write `notes/payment-reconciliation.json` with `charges`, `payment` and `periods`. Use the main charge fields.

   **Hint.** Use the same two-decimal strings for money in this variation. Include a payment that settles part of at least one charge.

2. For each original period record `year`, `term`, `opening`, `applied` and `closing`. Every period appears once.

   **Hint.** Use the allocations from your function. Check that opening less applied equals closing. Use zero applied for a period with no new line.

3. Write at least 25 words in `notes/m8-u3.md` about the input, result and difference from GPIS. Commit both files.

   **Hint.** Compare the original-period balance rule and immutable allocations in GPIS D-124.

4. Run `npx academy check m8-p3-own`.

   **Hint.** The check recalculates each period, the exact payment and the partial line.
