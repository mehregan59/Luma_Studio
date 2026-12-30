import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import '../gallery/photo.js';
import {defaults,layout} from '../app/spec.mjs';
import {makeRelief} from '../app/relief.mjs';
import {galleryColourPart} from '../app/gallery-colour.mjs';
import {project} from '../app/print.mjs';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import M from '../app/node_modules/manifold-3d/manifold.js';
const {placement,fit,readEdits}=globalThis.LumaPhoto;
for(const zoom of [.05,.5,1,3])for(const x of [-1,0,1])for(const y of [-1,0,1]){
 const p=placement(600,400,142,186,{zoom,x,y});assert.ok(Math.abs(p.width/p.height-1.5)<1e-12);assert.equal(p.cx,142*(.5+x));assert.equal(p.cy,186*(.5+y));
}
assert.ok(fit({width:600,height:400},142,186)<1);
assert.equal(placement(600,400,142,186,{rotation:90}).scale,Math.max(142/400,186/600));
const edits=readEdits([{zoom:.5,dx:.3,dy:-.4},{zoom:1.5,dx:-.2,dy:.1}]);assert.equal(edits[0].zoom,.5);assert.equal(edits[1].zoom,1.5);assert.equal(edits[0].dx,.3);assert.equal(edits[1].dx,-.2);assert.equal(JSON.parse(JSON.stringify(edits))[0].zoom,.5);assert.throws(()=>readEdits([{zoom:-1}]));
const model=vm.runInNewContext(['route','shape','frames'].map(n=>fs.readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;({start,tone,photoOutline,wrapWidth})');
const pic={w:24,h:16,rgba:new Uint8Array(24*16*4)};for(let j=0;j<16;j++)for(let i=0;i<24;i++)pic.rgba.set(i<12?[230,50,90,255]:[30,170,220,255],4*(i+j*24));
const mod=await M();mod.setup();
function closed(mesh){const edges=new Map();for(let i=0;i<mesh.t.length;i+=3)for(let k=0;k<3;k++){let a=mesh.t[i+k],b=mesh.t[i+(k+1)%3],key=a<b?a+':'+b:b+':'+a;edges.set(key,(edges.get(key)||0)+(a<b?1:-1))}assert.ok([...edges.values()].every(n=>n===0),'material mesh must be watertight with consistent winding')}
for(const i of [0,1,2,3,4,6,7,9,15,16,17]){
 const s={...model.start(i),w:80,h:80,low:1,high:2.5,colour:true,pitch:.42},outline=Array.from(model.photoOutline(s),q=>Array.from(q));
 const {p,q}=galleryColourPart(mod,s,outline,pic);assert.equal(q.orient,[2,9].includes(i)?'up':'z');assert.ok(q.pieces.some(r=>r.idx===1));assert.ok(q.pieces.some(r=>r.idx===2));
 for(const r of q.pieces){assert.ok(r.v.every(Number.isFinite));closed(r)}
 const archive=unzipSync(new Uint8Array(await project([q],p,()=>{}).arrayBuffer()));assert.match(strFromU8(archive['3D/3dmodel.model']),/Cyan/);assert.match(strFromU8(archive['3D/3dmodel.model']),/Magenta/);
 if(i===9)assert.doesNotMatch(strFromU8(archive['Metadata/model_settings.config']),/min_z="1"/);
 console.log('PASS curved gallery colour, closed material meshes and 3MF',i);
}
const p={...defaults,shape:2,diam:80,tall:80,lo:1.5,hi:2.5,colour:1,vertical:true,pitch:.42},rgb=new Uint8Array(24*16*3);for(let i=0;i<24*16;i++)rgb.set(pic.rgba.subarray(i*4,i*4+3),i*3);
const q=makeRelief(p,{w:24,h:16,rgb},false,true);for(const r of q.pieces)closed(r);const d=layout(p),zs=Array.from(q.mono.v).filter((_,i)=>i%3===2);assert.ok(Math.abs(zs.reduce((a,b)=>Math.min(a,b),Infinity)-d.zi)<1e-3&&Math.abs(zs.reduce((a,b)=>Math.max(a,b),-Infinity)-d.zt)<1e-3);
console.log('PASS aspect-preserving movement, zoom-out, crop validation and full-height cylinder colour');
