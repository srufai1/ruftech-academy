# Guided example — Check a library catalogue

Create these two scripts in a scratch folder.

1. Run `bash verify.sh` for the clean row. Read its exit code.

   **Hint.** The title field is the required input.

2. Run `bash verify.sh wrong` and read its exit code.

   **Hint.** Spelling changes the field name supplied to the validator.

3. Check `verify.log` after each run. Compare what tee writes and what Bash returns.

   **Hint.** The gate uses pipefail to preserve a failure before tee.

4. Describe where a hosted job would call this same gate (self-review).

   **Hint.** Find the run field in a workflow step.

**validate.sh**

```sh
if [ "${1:-title}" != title ]; then
  echo "missing title"
  exit 1
fi
echo "catalogue valid"
```

**verify.sh**

```sh
set -o pipefail
bash validate.sh "${1:-title}" | tee verify.log
```

The clean run prints `catalogue valid` and exits 0. The altered run prints `missing title` and exits 1. Both leave their message in the same scratch log.
