# Project — Send back and resubmit

Continue in `~/projects/school-system`. Use the submitted package from unit 5.4 and keep every record synthetic.

1. In src/lib/assessments/send-back.ts export mayReturn(active,role,reason). Accept active admin and root only. After trimming, accept 1–500 characters.

   **Hint.** Treat a role label supplied by a form as display data. Read verified claims and active staff status on the server (GPIS AGENTS.md, security rules 2 and 8).

2. Add a forward send_back migration. Track a class-and-term report-card issue marker in report_issue_locks. Keep an ordinary submitted subject locked until an authorised return (D-218).

   **Hint.** The lock covers the whole subject. A single issued card is enough for that class and term.

3. Implement return_subject(class_id,term_id,subject_id,reason). Permit an active Admin or Root to return a submitted package before or after issue (D-230). Recheck the reason and live status in the database.

   **Hint.** Use staff_accounts(user_id,active) for the practice check, or connect it to your existing staff table. Use a transaction shared with the package boundary.

4. Record one event in subject_returns. Include class, term, subject, actor, original package and reason. Record each affected membership and its old marks in subject_return_items. Deny ordinary callers permission to update or delete that history.

   **Hint.** The reason belongs on the event. A two-pupil subject produces two item rows with the same event ID.

5. Resubmit both corrected membership rows using submit_subject. Confirm the preview reads the corrected package and the original return event still exists (D-218).

   **Hint.** The event and old marks remain available for review. A draft alone cannot become published input.

6. Add return_mock_subject(class_id,term_id,subject_id,sitting_id,reason). Follow D-230 for mock availability. Starting a later sitting closes the earlier one. An authorised return reopens that subject for correction.

   **Hint.** Try a Mock 1 edit after its slip is issued. Then start Mock 2. The closed Mock 1 should refuse an edit until the return.

## Test interface

subject_returns has id, class_id, term_id, subject_id, requested_by and reason. The check reads the event’s reason and count. subject_return_items has return_id, subject_id and membership_id with one immutable item per affected membership. Keep the marks that were returned. return_subject and return_mock_subject return the new event ID.

## How to check your work

Run `npx academy check m5-p5` from the school repository. It checks role and reason boundaries, a report-card lock, return history, resubmission and the current mock rule. The SQL runs in rolled-back transactions.
