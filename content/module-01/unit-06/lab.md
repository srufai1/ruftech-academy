# Lab — Project 1.6: Project home

**Level:** guided. **Time:** about 285 minutes.

## What you are building and why

From the next module on, every unit adds code to `~/projects/school-system`. Give it a proper
home first: a README, your rules, lint, one command that checks everything, and the school's
details written in one place.

## Start

The checker uses `m1-p6` as this project’s code.

This is a **repo project**: there is no lab folder. You work in your own project.

```bash
cd ~/projects/school-system
```

```bash
git status
```

If Git says this is not a repository, run `git init -b main` first. If you are on another
branch, `git switch main`.

## What "done" means

| # | Requirement |
| :--- | :--- |
| 1 | A Git repository, on branch `main` |
| 2 | `README.md` with `## What this is`, `## How to run`, `## Folder layout`, `## Rules`; at least 25 words each |
| 3 | `RULES.md` with `## Boundaries`, `## Before I commit`, `## When something looks wrong`; at least 30 words each. "When something looks wrong" names the six GPIS steps, in order, on one line |
| 4 | `package.json`: `private` is true, `type` is `module`, and there are scripts `lint` and `verify` |
| 5 | `eslint.config.mjs` exists and `npm run lint` passes |
| 6 | `src/config/school.mjs` exports `school` with `name: "Great Pakyiman International School"` and `shortName: "GPIS"` |
| 7 | `scripts/school-info.mjs` prints `Great Pakyiman International School (GPIS)` using that module. The name is typed in no other file under `src/` or `scripts/` |
| 8 | `scripts/verify.sh` runs lint and `school-info`, prints `verify ok` as its last line and exits 0. It exits with another code when lint fails |
| 9 | `.gitignore` covers `node_modules/`, `.env` and `.env.*`; `.env.example` exists and is committed; `node_modules` and `.env` are not tracked |
| 10 | At least 8 commits, each message 15 characters or more, and no secret |

## Steps (guided)

1. Run `git status` on `main`. Plan the milestone in `docs/plans/1.6/`. Write the following files in your own words.

   | Document | Headings |
   | --- | --- |
   | `requirements.md` | Problem, Users, Must have, Not now, How we will know it works |
   | `spec.md` | Screens or commands, Data, Rules, Edge cases, Tests I will write |
   | `decisions.md` | At least two numbered decisions, each with Context, Options, Choice and Why |

   Use level-two Markdown headings (`## Problem`, for example). For decisions, use `## D-1: <title>`, then a new line for each labelled field. Under Rules, cite school rules by GPIS decision number and engineering practices by file and section.

   Commit all three complete documents before your first change to any of these files: `src/config/school.mjs`, `scripts/school-info.mjs`, `scripts/verify.sh`, `eslint.config.mjs`. Earlier work in other files is fine. See the filled library project example in the guided example.

   **Hint.** Include the three plans in their own commit before touching the four milestone files.

2. Write `.gitignore`. Commit it.

   **Hint.** Check what Git will track before installing anything.

3. `npm init -y`, then edit `package.json`. Commit.

   **Hint.** Set private as a boolean in the package file.

4. Write the config module and `scripts/school-info.mjs`. Commit.

   **Hint.** Import the same exported school object in the script.

5. Install ESLint and write `eslint.config.mjs`, as in the guided example. If lint reports
   problems in your `.mjs` files, fix the code. Commit.

   **Hint.** Read lint’s file name and line number.

6. Write `scripts/verify.sh`. Test the failing case by hand: break lint on purpose, run it,
   check `echo $?`, then repair. Commit.

   **Hint.** Test a broken case as well as a working case.

7. Write `.env.example`. Commit.

   **Hint.** Commit variable names with empty values.

8. Write `RULES.md`: the rules you will follow, in your own words. Commit.

   **Hint.** Name GPIS AGENTS.md, “Engineering discipline”, when quoting its sequence.

9. Write `README.md`. Then follow it in a fresh clone under `~/academy-labs/scratch/`. Correct
   it. Commit.

   **Hint.** A fresh copy reveals a missing setup step.

10. Run the checker.

   **Hint.** Run from your own project root.

## Compare with GPIS

Open `README.md` and `AGENTS.md` in your read-only copy of GPIS. Which sections of your
README does GPIS's README also have? Which does it have that yours does not? Write two
sentences in `notes/unit-1-6.md`.

## How to check your work

Inside `~/projects/school-system`:

```bash
npx academy check m1-p6
```

The checker cannot break your lint to see `verify.sh` fail. That part (requirement 8, second
sentence) you prove yourself, in step 6.

Fix what fails and run it again. Every run is recorded; a failed run costs nothing. A pass confirms every required line in the project check.
