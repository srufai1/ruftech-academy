# Own build — A second role’s bar

1. Add `navigationFor(role)` in `src/lib/navigation.ts`. Return an object with `navigation` and `bottomBar` arrays. For assessment use Home, Scores, Students and More. Keep the existing Admin bar (GPIS decision D-254).

   **Hint.** Build both arrays from shared destination definitions.

2. Read the demo role from `src/lib/demo-role.ts`. Use it in the shell. Write tests for both roles. Check that every destination is reachable from the bar or More.

   **Hint.** Treat menu display and permission checking as different jobs.

3. Add a shell-wrapped missing page with a link home. Check both layouts and write what moved into `notes/unit-3-2.md`.

   **Hint.** Open a missing address yourself.

4. Run `npx academy check m3-p2-own`. The checker compares role data. In self-review, switch the demo role, try both screen widths and confirm the missing-page link works.
