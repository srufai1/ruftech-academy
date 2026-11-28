import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {profile}=await import(pathToFileURL(resolve("profile.mjs")));
test("Only a canonical known ID opens a profile",()=>{for(const id of ["07","7a","999","abc"])assert.equal(profile(id).status,404,id);assert.equal(profile("7").status,200);});
