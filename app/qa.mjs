import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults,layout} from './spec.mjs';import {stl,project} from './print.mjs';import {makeRelief} from './relief.mjs';import {attach} from './scaffold.mjs'
let total=0,bad=0;
for(let shape=0;shape<3;shape++){
 for(let i=0;i<15;i++){
 let mod=await M();mod.setup()
 let p={...defaults,lite:true,shape,w:[106,108,210][i%3],h:[110,144,210][i%3],d:[164,176,210][i%3],diam:[172,184,206][i%3],tall:[100,152,200][i%3],stand:i%5,style:i<6?[0,1,2][i%3]:3+Math.floor((i-6)/3),grain:i%3,band:shape===2?5:2,pin:4,tide:4,fit:i%2?.22:.4,edge:i%2?2.5:3.2,hi:i%2?2.5:3.2};
 p.quantity=layout(p).batteries.length;
 try{const a=construct(mod,p);if(a.issues.length)throw Error(a.issues.join(','));
 for(let q of a.parts){stl(q);for(let z of q.pieces)stl({...q,mono:z})}
 total+=a.checks;console.log('PASS',shape,i,a.checks)
 }catch(e){console.error('FAIL',shape,i,e.message);bad++}
 }
}
console.log('Total',total,bad)

if(bad)process.exitCode=1;
