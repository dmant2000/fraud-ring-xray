// Fails if any node, edge or event lacks a source, or if any quote is not verbatim in the saved source text.
import fs from 'node:fs';
const dir=new URL('./data/',import.meta.url), C=JSON.parse(fs.readFileSync(new URL('case.json',dir),'utf8'));
const norm=t=>t.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').toLowerCase();
const raw={}, err=[]; let n=0;
for(const[k,d]of Object.entries(C.docs)) raw[k]=fs.readFileSync(new URL('sources/'+d.text,dir),'utf8');
const ids=new Set(C.nodes.map(x=>x.id)), eids=new Set(C.edges.map(x=>x.id));
const TY={nodes:['person','shell','government','bank','country'],edges:['money','bribe','contract','structure']};
if(ids.size<C.nodes.length||eids.size<C.edges.length) err.push('duplicate id');
for(const kind of ['nodes','edges','timeline']) for(const x of C[kind]){
  const w=`${kind}:${x.id??x.step}`;
  if(TY[kind]&&!TY[kind].includes(x.type)) err.push(`${w} bad type`);
  if(!x.sources?.length) err.push(`${w} has no source`);
  for(const s of x.sources??[]){ n++;
    if(!raw[s.doc]){err.push(`${w} unknown doc ${s.doc}`);continue}
    if(!s.loc||!s.quote){err.push(`${w} source needs loc and quote`);continue}
    // For releases, check the cited paragraph itself; otherwise the whole document.
    const m=/^¶(\d+)$/.exec(s.loc), hay=m?raw[s.doc].split(/\n\n/).find(p=>p.startsWith(`[P${m[1]}]`))??'':raw[s.doc];
    if(!norm(hay).includes(norm(s.quote))) err.push(`${w} quote not found at ${s.doc} ${s.loc}: "${s.quote}"`);
  }
}
for(const e of C.edges){ if(!ids.has(e.from)||!ids.has(e.to)) err.push(`edge ${e.id} endpoint`); if(!e.amount||!e.dates) err.push(`edge ${e.id} needs amount and dates`)}
for(const t of C.timeline){ for(const i of [...t.nodes,...t.focus??[]]) if(!ids.has(i)) err.push(`step ${t.step} node ${i}`); for(const i of t.edges) if(!eids.has(i)) err.push(`step ${t.step} edge ${i}`)}
for(const i of ids) if(!C.timeline.some(t=>t.nodes.includes(i))) err.push(`node ${i} never revealed`);
for(const i of eids) if(!C.timeline.some(t=>t.edges.includes(i))) err.push(`edge ${i} never revealed`);
if(err.length){console.error(err.join('\n'));process.exit(1)}
const T=C.meta.hookDur+C.meta.endDur+C.timeline.reduce((a,t)=>a+t.dur,0);
console.log(`OK: ${ids.size} nodes, ${eids.size} edges, ${C.timeline.length} events, ${n} quotes verified, runtime ${T.toFixed(1)}s`);
