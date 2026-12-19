import {makeRelief} from './relief.mjs';
import {project} from './print.mjs';
import {defaults} from './spec.mjs';
import {writeFileSync} from 'node:fs';
const w=1200,h=1200,rgb=new Uint8Array(3*w*h),arr=new Uint8Array(w*h);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const k=y*w+x;const a=[[80,80,80],[0,255,255],[255,0,255],[255,255,0],[255,255,255]][Math.floor(x/w*5)];
 const t=y<h/2?.9:.2+1.4*x/w;
 for(let j=0;j<3;j++)rgb[3*k+j]=Math.min(255,a[j]*t);
 arr[k]=rgb[3*k]
}
let p={...defaults,shape:1,d:200,edge:2.5,hi:2.5,lo:1,nozzle:.2,colour:1,band:2,pitch:+process.argv[2]||.22,blend:0,vertical:false,brace:false};
let q=makeRelief(p,{rgb,p:arr,w,h},false,true);
const file=project([q],{...p,separations:true},console.log);
writeFileSync(process.argv[3]||'circle_control.3mf',new Uint8Array(await file.arrayBuffer()))
