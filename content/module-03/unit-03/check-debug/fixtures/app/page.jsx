const rows=Array.from({length:40},(_,i)=>({name:"Pupil "+(i+1),room:i%2===0?"basic-3":"basic-4"}));
export default async function List({searchParams}){
  const params=await searchParams;
  const filtered=rows.filter(r=>(!params.class || r.room===params.class) && r.name.toLowerCase().includes((params.q??"").toLowerCase()));
  const pages=Math.max(1,Math.ceil(filtered.length/10));
  const page=Number(params.page??1);
  const visible=filtered.slice((page-1)*10,page*10);
  const next="?page="+(page+1);
  return <main><h1>Pupils</h1><p>First: {visible[0].name}</p><p>Page {page} of {pages}</p><ul>{visible.map(r=><li key={r.name}>{r.name} · {r.room}</li>)}</ul>{page<pages && <a style={{display:"inline-flex",minHeight:44}} href={next}>Next</a>}</main>;
}
