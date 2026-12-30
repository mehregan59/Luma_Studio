// Each slicer choice gets its own file: Bambu Studio and OrcaSlicer projects, and a colour set for other slicers.
// Usage: node tests/export-formats.mjs [folder]   (the folder keeps the files, for tests/orca.sh style checks)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import '../gallery/settings.js';
import {galleryColourArchive} from '../app/gallery-colour.mjs';
import {defaults,ledFrameSettings} from '../app/spec.mjs';
import {construct} from '../app/geometry.mjs';
import {project} from '../app/print.mjs';
const out=process.argv[2];if(out)fs.mkdirSync(out,{recursive:true});
const model=vm.runInNewContext(['route','shape','frames'].map(n=>fs.readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;({start,boundaryOf})');
const mod=await M();mod.setup();
const w=24,h=24,rgba=new Uint8Array(w*h*4),colors=[[220,90,115],[40,170,205],[245,215,45]];
for(let j=0;j<h;j++)for(let i=0;i<w;i++)rgba.set([...colors[Math.floor(i/8)],255],4*(i+j*w));
const s={...model.start(11),...globalThis.LumaSettings.colourDefaults,w:80,h:80,colour:true,low:1,high:2.5,pitch:.42};
const outline=Array.from(model.boundaryOf(s,0,64),q=>Array.from(q));
const read=async file=>unzipSync(new Uint8Array(await file.arrayBuffer()));
const p=ledFrameSettings({...defaults,shape:0}),data=construct(mod,p);assert.equal(data.issues.length,0);
for(const [target,app] of [[undefined,'BambuStudio-'],['bambu','BambuStudio-'],['orca','OrcaSlicer-']]){
 globalThis.LumaTarget=target;
 const lamp=await project(data.parts,p,()=>{}),zip=await read(lamp);
 assert.ok(strFromU8(zip['3D/3dmodel.model'].subarray(0,600)).includes('<metadata name="Application">'+app),'lamp project names '+app);
 assert.ok(zip['Metadata/project_settings.config']&&zip['Metadata/model_settings.config']);
 const colour=await galleryColourArchive(mod,s,outline,{w,h,rgba},()=>{}),cz=await read(colour);
 assert.ok(strFromU8(cz['3D/3dmodel.model'].subarray(0,600)).includes('<metadata name="Application">'+app));
 assert.equal(JSON.parse(strFromU8(cz['Metadata/project_settings.config'])).filament_colour.length,4);
 if(out&&target){fs.writeFileSync(out+'/Luma_Halo_'+target+'.3mf',new Uint8Array(await lamp.arrayBuffer()));fs.writeFileSync(out+'/Luma_Heart_CMYW_'+target+'.3mf',new Uint8Array(await colour.arrayBuffer()))}
 console.log('PASS',target||'default','lamp and colour projects are written for',app.slice(0,-1));
}
globalThis.LumaTarget='stl';
const set=await read(await galleryColourArchive(mod,s,outline,{w,h,rgba},()=>{})),names=Object.keys(set).sort();
assert.ok(set['Read_me.txt']&&set['Luma_Colour_Picture.3mf'],names.join());
const stls=names.filter(n=>n.endsWith('.stl'));
for(const ink of ['1_White','2_Cyan','3_Magenta','4_Yellow'])assert.ok(stls.some(n=>n.startsWith(ink)),ink+' STL missing: '+stls);
const inner=unzipSync(set['Luma_Colour_Picture.3mf']),xmlText=strFromU8(inner['3D/3dmodel.model']);
assert.deepEqual(Object.keys(inner).sort(),['3D/3dmodel.model','[Content_Types].xml','_rels/.rels'],'standard 3MF holds no slicer settings');
assert.ok(!xmlText.includes('BambuStudio')&&!xmlText.includes('OrcaSlicer'));
for(const ink of ['White','Cyan','Magenta','Yellow'])assert.ok(xmlText.includes('<base name="'+ink+'"'),ink);
// Every STL is complete and its triangles equal those of the matching 3MF object, in the same position.
let total=0,box=[Infinity,-Infinity];
for(const n of stls){
 const a=set[n],v=new DataView(a.buffer,a.byteOffset,a.byteLength),count=v.getUint32(80,true);
 assert.equal(a.length,84+50*count,n);assert.ok(count>0,n);total+=count;
 for(let i=0;i<count;i++)for(let k=0;k<3;k++){const x=v.getFloat32(84+50*i+12+12*k,true);assert.ok(Number.isFinite(x));box=[Math.min(box[0],x),Math.max(box[1],x)]}
}
assert.equal(total,(xmlText.match(/<triangle /g)||[]).length,'STL parts and standard 3MF hold the same triangles');
assert.ok(box[0]>=-40.01&&box[1]<=40.01&&box[1]-box[0]>60,'parts share the design position: '+box);
if(out){for(const n of names)fs.writeFileSync(out+'/'+n,set[n])}
console.log('PASS colour set for other slicers:',names.join(', '),'·',total,'triangles');

// Lamps and Photo art: finished STL parts become one ready project for Bambu Studio or OrcaSlicer.
{
 const {meshFromSTL,partsProject}=await import('../app/print.mjs');
 const cube=()=>{ // 12-triangle unit cube as binary STL
  const c=[[0,0,0],[10,0,0],[10,10,0],[0,10,0],[0,0,10],[10,0,10],[10,10,10],[0,10,10]],f=[[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]];
  const b=new ArrayBuffer(84+50*12),d=new DataView(b);d.setUint32(80,12,true);
  f.forEach((t,i)=>t.forEach((j,k)=>c[j].forEach((x,m)=>d.setFloat32(84+50*i+12+k*12+m*4,x,true))));return b
 };
 const m=meshFromSTL(cube());
 if(m.v.length!==24||m.t.length!==36)throw Error('STL welding: expected 8 vertices and 12 triangles');
 for(const [target,tag] of [['bambu','BambuStudio-'],['orca','OrcaSlicer-']]){
  globalThis.LumaTarget=target;
  const file=partsProject([{name:'Picture',zone:'picture',data:cube()},{name:'Stand',zone:'part',data:cube()}],'Heart',()=>{});
  const zip=unzipSync(new Uint8Array(await file.arrayBuffer())),model=strFromU8(zip['3D/3dmodel.model']),cfg=strFromU8(zip['Metadata/model_settings.config']);
  if(!model.includes('<metadata name="Application">'+tag))throw Error(target+': wrong application tag');
  if(!model.includes('Luma Heart'))throw Error('project title missing');
  if((model.match(/<triangle /g)||[]).length!==24)throw Error('both parts must be in the project');
  if((cfg.match(/<plate>/g)||[]).length!==2)throw Error('one plate per part');
  if(!cfg.includes('sparse_infill_density')||!zip['Metadata/project_settings.config'])throw Error('picture print settings missing');
 }
 let failed=false;try{meshFromSTL(new ArrayBuffer(84))}catch{failed=true}
 if(!failed)throw Error('an empty part must be rejected');
 delete globalThis.LumaTarget;
 console.log('PASS Lamps and Photo art parts become Bambu Studio and OrcaSlicer projects');
}
