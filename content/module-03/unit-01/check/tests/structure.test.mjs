import assert from "node:assert/strict";
import test from "node:test";

// Tokenise server HTML, leaving out scripts, comments and quoted attribute contents.
function elements(html) {
  const clean = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  return Array.from(clean.matchAll(/<(\/?[\w-]+)\b((?:[^'">]|"[^"]*"|'[^']*')*)>/g), ([,name,raw]) => {
    const attrs = {};
    for (const [,key,dq,sq,bare] of raw.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attrs[key.toLowerCase()] = dq ?? sq ?? bare ?? "";
    }
    return { name:name.toLowerCase(), attrs };
  });
}
const paths = ["/","/projects","/writing"];
for (const path of paths) {
  test("server HTML for " + path, async () => {
    const response = await fetch("http://localhost:3001" + path, {redirect:"error",signal:AbortSignal.timeout(4000)});
    assert.equal(response.status,200);
    const html = await response.text();
    const tags = elements(html);
    const all = name => tags.filter(tag => tag.name === name);
    assert.equal(all("html")[0]?.attrs.lang,"en");
    assert.match(html,/<title>[^<]+<\/title>/i);
    assert.equal(all("h1").length,1);
    assert.ok(all("main").some(tag => tag.attrs.id === "main"));
    assert.ok(all("footer").length);
    const body = tags.slice(tags.findIndex(tag => tag.name === "body")+1);
    const first = body.find(({name,attrs}) => (name === "a" && "href" in attrs) || ["button","input","select","textarea"].includes(name) || Number(attrs.tabindex) >= 0);
    assert.equal(first?.attrs.href,"#main");
    const start = body.findIndex(tag=>tag.name==="nav");
    const end = body.findIndex((tag,i)=>i>start && tag.name==="/nav");
    assert.ok(start>=0 && end>start);
    const links = body.slice(start,end).filter(tag=>tag.name==="a");
    for (const dest of paths) assert.ok(links.some(link=>link.attrs.href===dest));
    assert.deepEqual(links.filter(link=>link.attrs["aria-current"]==="page").map(link=>link.attrs.href),[path]);
    for (const {attrs} of all("img")) assert.ok(attrs.alt?.trim() || (attrs.alt==="" && attrs.role==="presentation"));
  });
}
