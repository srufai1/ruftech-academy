import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {execFileSync} from "node:child_process";
const program=`import {parseDate} from "./dates.mjs";
import {readFileSync} from "node:fs";
console.log(JSON.stringify(readFileSync("rows.txt","utf8").trim().split(String.fromCharCode(10)).map(parseDate)));`;
test("Two locale choices keep the dates with a known meaning and reject the ambiguous row",()=>{
  for(const locale of ["en-US","en-GB"]){
    const out=execFileSync(process.execPath,["--input-type=module","-e",program],{
      env:{...process.env,PRACTICE_LOCALE:locale},encoding:"utf8"
    });
    assert.deepEqual(JSON.parse(out),["2015-04-03",null,"2015-04-03"]);
  }
});
