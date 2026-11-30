# Project — Issue and reprint a document

Continue in `~/projects/school-system`. Use the marked practice database and synthetic Admin session.

1. Create src/lib/documents/issue.ts and a forward issue_document migration. Build the report preview from the current submitted rows for the selected pupil and term (D-218).

   **Hint.** Read the membership that covered the term under D-21. A current class lookup can change after a move.

2. Implement issue_document(student_id,term_id,kind) and issue_updated(old_id). Verify active authorised staff and the correct document kind. For report_card, resolve the one current Headteacher for the new issue under D-219.

   **Hint.** Record the issuing staff member for audit. The visible signatory comes from the school setting. Use stored inputs and the shared print layer.

3. In issued_documents store id, verification_id, payload, student and term, issue time, issuing actor and any earlier issue reference. Give every new issue its own identity. Freeze the submitted marks, names, term, membership and layout inputs in the payload.

   **Hint.** Keep the original issue when publishing a correction. Deny UPDATE and DELETE on issued records. Use a constraint or trigger to enforce their immutability.

4. Lock the class and term when a report card issues (D-218). Return and resubmit using unit 5.5, then issue the update. Compare the two saved payloads.

   **Hint.** For a partial report keep missing marks blank under D-10 and D-219. The mock closure rule is separate and follows D-230.

5. Prepare the two lasting practice issues listed below. Implement /documents/<id>/reprint behind verified Admin access. Read the stored payload by the chosen issue ID.

   **Hint.** Use the original issue’s stored names, period, mark and verification identity. A reprint should be a read operation.

6. Reuse the unit 3.6 print layer. Use the shared A4 portrait rule in src/app/globals.css. Mark each shell and screen-only action with data-testid="screen-only" and hide it in print.

   **Hint.** D-33 gives one shared print layer. D-34 keeps the sheet exception for ID cards. Check both phone and print layouts yourself.

## Test fixtures and interface

issue_document takes a numeric student id, numeric term id and kind report_card. Both issue functions return the new numeric issue ID. The SQL check reads issued_documents.id, verification_id and payload. For the synthetic signatory it inserts an active document_signatories row with id, name and title Headteacher.

Install lasting browser issues once in the marked learner database. Keep the fixture stable when setup is re-run. Issue real records through the protected workflow where possible. Reserve the numeric fixture IDs and verification labels below for synthetic checks only.

| Issue ID | Route | Exam label | Verification label |
| --- | --- | --- | --- |
| 910101 | /documents/910101/reprint | Exam mark 60 | Verification ID ZZ-ISSUE-A |
| 910102 | /documents/910102/reprint | Exam mark 70 | Verification ID ZZ-ISSUE-B |

Use Report Card as the heading. Keep both records authorised for the saved Admin session. The print test reads both identities and checks that the labelled screen controls are hidden.

## How to check your work

Start your app and save the Admin practice session. Run `npx academy check m5-p6`. It checks the SQL issue history inside a rolled-back transaction and compares both browser issues on screen and in print.
