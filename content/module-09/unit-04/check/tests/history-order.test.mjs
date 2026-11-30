import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {buildPaths, git, planHistory} from "./plan-history.mjs";

test("Review follows three feature commits after the plan", () => {
  const {planned, buildCommits, planCommits} = planHistory();
  assert.ok(buildCommits.length, "There is capstone code to review");
  const review = git("log", "--reverse", "--format=%H", "--", "docs/capstone/review.md").trim().split("\n")[0];
  assert.match(review, /^[a-f0-9]{40,64}$/);
  const prior = git("rev-list", "--parents", "-n", "1", review).trim().split(" ").slice(1);
  assert.ok(prior.length, "The review has earlier history");
  const related = new Set(git("log", "--no-merges", "--format=%H", ...prior, "--",
    ...buildPaths, "tests/capstone/").trim().split("\n"));
  assert.ok([...related].filter(hash => planned.has(hash) && !planCommits.includes(hash)).length >= 3);
  for (const commit of buildCommits) assert.ok(planned.has(commit));
});
