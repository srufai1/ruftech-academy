# Project — Prove the access decisions

Work in `~/projects/school-system` with modules 4 and 5 complete. Record direct table access. Function access has its own tests. Use synthetic data throughout.

1. Create `docs/security/access.csv` with the exact header `role,table,operation,expected`. Give each combination below one `allow` or `deny`.

   **Hint.** Generate the grid from lists. Read your forward SQL migrations in order before choosing each answer.

2. Compare each direct decision with the existing grants and row policies. Use a known allowed read and the inactive role as a refusal. Record where the active staff check runs in your setup (self-review).

   **Hint.** Read module 4’s policy contract and module 5’s function boundaries. Direct table access differs from what the app can do through a guarded function.

3. Write `tests/access-matrix.test.mjs` with `node:test`. Read `ACCESS_MATRIX` when set, or the project CSV by default. Test the rows against independent expected decisions. Begin each test name with `allow` or `deny`, then the cell `role/table/operation`.

   **Hint.** Give each test a name like `deny anon/students/select`. Each changed copy should name one wrong decision.

4. Run the local test and then commit the CSV and test.

   **Hint.** The checker tests three altered copies of the same CSV. Your project file stays in place.

### Names the tests use

Roles are `anon`, `assessment`, `admin`, `root` and `inactive`. Operations are `select`, `insert`, `update` and `delete`.

Core tables are `academic_years`, `terms`, `classes`, `students`, `class_memberships`, `membership_terms`, `subjects`, `scores` and `score_parts`.

Internal tables are `academy_lab`, `houses`, `admission_sequence`, `admission_bills`, `staff_finance_access`, `student_phone_events`, `staff_accounts`, `subject_offerings`, `mock_sittings`, `subject_submissions`, `report_issue_locks`, `subject_returns`, `subject_return_items`, `document_signatories` and `issued_documents`. Keep these rows in the matrix even when your read happens through a function.

## How to check your work

```sh
npx academy check m7-p1
```

A pass verifies the grid, its direct-grant comparison, and the clean and altered test runs. The three altered rows are an anonymous student read, an Assessment return delete and an inactive issue insert.
