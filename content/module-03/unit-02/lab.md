# Project 3.2 — Application shell

## What you are building and why

Give your School Management System one set of destinations. A teacher can find the same work on a phone and a computer.

## Steps (guided)

1. Create a branch named `feature/next` in `~/projects/school-system`. Install Next, React, React DOM and their TypeScript types. Preserve the existing test script. Add dev, build and start scripts. Make `src/app/layout.tsx` and a home page. Run the old tests.

   **Hint.** Keep the earlier library files in the project.

2. Configure Tailwind v4 for Next using the PostCSS plugin and import Tailwind in your global stylesheet. Check a utility on a real element.

   **Hint.** The root layout must load the stylesheet.

3. Rename `src/config/school.mjs` to `school.ts`. Export `school` with name, shortName, motto, addressLines, phone and logoPath. Use synthetic contact information. Update the import in `scripts/school-info.mjs`.

   **Hint.** Run the original command to confirm the name still prints exactly once.

4. Export `navigation` and `bottomBar` from `src/lib/navigation.ts`. Each destination has label, href and icon. Write a test for the Admin order in D-254. Use the addresses /, /students, /scores, /classes, /settings and /more.

   **Hint.** Keep Settings in the full list. End the short list with More.

5. Create a route group with a shared layout and six pages. Each page needs one heading and a sentence. Provide a nested Students page or a shell-wrapped missing page so a deeper student URL still marks Students.

   **Hint.** Parentheses group the pages and do not change their URLs.

6. In `src/components/app-shell.tsx` render the sidebar from the full list. Add `data-sidebar` to its root. Use `hidden md:flex` or `hidden md:block`.

   **Hint.** Inspect the sidebar at 768px.

7. Build the phone bar with exactly five links from bottomBar. Add `data-bottom-bar` and `md:hidden`. Reserve enough space in main for a fixed bar. Give every control 44px targets.

   **Hint.** Scroll to the final row to test the padding.

8. Render the full list on More. Reach Settings from the bottom bar using only your thumb.

   **Hint.** Reuse the full navigation data.

9. Use the current path in a small Client Component. Highlight exactly one link in each menu with `aria-current="page"`. Try /students/anything.

   **Hint.** Check Home separately before testing a prefix.

10. Initialise shadcn/ui. Add Button, Input, Label and DropdownMenu. In the header show the configured short name and an Account menu with a Sign out item. It is a practice control at this stage.

    **Hint.** Look up menu button keyboard behaviour before styling the trigger.

11. Outside the route group, build /login with the configured school name and motto. Label Username and Password. Give them matching IDs, names and autocomplete values. Add a Sign in submit button.

    **Hint.** Use current-password for an existing password. Use practice data only.

12. Update `scripts/verify.sh` to run lint, typecheck, tests and build. Verify, commit the changes in focused pieces and merge the feature to main.

    **Hint.** Check the original unit tests before and after the merge.
## Compare with GPIS

Read GPIS decision D-254 and the real application shell. Find the difference between Admin and Assessment navigation and explain where both can find Settings.

## How to check your work

In a second terminal, run `npm run dev` in the project on port 3000. Leave it running. From the project run `npx academy check m3-p2`. A pass covers the pages, two menus, labelled login, existing tests, build and phone layout. Review keyboard handling, account menu behaviour, visual highlighting and the desktop layout yourself.
