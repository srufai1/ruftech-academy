# Guided example — Select exhibition entries

In a scratch folder save the code as `show.mjs`. Include all compulsory entries and the two best optional entries.

1. Run `node show.mjs`. The compulsory score is 20 and the optional scores are 19, 18 and 17.

   **Hint.** Count one compulsory and two optional scores.

2. Read the named selected entries and the total.

   **Hint.** The selected scores add up to 57.

3. Run `node show.mjs tie` and compare the selected names.

   **Hint.** Desk C now ties with B and has earlier programme order.

4. Run `node show.mjs missing`.

   **Hint.** One optional score is missing, so the summary is incomplete.

```js
const options = [
  {name: "A", score: 19, order: 1},
  {name: "B", score: 18, order: 3},
  {name: "C", score: 17, order: 2},
];
if (process.argv[2] === "tie") options[2].score = 18;
if (process.argv[2] === "missing") options[2].score = null;
if (options.some(entry => entry.score === null)) {
  console.log("Incomplete");
} else {
  const chosen = options.toSorted((a,b) => b.score - a.score || a.order - b.order).slice(0, 2);
  console.log(chosen.map(item => item.name).join(",") + " " + (20 + chosen[0].score + chosen[1].score));
}
```

The outputs are `A,B 57`, `A,C 57` and `Incomplete`.
