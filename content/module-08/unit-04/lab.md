# Project — Compare two ways to search a roster

Continue in `~/projects/school-system`. Build the linear search and a version that stores normalised names up front. Compare the same input before timing. Try each step for 30 minutes before opening its hint.

1. In `src/lib/algorithms/search.ts` export `search(rows,query)` and `makeSearchIndex(rows)`. The index has `search(query)`. Rows have numeric `id`, `firstName`, nullable `middleName` and `lastName`.

   **Hint.** Normalise names and queries consistently. Keep only nonempty query words and make matching case-insensitive.

2. Both functions return matching IDs in original roster order. All typed words must appear somewhere in the name, as in GPIS D-247. An empty query returns every ID in this course list.

   **Hint.** Use substring comparisons, including partial names. Ignore repeated whitespace and full stops after initials. Do not change the input.

3. Test order swaps, mixed case, empty queries, substrings and a query with one missing word. Use the cases below.

   **Hint.** A word that matches one person and a different word that matches another person cannot combine into a match.

4. Write `docs/algorithms/search.md` with **Inputs**, **Correctness**, **Timing** and **Limits**. Use at least 20 words per heading.

   **Hint.** Use 10,000 fixed synthetic names and 100 queries. Check equality. Give the index build time and medians of five warmed repetitions, runtime version, a sampled peak memory estimate and a cold-start caveat (self-review).

5. Commit the code and report and run the check.

   **Hint.** A particular speed-up is not required. Show equivalent results before comparing costs.

For the synthetic names Godfred O. Adu, Ama Adu and Godfred Kyei at IDs 1, 2 and 3, `Adu O. Godfred` and `godfred adu` return [1]. `adu` returns [1,2], `adu kyei` returns [], and an empty query returns [1,2,3].

## How to check your work

```sh
npx academy check m8-p4
```

A pass checks correctness of both functions and the four benchmark sections. Review how you took the measurements yourself.
