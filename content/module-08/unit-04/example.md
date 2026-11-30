# Guided example — Search a shelf catalogue

Save the script as `shelf.mjs` in a scratch folder. The shelf has two book titles.

1. Run `node shelf.mjs atlas`.

   **Hint.** Both book titles contain atlas.

2. Run `node shelf.mjs "roads atlas"`.

   **Hint.** Both words are required. Only one title contains roads.

3. Run `node shelf.mjs "ATLAS Roads"`.

   **Hint.** After lowercasing, each word still matches the same title.

4. Compare the prepared form with the ordinary form.

   **Hint.** Both must agree before the script runs a tiny warm timing loop.

```js
import assert from "node:assert/strict";

const books = ["River Atlas", "Atlas of Roads"];
const words = process.argv[2].toLowerCase().split(/\s+/).filter(Boolean);
const includesEvery = title => words.every(word => title.includes(word));
const plain = () => books.filter(title => includesEvery(title.toLowerCase()));
const prepared = books.map(title => ({title, searchable: title.toLowerCase()}));
const indexed = () => prepared.filter(book => includesEvery(book.searchable)).map(book => book.title);
assert.deepEqual(indexed(), plain());
console.log(plain().join(" | "));
for (const [label, find] of [["linear", plain], ["prepared", indexed]]) {
  const time = performance.now();
  for (let i = 0; i < 1000; i++) find();
  console.log(label, (performance.now() - time).toFixed(2), "ms");
}
```

The first result is `River Atlas | Atlas of Roads`. Both other queries print `Atlas of Roads`. Each run prints two timing lines. The numbers depend on your runtime.
