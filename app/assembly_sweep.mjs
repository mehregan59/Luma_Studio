import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults,layout} from './spec.mjs'
for(let s of [80,350,144])for(let shape=0;shape<3;shape++)for(let stand of JSON.parse(process.argv[2]||'[0,1,2,3,4,5,6,7]')){
 let mod=await M();mod.setup()
 let p={...defaults,shape,w:s,h:s,d:s,tall:s,diam:s,stand,band:shape===2?5:2,tape:s===80?10:8,cut:s===80?50:25,style:1,pin:3,fit:.3,lite:true,auditWire:true}
 let l=layout(p);p.quantity=l.batteries.length;
 const now=Date.now();
 try{let a=construct(mod,p);if(a.issues.length)process.exitCode=1;console.log(s,shape,stand,l.segments.length,l.pairs,Date.now()-now,a.issues.length?'FAIL '+a.issues.join(','):'OK',a.parts.map(p=>Math.round(p.volume)).join(' '))}
 catch(e){process.exitCode=1;console.log('FAIL',s,shape,stand,e.message,e.stack?.slice(0,220))}
}
