# Review and mastery check

## Review checklist

- [ ] I used an ordinary role for each permission assertion.
- [ ] I paired every refused read with a successful control.
- [ ] I checked the table grants, policies and EXECUTE privileges.
- [ ] I can trace score_totals back to the caller’s own permissions.
- [ ] My negative script rolls back its practice changes.

## Compare with GPIS

Find a students policy in the school’s read-only migrations. What expression gives it the role? Read GPIS AGENTS.md, security rules 1–3. Then find the CI check that enforces RLS. Read D-267 and describe why two username checks have restricted callers.

## Mastery check

1. Enable RLS and write a SELECT and UPDATE policy for a named practice role.
2. Act as Assessment and show one allowed mark edit and one blocked roster edit.
3. Explain USING and WITH CHECK with a change to the club notice.
4. List public tables with RLS disabled and functions with owner privileges.

## Reflection

Which successful control proved that a zero-row result came from access policy?
