# Guided example — Size a library print run

Create `~/academy-labs/scratch/u6-1/print-run/` and save this as print-run.mjs. The numbers are case assumptions for 1 November 2026.

1. Three libraries each need 20 library cards. Multiply to get 60 cards.

```js
const libraries = 3;
const perLibrary = 20;
const totalCards = libraries * perLibrary;
console.log(totalCards);
```

Run `node print-run.mjs`. It prints 60.

2. Each card takes two pages in this exercise. The printer therefore owes 120 pages.

```js
const pagesPerCard = 2;
const pages = totalCards * pagesPerCard;
console.log(pages);
```

Run the script again. It prints 60 and 120.

3. Double the copies per card. Work out the page total before running the code.

   **Hint.** Add a new copies factor. The 60 library cards are still the same 60 cards.

4. Spread printing over two hours and compute pages per minute. Compare it with the same 240 pages in one hour.

   **Hint.** Convert hours to minutes. Look for 2 pages per minute over two hours and 4 over one.
