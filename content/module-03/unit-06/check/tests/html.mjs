export const strip=html=>html.replace(/<!--[^]*?-->/g,"").replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
export const rows=table=>[...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m=>[...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(c=>strip(c[1])));
export async function html(path){const r=await fetch("http://localhost:3000"+path,{redirect:"error"});if(!r.ok)throw Error("HTTP "+r.status);return (await r.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");}
