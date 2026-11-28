# Review and mastery check

This is **self-assessed**. Nobody else checks it. Be honest; it is for you.

## Review checklist

Tick only what is true.

- [ ] `m2-p1` passes in the checker.
- [ ] I typed the code myself. I did not paste it.
- [ ] Every edge is tested on both sides.
- [ ] I saw each test fail before it passed.
- [ ] The nine words are typed once.
- [ ] In the debugging lab I wrote the cause before I changed anything.

## Compare with GPIS

Write three to five sentences on the platform:

- Open `src/lib/assessments/remark.ts`. What does GPIS do with a total of 140 or −5? Yours
  refuses. Which is safer where? Why might a function that is only called with totals that
  were already checked choose to clamp?
- GPIS has both a table (`REPORT_REMARK_BANDS`) and a chain of `if`s. What is the risk of
  having both?
- Search GPIS for the word "Highest" in `src/`. In how many files is the scale written?

## Mastery check

Close the lesson. Do each task, then test yourself by running it.

1. From an empty file: write and test a three-band rule with both refusals, in 20 minutes.
2. Say the grading bands (GPIS decision D-01) aloud from memory, with its edges.
3. Explain why `>` and `>=` differ by exactly one pupil in a class of forty. Which pupil?
4. Explain why the remark is not stored.

**You have mastered this unit when** you did all four without help. If not, redo the guided
example tomorrow, not today, and try again.

## Reflection (two minutes)

- What surprised me?
- What will I do differently in the next unit?

## Mistakes to diagnose
1. Testing only a typical value in each band → an off-by-one at 80 passes → test both sides
   of every edge.
2. `if (total > 80)` → 80 itself falls into "Higher" → the scale says 80–100.
3. Checking bands from the bottom with `>=` → everything is "Lowest" → start from the top.
4. Returning `undefined` for bad input → the card prints "undefined" → throw.
5. Writing the code first and the tests after → the tests copy the bugs → write the failing
   test first.
