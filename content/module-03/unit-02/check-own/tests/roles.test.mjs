import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const nav = await import(pathToFileURL(resolve("src/lib/navigation.ts")));
for(const [role,labels] of [["admin",["Home","Students","Scores","Classes","More"]],["assessment",["Home","Scores","Students","More"]]]){
  test(role+" can reach its destinations (D-254)",()=>{
    const {navigation,bottomBar}=nav.navigationFor(role);
    assert.deepEqual(bottomBar.map(n=>n.label),labels);
    const paths=navigation.map(n=>n.href);
    for(const item of bottomBar.slice(0,-1)) assert.ok(paths.includes(item.href));
    assert.ok(paths.length && new Set(paths).size===paths.length);
    assert.equal(bottomBar.at(-1).href,"/more");
  });
}
