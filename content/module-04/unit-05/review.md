# Review and mastery check

## Review checklist

- [ ] One roster supplies the on-roll count and ranking.
- [ ] Two equal totals share a place and the next position skips a number.
- [ ] I tested a pupil without marks and a pupil with a missing subject.
- [ ] I tested a withdrawn pupil, another class and a transfer.
- [ ] I compared plans for the same query before and after the index.

## Compare with GPIS

Find the shared rank.ts implementation in GPIS. Compare a benefit of ranking there with a benefit of computing positions in SQL. Read D-04 and find its status-filter test in scripts. What would fail if a withdrawn pupil were included? Read D-76. Why does a historical roster need the ended membership?

## Mastery check

1. Work out positions for 64, 91, 64, 77, 91 and 91. Verify them in SQL.
2. Write class_roll from memory in ten minutes.
3. Explain a sequential scan to someone who uses only the school register.
4. Show how rank(), dense_rank() and row_number() treat a tie.

## Reflection

What changed in the query plan? What did you measure to establish it?
