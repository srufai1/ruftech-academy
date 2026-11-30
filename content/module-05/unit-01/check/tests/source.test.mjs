import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {execFileSync} from "node:child_process";
import {readdir,readFile} from "node:fs/promises";
test("Source and tracked configuration do not contain private credentials",async()=>{
  const tracked=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0");
  const privatePaths=tracked.filter(p=>/(^|\/)\.env(?:\.local)?$/.test(p)||p.startsWith(".academy/sessions/"));
  assert.deepEqual(privatePaths,[],"Private paths must not be tracked");
  const rules=[/sb_secret_[A-Za-z0-9_-]{10,}/,/service_role/,/-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /gh[pousr]_[A-Za-z0-9]{20,}/,/postgres(?:ql)?:\/\/[^:\s]+:[^@\s]+@/];
  const files=await readdir("src",{recursive:true,withFileTypes:true});
  const problems=[];
  for(const f of files){
    if(!f.isFile()||!/\.(?:tsx?|jsx?|mjs|cjs|json)$/.test(f.name))continue;
    const path=resolve(f.parentPath,f.name);
    const contents=await readFile(path,"utf8");
    if(rules.some(rule=>rule.test(contents)))problems.push(path);
  }
  assert.deepEqual(problems,[],"Source matches a protected pattern");
});
