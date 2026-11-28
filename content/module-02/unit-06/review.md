# Review and mastery check

This is **self-assessed**. Nobody else checks it. Be honest; it is for you.

## Review checklist

Tick only what is true.

- [ ] `m2-p6` passes, and every earlier check of module 2 still passes.
- [ ] I typed the code myself. I did not paste it.
- [ ] `Student` has no class.
- [ ] Every "must not compile" line still fails to compile.
- [ ] `classRoll` uses both conditions, and I have a test named for D-04.
- [ ] In the debugging lab I wrote the cause before I changed anything.

## Compare with GPIS

Write three to five sentences on the platform:

- Read "The temporal model" in GPIS's `AGENTS.md`. Which of your types carries out each of
  D-19, D-21 and D-23?
- GPIS prevents overlapping memberships in the database (D-22), not in code. Your `overlaps`
  is code. What can a database constraint do that your function cannot?
- Open `docs/LEGACY_TEMPORAL_FINDINGS.md` and read the first finding. Which line of the
  debugging lab is the same mistake?

## Mastery check

Close the lesson. Do each task, then test yourself.

1. From memory, write the `Membership` type, and say why each field is there.
2. Explain to a head teacher, in four sentences, why reprinting an old card went wrong in the
   old system.
3. Write `classRoll` again in 15 minutes, with three tests.
4. In a scratch copy, add a fourth student status, and list every place the compiler sends
   you.

**You have mastered this unit when** you did all four without help. If not, redo the guided
example tomorrow, not today, and try again.

## Reflection (two minutes)

- What surprised me?
- What will I do differently in the next unit?

## Mistakes to diagnose
1. Adding `classId` to `Student` "for convenience" → two sources of truth → derive it.
2. `status: string` → `"Active"` and `"actve"` are accepted → a literal union.
3. `endedOn?: string` → "not ended" and "forgot to load it" look the same → required
   `string | null`.
4. `as Student` on data from outside → the compiler is told a lie → check, then narrow.
5. Filtering a class list on status only, or on membership only → the wrong pupils appear →
   both (D-04).
