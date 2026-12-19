import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults} from './spec.mjs';import {stl} from './print.mjs';import fs from 'node:fs';
fs.mkdirSync('surfaces6',{recursive:true})
for(let i of JSON.parse(process.argv[2]||'[0,1,2,3,4,5,6,7,8]')){
 let shape=i%3,stand=5+Math.floor(i/3);
 let p={...defaults,shape,...(i===0?{w:350,h:350}:i===2?{diam:80,tall:80}:{}),stand,band:shape===2?5:2,style:3+(i+Math.floor(i/3))%3,grain:Math.floor(i/3)%3,texture:i<3?1:1.35};
 let m=await M();m.setup();console.time('run');
 try{const a=construct(m,p);
 console.log('CASE',i,a.issues)
 for(let q of a.parts.filter(q=>q.zone!=='diffuser')){console.log(q.name,q.mono.t.length/3,q.volume);fs.writeFileSync('surfaces6/'+i+'_'+q.name.replaceAll(' ','_')+'.stl',stl(q))}}catch(e){console.error('FAIL',i,e)}console.timeEnd('run')
}
