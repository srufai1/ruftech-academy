import assert from "node:assert/strict";
import test from "node:test";
import {createRequire} from "node:module";
import {resolve} from "node:path";
const require = createRequire(resolve("package.json"));
test("last row clears the bar and nested routes select their own place",async()=>{
  const {chromium}=require(process.env.GPIS_PLAYWRIGHT_MODULE??"playwright");
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage({viewport:{width:360,height:780}});
    await page.route("**/*",route=>new URL(route.request().url()).origin==="http://localhost:3005"?route.continue():route.abort());
    await page.goto("http://localhost:3005/list");
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    const row=await page.getByText("Name 30",{exact:true}).boundingBox();
    const bar=await page.getByRole("navigation").boundingBox();
    assert.ok(row && bar && row.y+row.height<=bar.y);
    await page.goto("http://localhost:3005/reports/term-1");
    assert.deepEqual(await page.locator('nav [aria-current="page"]').allTextContents(),["Reports"]);
  } finally {await browser.close();}
});
