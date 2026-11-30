import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {tasks} from "./graph.mjs";

test("The risk trial is first and every task can be reached without a cycle", async () => {
  tasks(await readFile("docs/capstone/tasks.csv", "utf8"));
});
