# Review and mastery check

## Review checklist

- [ ] All three milestone files were first changed after the complete plan commit.
- [ ] I tested that the input parser refuses `"7.555"` and accepts `"7.55"` before database conversion.
- [ ] I tested numeric zero, blank, an absent part and a missing row separately.
- [ ] I read an old score after moving its student to another class.
- [ ] My totals view uses security_invoker. Every score part carries its original maximum.
- [ ] I proved the membership deletion is refused and score deletion removes only its parts.

## Compare with GPIS

Find d162_calculate in the read-only school migrations. At which points does the real calculation round? Compare D-21 with the first finding in docs/LEGACY_TEMPORAL_FINDINGS.md. Which reference prevents the old score from changing class? Read GPIS AGENTS.md, security rule 6. Describe where a browser form, server validation and database constraints each provide feedback.

## Mastery check

1. Predict five results using NULL in sum, avg, count, equality and addition. Run them.
2. Write constraints for the maximum and an absent mark from memory.
3. Write the join from an earlier score to its class name.
4. Explain to a teacher why changing a future maximum must preserve earlier rows.

## Reflection

Compare an incomplete score with a fully recorded score containing an absence. Both totals are null. What do the flags tell the teacher?
