import M from '../app/node_modules/manifold-3d/manifold.js';
import {fittings} from '../app/gallery-kit.mjs';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const {start,withLight,mountInput,fitIssue}=runInNewContext(['route','shape','frames'].map(n=>readFileSync(new URL('../gallery/'+n+'.js', import.meta.url),'utf8')).join('\n')+'\n;({start,withLight,mountInput,fitIssue})');
const mod=await M();mod.setup();
let bad=0;
for(const i of [17,3])for(const pedestal of [0,1,2,3,4,5,6,7,8]){
 const s={...start(i),pedestal},input=mountInput(s,true);
 try{
 const parts=fittings(mod,input);
 const solid=({mono:{v,t}})=>new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:v,triVerts:t}));
 const [seat,left,right,foot]=parts;
 const base=solid(seat),collars=solid(left).add(solid(right));
 const offset=foot?foot.top+5:0;
 const stand=foot?solid(foot).translate([0,0,-offset]):null;
 const fasteners=(foot||seat).screws;
 assert.equal(fasteners.length,4);
 if(foot){
  assert.ok(base.intersect(stand).volume()<.001,'seat and pedestal collide');
  assert.ok(stand.intersect(collars).volume()<.001,'collar and pedestal collide')
 }
 for(const [x,y,z] of fasteners){
  const clearance=mod.Manifold.cylinder(foot?12:8,1.52,1.52,32).translate([x,y,z-offset]);
  const head=mod.Manifold.cylinder(foot?foot.top:1.99,3.15,3.15,32).translate([x,y,z-offset-(foot?foot.top:1.99)]);
  for(const a of [base,stand,collars].filter(Boolean)){
   assert.ok(a.intersect(clearance).volume()<.0001,'blocked screw');
   assert.ok(a.intersect(head).volume()<.0001,'blocked driver')
  }
 }
 console.log('PASS',i,pedestal)
 }catch(e){console.error('FAIL',i,pedestal,e.message);bad++}
}
assert.equal(bad,0)
