import fs from 'node:fs';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync(new URL('./architecture.json',import.meta.url),'utf8'));
const s=fs.readFileSync(new URL('./main.js',import.meta.url),'utf8');
// Exercise the exact pure geometry routines in the delivered file (trusted local project source).
const source=s.slice(s.indexOf('function handles('),s.indexOf('function initial('))+s.slice(s.indexOf('const dirs='),s.indexOf('function SmartEdge'));
const {handles,geometry,boxOf,overlaps,intersects,expand,shared}=new Function(source+'\nreturn {handles,geometry,boxOf,overlaps,intersects,expand,shared};')();
const reports=[];
for(const [k,g] of Object.entries(D.graphs)){
 const ns=g.nodes.map(n=>({id:n.id,position:{x:n.x,y:n.y},style:{width:n.w,height:n.h},data:{section:n.section}}));
 assert.equal(new Set(ns.map(n=>n.id)).size,ns.length,'IDs duplicados '+k);
 const lookup=Object.fromEntries(ns.map(n=>[n.id,n]));
 assert.equal(new Set(g.edges.map(e=>e.id)).size,g.edges.length,'Conexiones duplicadas '+k);
 const es=g.edges.map(e=>{assert(lookup[e.from]&&lookup[e.to],'Conexión sin extremo '+e.id);const [sp,tp]=handles(lookup[e.from],lookup[e.to]);return {id:e.id,source:e.from,target:e.to,label:e.label,sourceHandle:e.sourceHandle||sp,targetHandle:e.targetHandle||tp};});
 const geo=geometry(ns,es,D.views[k].sections||[]);
 assert.equal(geo.issues.length,0,k+': '+JSON.stringify(geo.issues));
 for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++)assert(!overlaps(boxOf(ns[i]),boxOf(ns[j])),k+': tarjetas superpuestas');
 for(let i=0;i<es.length;i++){
  const e=es[i],r=geo.paths[e.id];assert(r&&r.points.length>=2,'Ruta ausente '+e.id);
  for(const z of r.segments)assert(z.p[0]===z.q[0]||z.p[1]===z.q[1],'Ruta no ortogonal '+e.id);
  for(const n of ns.filter(n=>n.id!==e.source&&n.id!==e.target))assert(!r.segments.some(z=>intersects(z.p,z.q,boxOf(n))),e.id+' cruza '+n.id);
  if(e.label){assert(r.label,'Etiqueta ausente '+e.id);for(const n of ns)assert(!overlaps(r.label.rect,boxOf(n)),e.id+' invade tarjeta '+n.id);for(const head of geo.groups)assert(!overlaps(r.label.rect,head.head),e.id+' invade título de grupo');for(const x of es.filter(o=>o.id!==e.id))assert(!geo.paths[x.id].segments.some(z=>intersects(z.p,z.q,expand(r.label.rect,4))),e.id+' cruza '+x.id);}
  for(let j=i+1;j<es.length;j++){
   const q=geo.paths[es[j].id];if(r.label&&q.label)assert(!overlaps(r.label.rect,q.label.rect),'Etiquetas superpuestas');
   for(const a of r.segments)for(const b of q.segments){const reverse=(a.q[0]-a.p[0])*(b.q[0]-b.p[0])+(a.q[1]-a.p[1])*(b.q[1]-b.p[1])<0;if(reverse)assert.equal(shared(a,b),0,'Tramos opuestos '+e.id+' / '+es[j].id);}
  }
 }
 reports.push({vista:k,nodos:ns.length,conexiones:es.length,etiquetas:es.filter(e=>e.label).length,grupos:geo.groups.length,pasos:(D.views[k].walkthrough||[]).length,resultado:'OK (geometría inicial)'});
}
console.table(reports);
console.log('Validación geométrica completada. No sustituye las pruebas en el navegador.');
