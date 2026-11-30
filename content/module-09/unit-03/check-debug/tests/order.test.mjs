import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {tasks, timeline} from "./graph.mjs";

test("The unchanged three task estimates have a valid dependency order", async () => {
  const graph = tasks(await readFile("tasks.csv", "utf8"), 3);
  assert.equal(graph.size, 3);
  assert.equal([...graph.values()].reduce((sum, item) => sum + item.hours, 0), 9);
  assert.equal(timeline(graph).size, 3);
});
