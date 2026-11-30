# Guided example — Find rectangular garden beds

Save the script as `beds.mjs` in a scratch folder. Each pair gives two whole-number side lengths.

1. Run `node beds.mjs 36`.

   **Hint.** List the smallest side first, starting at one.

2. Run `node beds.mjs 49` and count the square pair.

   **Hint.** When both sides are seven, print that pair once.

3. Predict and run `node beds.mjs 47`.

   **Hint.** A prime area has one unordered rectangular pair.

4. Explain why reversing both sides repeats work (self-review).

   **Hint.** The smaller side never exceeds the square root.

```js
const area = Number(process.argv[2]);
const pairs = [];
for (let width = 1; width * width <= area; width++) {
  if (area % width === 0) pairs.push(width + "×" + area / width);
}
console.log(pairs.join(", "));
```

Area 36 returns `1×36, 2×18, 3×12, 4×9, 6×6`. Area 49 returns `1×49, 7×7`. Area 47 returns `1×47`.
