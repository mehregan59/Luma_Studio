import assert from 'node:assert/strict';
import '../gallery/photo.js';
const P=globalThis.LumaPhoto;
for(let n=1;n<=4;n++)assert.equal(P.checkCount(n),n);
assert.throws(()=>P.checkCount(5),/four photos/);
assert.throws(()=>P.checkCount(0),/four photos/);
assert.throws(()=>P.readEdits(Array(5).fill({})),/Invalid photo crops/);
for(let n=1;n<=4;n++)for(let layout=0;layout<3;layout++){
 const slots=P.slots(n,layout);
 assert.equal(slots.length,n);
 assert.ok(Math.abs(slots.reduce((a,q)=>a+q.w*q.h,0)-1)<1e-12);
 slots.forEach((q,i)=>assert.equal(P.slotAt(n,layout,q.x+q.w/2,q.y+q.h/2),i));
}
assert.deepEqual(P.slots(4,2),[{x:0,y:0,w:.5,h:.5},{x:.5,y:0,w:.5,h:.5},{x:0,y:.5,w:.5,h:.5},{x:.5,y:.5,w:.5,h:.5}]);
assert.deepEqual(P.slots(2,1),[{x:0,y:0,w:1,h:.5},{x:0,y:.5,w:1,h:.5}]);
const calls=[],ctx=new Proxy({},{get:(_,k)=>(...args)=>calls.push([k,...args])});
const images=Array.from({length:4},(_,i)=>({id:i,width:600,height:400}));
const edits=images.map((_,i)=>({zoom:(i+1)/2,dx:i/10,dy:-i/10,rotation:i*90}));
P.compose(ctx,images,edits,200,400,2);
assert.deepEqual(calls.filter(q=>q[0]==='rect').map(q=>q.slice(1)),[[0,0,100,200],[100,0,100,200],[0,200,100,200],[100,200,100,200]]);
assert.deepEqual(calls.filter(q=>q[0]==='drawImage').map(q=>q[1].id),[0,1,2,3]);
assert.deepEqual(calls.filter(q=>q[0]==='rotate').map(q=>q[1]),[0,Math.PI/2,Math.PI,Math.PI*1.5]);
assert.equal(P.readLayout(9),0);
assert.equal(P.slotAt(4,2,1,1),3);
console.log('PASS four-photo limit, three full-surface layouts, distinct sources and independent crop transforms');
