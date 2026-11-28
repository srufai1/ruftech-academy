# Review and mastery check

## Review checklist

- [ ] A pasted address restores my search, filter and page with JavaScript disabled.
- [ ] Starting a narrower search resets the page.
- [ ] My phone cards and computer table show the same student details.
- [ ] The archived class counts follow the historical membership rule.
- [ ] I tested the empty, loading and error displays.

## Compare with GPIS

Read GPIS decision D-247 and src/lib/students/name-class-search.ts. Give one reordered query your code and the real system both match. Read D-04 and D-76. Explain why counting historical pupils by their status today loses information.

## Mastery check

1. Add a gender filter in 30 minutes and cover the query and the link builder with tests.
2. Explain how a GET form works with JavaScript disabled.
3. Draw the sequence from pressing Next to receiving the second page.
4. Demonstrate a normal result, an empty result, a loading display and a recoverable error.

## Reflection

Which command or browser observation first proved whether a paging fault was in the filtering logic or the link?
