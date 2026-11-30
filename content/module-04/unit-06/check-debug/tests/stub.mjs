import {spawnSync} from "node:child_process";
import {chmodSync,mkdirSync,mkdtempSync,readdirSync,writeFileSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {resolve,join} from "node:path";

export function runBackup(fail){
  const root=mkdtempSync(join(tmpdir(),"academy-backup-"));
  try {
    mkdirSync(join(root,"bin"));
    const fake=join(root,"bin","pg_dump");
    writeFileSync(fake,`#!/bin/sh
printf '%s\n' "$@" > args.txt
out=""
for arg do
  case "$arg" in --file=*) out=\${arg#--file=} ;; esac
done
if [ "$ACADEMY_DUMP_FAIL" = yes ]; then exit 8; fi
if [ -n "$out" ] && [ "$out" != - ]; then printf 'archive with table data' > "$out";
else printf 'archive with table data'; fi
`);
    chmodSync(fake,0o700);
    const result=spawnSync("bash",[resolve("nightly.sh")],{
      cwd:root,encoding:"utf8",env:{...process.env,PATH:join(root,"bin")+":"+process.env.PATH,
        ACADEMY_DUMP_FAIL:fail?"yes":"no"},timeout:4000
    });
    const names=readdirSync(join(root,"backups"));
    const args=readFileSync(join(root,"args.txt"),"utf8");
    return {status:result.status,output:result.stdout,names,args};
  } finally {
    rmSync(root,{recursive:true,force:true});
  }
}
