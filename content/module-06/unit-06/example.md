# Guided example — Defend a library kiosk

Work in a scratch folder. The library needs ten kiosks to show a closure notice within one minute. The catalogue can keep working during a network outage.

1. Copy this model into `kiosks.mjs` and run `node kiosks.mjs`.

   **Hint.** The array describes how long each kiosk must wait for a network update.

2. Record which kiosks received the notice by 60 seconds with the default input.

   **Hint.** A notice is on time if its delay is less than or equal to 60 seconds.

3. Change the last kiosk’s delay to one hour without changing the goal. Run the model again.

   **Hint.** Use `node kiosks.mjs 3600`. Compare the count of kiosks on time.

4. Revise the decision. Record a separate way to reach an offline kiosk and the cost to test it.

   **Hint.** Assign a staff member with a local sign as a possible fallback. Measure how long it takes to post signs to all affected desks.

```js
const lastDelay = Number(process.argv[2] ?? 45);
const delays = [...Array(9).fill(45), lastDelay];
console.log(delays.filter(delay => delay <= 60).length + " of 10 desks on time");
```

The first run prints `10 of 10 desks on time`. The hour-long case prints `9 of 10 desks on time`. The proposed fallback needs a timed drill before it can support the minute target.
