# Git: a history you can trust

## 1. What Git stores

**In simple words**

Photograph the noticeboard after each change. With the photos in order, you can see what everyone saw last Tuesday. The label on each photo explains why the board changed.

**The technical way**

Git keeps a **history** of your project. Each entry is a [commit](/glossary#commit): a full snapshot of the
files, the commit it came after (its **parent**), an author, a date and a message. A commit
has an ID, a long number such as `b32d91e…`. The first seven characters are usually enough.

Git stores snapshots, not lists of changes. When you ask "what changed?", Git compares two
snapshots for you.

```bash
git log --oneline --graph --all
```

draws the history: one line per commit, newest first.

**See it**

```bash
git log -1 --oneline
```

**Learn more (free)**

[Reading commit history](https://git-scm.com/docs/git-log#_description) (read · 251 words · about 2 min)

## 2. Three places

**In simple words**

A pupil writes several letters. She chooses two for an envelope and leaves the others on the desk. Sealing the envelope fixes exactly what she will send.

**The technical way**

| Place | What it holds | Command that shows it |
| :--- | :--- | :--- |
| **Working tree** | The files you edit | `git status`, `git diff` |
| **Staging area** | What the next commit will contain | `git diff --staged` |
| **Repository** | The commits | `git log` |

`git add file` copies a change from the working tree into the staging area. `git commit`
makes a commit from the staging area. `git add -p` lets you choose part of a file.

Read `git status` before every `git add`. It tells you what would go in.

**See it**

```bash
git diff --staged
```

**Learn more (free)**

[Reading the three states](https://git-scm.com/docs/git-status#_description) (read · 74 words · about 1 min)

## 3. Good commits

**In simple words**

Look at a school maintenance diary. “Replaced broken lock on room 4” tells the next caretaker where to look. “Did things” leaves the next person guessing.

**The technical way**

One commit, one topic. If the message needs "and", it may be two commits.

The message says **what** changed and **why**, in the present tense, as if finishing the
sentence "This commit will …":

- Good: `Reject marks above the stored maximum`
- Bad: `fix`, `update`, `wip`, `changes` — they tell the next reader nothing.

**See it**

```text
Keep empty attendance entries when sorting the register
```

**Learn more (free)**

[Writing a commit message](https://git-scm.com/docs/git-commit#_discussion) (read · 539 words · about 3 min)

## 4. Branches are names

**In simple words**

A bookmark points to the last page you read. Two readers can leave bookmarks in the same book. Moving one bookmark leaves the other where it was.

**The technical way**

A [branch](/glossary#branch) is a name that points to one commit. It is not a copy of the files. When you
commit on a branch, the name moves forward to the new commit.

**HEAD** means "where you are now". Usually HEAD points to a branch.

- `git switch -c name` makes a branch here and moves to it.
- `git switch main` moves back.
- `git branch` lists the branches.

If HEAD points to a commit and not to a branch, Git calls it a **detached HEAD**. Commits you
make there have no branch name. Git warns you; read the warning.

**See it**

```bash
git branch --show-current
```

**Learn more (free)**

[Working with branch names](https://git-scm.com/docs/git-branch#_description) (read · 557 words · about 3 min)

## 5. Ignoring files

**In simple words**

A packing list says to leave muddy shoes outside. It protects a clean bag when you pack. Adding the rule tomorrow cannot clean a bag that already contains mud.

**The technical way**

`.gitignore` lists files Git must not offer to add: `.env`, `node_modules/`, build output.

"Ignored" only affects files Git does not track yet. A file that was already committed stays
in the history, even if you add it to `.gitignore` later.

**See it**

```bash
git check-ignore -v .env
```

**Learn more (free)**

[What ignore rules cover](https://git-scm.com/docs/gitignore#_description) (read · 376 words · about 2 min)

## 6. Merging

**In simple words**

Two teachers mark up separate copies of next week’s timetable. One adds a room and the other adds a trip. The final copy can keep both edits.

**The technical way**

`git merge other` brings the commits of `other` into the branch you are on.

- If your branch has not moved since `other` started, Git moves your name forward. This is a
  **fast-forward**; no new commit.
- If both moved, Git makes a **merge commit** with two parents.
- `git merge --no-ff other` always makes a merge commit, so the history shows that a branch
  was joined.

```text
*   e5 Merge branch 'fix/term-dates'      ← two parents
|\
| * e4 Correct the Term 2 closing date    ← fix/term-dates
| * e3 Add the mid-term break to Term 1
* | e2 Correct the Term 1 opening date    ← main
|/
* e1 Add the class list
      deleted branch: its commit still exists, and git reflog still lists it
```

**See it**

```bash
git log --merges --oneline
```

**Learn more (free)**

[A merge with two parents](https://git-scm.com/docs/git-merge#_true_merge) (read · 279 words · about 2 min)

## 7. Conflicts

**In simple words**

Imagine both teachers changing Tuesday’s lunch time on their copies. One writes noon and the other writes one. Someone must read the plan and decide which time pupils should use.

**The technical way**

A **conflict** happens when both branches changed the same lines. Git cannot choose, so it
writes both versions into the file:

```text
<<<<<<< HEAD
Tuesday: football          ← your branch (where HEAD is)
=======
Tuesday: drama             ← the branch you are merging
>>>>>>> tuesday-drama
```

Read **both** sides. Write the text that is right, which may take parts of each. Delete the
three marker lines. Then `git add` the file and `git commit`. `git diff --check` finds markers
you forgot. `git merge --abort` goes back to before the merge.

**See it**

```bash
git diff --check
```

Run this during the practice merge. Git lists any conflict markers left in the edited lines.

**Learn more (free)**

[Reading conflict markers](https://git-scm.com/docs/git-merge#_how_conflicts_are_presented) (read · 528 words · about 3 min)

## 8. Nothing is lost quickly

**In simple words**

A library keeps a slip recording where a book was shelved. Even after the shelf label falls off, the slip may help you find it. Look promptly because old slips are eventually discarded.

**The technical way**

`git reflog` lists every place HEAD has been, with the commit ID. A commit that no branch
points to is not shown by `git log --all`, but it still exists for weeks, and the reflog
knows its ID.

To bring it back: `git branch rescue <id>`, then merge `rescue`. Or copy that one commit onto
your branch with `git cherry-pick <id>`.

The reflog cannot bring back work that was **never committed**.

**See it**

```bash
git reflog -5
```

**Learn more (free)**

[Finding recent reference updates](https://git-scm.com/docs/git-reflog#_description) (read · 370 words · about 2 min)

## 9. Rewriting history

**In simple words**

Suppose you issue a correction to a letter that several people already received. Sending a dated correction gives everyone the same trail. Quietly swapping your own copy leaves the other readers confused.

**The technical way**

| Command | What it destroys |
| :--- | :--- |
| `git commit --amend` | Replaces the last commit with a new one |
| `git reset --hard` | Throws away uncommitted changes in the working tree, for good |
| `git push --force` | Replaces the history other people already have |

The rule: **never rewrite history that others already have.** Add a new commit that corrects
the old one instead.

**See it**

```bash
git show --stat HEAD
```

**Learn more (free)**

[Recording a reversal](https://git-scm.com/docs/git-revert#_description) (read · 134 words · about 1 min)

## 10. In GPIS

**In simple words**

Picture a caretaker handing over a key ring. A label on each key tells the next person what it opens. Small labelled changes let the next reader trace one repair at a time.

**The technical way**

GPIS asks for focused changes (AGENTS.md, “Working style”, “Small, reviewable changes”). GPIS AGENTS.md, security rule 7, says files such as
`.env.local` are never committed, and its CI searches every change for secret keys. If a real
key is ever pushed, deleting the file in a new commit is not enough: the key is in the
history, so the key must be **changed** (rotated) first.

**See it**

```bash
git log -3 --format="%s"
```

**Learn more (free)**

[Summarising a small change](https://git-scm.com/docs/git-show#_examples) (read · 107 words · about 1 min)
