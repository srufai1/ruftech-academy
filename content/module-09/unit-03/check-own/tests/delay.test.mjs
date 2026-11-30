import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {tasks, timeline} from "./graph.mjs";

test("The risk delay is reflected in the critical path and the smaller path has its prerequisites", async () => {
  const graph = tasks(await readFile("docs/capstone/tasks.csv", "utf8"));
  const report = JSON.parse(await readFile("notes/capstone-delay.json", "utf8"));
  assert.equal(report.delayed, "T1");
  assert.ok(Number.isFinite(report.addHours) && report.addHours > 0);
  const longest = entries => Math.max(...timeline(entries).values());
  assert.equal(report.before, longest(graph));
  const task = graph.get("T1");
  graph.set("T1", {...task, hours: task.hours + report.addHours});
  assert.equal(report.after, longest(graph));
  assert.ok(report.after > report.before);
  const smaller = new Set(report.smaller);
  assert.ok(smaller.size === report.smaller.length && smaller.size >= 2 && smaller.size < graph.size);
  for (const id of smaller) {
    assert.ok(graph.has(id));
    assert.ok(graph.get(id).depends.every(prior => smaller.has(prior)));
  }
});
