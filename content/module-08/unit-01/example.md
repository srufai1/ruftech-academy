# Guided example — Sports-day times

In a scratch folder, save the example as `race.mjs`. Lower times win.

1. Run `node race.mjs` for lanes with times 12, 10 and 10.

   **Hint.** The sorted copy remembers each original lane.

2. Read the output positions in lane order. Explain why lane 1 took third.

   **Hint.** Two runners had a lower time.

3. Run `node race.mjs reverse`.

   **Hint.** The original list now starts with both tied runners.

4. Run `node race.mjs equal` and compare all three positions.

   **Hint.** Every lane has the same time.

```js
let times = [12, 10, 10];
if (process.argv[2] === "reverse") times.reverse();
if (process.argv[2] === "equal") times = [10, 10, 10];
const ordered = times.map((seconds, lane) => ({seconds, lane}));
ordered.sort((a, b) => a.seconds - b.seconds);
const positions = [];
let position = 0;
for (const [i, runner] of ordered.entries()) {
  if (i === 0 || runner.seconds !== ordered[i - 1].seconds) position = i + 1;
  positions[runner.lane] = position;
}
console.log(positions.join(","));
```

The three runs give `3,1,1`, `1,1,3` and `1,1,1`.
