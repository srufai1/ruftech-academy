# Guided example — Build an event ticketing slice

In a scratch folder, rehearse a single available seat. A ticket keeps its original seat label.

1. Save the script as `tickets.mjs` and run `node tickets.mjs`.

   **Hint.** The in-memory exercise gives two requests the same last seat.

2. Record which calls succeed and how many remain refused.

   **Hint.** Only one reservation consumes the seat.

3. Compare the current seat label and the reprint.

   **Hint.** The ticket is based on the value captured at issue.

4. Review the refusal and receipt with a second reader (self-review).

   **Hint.** A real database needs a transaction and two independent caller sessions for the equivalent test.

```js
let available = 1;
let label = "Seat A";
const issued = [];
async function reserve(id) {
  if (available === 0) throw Error("Seat unavailable");
  available--;
  const ticket = Object.freeze({id, seat: label});
  issued.push(ticket);
  return ticket;
}
const outcomes = await Promise.allSettled([reserve("ZZ-A"), reserve("ZZ-B")]);
label = "Seat B";
console.log(outcomes.map(outcome => outcome.status).join(","));
console.log("Current label " + label + ". Reprint " + issued[0].seat + ".");
```

The script prints `fulfilled,rejected` and `Current label Seat B. Reprint Seat A.`
