# Guided example — Library tickets

Use a scratch folder. A visitor can read the public catalogue. A special checkout requires staff. Work only with the values in this script.

1. Save the script as `tickets.mjs` and run `node tickets.mjs`.

   **Hint.** The expectation and the observed result live in different objects.

2. Run `node tickets.mjs checkout`. Record the cell printed in the error.

   **Hint.** One entry has changed in the scratch observations.

3. Run the clean case again, then run `node tickets.mjs visitor`.

   **Hint.** This time it is the public read control that changed.

4. Compare the two failed assertion names.

   **Hint.** The first names a refusal. The second names an allowed operation.

```js
import assert from "node:assert/strict";

const expected = {"visitor/catalogue/select": true, "visitor/rare_books/checkout": false};
const observed = {"visitor/catalogue/select": true, "visitor/rare_books/checkout": false};
if (process.argv[2] === "checkout") observed["visitor/rare_books/checkout"] = true;
if (process.argv[2] === "visitor") observed["visitor/catalogue/select"] = false;
for (const [cell, answer] of Object.entries(expected)) assert.equal(observed[cell], answer, cell);
console.log("Two decisions match");
```

The clean run prints `Two decisions match`. The first changed input names `visitor/rare_books/checkout`. The second names `visitor/catalogue/select`.
