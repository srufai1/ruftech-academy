# Project — Deploy and configure a staging release

Continue in `~/projects/school-system`. Build a release record that another person can check and repeat. Use your own practice Vercel and Supabase projects with synthetic data. Try each step for 30 minutes before opening its hint.

1. Commit the milestone requirements, specification and decision log together in `docs/plans/7.4/`. The plan commit must come first. Use the required headings below.

   **Hint.** Write one edge case where a rollback leaves the alias on the newer revision. Set the expected restored revision and response.

2. Create `docs/ops/staging.md` with **Resources**, **Variables**, **First deploy**, **Repeat** and **Rollback**. Put at least 20 words under each heading.

   **Hint.** Record the Vercel free-tier project, the separate practice database, variable names, migration version and the previously validated revision.

3. Create `docs/ops/staging-evidence.md` with **First run**, **Second run** and **Hosted login**. Put at least 20 words under each heading.

   **Hint.** Record time, host, revision, status and login text. Normalise the settings inventory to names and scope. Compare it and the migration versions after the second run.

4. The learner-started local app shows **School username** and **Sign in** at `http://localhost:3000/login`. On a phone there is no sideways scroll and targets are at least 44px.

   **Hint.** Use the test browser installed for module 3. Leave the local app running in a separate terminal.

5. Commit the milestone deliverables. Request a human review of the hosted release via the project’s review form (self-review).

   **Hint.** Use the actual staging HTTPS link and dated evidence. Confirm access arrangements with the reviewer and use only synthetic records.

### The two milestone paths

- `docs/ops/staging.md`
- `docs/ops/staging-evidence.md`

Keep both untouched until the plan is committed.

### The three plan files

- `requirements.md` uses **Problem**, **Users**, **Must have**, **Not now** and **How we will know it works**.
- `spec.md` uses **Screens or commands**, **Data**, **Rules**, **Edge cases** and **Tests I will write**.
- `decisions.md` uses a heading such as `## D-1: Staging alias` for each decision. Add **Context**, **Options**, **Choice** and **Why** to at least two decisions. These are your project decisions.

## How to check your work

```sh
npx academy check m7-p4
```

A pass checks the plan and Git order, both documents and the local sign-in page. The hosted observation is for human review.
