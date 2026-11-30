import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {planHistory} from "./plan-history.mjs";

test("A committed complete plan precedes every capstone implementation revision", () => {
  planHistory();
});
