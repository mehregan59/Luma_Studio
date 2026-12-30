import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import '../gallery/settings.js';
import {completePatchInside} from '../app/pigments.mjs';
import {galleryColourPart,galleryColourArchive,galleryColourSample,galleryColourParams} from '../app/gallery-colour.mjs';
const {adjustedRgb,supportsColour,readColour,colourDefaults}=globalThis.LumaSettings;
const notched=[[-2,-2],[2,-2],[2,2],[.2,2],[0,0],[-.2,2],[-2,2]];
assert.equal(completePatchInside(notched,-1,.5,1,1.5),false,'four inside corners cannot bridge a concave notch');
assert.equal(completePatchInside(notched,-1,-1,1,-.5),true,'complete interior patches are retained');
assert.equal(completePatchInside(notched,-1.5,.5,-.5,1.5),true,'patches beside the notch are retained');

const model=vm.runInNewContext(['route','shape','frames'].map(n=>fs.readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;({start,tilePoint,boundaryOf})');
assert.deepEqual(adjustedRgb([32,128,224],1),[32,128,224]);
assert.deepEqual(adjustedRgb([32,128,224],1.5),[0,128,255]);
for(let i=0;i<18;i++){assert.equal(supportsColour({i}),true);assert.equal(globalThis.LumaSettings.flatColour({i}),i===5||i>=8&&i<=14&&i!==9);}
const old={...model.start(8)},restored={...old};readColour(old,restored);assert.equal(restored.colour,false);assert.equal(restored.look,0);
for(const i of [5,8,10,11,12,13,14]){
 const a={...model.start(i),...colourDefaults,colour:true,look:2,ink:1.25,cyan:1.1,strongDots:true},b={...model.start(i)};
 readColour(JSON.parse(JSON.stringify(a)),b);for(const k of ['colour','look','ink','cyan','strongDots'])assert.equal(a[k],b[k]);
}
for(const i of [0,9,15])assert.equal(galleryColourParams({...model.start(i),...colourDefaults}).colour,1);
assert.throws(()=>readColour({...old,look:3},restored));assert.throws(()=>readColour({...old,nozzle:.3},restored));
assert.notDeepEqual(galleryColourSample({...colourDefaults,look:0},230,90,120,1),galleryColourSample({...colourDefaults,look:2},230,90,120,1));
console.log('PASS flat color eligibility, old/new saved settings, invalid setting rejection and shared profile preview');
const mod=await M();mod.setup();
const w=24,h=24,rgba=new Uint8Array(w*h*4),colors=[[220,90,115],[40,170,205],[245,215,45]];
for(let j=0;j<h;j++)for(let i=0;i<w;i++)rgba.set([...colors[Math.floor(i/8)],255],4*(i+j*w));
for(const i of [5,8,10,11,12,13,14]){
 const s={...model.start(i),...colourDefaults,w:80,h:80,colour:true,low:1,high:2.5,pitch:.42};
 const outline=i===5?Array.from({length:128},(_,j)=>[(j/127-.5)*80,-40]).concat(Array.from({length:128},(_,j)=>{const u=1-j/127;return [(u-.5)*80,40-40*(1-Math.sqrt(Math.max(0,1-(2*u-1)**2)))]})):Array.from(model.boundaryOf(s,0,64),q=>Array.from(q));
 const {p,q}=galleryColourPart(mod,s,outline,{w,h,rgba});
 assert.equal(p.vertical,false);assert.equal(p.separations,true);assert.equal(p.lo,1);assert.equal(p.hi,2.5);
 assert.ok(q.pieces.some(r=>r.idx===0));assert.ok(q.pieces.some(r=>r.idx===1));assert.ok(q.pieces.some(r=>r.idx===2));assert.ok(q.pieces.some(r=>r.idx===3));
 for(const r of q.pieces){assert.ok(r.t.length>0);assert.ok(r.v.every(Number.isFinite));let min=Infinity,max=-Infinity;for(let j=0;j<r.v.length;j+=3){min=Math.min(min,r.v[j]);max=Math.max(max,r.v[j])}assert.ok(min>=-40.001&&max<=40.001)}
 if(i===8){const file=galleryColourArchive(mod,s,outline,{w,h,rgba},()=>{});const zip=unzipSync(new Uint8Array(await file.arrayBuffer()));assert.ok(zip['3D/3dmodel.model']);const cfg=JSON.parse(strFromU8(zip['Metadata/project_settings.config']));assert.equal(cfg.filament_colour.length,4);assert.equal(cfg.layer_height,'0.1');assert.match(strFromU8(zip['3D/3dmodel.model']),/Cyan/)}
 console.log('PASS CMY and white printable parts preserve outline for gallery design',i);
}

// Regression: a complete pigment rectangle must not bridge Heart's concave notch.
{
 const s={...model.start(11),...colourDefaults,colour:true,strongDots:true,nozzle:.4,pitch:.42};
 const outline=Array.from(model.boundaryOf(s,0,64),q=>Array.from(q));
 const {p,q}=galleryColourPart(mod,s,outline,{w,h,rgba});
 const clip=new mod.CrossSection([outline],'EvenOdd').extrude(100).translate([0,0,-20]);
 let checked=0;
 for(const r of q.pieces.filter(r=>r.idx!==0)){
  const pigment=new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:r.v,triVerts:r.t}));
  const outside=pigment.subtract(clip);
  assert.ok(outside.volume()<1e-6,`Heart pigment slot ${r.idx} crosses its notch: ${outside.volume()} mm³`);
  outside.delete();pigment.delete();checked++;
 }
 clip.delete();assert.equal(checked,3);
 console.log('PASS default Heart 0.42 mm spacing / 0.4 mm nozzle / wider patches stay completely inside the silhouette');
}
