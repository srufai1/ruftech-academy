# Review and mastery check

## Review checklist

- [ ] I verified claims before the first protected read.
- [ ] One role test covers inactive staff and one covers missing claims.
- [ ] A locked retry preserves its deadline.
- [ ] A successful login resets prior failures.
- [ ] After sign-out, revisiting the protected roster leads back to sign-in.

## Compare with GPIS

Read D-170, D-177 and D-204. Which decision controls the warning on an idle session? Which controls the lock countdown? Read GPIS AGENTS.md, security rule 8. Where must the claims check occur before a private query?

## Mastery check

1. Trace one successful request from username through the permitted action.
2. Test four failures followed by a success.
3. Verify the deadline boundary at exactly minute 30.
4. Show that a signed-out reload cannot read a roster.

## Reflection

Which evidence tells you that the original deadline stayed fixed after a retry?
