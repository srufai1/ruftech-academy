# Project — Release and defend the capstone

Continue in `~/projects/school-system` with your working capstone. Release a reproducible revision to your own synthetic practice staging environment and defend the decisions. Try each step for 30 minutes before opening its hint.

1. Update `README.md` with working setup, test and deployment commands (self-review). Identify a tested revision.

   **Hint.** A second person should be able to run the same checks and find the intended practice host. Keep protected values in provider settings.

2. Write `docs/capstone/release.md` with **Revision**, **Demo**, **Migration state**, **Rollback** and **Release notes**, at least 25 words each.

   **Hint.** Record the staging HTTPS host, dated response, revision and migration version. Check that the rollback target can read the current schema.

3. Demonstrate the report card, results slip and your one workstream on staging with synthetic records (human review).

   **Hint.** Repeat the original and corrected reprints and one refusal. Record visible outcomes, status and date. Keep session details out of the evidence.

4. Answer the four prompts in Review without notes. Write `docs/capstone/defence.md` with **Architecture**, **Trade-offs**, **Evidence**, **Compare with GPIS** and **Limits**, at least 25 words each.

   **Hint.** Then review your answers and identify gaps. Use a school decision by D-number for the comparison.

5. Commit the documents. Run the practice app on port 3000 and run the main check.

   **Hint.** At `/login`, a phone should show **School username** and **Sign in** with 44px targets and no sideways scroll.

## How to check your work

```sh
npx academy check m9-p5
```

A pass verifies release and defence sections, history and the local sign-in page. Ask the authorised reviewer to check the dated deployed evidence.
