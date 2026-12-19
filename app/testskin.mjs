import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults} from './spec.mjs';import {stl} from './print.mjs';import fs from 'node:fs';
fs.mkdirSync('skins',{recursive:true})
for(let i of JSON.parse(process.argv[2]||'[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]')){
 let shape=i%3,stand=(Math.floor(i/3)+[0,2,4][shape])%5;
 let p={...defaults,shape,stand,band:shape===2?5:2,style:3+(i+Math.floor(i/3))%3,grain:Math.floor(i/3)%3,texture:i<3?1:1.35};
 let m=await M();m.setup();console.time('run');
 try{const a=construct(m,p);
 if(a.issues.length)process.exitCode=1;console.log('CASE',i,a.issues)
 for(let q of a.parts.filter(q=>q.zone!=='diffuser')){console.log(q.name,q.mono.t.length/3,q.volume);fs.writeFileSync('skins/'+i+'_'+q.name.replaceAll(' ','_')+'.stl',stl(q))}}catch(e){process.exitCode=1;console.error('FAIL',i,e)}console.timeEnd('run')
}
