# Debugging lab — Two readers lost access

1. Run `npx academy init m4-p4-debug`. In `~/academy-labs/m4-p4-debug/access-bug`, configure your private lab connection. Inspect start.sql and run it once on the marked learner database after your main access project.

   **Hint.** The two practice tables contain fictional records. Start by comparing their grants with their intended readers.

2. In a transaction, check that Admin should see the single ex44_staff row and Assessment should see the practice mark through ex44_read_marks(). Record the current permission errors.

   **Hint.** Inspect pg_policies, pg_proc and the table and function grants. Roll back each test.

3. Restore those two routes for their intended users. Admin and Assessment may read marks. Only Admin may read staff. Keep the function SECURITY INVOKER, allow authenticated EXECUTE and keep anonymous EXECUTE closed.

   **Hint.** Test a signed-in user with no application role. The function should return zero rows for that caller. Assessment should see zero staff rows.

4. Write diagnosis.md under Observe, Possible causes, Tests, Cause and Fix. Run `npx academy check m4-p4-debug` before cleaning up your practice objects.

   **Hint.** Confirm that both the authorised result and the refusal cases still work. The practice role is supplied for the transaction only.
