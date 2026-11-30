import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {createRequire} from "node:module";
import {resolve} from "node:path";

test("The hosted gate uses the same Node version and same script", async () => {
  const require = createRequire(resolve("package.json"));
  const {parse} = require("yaml");
  const workflow = parse(await readFile(".github/workflows/ci.yml", "utf8"));
  assert.ok(workflow.on?.push?.branches?.includes("main"), "Run on pushes to main");
  const nodeVersion = (await readFile(".nvmrc", "utf8")).trim();
  assert.match(nodeVersion, /^v?\d+(?:\.\d+){0,2}$/);
  assert.ok(Number.parseInt(nodeVersion.replace(/^v/, ""), 10) >= 22);
  const jobs = Object.values(workflow.jobs ?? {});
  const steps = jobs.find(job => job.steps?.some(step => step.run?.trim() === "bash scripts/ci.sh"))?.steps;
  assert.ok(Array.isArray(steps), "Run bash scripts/ci.sh");
  const checkout = steps.findIndex(step => /^actions\/checkout@.+$/.test(step.uses ?? ""));
  const node = steps.findIndex(step => /^actions\/setup-node@.+$/.test(step.uses ?? "") && step.with?.["node-version-file"] === ".nvmrc");
  const install = steps.findIndex(step => step.run?.trim() === "npm ci");
  const gate = steps.findIndex(step => step.run?.trim() === "bash scripts/ci.sh");
  assert.ok(checkout >= 0 && checkout < node && node < install && install < gate, "Step order");
  for (const index of [checkout, node, install, gate]) {
    assert.ok(!steps[index].if && steps[index]["continue-on-error"] !== true, "The shared stages must run and fail normally");
  }
});
