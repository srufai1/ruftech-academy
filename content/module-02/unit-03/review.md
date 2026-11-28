# Review and mastery check

This is **self-assessed**. Nobody else checks it. Be honest; it is for you.

## Review checklist

Tick only what is true.

- [ ] `m2-p3` passes, and `m2-p1` and `m2-p2` still pass.
- [ ] I typed the code myself. I did not paste it.
- [ ] Blank is tested before converting. A typed 0 survives.
- [ ] `ABS` never becomes a number.
- [ ] There is no `any` and no `as` in my code.
- [ ] In the debugging lab I wrote the cause before I changed anything.

## Compare with GPIS

Write three to five sentences on the platform:

- Read `parseRawMark` in `raw-marks.ts`. It returns a `short` message as well as `error`.
  Where on a phone screen would each be shown?
- GPIS checks marks in the browser, in the Server Action and in the database. Name one way
  each of the first two can be skipped.
- `calculateRawAssessment` has a comment about rounding "from unrounded components". Find a
  set of marks where rounding each part first would change the total.

## Mastery check

Close the lesson. Do each task, then test yourself by running it.

1. Write the type for "a number, ABS or blank", and a function that says which one it got.
2. Work out by hand: 9, 10.5, 15, 12 and exam 47/100. Then check with `calculateTotal`.
3. Explain to a teacher why an empty box and a 0 print differently.
4. Cause a `tsc` error on purpose. Read it aloud and explain each part.

**You have mastered this unit when** you did all four without help. If not, redo the guided
example tomorrow, not today, and try again.

## Reflection (two minutes)

- What surprised me?
- What will I do differently in the next unit?

## Mistakes to diagnose
1. `Number("")` is 0 → a blank becomes a zero → test for blank **before** converting.
2. `value || null` → a real 0 becomes `null` → compare with `=== null`.
3. `parseFloat("12abc")` is 12 → rubbish is accepted → match the whole text with a pattern.
4. `as number` to silence an error → the wrong value runs anyway → narrow with a check.
5. `ABS` counted as 0 in the total → an absent pupil gets a low grade → no total.
