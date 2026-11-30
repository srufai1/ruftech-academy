# Guided example — Import a library catalogue

Make `~/academy-labs/scratch/u5-3/catalogue/`. Start a package with `npm init -y`, then run `npm install exceljs`. Save the following module as catalogue.mjs. It builds and reads workbook bytes so you can test without a spreadsheet editor.

1. Run the helper with a workbook missing Price. The file error should name that header and no rows should be returned.

```js
import ExcelJS from "exceljs";

async function workbook(headers,rows){
  const book=new ExcelJS.Workbook();
  const sheet=book.addWorksheet("Catalogue");
  sheet.addRow(headers);
  sheet.addRows(rows);
  return book.xlsx.writeBuffer();
}
async function preview(bytes){
  const book=new ExcelJS.Workbook();
  await book.xlsx.load(bytes);
  const sheet=book.worksheets[0];
  const positions=new Map();
  sheet.getRow(1).eachCell((cell,column)=>positions.set(cell.text,column));
  for(const header of ["ISBN","Title","Price"]){
    if(!positions.has(header))return {fileError:header+" column is required",rows:[]};
  }
  const rows=[];
  sheet.eachRow((row,number)=>{
    if(number===1)return;
    const price=row.getCell(positions.get("Price")).value;
    if(typeof price!=="number" || !Number.isFinite(price) || price<0){
      rows.push({number,error:"Price must be a non-negative number"});
      return;
    }
    rows.push({
      number,
      isbn:row.getCell(positions.get("ISBN")).text,
      title:row.getCell(positions.get("Title")).text,
      price,
    });
  });
  return {fileError:null,rows};
}

console.log(await preview(await workbook(["ISBN","Title"],[])));
```

Run `node catalogue.mjs`.

2. Add the three library rows below. Confirm row 3 reports a non-numeric price while rows 2 and 4 are still usable.

```js
const rows = [
  ["P-01", "Rain gauge", 4.50],
  ["P-02", "River atlas", "unknown"],
  ["P-03", "Club stories", 6],
];
const offered = await preview(await workbook(["ISBN","Title","Price"],rows));
console.log(offered);
```

3. Confirm into a new Map keyed by ISBN. Skip the row error, and report each original number with its outcome. Count two created catalogue entries.

   **Hint.** Pass the preview and the current catalogue to the confirmation function.

4. Repeat with the last ISBN already in the catalogue after the preview was made. Keep its existing title and name the new conflict on row 4.

   **Hint.** Check the catalogue again at confirmation. The preview only describes an earlier state.
