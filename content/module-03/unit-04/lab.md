# Project — Build a student profile

Continue in `~/projects/school-system`. A teacher needs a link to a particular student and year. Use the fictional data from unit 3.3.

1. Add the dynamic page at `students/[id]/page.tsx` under the application layout. Keep the list’s loading boundary separate from the profile. Match the whole ID. Reject 999, abc, 1a and 01 with HTTP 404. Add a not-found page with a return link.

   **Hint.** Check the HTTP status with curl. A friendly message alone cannot prove the status. A route group such as (profiles)/students/[id] shares the application layout without inheriting the list’s loading file.

2. Show the full name as the main heading, code, status and current class. For a withdrawn pupil, explain when their membership ended (GPIS D-19, D-23). Link back to Students and link each list row to its profile.

   **Hint.** Use the same ID in the table and phone card. Keep the most recent ended membership for the explanatory sentence.

3. Add Overview, Class history and Documents links. Overview has no query. Use `?tab=history` and `?tab=documents` for the others. An unknown tab displays Overview. Mark just the selected profile link with aria-current="page".

   **Hint.** Open a History address in a new tab. Read the current link from the new page’s HTML.

4. Show date of birth, age today, gender, guardian phone and House in a definition list. Use dates like 14 March 2017. Show a useful fallback for missing contact details (self-review).

   **Hint.** Use schoolToday from module 2. Subtract a year if the birthday has yet to occur this year.

5. Export `classHistory(data, studentId)` from `src/lib/class-history.ts`. Return chronological rows with kind, year, className, from and to. Use kind membership for a period, its original year and class, ISO dates and null for an open end. Write tests for Ama and Kofi.

   **Hint.** Use D-19 and D-21 to explain why the original class matters. Sort a copy. The check also verifies the input stays the same.

6. For separated periods with an uncovered teaching term, insert a gap row. Give it kind gap, className Not enrolled, and inclusive dates between the records. Show “now” for an open membership and the end date for an ended one.

   **Hint.** Try shortening Ama’s earlier membership by one term in a copy. The ordinary summer holiday between her two full years needs no extra row in this exercise.

7. List Report card, Admission letter, Student ID card, Transfer letter and Testimonial letter as unavailable. For JHS 3 replace Report card with Results slip (D-27, D-81). Show “Not built yet” and the later module for each row (self-review).

   **Hint.** D-33 and D-54 describe the documents and their location. A row of text with an explanation needs no empty link.

8. At 360px show all details, membership dates and documents without sideways scrolling. Make targets at least 44px. Compare with a desktop viewport (self-review).

   **Hint.** Check a withdrawn profile and the guardian-phone fallback. Resize the browser while staying on the same tab.

## How to check your work

In `~/projects/school-system` start the app on port 3000. In a second terminal run `npx academy check m3-p4`. A pass verifies the history logic, response codes, links, phone profiles, document choices and static checks.
