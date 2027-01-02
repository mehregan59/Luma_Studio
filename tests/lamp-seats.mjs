import assert from 'node:assert/strict';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import {construct} from '../app/geometry.mjs';
import {makeRelief,topRelief} from '../app/relief.mjs';
import {defaults,ledFrameSettings,layout} from '../app/spec.mjs';
import {project,stl} from '../app/print.mjs';

const img={w:12,h:12,p:Uint8Array.from({length:144},(_,i)=>13*i%256)};
for(const [shape,kit,diam,globeBase] of [[2,0,120],[2,1,120],[3,0,184,55],[3,0,120,35],[3,1,100,35],[3,2,160,50],[3,0,220,80]]){
 const mod=await M();mod.setup();
 const p=ledFrameSettings({...defaults,shape,diam,tall:100,globeBase,kit,lunaTop:1,pitch:.7,band:5});
 const d=layout(p);
 assert.equal(d.cutError,'');
 const {parts,issues}=construct(mod,p);
 assert.deepEqual(issues,[]);
 const photo=makeRelief(p,img);
 parts.push(photo);
 if(d.globe){
  assert.equal(p.frame,false);
  assert.ok(!parts.some(r=>r.zone==='rim'));
 }else{
  assert.ok(parts.some(r=>r.name==='Photo top ring'));
  parts.push(topRelief(p,img));
 }
 for(const q of parts){
  assert.ok(stl(q).byteLength>84);
  const solid=new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:q.mono.v,triVerts:q.mono.t}));
  assert.equal(solid.status(),'NoError');
  assert.ok(solid.volume()>0);
  solid.delete()
 }
 if(kit===0&&diam!==220){
  const files=unzipSync(new Uint8Array(await project(parts,p,()=>{}).arrayBuffer()));
  const xml=strFromU8(files['Metadata/model_settings.config']);
  assert.equal(xml.includes('Top photo'),!d.globe);
  assert.equal(xml.includes('tree(auto)'),d.globe);
  assert.equal((xml.match(/<plate>/g)||[]).length,parts.length);
 }
 console.log('PASS',d.globe?'Globe':'Luna',diam,d.route.name,parts.length,'parts')
}
