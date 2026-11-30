# Guided example — Propose a community library project

Work in a scratch folder. A librarian wants to issue and reprint loan slips. Choose one addition, overdue reminders. Leave membership billing outside the project.

1. Write the librarian’s intended outcome in one sentence.

   **Hint.** The original loan slip stays available after the current loan changes.

2. Compare grouped reminders with immediate ones.

   **Hint.** Grouping saves trips but delays some notices.

3. Name how a retry could duplicate a reminder. Run the script below as `node reminder.mjs`.

   **Hint.** The script records receipts in memory using a synthetic reminder ID.

4. Read the repeated result and write a risk test.

   **Hint.** The same ID should leave one receipt. This example sends nothing.

```js
const receipts = new Map();
function rehearse(id) {
  if (!receipts.has(id)) receipts.set(id, "receipt-" + (receipts.size + 1));
  return receipts.get(id);
}
console.log(rehearse("ZZ-loan-7"));
console.log(rehearse("ZZ-loan-7"));
console.log(receipts.size + " recorded receipt");
```

Both calls print `receipt-1`, and the last line is `1 recorded receipt`.
