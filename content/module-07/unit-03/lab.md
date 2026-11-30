# Project — Build a local and hosted gate

Continue in `~/projects/school-system`. Build one command that a person and GitHub Actions can run. Keep the check offline and synthetic.

1. Use `.nvmrc` for the project’s numeric Node version. Add the YAML parser as a development dependency with `npm install -D yaml` and commit the lockfile.

   **Hint.** Use the version you tested locally. `npm ci` is the clean install from the lock.

2. Create `scripts/ci.sh`. Run your source guard, lint, TypeScript check, build and tests in order. Each failure stops the gate.

   **Hint.** Use `set -euo pipefail` or check statuses explicitly. The guard should check tracked application source under `src/`.

3. Report `PASS guard`, `PASS lint`, `PASS typecheck` and `PASS build` only after those stages finish. Print `TESTS N` using the actual number of executed tests. Treat zero as a failure.

   **Hint.** The TAP summary from `node --test --test-reporter=tap` has a test count. When using tee, check the left-hand command’s exit.

4. Make the guard recognise the literal training marker `ACADEMY_CI_DEMO_SECRET`. Refuse it without printing its value. Log `src/academy-ci-demo.ts` if that file is flagged.

   **Hint.** Use the list-of-paths option in your search tool. A scratch checker adds the file to a disposable commit.

5. Create `.github/workflows/ci.yml`. A main push checks out the repository, selects Node using `.nvmrc`, runs `npm ci`, then runs `bash scripts/ci.sh`.

   **Hint.** Keep the exits visible and use the same command locally. The hosted run is for self-review.

6. Commit the files and run the main check.

   **Hint.** The disposable bad input uses the committed version of the script. Leave the training marker out of the actual project’s application source.

## How to check your work

```sh
npx academy check m7-p3
```

A pass confirms the workflow order, the clean stages and executed tests, and the refused marker with its file path. Review the hosted job separately after your practice push.
