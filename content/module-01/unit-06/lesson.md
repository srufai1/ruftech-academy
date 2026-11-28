# A project home

## 1. What a repository must tell a stranger

**In simple words**

A new teacher finds a locked cupboard and a set of keys. A note on the door names the right key and explains what is inside. Now the teacher can get started without finding the previous owner.

**The technical way**

A new teammate opens your repository. They have ten minutes. The **README** must tell them:

1. **What this is** — one paragraph.
2. **How to run** — the exact commands, in order.
3. **Folder layout** — what each folder is for.
4. **Rules** — what they must never do, and where the full rules are.

A README that was never followed by someone else is usually wrong. Test it: follow it
yourself, in a fresh copy.

**See it**

```text
README → install → run → check
```

**Learn more (free)**

[What a README should explain](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes#about-readmes) (read · 253 words · about 2 min)

## 2. Rules you write down

**In simple words**

A school kitchen puts its handwashing rules beside the sink. A new cook reads the same instructions as the regular staff. The list stays there when someone goes on leave.

**The technical way**

GPIS has a file called `AGENTS.md`. It holds the rules for everyone who changes the code:
which folders may be touched, what to read first, security rules, and how to work. Written
rules beat remembered ones: they are the same tomorrow, and a newcomer can read them.

One GPIS rule you will copy: when something looks wrong, follow **OBSERVE → ISOLATE → TEST →
PROVE → DOCUMENT → MOVE ON**.

**See it**

```text
Before committing: read the diff and run the checks.
```

**Learn more (free)**

[Why keep contributor guidelines](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors#about-contributing-guidelines) (read · 226 words · about 2 min)

## 3. `package.json`

**In simple words**

A games box has a card listing what belongs inside. The card also says how to start the first round. When a piece is missing, you know what to look for.

**The technical way**

`npm init -y` makes `package.json`, the description of a Node project.

| Field | Meaning |
| :--- | :--- |
| `name` | The project's name |
| `private: true` | npm will refuse to publish it by mistake |
| `type: "module"` | `.js` files use `import` and `export` |
| `scripts` | Named commands: `npm run lint` runs the `lint` script |
| `devDependencies` | Tools needed to build and check, not to run |

`npm install --save-dev eslint` downloads ESLint into `node_modules/` and records it in
`package.json` and `package-lock.json`. Commit `package-lock.json`: it fixes the exact
versions. Never commit `node_modules/`: `npm install` rebuilds it.

**See it**

```bash
npm pkg get private scripts
```

**Learn more (free)**

[Naming commands in package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#scripts) (read · 49 words · about 1 min)

## 4. Lint

**In simple words**

A spelling guide can underline a repeated word before a letter goes out. It cannot decide whether the letter tells the right story. It catches a particular kind of mistake early.

**The technical way**

A **linter** reads your code and reports known mistakes: a variable that is never used, a
name that was never defined. ESLint reads its rules from `eslint.config.mjs`.

When lint reports a problem, fix the code. Do not switch the rule off. An unused variable is
often a step you forgot.

**See it**

```bash
npm run lint
```

**Learn more (free)**

[What an ESLint rule checks](https://eslint.org/docs/latest/use/core-concepts/#rules) (read · 214 words · about 2 min)

## 5. Modules

**In simple words**

Suppose two office forms show the same school address. Keep one address card and have both clerks read it. When the school moves, change that one card.

**The technical way**

A file can **export** a value, and another file can **import** it:

```js
// src/config/school.mjs
export const school = { name: "Great Pakyiman International School", shortName: "GPIS" };
```

```js
// scripts/school-info.mjs
import { school } from "../src/config/school.mjs";
console.log(`${school.name} (${school.shortName})`);
```

A fact used in many places is written **once**, in one module. When it changes, it changes
everywhere.

**See it**

```js
export const opensAt = "07:30";
```

**Learn more (free)**

[Importing a named value](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#named_imports) (read · 309 words · about 2 min)

## 6. One command to check everything

**In simple words**

A caretaker has one checklist for closing the building. It includes windows, lights and doors, in that order. A new caretaker can use the same list on the first night.

**The technical way**

`scripts/verify.sh` runs every check, in order, and stops at the first failure:

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run --silent lint
node scripts/school-info.mjs > /dev/null
echo "verify ok"
```

`verify ok` is the **last** line. It is printed only when everything before it worked.

**See it**

```bash
npm run verify
```

**Learn more (free)**

[Running project scripts](https://docs.npmjs.com/cli/v11/using-npm/scripts#description) (read · 68 words · about 1 min)

## 7. Why exit codes matter again

**In simple words**

A broken lock should stop the caretaker from signing the building off. Printing “all secure” after spotting the break makes the record misleading. Keep the failed result visible.

**The technical way**

Commands joined with `;` all run, whatever happens. Commands joined with `&&`, or a script
with `set -e`, stop at the first failure. In module 7, CI will run exactly this script on
every change. A green run must mean "checked", not "a script reached its end".

**See it**

```bash
false && echo "checked"
```

**Learn more (free)**

[How npm handles a failing script](https://docs.npmjs.com/cli/v11/using-npm/scripts#exiting) (read · 77 words · about 1 min)

## 8. Environment files

**In simple words**

A printed enrolment form shows where to write a phone number. The blank form can go on a noticeboard. A filled copy belongs in the office.

**The technical way**

Values that differ per computer, or are secret, live in `.env`. That file is never
committed. `.env.example` is committed: it holds the **names** with empty values, and a
comment, so a newcomer knows what to set. GPIS security rule 7 says the same.

```text
# .gitignore
node_modules/
.env
.env.*
!.env.example
```

`.env.*` would also ignore `.env.example`. The `!` line makes an exception.

**See it**

```text
SCHOOL_LABEL=
```

**Learn more (free)**

[The format of an environment file](https://nodejs.org/api/environment_variables.html#env-files) (read · 533 words · about 3 min)

## 9. A remote

**In simple words**

A school keeps a copy of its catalogue at another building. Moving a book in the local library does not update the other list. The librarian must send the changes.

**The technical way**

A [remote](/glossary#remote) is a copy of the repository on another computer, such as GitHub.
`git remote add origin URL` names it. `git push -u origin main` sends your commits.

Make the repository **private** first. Everything you push — every commit in the history —
can be read by whoever can see the repository. Search the history for secrets before the
first push.

**See it**

```bash
git remote -v
```

**Learn more (free)**

[Reading and updating a remote](https://git-scm.com/docs/git-remote#_examples) (read · 124 words · about 1 min)

## 10. In GPIS

**In simple words**

Before handing over a classroom, a teacher tries the lights and opens each window. Saying “I checked” is meaningful only after doing those jobs. A handover note records the results.

**The technical way**

```text
gpis-school-system/
├── README.md            how to run it, current state
├── AGENTS.md            the rules for everyone who changes it
├── docs/                decisions, business rules, designs
├── scripts/             checks that CI runs
├── src/config/school.ts the school's details, written once
├── .env.example         variable names, no values
└── package.json         scripts: lint, build, test
```

GPIS AGENTS.md, “Working style”, “Verify, then report honestly”, asks for three commands to pass: lint, build and a type
check.

**See it**

```bash
npm run lint
```

**Learn more (free)**

[Checking with a shared ESLint configuration](https://eslint.org/docs/latest/use/core-concepts/#configuration-files) (read · 52 words · about 1 min)

## 11. Planning a project

**In simple words**

A class wants to build a reading corner. First they agree who will use it, the space available and how many books it must hold. They write down why they chose shelves before buying wood.

**The technical way**

A requirement describes who needs the change and what success looks like. A specification says how you will know the implementation meets it. A decision log records the options you considered and why you chose one. Commit all three documents before the first change to a milestone implementation file. Someone reading the history can then see what you intended before seeing what you built.

**See it**

```text
Need: return borrowed books.
Test: one return removes one open loan.
Decision: record returns by book ID because titles can match.
```

**Learn more (free)**

[Breaking a project into testable pieces](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects#break-down-large-issues-into-smaller-issues) (read · 171 words · about 1 min)
