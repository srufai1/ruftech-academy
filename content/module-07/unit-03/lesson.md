# Lesson — CI pipeline

## 1. Build one local gate

**In simple words**

A folder goes from the office to a teacher for review. The school waits for approval before copying it. A clerk writes down which desk stopped it. A pleasant note on the folder cannot turn a refusal into approval.

**The technical way**

A continuous integration gate stops after the first required failure. A shell script normally returns the last command’s status. A pipeline normally returns its last command’s status too. Use explicit checks or pipefail to keep a failed command visible. Treat zero executed tests as a failed gate.

**See it**

The validator returns 1. An echo after it returns 0, so an unchecked script reports success. Stop at validation and log that result.

**Learn more (free)**

- [Pipeline failure status](https://www.gnu.org/software/bash/manual/html_node/Pipelines.html) (read · 496 words · about 3 min)

## 2. Use frozen dependencies

**In simple words**

Two classes bake from the same recipe. Their teachers also agree on the size of each packet. If a shopping list changes, they check the recipe before baking. Each class can explain why its ingredients match.

**The technical way**

Pin the Node version and commit the package lock. npm ci installs what the lock describes and refuses a mismatch with package.json. A hosted run should use the same script as a local run. Protect any value required by CI with a platform binding.

**See it**

A developer adds a package name to package.json alone. npm ci stops. Update and review the lock locally, then retry the frozen install.

**Learn more (free)**

- [Frozen npm installs with npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/#description) (read · 212 words · about 2 min)

## 3. Prove failure locally

**In simple words**

A librarian practises checking a parcel using a spare box. A training tag lets the librarian prove the desk detects the tag. The label is safe to share. The clerk writes the parcel’s number without copying the tag.

**The technical way**

Use an inert marker in a disposable local commit to check the source guard. Keep the clean control. For GPIS D-170, five failed login attempts start a 30-minute lock. A fake clock can check that boundary immediately.

**See it**

A report gives just the offending file path. It omits the matched marker. After removal the clean gate again reaches build and reports tests.

**Learn more (free)**

- [Build and test Node.js in GitHub Actions](https://docs.github.com/en/actions/how-tos/use-cases-and-examples/building-and-testing/building-and-testing-nodejs) (read · 1810 words · about 10 min)

Push → frozen install → shared local gate → exit status.
