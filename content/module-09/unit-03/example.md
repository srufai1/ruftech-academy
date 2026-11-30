# Guided example — Plan an archive search release

Work in a scratch folder. Three tasks cover memory, query and the screen. The estimate is 2, 3 and 4 work hours.

1. Copy the script into `archive-plan.sh`. Run `bash archive-plan.sh` in the empty scratch folder.

   **Hint.** The script creates a local Git rehearsal. It commits the memory trial and estimates before the query example.

2. Read the planned order and the hours.

   **Hint.** The query depends on the memory trial and the screen depends on the query.

3. Read the result of the Git ancestry command.

   **Hint.** A return of 0 allows the final line to print.

4. Explain which outcome would change the estimates (self-review).

   **Hint.** For a much larger archive, memory should be measured before committing to the index.

```sh
set -eu
git init -q
git config user.name "Archive exercise"
git config user.email "archive@example.invalid"
printf '%s\n' 'Memory trial 2h' 'Query after memory 3h' 'Screen after query 4h' > plan.txt
git add plan.txt
git commit -qm "Plan the archive proof"
plan=$(git rev-parse HEAD)
printf '%s\n' 'One known query finds the sample file' > query.txt
git add query.txt
git commit -qm "Record the first query result"
cat plan.txt
git merge-base --is-ancestor "$plan" HEAD
echo "Plan precedes build"
```

The three task lines add up to nine hours. The final line is `Plan precedes build`.
