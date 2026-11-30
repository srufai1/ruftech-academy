# Project — Allocate payment to the oldest debt

Continue in `~/projects/school-system`. Implement a pure calculation with synthetic charges. GPIS D-124 gives the original-period order. GPIS D-90 permits partial payment and forbids credit. Try each step for 30 minutes before opening the hint.

1. Export `allocate(charges,payment)` from `src/lib/algorithms/allocation.ts`. Charges have integer `id`, `year` and `term`, an ISO `postedAt` timestamp and decimal string `outstanding`. The payment is a decimal string.

   **Hint.** Use the original academic year and term. A later posting timestamp does not move the debt into another period.

2. The result is ordered `[{chargeId,amount}]`. Every amount has two decimal places. Shuffling input does not change which charges are paid.

   **Hint.** Sort by year, term, posting time and ID. The tied older charges 10 and 11 owe 4.00 and 5.00. Payment 6.00 gives charge 10 4.00 and charge 11 2.00.

3. Exact arithmetic handles 0.10 plus 0.20 as 0.30. Overpayment, negative or zero payment and excessive precision throw `RangeError`. Zero balances are skipped.

   **Hint.** Convert both sides to integer pesewas before comparison. Validate the total available before making any allocation line.

4. Inputs and earlier results stay unchanged. Write and run `tests/allocation.test.ts`, then commit both files.

   **Hint.** Freeze inputs in a test and call the function twice with different payments. An earlier result should still have its original amounts.

## How to check your work

```sh
npx academy check m8-p3
```

A pass checks fund conservation, period order and exact tie-breaking. It also checks that the learner’s typed test runs.
