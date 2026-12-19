import assert from 'node:assert/strict';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {construct} from '../app/geometry.mjs';
import {defaults,layout} from '../app/spec.mjs';
import {stl} from '../app/print.mjs';
import fs from 'node:fs';
fs.mkdirSync('mount-test',{recursive:true})
for(const mount of [0,1,2])for(const shape of [0,1,2])for(const n of [80,144,350]){
 const p={...defaults,mount,shape,w:n,h:n,d:n,diam:n,tall:n,band:shape===2?5:2,lite:true,auditWire:true,port:n===80?11:n===350?21:13.965};
 p.quantity=layout(p).batteries.length;
 const mod=await M();mod.setup()
 for(const calibration of [false,true]){
  const a=construct(mod,{...p,calibration});
  console.log(mount,shape,n,calibration,a.issues);
  assert.deepEqual(a.issues,[]);
  if(!calibration && mount===0){
   const centers=a.refs.filter(r=>r.name==='M2 reference').map(({v})=>{
    const x=[],y=[];
    for(let k=0;k<v.length;k+=3){x.push(v[k]);y.push(v[k+1])}
    return [(Math.min(...x)+Math.max(...x))/2,(Math.min(...y)+Math.max(...y))/2];
   });
   const {xr,by}=layout(p);
   assert.equal(centers.length,4);
   for(const [x,y] of [[3.18,4.20],[66.57,4.63],[66.56,45.36],[3.51,45.69]])
    assert.ok(centers.some(([u,v])=>Math.hypot(u-(-xr+y),v-(by-35+x))<0.003));
  }
  if(calibration){
   assert.equal(a.parts.length,4)
   fs.writeFileSync('mount-test/'+[mount,shape,n].join('-')+'.stl',stl(a.parts[0]));
  }
 }
}
