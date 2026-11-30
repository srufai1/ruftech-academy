# Project — Calculate the mock result from one subject set

Continue in `~/projects/school-system`. Build the typed calculation for one JHS 3 mock sitting. Count both sums over the same submitted subjects. Use the thresholds and selection from GPIS D-80, D-81 and D-218. This exercise returns no totals until every offering has a final.

1. Commit `requirements.md`, `spec.md` and `decisions.md` under `docs/plans/8.2/` before the first edit to either implementation path below.

   **Hint.** Plan the draft elective edge case. The calculation should give both sums as null even when the other electives are ready.

2. In `src/lib/algorithms/aggregate.ts` export `gradeFromTotal(number)`. Thresholds 80, 70, 65, 60, 55, 50, 45 and 40 give grades 1 through 8. Below 40 gives grade 9.

   **Hint.** Write the boundary tests in `tests/aggregate.test.ts`. Try each threshold and 0.01 below it. A submitted zero is a real score.

3. Export `aggregate(offerings)`. Each input has `id`, `kind`, `displayOrder`, `final` and `state`. Kinds are core and elective. A usable result has a numeric final and state submitted.

   **Hint.** Use a test for one core and two electives. Check every offering before choosing the selected IDs.

4. Return `{complete,raw,aggregate,countedIds}`. When complete, list core IDs in display order and then the best two electives by descending final. Break equal finals by earlier display order.

   **Hint.** Choose IDs once. For core 72, 68, 75, 70 and electives 80, 61, 20, the raw score is 426 and aggregate is 14.

5. When incomplete, return `{complete:false,raw:null,aggregate:null,countedIds:[]}`. Try no cores, one elective, a draft and a null final.

   **Hint.** Test an unselected elective made blank. The course function still requires its result. These outputs have no class position or report-card remark.

6. Commit and run the check. Review the printed concept with a known row and an unavailable grade (self-review).

   **Hint.** An incomplete slip can still show submitted subject results. The two totals are unavailable.

### Exact milestone implementation paths

- `src/lib/algorithms/aggregate.ts`
- `tests/aggregate.test.ts`

### Required plan headings

- `requirements.md`: **Problem**, **Users**, **Must have**, **Not now**, **How we will know it works**.
- `spec.md`: **Screens or commands**, **Data**, **Rules**, **Edge cases**, **Tests I will write**.
- `decisions.md`: at least two headings such as `## D-1: Incomplete result`, each with **Context**, **Options**, **Choice** and **Why**.

## How to check your work

```sh
npx academy check m8-p2
```

The check verifies the plan before both implementation files, grade boundaries, learner tests, the selected set and incomplete cases.
