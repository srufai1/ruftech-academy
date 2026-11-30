# Guided example — A library desk

Create `~/academy-labs/scratch/u5-1/library/` and put the following in desk.mjs. This is a two-reader exercise with a simulated clock.

1. Run the desk at 09:00. Mina’s card is still valid. Reading succeeds.

```js
const minute = 60_000;
let now = Date.UTC(2026, 10, 12, 9);
const passes = new Map([
  ["Mina", {until: now + 5 * minute, canBorrow: true}],
  ["Jo", {until: now, canBorrow: true}],
]);
const loans = [];

function libraryAccess(name, action) {
  const pass = passes.get(name);
  if (!pass || now >= pass.until) return "Renew your pass";
  if (action === "borrow" && !pass.canBorrow) return "Borrowing is unavailable";
  if (action === "borrow") loans.push(name);
  return "Allowed";
}

console.log(libraryAccess("Mina", "read"));
```

Run `node desk.mjs`. It prints Allowed.

2. Ask for a loan with Jo’s expired pass. Display the result and inspect the loan list.

```js
console.log(libraryAccess("Jo", "borrow"));
console.log(loans);
```

Run `node desk.mjs` again. It prints Renew your pass and the loan list stays empty.

3. Move the clock ahead five minutes. Predict whether Mina can still read. Test at the precise expiry boundary.

   **Hint.** The comparison uses greater than or equal to.

4. Renew Mina’s pass. Borrow a book for her. Ask Jo to read without renewing Jo’s pass. Check that only Mina’s loan exists.

   **Hint.** Key the pass by the person’s name in this exercise. Renewal replaces one entry.
