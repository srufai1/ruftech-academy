import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Only cache hit rate varies between the two release scenarios",async()=>{
 const [header,...lines]=(await readFile("docs/design/cache-release.csv","utf8")).trim().split(/\r?\n/);
 assert.equal(header,"pupils,reads_per_report,window_s,hit_fraction,front_rps,origin_rps");
 assert.equal(lines.length,2);
 const inputs=lines.map(line=>line.split(",").map(cell=>{
  assert.ok(cell.trim()!==""&&Number.isFinite(Number(cell)));return Number(cell);
 }));
 for(const [pupils,reads,window,hit,front,origin] of inputs){
  assert.ok(pupils>0&&reads>0&&window>0&&hit>=0&&hit<=1);
  assert.equal(front,pupils*reads/window);
  assert.ok(Math.abs(origin-front*(1-hit))<1e-7);
 }
 assert.deepEqual(inputs[0].slice(0,3),inputs[1].slice(0,3));
 assert.notEqual(inputs[0][3],inputs[1][3]);
});
