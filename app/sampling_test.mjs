import {defaults,layout} from './spec.mjs';
import {grid,separate} from './pigments.mjs';
import {makeRelief} from './relief.mjs';
import {detailedWhite} from './detail.mjs';
import assert from 'node:assert/strict';
for(const pitch of [.22,.1,.06]){
 const p={...defaults,colour:1,nozzle:.2,vertical:false,brace:false,pitch,lo:1,edge:2.5,hi:2.5,band:2};
 const {m,n,u,v}=grid(p),w=m+1,h=n+1,rgb=new Uint8Array(3*w*h),{D}=layout(p);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=3*(y*w+x);let L=125+85*Math.cos(x*.004)-19*Math.cos(y*.25);
  if(x===m/2){rgb[i]=rgb[i+1]=rgb[i+2]=255;continue}
  rgb[i]=Math.round(L);rgb[i+1]=Math.round(.85*L);rgb[i+2]=Math.round(.63*L)
 }
 const field=separate(p,{w,h,rgb}),white=detailedWhite(p,field,D,false);
 assert.equal(field.doses.length,m*n*3);assert.equal(field.z.length,w*h);
 let worst=0,ptr=0,retained=0,signal=0;
 for(let j=0;j<=n;j++){
  const pts=white.v;
  assert.ok(Math.abs(pts[ptr+1]-v*(j/n-.5))<.00002);
  let prev=0,last=pts[ptr+2]-D;ptr+=3;
  while(prev<m){
   let x=Math.round((pts[ptr]/u+.5)*m),z=pts[ptr+2]-D;
   assert.ok(x>prev&&x<=m);
   if(x===m/2&&Math.abs(z-1)<.00001)signal++;
   for(let i=prev;i<=x;i++){
    let predicted=last+(z-last)*(i-prev)/(x-prev);
    worst=Math.max(worst,Math.abs(predicted-field.z[j*w+i]))
   }
   prev=x;last=z;ptr+=3;retained++
  }
 }
 assert.ok(worst<(p.compact?.01001:.00601));assert.ok(signal>=n-2);
 console.log('Sampling',pitch,'mm',m,'x',n,'sampled. Peak scanline height error',worst.toFixed(7),'mm. Single-column detail retained on',signal,'of',h,'rows.')
}
assert.throws(()=>makeRelief({...defaults,vertical:true,colour:1},{}),/flat/);
assert.throws(()=>makeRelief({...defaults,shape:2,vertical:false,colour:1},{}),/flat/);
console.log('Colour orientation guards passed.')
