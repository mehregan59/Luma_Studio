// Exercise actual solids and archives. No photo, browser or device needed.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {layout,defaults} from '../app/spec.mjs';
import {construct} from '../app/geometry.mjs';
import {project,stl} from '../app/print.mjs';
import {artArchive,sampleArchive} from '../app/artback.mjs';
import {estimate,readSettings} from '../app/quotes.mjs';
const gallery=vm.runInNewContext(['route','shape','frames'].map(n=>readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+
 '\n;({start,withLight,routeFor,pairedInput,carrierOutline})');
const rates=readSettings(JSON.parse(readFileSync(new URL('../docs/settings.json',import.meta.url))));
const mod=await M();mod.setup();
function solid(bytes){
 const f=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),edges=new Map();
 assert.equal(84+50*f.getUint32(80,true),bytes.length);
 for(let i=84;i<bytes.length;i+=50){
  const v=[0,1,2].map(j=>[0,4,8].map(k=>f.getFloat32(i+12+12*j+k,true)));
  assert.ok(v.flat().every(Number.isFinite));
  for(let j=0;j<3;j++){
   const a=v[j].join(','),b=v[(j+1)%3].join(',');assert.notEqual(a,b);
   const id=a<b?a+'/'+b:b+'/'+a;
   const val=edges.get(id)||[0,0];val[0]++;val[1]+=a<b?1:-1;edges.set(id,val)
  }
 }
 for(const [id,[count,w]] of edges)assert.ok(count===2&&w===0,'Open or repeated edge '+id)
}
function inspect(q,p){
 assert.ok(!q.error,q.error);
 assert.ok(q.total<=p.length&&q.total>0);
 assert.equal(q.joins.length,q.runs.length-1);
 assert.ok(Math.abs(q.lead.at(-1)[0])<.001);
 const mm=q.runs.reduce((a,r)=>{
  assert.ok(Math.abs(r.mm/p.cut-Math.round(r.mm/p.cut))<.00001);
  const length=r.points.slice(1).reduce((a,v,i)=>a+Math.hypot(v[0]-r.points[i][0],v[1]-r.points[i][1]),0);
  assert.ok(Math.abs(length-r.mm)<.3);
  return a+r.mm
 },0);
 assert.ok(Math.abs(q.total-mm)<.0001);
 if(q.style===3)assert.ok(q.pitch>=2*p.bend-.01);
 if(!p.mounts)assert.equal(q.clips.length,0);
 assert.doesNotMatch(Wind.diagram(q,p.flatW||p.tape),/NaN|undefined|Infinity/)
}
let count=0;
// The last 25 mm mark on this Heart used to land inside its final U-turn.
const heart=gallery.withLight({...gallery.start(11),tape:5,routing:3,spacing:42,turnCount:3},0);
const route=gallery.routeFor(heart);inspect(route,heart);
assert.equal(route.turns,3);assert.equal(route.total,325);
assert.ok(Math.hypot(...route.points.at(-1).slice(0,2).map((x,i)=>x-route.points.at(-2)[i]))>3.99);
const cozy={...Wind.stripPreset(defaults,'cozy',true),...Wind.stripPreset(defaults,'dense',true)};
assert.equal(Wind.stripPreset(defaults,'cozy',true).bend,undefined);
assert.equal(layout({...defaults,...cozy,bend:20}).route.pitch,40);
assert.ok(layout({...defaults,...cozy,turnCount:10}).cutError);
for(const mounts of [0,1,2,3]){
 const p={...defaults,...cozy,mounts};
 const q=layout(p).route;inspect(q,p);
 assert.equal(q.pitch,20);assert.ok(q.turns>=5);assert.equal(q.runs.length,1);
 for(const axis of [1,2]){
  const exact=layout({...p,turnCount:4,axis}).route;
  inspect(exact,p);assert.equal(exact.pitch,20);assert.equal(exact.turns,4)
 }
 const {parts,issues}=construct(mod,{...p,lite:true});assert.deepEqual(issues,[]);
 for(const part of parts.filter(r=>['rear','locks'].includes(r.zone)))solid(stl(part));
 console.log('PASS',mounts,q.turns,q.pitch)
}
for(const i of [8,10,11,13]){
 const s=gallery.withLight({...gallery.start(i),...Wind.stripPreset({},'cozy'),...Wind.stripPreset({},'dense')},0);
 const q=gallery.routeFor(s);inspect(q,s);assert.equal(q.pitch,20);
 const files=unzipSync(artArchive(mod,gallery.pairedInput(s)));
 solid(files['Rear_plate.stl']);console.log('PASS',i,q.turns,q.pitch)
}
for(const routing of [0,1,2,3,4])for(const axis of [1,2])for(const mounts of [0,1,2,3]){
 const p={...defaults,routing,axis,mounts,shape:routing===1?1:0,join:axis-1,wireHold:mounts%3,matchBase:false,cut:16.67};
 const d=layout(p),q=d.route;inspect(q,p);
 if(routing===4&&rates){
  const price=estimate({...rates,wireLinkAtCost:.35,connectorAtCost:.7},p,d);
  assert.equal(price.items.find(i=>i.label.endsWith('wire link')).value,q.joins.length*35);
  if(p.join)assert.equal(price.items.find(i=>i.label.endsWith('connector end')).value,q.joins.length*140)
 }
 if(axis===2&&routing<3)continue;
 const {parts,issues}=construct(mod,{...p,lite:true});assert.deepEqual(issues,[]);
 for(const part of parts.filter(r=>['rear','locks','foot'].includes(r.zone)))solid(stl(part));
 assert.equal(parts.some(r=>r.zone==='locks'),mounts===2||routing===4&&p.wireHold===2);
 if(routing===4){
  const zip=unzipSync(new Uint8Array(await project(parts,p,()=>{}).arrayBuffer()));
  assert.match(strFromU8(zip['Metadata/model_settings.config']),/Minimal stand/);
  assert.ok(JSON.parse(strFromU8(zip['Metadata/project_settings.config'])).filament_colour.includes('#F7F6F2'))
 }
 count++
}
for(const shape of [0,1,2])for(const turnCount of [2,3])for(const routing of [1,3]){
 const p={...defaults,shape,turnCount,routing,w:250,h:250,d:250,tall:250,length:5000,flatH:1.5,flatW:8};
 const d=layout(p);assert.equal(d.cutError,'');assert.equal(d.route.turns,turnCount);
 const {parts,issues}=construct(mod,{...p,lite:true});assert.deepEqual(issues,[]);
 for(const part of parts.filter(r=>['rear','locks','foot'].includes(r.zone)))solid(stl(part));
 count++
}
assert.ok(layout({...defaults,routing:3,bend:90}).cutError);
assert.ok(layout({...defaults,routing:4,length:50,cut:90}).cutError);
for(const i of [2,5,8,9,10,11,12,13,14]){
 const s=gallery.withLight({...gallery.start(i),routing:4,mounts:2,wireHold:2,join:1,w:190,h:205,spacing:34},0);
 const route=gallery.routeFor(s);inspect(route,s);
 const body={s,small:true,outline:gallery.carrierOutline(s),route};
 for(const bytes of [sampleArchive(mod,body),sampleArchive(mod,{...body,small:false}),...(i>=8?[artArchive(mod,gallery.pairedInput(s))]:[])]){
  const zip=unzipSync(bytes);assert.ok(zip['Lock_caps.stl']);
  for(const name in zip)if(name.endsWith('.stl'))solid(zip[name]);
  count++
 }
}
console.log('PASS',count,'LED layouts and printable kits, cut lengths, hardware prices and closed parts');
