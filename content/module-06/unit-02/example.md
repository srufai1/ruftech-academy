# Guided example — Three library catalogues

Create `~/academy-labs/scratch/u6-2/libraries/` and put this in libraries.mjs.

1. Draw a box per library. Restore a new A catalogue by replacing just that box. Compare B and C.

```js
const catalogues = { A: ["Old sky"], B: ["Atlas", "Comets"], C: ["Night map"] };
const savedA = ["New sky", "Garden"];
const separate = { ...catalogues, A: [...savedA] };
console.log(separate);
```

Run `node libraries.mjs`. A contains two books. B and C still have their original titles.

2. Model the same data as a shared table. Map a dependent loan to both library and book ID in a drawing. Book ID 1 can occur at all three libraries.

```js
const shared = Object.entries(catalogues).flatMap(([library, titles]) =>
  titles.map((title, index) => ({ library, id: index + 1, title })));
console.log(shared);
```

Run the script again and find three rows with id 1.

3. On paper, stage only the saved rows for A. Simulate the merge with separate arrays and compare every B and C record before and after.

   **Hint.** A shared archive can hold every library. The tested restore chooses one library key.

4. For a case dated 1 November 2026, assume a one-hour restore target. State which option you would rehearse first and which measurements could show it meets that target.

   **Hint.** Include time to verify dependent records and to check that unrelated libraries are unchanged.
