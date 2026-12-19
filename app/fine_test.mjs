import {defaults} from './spec.mjs';
import {makeRelief,resolution} from './relief.mjs';
import {stl} from './print.mjs';
import {writeFileSync} from 'node:fs';
for(let shape=0;shape<=2;shape++){
 const p={...defaults,shape,d:200,h:144,w:108,band:shape===2?5:2,pitch:.06};
 const {m,n,step}=resolution(p);
 const w=256,h=256,a=new Uint8Array(w*h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)a[j*w+i]=Math.round(115+60*Math.sin(i*.03)+52*Math.cos(j*.05));
 const q=makeRelief(p,{p:a,w,h});
 console.log('shape',shape,'mono',m,n,step,'triangles',q.mono.t.length/3);
 writeFileSync('fine'+shape+'.stl',stl(q))
}
