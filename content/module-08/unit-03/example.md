# Guided example — Fill library supply orders

Save this example as `orders.mjs` in a scratch folder. The first term has two supply orders. The second term has one.

1. Run `node orders.mjs 7`. Record how the delivery is split.

   **Hint.** The original term is compared before posting time.

2. Read which order gets four packs and which gets three.

   **Hint.** The oldest order is fully satisfied. The next one still needs three.

3. Run `node orders.mjs 7 swap`. Explain which order changes priority.

   **Hint.** Swapping posting times changes the order within term 1.

4. Run `node orders.mjs 14`.

   **Hint.** Only thirteen packs are due. The full input is refused in this practice example.

```js
const orders = [
  {id: 1, term: 1, posted: 2, packs: 4},
  {id: 2, term: 1, posted: 3, packs: 6},
  {id: 3, term: 2, posted: 1, packs: 3},
];
const packs = Number(process.argv[2]);
if (process.argv[3] === "swap") [orders[0].posted, orders[1].posted] = [3, 2];
if (!Number.isSafeInteger(packs) || packs <= 0 || packs > orders.reduce((sum, order) => sum + order.packs, 0)) {
  console.log("Delivery refused");
} else {
  let left = packs;
  for (const order of orders.toSorted((a,b) => a.term - b.term || a.posted - b.posted || a.id - b.id)) {
    const sent = Math.min(left, order.packs);
    if (sent > 0) console.log(order.id + " gets " + sent);
    left -= sent;
  }
}
```

The first split is order 1 gets 4, then order 2 gets 3. After swapping, order 2 gets 6, then order 1 gets 1. A delivery of 14 prints `Delivery refused`.
