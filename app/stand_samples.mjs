import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults,families,layout} from './spec.mjs';import {stl,project} from './print.mjs';import fs from 'node:fs';
fs.mkdirSync('../Stands',{recursive:true})
for(let shape=0;shape<=2;shape++)for(let stand of [5,6,7,0,1,2,3,4]){
 let m=await M();m.setup();const p={...defaults,shape,stand,band:shape===2?5:2,cols:[['#216566','#f3be75'],['#b96441','#fce0a7'],['#333853','#e9b869']][(stand+1)%3].concat(defaults.cols.slice(2))};
 const a=construct(m,p);
 if(a.issues.length)throw Error(a.issues.join(','));
 for(const q of a.parts.filter(q=>q.zone==='foot')){
 const base='../Stands/'+families[shape]+'_'+q.name.replace(' stand','').replace(' base','').replaceAll(' ','_');
 console.log(base);fs.writeFileSync(base+'.stl',stl(q));fs.writeFileSync(base+'.3mf',new Uint8Array(await project([q],p,()=>{}).arrayBuffer()))
 }
 if(process.env.TMP_DIR){
 const chunks=a.parts.filter(q=>q.zone==='foot').flatMap(q=>q.pieces.map(r=>({v:Array.from(r.v),t:Array.from(r.t),c:p.cols[r.idx]})));
 fs.writeFileSync(process.env.TMP_DIR+'/s'+shape+stand+'.json',JSON.stringify(chunks))
 }
}
