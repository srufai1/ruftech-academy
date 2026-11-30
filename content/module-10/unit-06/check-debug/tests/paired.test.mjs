import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {evidence} from "./evidence.mjs";

test("Cold observations are separate and two warmed runs have equal inputs", async () => {
  evidence(await readFile("evidence.csv", "utf8"), 2);
});
