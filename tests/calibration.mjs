import assert from 'node:assert/strict';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import {reference,calibrationFile} from '../app/calibration.mjs';
import {orderOriginals,originalsZip} from '../app/originals.mjs';

for(const nozzle of [.2,.4]){
 for(const colour of [false,true]){
  const {part}=reference({nozzle},colour);
  const {v,t}=part.mono;
  const z=new Set(),edges=new Map();
  for(let i=0;i<v.length;i+=3)if(v[i+1]<-2)z.add(Math.round(10*v[i+2]));
  const low=Math.min(...z);
  for(const height of [10,14,18,22,26,30])assert.ok(z.has(low+height));
  for(let i=0;i<t.length;i+=3)for(let k=0;k<3;k++){
   const a=t[i+k],b=t[i+(k+1)%3];assert.notEqual(a,b);
   const id=Math.min(a,b)*v.length+Math.max(a,b);
   edges.set(id,(edges.get(id)||0)+1)
  }
  assert.ok([...edges.values()].every(n=>n===2));
  const file=calibrationFile({nozzle},colour,()=>{}),bytes=new Uint8Array(await file.arrayBuffer());
  if(colour){
   const files=unzipSync(bytes),model=strFromU8(files['3D/3dmodel.model']);
   for(const name of ['White','Cyan','Magenta','Yellow'])assert.ok(model.includes('name="'+name+'"'));
   const cfg=JSON.parse(strFromU8(files['Metadata/project_settings.config']));
   assert.equal(+cfg.printer_variant,nozzle);
   assert.equal(cfg.sparse_infill_density,'100%');
   assert.equal(cfg.layer_height,'0.1')
  }else assert.equal(bytes.length,84+50*t.length/3);
 }
}
const photos=orderOriginals(['Side','Top'].map((role,i)=>({src:'data:image/png;base64,'+btoa('source'+i),role})));
for(const selected of [photos,photos.slice(1)]){
 const zip=unzipSync(new Uint8Array(await (await originalsZip('{}',photos,selected)).arrayBuffer()));
 for(const [i,p] of photos.entries()){
   if(selected.includes(p))assert.equal(strFromU8(zip[p.name]),'source'+i);
   else assert.ok(!zip[p.name])
 }
 assert.deepEqual(JSON.parse(strFromU8(zip['Luma_Design.json'])).originalSlots,photos.map(p=>p.name))
}
console.log('PASS sealed white relief, thickness steps, 4-colour project and separate opt-in originals');
