import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {profile}=await import(pathToFileURL(resolve("profile.mjs")));
test("Both pupils keep their earlier classes",()=>{assert.deepEqual(profile("7").history,["Green","Blue"]);assert.deepEqual(profile("8").history,["Yellow","Green"]);});
