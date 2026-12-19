import {makeRelief} from './relief.mjs';
import {project,stl} from './print.mjs';
import {grid} from './pigments.mjs';
import {defaults} from './spec.mjs';
import {writeFileSync} from 'node:fs';
for(let shape of [0,1]){
 const p={...defaults,shape,w:210,h:210,d:210,band:2,lo:1,hi:2.5,edge:2.5,colour:1,nozzle:.2,pitch:.06,vertical:false,brace:false,lazy:true};
 const {m,n}=grid(p),w=m+1,h=n+1,rgb=new Uint8Array(3*w*h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=3*(j*w+i);
  rgb[k]=Math.round(235-145*(j/n));rgb[k+1]=Math.round(40+150*(i/m));rgb[k+2]=Math.round(35+90*(1+Math.cos(i*.006+j*.002)));
  if(i>=m/2-3&&i<m/2+3)rgb[k]=255
 }
 console.log('shape',shape,'colour samples',m,n);
 console.time('relief');const q=makeRelief(p,{rgb,w,h},false,true);console.timeEnd('relief');const {v,t}=q.mono;
 console.log('vertices',v.length/3,'triangles',t.length/3);
 let ymin=Infinity,ymax=-Infinity;const ys=new Set(),xs=new Set();
 for(let i=0;i<v.length;i+=3){ys.add(v[i+1]);xs.add(v[i]);ymin=Math.min(v[i+1],ymin);ymax=Math.max(v[i+1],ymax)}
 console.log('coordinates',xs.size,ys.size,'limits',ymin,ymax);
 if(ys.size<n+1)throw Error('Missing rows');
 writeFileSync('test'+shape+'.stl',stl(q));
 if(shape===0){
  console.time('write');const file=project([q],{...p,separations:true},console.log);
  writeFileSync('largest.3mf',new Uint8Array(await file.arrayBuffer()));console.timeEnd('write')
 }
}
