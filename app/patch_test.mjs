import assert from 'node:assert/strict';
import {defaults} from './spec.mjs';
import {grid,patchSize,separate} from './pigments.mjs';
import {resolution} from './relief.mjs';
const pitches=[.06,.08,.10,.12,.15,.2,.22,.30,.40,.42];
let tests=0;
for(const shape of [0,1])for(const nozzle of [.2,.4])for(const pitch of pitches){
 const p={...defaults,shape,nozzle,pitch,d:176,edge:2.5,hi:2.5,colour:1,vertical:false,brace:false};
 const g=grid(p),[dx,dy]=patchSize(p,g);
 assert(dx*g.u/g.m>=1.4*nozzle-1e-6&&dy*g.v/g.n>=1.4*nozzle-1e-6);
 assert(g.u/g.m>=pitch-1e-6&&g.v/g.n>=pitch-1e-6);
 assert.equal(grid({...p,pitch:.05}).m,grid({...p,pitch:.06}).m);
 assert.equal(resolution({...p,pitch:.05,colour:0}).m,resolution({...p,pitch:.06,colour:0}).m);
 tests++
}
console.log('PASS',tests,'pitch, geometry and nozzle combinations. Minimum patch checks and fine sampling guards.');
for(const shape of [0,1])for(const nozzle of [.2,.4]){
 const p={...defaults,shape,nozzle,pitch:.06,d:164,edge:2.5,hi:2.5,colour:1,vertical:false,brace:false};
 const w=129,h=113,rgb=Uint8Array.from({length:3*w*h},(_,i)=>(i*125+53)%256);
 const g=separate(p,{w,h,rgb}),{m,n,doses:a}=g,[dx,dy]=patchSize(p,g);
 for(let y=0;y<n;y++)for(let x=0;x<m;x++){
  const i=3*(y*m+x);
  if(a[i]+a[i+1]+a[i+2]>7)throw Error('Excess pigment depth');
  for(const prev of [x&&x%dx?i-3:i,y&&y%dy?i-3*m:i]){
   if(a[prev]!==a[i]||a[prev+1]!==a[i+1]||a[prev+2]!==a[i+2])throw Error('Split patch')
  }
 }
 console.log('PASS',shape?'Orbit':'Halo',nozzle,'mm nozzle with 0.06 mm sampling, colour patch',dx,'x',dy,'samples.')
}
