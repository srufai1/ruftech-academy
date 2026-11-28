# Project — Score entry on a phone

Build the School Management System’s local score draft. This milestone uses fictional pupils and a disabled submit action.

1. In `~/projects/school-system`, commit requirements.md, spec.md and decisions.md together under `docs/plans/3.5/`. Commit them before changing any of these four files: `src/app/(app)/scores/[classSlug]/page.tsx`, `src/app/(app)/scores/[classSlug]/[subjectSlug]/page.tsx`, `src/components/scores/entry-sheet.tsx`, `src/lib/score-entry.ts`.

   **Hint.** Requirements headings: Problem, Users, Must have, Not now, How we will know it works. Spec headings: Screens or commands, Data, Rules, Edge cases, Tests I will write. Use two numbered decision headings such as D-1: Draft storage, each with Context, Options, Choice and Why.

2. Build the class and subject links from /scores. Resolve /scores/basic-3/mathematics on the server. Reject unknown classes, subjects and parts with HTTP 404. Show Mathematics, Basic 3, Draft and the seven current pupils in last-name order (D-04, D-19).

   **Hint.** Only the interactive sheet needs a client directive. Pass IDs and full names from the server.

3. Display chip links for Ind Test 15, Group Work 15, Project Work 15 and Exam 100. Omit the default part from the address. Mark the current chip. Display Class test auto as locked text (D-257).

   **Hint.** The other query values are group, project and exam. Keep the locked chip outside links.

4. Give each pupil a decimal-keyboard text input labelled with their full name. Add data-student-id. Reuse parseMark from unit 2.3. Accept blank, zero and ABS distinctly (D-162). Enter focuses the next pupil.

   **Hint.** At 360px, verify target height and keep the typed value as text.

5. For a refused value, retain the text, set aria-invalid="true" and attach the visible reason using aria-describedby. Show Max 15 for 16, Numbers only for abc and 2 decimals max for 7.555.

   **Hint.** Validate the raw string before saving. abs is a valid absence mark.

6. Write accepted changes immediately under `gpis-draft:<classSlug>:<subjectSlug>`. Store one object per edited pupil ID with only the parts edited. Store a cleared value as null. For the exercise, leave entirely untouched fields out. Restore and validate after mount. Show “✓ Saved” only after success (D-257).

   **Hint.** The checker types 12, 0 and ABS for IDs 1, 7 and 2. The fifth pupil’s rejected 16 must never enter the draft. Reload, change part and return.

7. In score-entry.ts export bottomAction({invalidCount,part,subjectName}) and countBlanks(draft, roster). The roster argument is an array of numeric IDs. Return per-part blank counts. Test missing pupils, explicit null, zero and ABS.

   **Hint.** Return {kind:"fix",label} before all other actions. A next action also returns part. The submit label includes the subject.

8. Under data-entry-action show exactly one main action. “N marks to fix ↑” focuses the first invalid box. Otherwise link to the next part. On Exam, open the submit dialog. Commit the implementation after the plan.

   **Hint.** D-257 puts fixing first. Verify in self-review that the dialog gives the correct blank counts and its confirm control is disabled. Show a disabled “Submitting is built in unit 5.4” button.

9. Register a leave warning only while an invalid edit is unsaved. Verify reload, part switching and invalid-then-valid edits on a phone. Review focus, sticky-bar placement and keyboard overlap yourself.

   **Hint.** Keep the original value in storage after a rejected edit. The browser chooses the warning wording.

## How to check your work

Start the app on port 3000 in `~/projects/school-system`. In another terminal run `npx academy check m3-p5`. It checks the committed plan, logic, HTML, phone interactions, local storage and build.
