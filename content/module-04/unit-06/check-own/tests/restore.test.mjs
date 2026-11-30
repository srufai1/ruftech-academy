import assert from "node:assert/strict";
import test from "node:test";
import {spawnSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {loadEnvFile} from "node:process";
import {tmpdir} from "node:os";
import {join} from "node:path";

try { loadEnvFile(); } catch (error) { if(error.code!=="ENOENT") throw error; }
const url=process.env.LAB_DATABASE_URL;
function pg(command,args){
  const result=spawnSync(command,["--dbname="+url,...args],{
    encoding:"utf8",env:{...process.env,PGDATABASE:url},timeout:12000
  });
  assert.equal(result.status,0,`${command} could not complete against the marked practice database`);
  return result.stdout.trim();
}
test("Compare a complete practice archive, reject one missing the public tables, and clean up",{timeout:45000},()=>{
  assert.ok(url,"The practice connection is required");
  const query=s=>pg("psql",["-X","-v","ON_ERROR_STOP=1","-tAqc",s]);
  assert.equal(query("select purpose from public.academy_lab limit 1"),"ruftech-academy lab");
  const scratch=()=>query("select nspname from pg_namespace where nspname like 'academy_restore_%' order by 1");
  const before=scratch(),root=mkdtempSync(join(tmpdir(),"academy-restore-test-"));
  try {
    const complete=join(root,"complete.dump"), incomplete=join(root,"incomplete.dump");
    for(const [file,scope] of [[complete,"--schema=public"],[incomplete,"--table=public.recovery_drill"]]){
      pg("pg_dump",["--format=custom",scope,"--file="+file]);
    }
    const restore=file=>spawnSync("./scripts/restore-check.sh",[file],{
      encoding:"utf8",env:{...process.env,LAB_DATABASE_URL:url},timeout:18000
    });
    const success=restore(complete);
    assert.equal(success.status,0,"A matching archive must pass");
    assert.match(success.stdout,/recovery_drill[^\n]*10[^\n]*10/);
    assert.equal(scratch(),before,"A successful restore must clean up");
    assert.equal(restore(incomplete).status,1,"An archive missing required tables must fail");
    assert.equal(scratch(),before,"A rejected archive must clean up");
  } finally {
    rmSync(root,{recursive:true,force:true});
  }
});
