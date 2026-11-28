export function elements(html) {
  const clean = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  return Array.from(clean.matchAll(/<(\/?[\w-]+)\b((?:[^'">]|"[^"]*"|'[^']*')*)>/g), ([,name,raw]) => {
    const attrs = {};
    for (const [,key,dq,sq,bare] of raw.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attrs[key.toLowerCase()] = dq ?? sq ?? bare ?? "";
    }
    return { name:name.toLowerCase(), attrs };
  });
}
export async function readPage(path) {
  const response=await fetch("http://localhost:3000"+path,{redirect:"error",signal:AbortSignal.timeout(4000)});
  return {status:response.status,html:await response.text()};
}
export function region(tags,attribute) {
  const start=tags.findIndex(t=>attribute in t.attrs);
  if(start<0) return [];
  const opening=tags[start].name;
  let depth=1;
  for(let i=start+1;i<tags.length;i++){
    if(tags[i].name===opening) depth++;
    if(tags[i].name==="/"+opening && --depth===0) return tags.slice(start,i);
  }
  return [];
}
