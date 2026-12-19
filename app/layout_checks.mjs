import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults,layout} from './spec.mjs';import {stl} from './print.mjs';import fs from 'node:fs';
fs.mkdirSync("qa6",{recursive:true});
let trials=[[0,80,350],[0,350,80],[0,106,110],[0,132.5,124.4],[0,86,103],[0,99.9,100],[0,82,135],[0,110,110],[1,84,84],[1,92,92],[1,163.7,163.7],[1,164,164],[1,236,236],[1,241,241],[2,80,350],[2,350,80],[2,171.9,345],[2,172,80],[2,144,191],[2,189,155],[0,80,80],[1,80,80],[2,80,80]];
for(let i=0;i<trials.length;i++){
 let [shape,w,h]=trials[i],mod=await M();mod.setup()
 let p={...defaults,shape,w,h,d:w,tall:h,diam:w,stand:i%3+5,band:shape===2?5:2,tape:i%2?10:8,cut:[16.67,33.33,37.5,12.5,41.25][i%5],style:1,pin:4,fit:i%2?.4:.22,ledH:i%2?2.5:1,gap:6,edge:i%2?3.8:1.15,lite:true,auditWire:true}
 let l=layout(p);p.quantity=l.batteries.length;
 try{let a=construct(mod,p);if(a.issues.length)process.exitCode=1;console.log(i,shape,w,h,l.batteries.length,l.segments.length,l.pairs,a.issues.length?'FAIL '+a.issues.join(','):'OK');
 for(let q of a.parts){let out=stl(q);fs.writeFileSync('qa6/'+i+'_'+q.zone+'.stl',out)}
 }catch(e){process.exitCode=1;console.log('FAIL',i,shape,w,h,e.message,e.stack?.slice(0,200))}
}
