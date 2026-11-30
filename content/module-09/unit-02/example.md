# Guided example — Specify a library return kiosk

Use a scratch folder. A known copy has an open loan. The return should close its loan and issue a receipt containing the original copy ID.

1. Save the script as `returns.mjs` and run `node returns.mjs known`.

   **Hint.** Show the copy ID in the issued snapshot.

2. Run `node returns.mjs unknown` and check the remaining loan state.

   **Hint.** The unknown copy leaves the original loan open.

3. Draw the relationship from copy ID to open loan to frozen receipt.

   **Hint.** The receipt stores the copy ID it was issued for.

4. Run `node returns.mjs red`. Name the acceptance assertion for the missing feature.

   **Hint.** The copy is valid but the supplied stub does nothing. The receipt assertion fails.

```js
import assert from "node:assert/strict";

const mode = process.argv[2];
const loan = {copyId: "ZZ-7", open: true};
const copy = mode === "unknown" ? "ZZ-9" : "ZZ-7";
let receipt = null;
if (mode !== "red" && copy === loan.copyId) {
  loan.open = false;
  receipt = {copyId: loan.copyId, returned: true};
}
if (mode === "unknown") {
  assert.equal(loan.open, true);
  assert.equal(receipt, null);
  console.log("Unknown copy. Loan still open.");
} else {
  assert.deepEqual(receipt, {copyId: "ZZ-7", returned: true}, "S1 receipt records the known copy");
  console.log("Receipt for ZZ-7");
}
```

The known case prints `Receipt for ZZ-7`. The unknown case prints `Unknown copy. Loan still open.` The unbuilt case fails the S1 assertion.
