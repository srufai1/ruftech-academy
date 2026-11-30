# Project — Preview and confirm a student import

Continue in `~/projects/school-system`. Work with fictional workbooks and the marked learner database.

1. In src/lib/import/preview.ts export async previewWorkbook(bytes, classes, existingStudents = []). Accept XLSX bytes and inspect the first worksheet. Recognise Name, Class and Date of Birth as required. Handle supported optional fields under D-149 §6 and D-172.

   **Hint.** Read cells as typed values. A missing header produces fileErrors, no rows and no token. A malformed date produces a row decision.

2. On a valid file, keep original sheet numbers. Split names under D-46. Compare classes by an exact canonical key under D-45. Refuse ambiguous dates under D-44 and flag repeated rows under D-43.

   **Hint.** Look at J.H.S 3 and JHS 33. Record which letter or digit the canonical comparison preserves.

3. Return notices and rows with separate create, phone and skip decisions. Show the active and enrolment default if Status is absent. Keep Parent Phone separate, and accept optional Gender (D-37, D-149 §6).

   **Hint.** Preview a minimal file and an optional-column file. File errors stop all writes. Named row errors are skipped under amended D-51.

4. In src/lib/import/confirm.ts export confirmPreview(token, actor, store). Verify the current authorised actor before loading or writing. Lock the preview record inside store.transaction. Confirm its owner, expiry and unused status.

   **Hint.** A preview on someone else’s account should never write. Consume a successful token in the same transaction as its changes.

5. Revalidate each row against current data. Create the approved pupil and their enrolment together where active status requires it (D-45 and D-50). Keep a receipt of applied and skipped rows.

   **Hint.** An expected validation skip can leave other rows eligible. The injected unexpected store failure in this exercise aborts the confirmation transaction. Test that it leaves no partial writes.

6. For an existing Student ID use the D-223 phone-only path. Compare the exact birth date and the complete normalised words under D-224. Recheck against current records before applying.

   **Hint.** Take the old phone’s value before changing the row. An audit entry needs both the old and new values. Never change another student field through this path.

7. Wire preview and confirmation to your practice import screen (self-review). Show file errors, row numbers, active default and a receipt with separate creations and phone updates.

   **Hint.** Use the request-scoped database client and verify the session before reading. Add a real input limit for file size and row count. Test a workbook from the sample template.

## Interfaces used by the check

Class entries have id and name. Existing pupil entries have id, permanentId, fullName, dateOfBirth and parentPhone. Return fileErrors, notices and rows, with a null or absent token for a file error. A create row has rowNumber, kind, firstName, lastName, classId, dateOfBirth, status and any available gender and parentPhone. A skip row has rowNumber and reason. A phone row has rowNumber, permanentId, fullName, dateOfBirth and parentPhone.

confirmPreview takes the verified actor with id and role. The practice store exposes transaction(callback). Its transaction has lockPreview(token), insertStudent(row), insertMembership(studentId,classId), findStudent(permanentId), updateParentPhone(studentId,phone), addPhoneEvent({studentId,oldPhone,newPhone}) and consumePreview(token). On success return ok true, created, phoneUpdated and skipped. The skipped array preserves rowNumber and reason. Refuse an unavailable token with ok false.

The store adapter should use one database boundary for writes. One allowed phone change should update the record and append the event together.

## How to check your work

From the school repository run `npx academy check m5-p3`. It uses four real XLSX files and an isolated transactional store to verify the required outputs.
