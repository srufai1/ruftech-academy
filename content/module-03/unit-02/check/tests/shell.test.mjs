import assert from "node:assert/strict";
import test from "node:test";
import {readPage,elements,region} from "./html.mjs";
for (const path of ["/students","/students/anything"]) {
  test("Students is current on "+path,async()=>{
    const {status,html}=await readPage(path);
    assert.ok(status===200 || (path.endsWith("/anything") && status===404));
    const tags=elements(html);
    for (const attr of ["data-bottom-bar","data-sidebar"]) {
      const menu=region(tags,attr);
      assert.ok(menu.length,attr);
      assert.deepEqual(menu.filter(t=>t.name==="a" && t.attrs["aria-current"]==="page").map(t=>t.attrs.href),["/students"]);
      const css=menu[0].attrs.class.split(/\s+/);
      if(attr==="data-sidebar") assert.ok(css.includes("hidden") && (css.includes("md:flex")||css.includes("md:block")));
      else assert.ok(css.includes("md:hidden"));
    }
    assert.ok(html.includes("GPIS") && (html.includes("Sign out") || tags.some(t=>/account/i.test(t.attrs["aria-label"]??""))));
  });
}
