# Project — Admit a student

Continue in `~/projects/school-system`. Use the marked learner database and the synthetic Admin session from unit 5.1.

1. Write a forward admissions migration. Preserve existing students and memberships. Accept stored gender values female, male and other under D-262. Add parent_phone separately from guardian and emergency contact fields under D-37.

   **Hint.** Add waiting_for_fees as the admission status introduced by D-273. Preserve the original default on prior tables. Verify both an old record and the new values.

2. Assign the permanent Student ID once in the form STU-000001 (D-56). Keep the admission number separate, in ADM/GPIS/YYYY/NNN form (D-48). Backfill identity for existing records through the migration.

   **Hint.** The permanent sequence cannot be recycled after withdrawal. The admission sequence uses the calendar year of admission and can exceed three digits.

3. In src/lib/admissions/admit.ts export validateAdmission(input) and createAdmission({role,insert}). A field error is a message keyed by field name. The factory returns an async action that checks its role and input before invoking insert.

   **Hint.** For a valid result the action returns ok plus studentId. For a refusal return ok false and errors. Try a blank surname, missing class and impossible birth date.

4. Implement public.admit_student(jsonb). Require authorised Admin and a valid class, academic year and term. Allocate the number atomically. Create a waiting record and bill in one transaction. D-273 gives the waiting status, bill and clearance rules.

   **Hint.** The test supplies a fictional admission date in the calendar year starting its synthetic academic year. In your application derive the calendar year from the server’s admission date.

5. Implement public.clear_admission(bigint). Check live finance authorisation and the bill. Activate the waiting student, assign the least populated eligible House and open one membership in that transaction (D-70, D-273).

   **Hint.** Count only active pupils. Include all four Houses and sort a tie by name. Serialise allocation with a database lock or another mechanism that covers concurrent clearances.

6. Implement the parent-phone change boundary. Compare the permanent ID, name and birth date against current records when committing. Ignore blank and unchanged phones. Record an immutable event only for an applied change (D-223).

   **Hint.** Keep the old and new phone values in the audit row. Prevent ordinary application callers from editing or deleting audit events. The import interface comes in unit 5.3.

7. Build /admit at 360px with Student, Class, Family and Photo and check. Show Step 1 of 4 through Step 4 of 4. Use Back and Next. Empty last name shows “Last name is required” and prevents moving on.

   **Hint.** Label text fields First name, Last name and Date of birth. Use radio controls for Male, Female, Other and the sample Basic 3 class. Give optional fields a visible (optional).

8. Under Photo and check, display the typed full name. A button called Save admission writes one waiting record. Reload its Admission view and verify “Waiting for fees” and the same name.

   **Hint.** Waiting pupils stay outside the ordinary Students list under D-273. For clearance, verify the active pupil afterwards under the chosen class. Use the school’s synthetic setup only.

9. Re-run the earlier schema and membership checks after the forward migration. Run withdrawal and reinstatement on the practice record and confirm its permanent ID is still the same.

   **Hint.** For the return path use the later-term rule in D-74. Build the small reinstatement operation if you skipped that earlier variation. The check uses reinstate_student.

## Interfaces used by the check

The JSON input uses first_name, last_name, date_of_birth, gender, academic_year_id, class_id, term_id and year_start. Here year_start is the synthetic admission calendar year. The optional parent_phone may be empty. admit_student returns the new numeric student ID.

The course fixture uses these database names:

| Table or function | Contract |
| --- | --- |
| students | permanent_id, admission_number, parent_phone, house_id and status, with waiting_for_fees in addition to the earlier values. |
| houses | id and unique name. Seed House 1 through House 4. |
| admission_bills | student_id, class_id, term_id and academic_year_id, plus amount_due and cleared_funds. The finance fixture records enough cleared funds before activation. |
| staff_finance_access | user_id for the synthetic authorised finance caller. The server checks verified identity. |
| clear_admission(p_student_id bigint) | Refuses an unauthorised caller or unmet clearance and returns the created membership on success. |
| change_parent_phone(p_code text,p_name text,p_dob date,p_phone text) | Reports true only for an applied change. Rechecks the current identity. |
| student_phone_events | id, student_id, old_parent_phone and new_parent_phone. Restrict mutation to appending through the protected operation. |

The local bill fixture represents an already verified payment. Follow D-273 for the live fees and threshold. Waiting records never count toward House load. The school’s import path has its own activation rule and comes in unit 5.3.

## How to check your work

Start your school app on port 3000 and save the synthetic Admin session. Run `npx academy check m5-p2`. The checker opens the wizard, creates a fictional record and verifies its waiting screen survives reload. The SQL checks use separate temporary rows and roll them back.
