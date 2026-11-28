# Debugging lab — Green, but broken

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

A colleague says: "`./scripts/verify.sh` says `verify ok`, but `node src/menu.mjs` crashes."
Later she adds: "And `git status` shows changes in `node_modules`, although it is in
`.gitignore`."

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m1-p6-debug
cd ~/academy-labs/m1-p6-debug/canteen
```

Set your name and email for this repository. Install the tools (this needs the internet):

```bash
npm install
```

Now do what she did:

```bash
./scripts/verify.sh; echo "exit: $?"
```

```bash
node src/menu.mjs
```

## Your work

Do not fix anything yet. Fill in `diagnosis.md` in that folder:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | The output of `verify.sh`, its exit code, and the error from `node src/menu.mjs` |
| `## Possible causes` | At least three, for example: lint is not run; lint finds nothing; the script hides the failure |
| `## Tests` | One command per cause, with its output: `npm run lint; echo $?`; `bash -x scripts/verify.sh` |
| `## Cause` | The cause the evidence supports |
| `## Fix` | The smallest change, and the command that shows it now works |

There are **two** faults. The second one is about Git. For it, try `git status`,
`git ls-files node_modules` and `git check-ignore -v node_modules`. Observe it as a new
problem.

Do not switch any lint rule off. Do not delete the history.

## Fixed state

- `./scripts/verify.sh` prints `verify ok` and exits 0 only when lint passes. Break the code
  on purpose once to prove it fails.
- `node src/menu.mjs` prints the menu total.
- `git ls-files node_modules` prints nothing, and that change is committed.
- `verify.sh` differs from the one you were given by one line.

## Check your repair

From `~/academy-labs/m1-p6-debug/canteen`, run `npx academy check m1-p6-debug`. Review your diagnosis separately. What observation ruled out your first guess?
