import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
function parseCsv(source){
  const rows=[];
  let row=[],cell="",quoted=false;
  for(let i=0;i<source.length;i++){
    const char=source[i];
    if(quoted && char==='"' && source[i+1]==='"'){cell+='"';i++;}
    else if(char==='"')quoted=!quoted;
    else if(!quoted && (char==="," || char==="\n")){
      row.push(cell.trim());cell="";
      if(char==="\n"){rows.push(row);row=[];}
    }else cell+=char;
  }
  assert.equal(quoted,false,"A quoted cell is unfinished");
  if(row.length||cell){row.push(cell.trim());rows.push(row);}
  return rows;
}
test("Three storage options each have six operational comparisons",async()=>{
  const [header,...rows]=parseCsv((await readFile("docs/design/tenancy.csv","utf8")).trim());
  assert.deepEqual(header,["option","isolation","cost","migrations","rls","backup","restore"]);
  assert.deepEqual(rows.map(r=>r[0]).sort(),["database","schema","shared"]);
  for(const row of rows){assert.equal(row.length,7);assert.ok(row.slice(1).every(Boolean));}
});
