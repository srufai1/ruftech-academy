# Review and mastery check

This is **self-assessed**. Nobody else checks it. Be honest; it is for you.

## Review checklist

Tick only what is true.

- [ ] `m2-p2` passes in the checker.
- [ ] I typed the code myself. I did not paste it.
- [ ] My functions do not change their arguments.
- [ ] I tested empty, one and all-equal.
- [ ] In the debugging lab I wrote the cause before I changed anything.
- [ ] I can rank six totals by hand, both ways (competition and dense).

## Compare with GPIS

Write three to five sentences on the platform:

- Open `src/lib/assessments/rank.ts`. GPIS sorts once and walks the list; your first version
  counts higher totals for each pupil. Which is faster for a class of 40? For 4,000? (Module 8
  returns to this.)
- In `report-card.ts`, find `rankingRoster`. Which D-number does that one line carry out?
- GPIS ranks on a total rounded to two decimals. What could go wrong if it ranked on
  unrounded sums?

## Mastery check

Close the lesson. Do each task, then test yourself by running it.

1. By hand: the positions for 64, 91, 64, 77, 91, 91. Then check with your function.
2. From an empty file: write `competitionRanks` with its tests, in 20 minutes.
3. Explain to a parent why two pupils are "2nd" and nobody is "3rd".
4. Show a three-line example where sorting changes someone else's array, and repair it.

**You have mastered this unit when** you did all four without help. If not, redo the guided
example tomorrow, not today, and try again.

## Reflection (two minutes)

- What surprised me?
- What will I do differently in the next unit?

## Mistakes to diagnose
1. `list.sort()` on the caller's array → the screen's order changes too → sort a copy.
2. Default `sort()` on numbers → 100 comes before 9 → always pass a compare function.
3. Position = index + 1 after sorting → tied pupils get different positions → count the
   higher totals.
4. Treating `null` as 0 → a pupil who missed a subject "scored nothing" → skip it in the sum.
5. Ranking two classes in one call → positions mean nothing → one class per call.
