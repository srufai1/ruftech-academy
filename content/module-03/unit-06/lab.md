# Project — A class list and a student summary

Continue in `~/projects/school-system`. Build two read-only documents that use the same school details.

1. In src/components/print/print-page.tsx build the shared PrintPage. Read logoPath, name, addressLines and phone from school.ts here. Accept a title and document body. Put data-print-header on the letterhead.

   **Hint.** D-33 calls for one shared layer first. For the Printed footer, format schoolToday as a date such as 14 November 2026.

2. Create /print/class-list/<classSlug>. An unknown slug returns HTTP 404. Show the title “Class list — Basic 3”, current year and term, and “On roll: 7” for the Basic 3 fixture.

   **Hint.** Use active status and the open membership (D-04, D-19). Sort by last name and then by first name.

3. Place the numbered pupils in a real table with a thead and tbody. Include No., Name, Code and Gender. Keep rows together and repeat the header on subsequent sheets (self-review).

   **Hint.** For Basic 3 expect Godfred Kofi Asante first. Abena Asante belongs to Basic 4. Kofi Mensah has left the current JHS 2 roll.

4. Create /print/student/<id> with the same header. Print the name, code, class, date of birth, guardian phone, House and class history. Use labelled rows for Middle name and Guardian phone. Unknown IDs return HTTP 404.

   **Hint.** In the unit 3.3 fixture student 3 lacks both fields. Leave those value cells empty. D-10 states the school rule for missing scores.

5. In src/app/globals.css define one @page rule with A4 portrait and margins. Hide the shell and all buttons and Back links on paper. Give each screen-only control and shell area print:hidden and data-testid="screen-only".

   **Hint.** You may place print routes outside the shell. Keep controls useful on screen. Check black text, margins and the footer in print preview (self-review).

6. Add a Print button that calls window.print() and a Back link to each document. Link to Student summary from the profile Documents tab. Link to the class list from its class page or the Students list.

   **Hint.** Keep the browser action in a small client component. Preview at 360px first, then inspect paper view.

7. Print both documents to local PDFs and read them, including the dates and all fields. Check that the logo and footer come from the shared component (self-review).

   **Hint.** D-190 describes the live phone PDF workflow. This project demonstrates the shared layout and desktop print action.

## How to check your work

Start the School Management System on port 3000. Run `npx academy check m3-p6`. It checks the shared source, HTML, blank fields, phone layout and static build. The optional print-media step uses Chromium’s print view.
