// Shapes added in January 2027: eight lamps, seven Photo art outlines and the Simple DIY Globe.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import '../gallery/photo.js';
import {defaults,layout,families,bedInfo} from '../app/spec.mjs';
import {makeRelief,topRelief} from '../app/relief.mjs';
import {galleryColourPart} from '../app/gallery-colour.mjs';
import M from '../app/node_modules/manifold-3d/manifold.js';
const model=vm.runInNewContext(['settings','route','shape','frames'].map(n=>fs.readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;({start,gallery,isArt,bedside,allowed,fitIssue,choiceIssue,testSTL,tilePoint,dimensions,photoOutline,photoWindow,boundaryOf,analyse,standMesh,framePartSTL,artSize})',{structuredClone});
const {start,gallery,isArt,bedside,fitIssue,testSTL,tilePoint,dimensions}=model;
const pic={w:24,h:16,rgba:new Uint8Array(24*16*4)};for(let j=0;j<16;j++)for(let i=0;i<24;i++)pic.rgba.set(i<12?[230,50,90,255]:[30,170,220,255],4*(i+j*24));
function closedSTL(buf,label){
 const dv=new DataView(buf),n=dv.getUint32(80,true),edges=new Map(),key=(i,k)=>{const o=84+50*i+12+12*k;return [0,4,8].map(d=>dv.getFloat32(o+d,true).toFixed(3)).join(',')};
 for(let i=0;i<n;i++)for(let k=0;k<3;k++){const a=key(i,k),b=key(i,(k+1)%3),e=a<b?a+'|'+b:b+'|'+a;edges.set(e,(edges.get(e)||0)+(a<b?1:-1))}
 assert.ok([...edges.values()].every(v=>v===0),label+' must be a closed solid')
}
function closed(mesh,label){const edges=new Map();for(let i=0;i<mesh.t.length;i+=3)for(let k=0;k<3;k++){let a=mesh.t[i+k],b=mesh.t[i+(k+1)%3],key=a<b?a+':'+b:b+':'+a;edges.set(key,(edges.get(key)||0)+(a<b?1:-1))}assert.ok([...edges.values()].every(n=>n===0),label+' must be watertight')}
assert.equal(gallery.length,33);
assert.equal(Array.from(gallery.slice(18),g=>g[0]).join(),'Origami,Wave,Moon,Pagoda,Hourglass,Dome,Cone,Lantern,Fan,Diamond,Drop,Cloud,Star,Polaroid,Book');
// Every new lamp is a printable shade with the USB puck by default; every new outline is Photo art.
for(let i=18;i<=25;i++){const s=start(i);assert.ok(bedside(i)&&!isArt(s));assert.equal(s.power,1);assert.equal(fitIssue(s),'',gallery[i][0]);for(const size of [[80,80],[s.w,s.h],[350,350]]){const q={...s,w:size[0],h:size[1]};if(!fitIssue(q))closedSTL(testSTL(q,pic),gallery[i][0]+' '+size)}}
for(let i=26;i<=32;i++){const s=start(i);assert.ok(isArt(s)&&!bedside(i));assert.equal(fitIssue(s),'',gallery[i][0]);for(const size of [[80,80],[s.w,s.h],[350,200],[123,251]])closedSTL(testSTL({...s,w:size[0],h:size[1]},pic),gallery[i][0]+' '+size)}
console.log('PASS 15 new gallery shapes export closed solids at small, default and large sizes');
// No picture cell of the star folds over at any size, so its five points print cleanly.
for(const [w,h] of [[180,171],[80,80],[350,200],[123,251]]){
 const s={...start(30),w,h},{cols,rows}=dimensions(s),P=(a,b)=>{const q=tilePoint(s,a/cols,b/rows);return [q[0],q[1]*s.h]},area=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);assert.ok(area(a,b,c)>0&&area(a,c,d)>0,'star cell '+i+','+j+' at '+w+'×'+h)}
}
{const s=start(30),xs=[],ys=[];for(const [x,y] of model.boundaryOf(s,0,40)){xs.push(x);ys.push(y)}
 assert.ok(Math.abs(Math.max(...xs)-s.w/2)<.01&&Math.abs(Math.min(...xs)+s.w/2)<.01&&Math.abs(Math.max(...ys)-s.h/2)<.01&&Math.abs(Math.min(...ys)+s.h/2)<.5,'star fills its width and height');
 let tips=0;const pts=model.boundaryOf(s,0,40);for(let i=0;i<pts.length;i++){const r=q=>Math.hypot(q[0]/s.w,(q[1]+s.h*(.5-.809017/1.809017))/s.h),a=r(pts[(i+pts.length-1)%pts.length]),b=r(pts[i]),c=r(pts[(i+1)%pts.length]);if(b>a&&b>=c&&b>.4)tips++}
 assert.equal(tips,5,'five points')}
console.log('PASS star has five points and a fold-free picture grid');
// The instant photo keeps a white border with a wider strip below the window.
{const w=model.photoWindow(start(31));assert.ok(w.x>0&&w.y>0&&Math.abs(w.x*2+w.w-1)<1e-9);assert.ok(1-w.y-w.h>3*w.y,'bottom strip is wider than the top border');assert.equal(model.photoWindow(start(8)),null)}
// Book accepts daylight stands that follow both halves. Diamond cannot use a tea-light stand.
{const s=start(32);assert.equal(s.frame,0);assert.equal(s.stand,7);assert.equal(s.power,3);assert.match(fitIssue({...s,frame:1}),/uses daylight/);assert.equal(fitIssue({...s,stand:0}),'');
 for(const arc of [20,60,120])for(const stand of [1,2,4,5,6,7]){
  const spec={...s,arc,stand},g=model.artSize(spec);
  assert.equal(fitIssue(spec),'');
  closedSTL(model.framePartSTL(spec,'stand'),'Book stand '+stand);
  const pts=model.standMesh(spec).flatMap(t=>t.slice(0,3)).filter(([,y])=>Math.abs(y)<1e-5);
  for(const sign of [-1,1])assert.ok(pts.some(([x,y,z])=>sign*x>g.width*.14&&Math.abs(z-Math.abs(x)*Math.tan(arc*Math.PI/360)-g.slot/2)<.001))
 }
 assert.match(model.choiceIssue(s,4),/uses daylight/);
 const fold=tilePoint(s,0,.5)[2],mid=tilePoint(s,.5,.5)[2];assert.equal(mid,0);assert.ok(Math.abs(fold-s.w/2*Math.tan(Math.PI/6))<1e-9,'60° fold setting leans each panel by 30°');
 assert.match(fitIssue({...start(27),stand:3,power:4}),/one point/)}
console.log('PASS instant-photo window, self-standing Book and Diamond stand rule');
// Colour: flat outlines use the flat Bambu CMYK path, Book and the lamps the vertical one; every material mesh is closed.
const mod=await M();mod.setup();
for(const i of [20,25,26,30,31,32]){
 const s={...start(i),w:80,h:80,low:1,high:2.5,colour:true,pitch:.42};assert.equal(globalThis.LumaSettings.supportsColour(s),true);assert.equal(globalThis.LumaSettings.flatColour(s),i>=26&&i<=31);
 const {q}=galleryColourPart(mod,s,Array.from(model.photoOutline(s),p=>Array.from(p)),pic);assert.ok(q.pieces.length>=2,gallery[i][0]);for(const r of q.pieces){assert.ok(r.v.every(Number.isFinite));closed(r,gallery[i][0]+' colour piece')}
}
console.log('PASS colour pieces for new flat, folded and wrapped shapes are closed');
// Globe has one continuous picture, with a circular seat only at its foot.
assert.deepEqual(families,['Halo','Orbit','Luna','Globe','Fan']);
const img={w:24,h:16,p:new Uint8Array(384).map((_,i)=>i*7%256),rgb:new Uint8Array(1152).map((_,i)=>i*5%256)};
const p={...defaults,shape:3,diam:148,band:5,pitch:.6},d=layout(p);
assert.ok(d.A<d.w/2&&layout({...p,globeBase:72}).A>d.A);
assert.ok(bedInfo(p).span>=d.w);
for(const preview of [true,false]){
 const {mono}=makeRelief(p,img,preview),m=new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:mono.v,triVerts:mono.t}));
 assert.equal(m.status(),'NoError');assert.ok(m.volume()>0);
 assert.ok(Math.abs(m.boundingBox().max[2]-d.zt)<.01);
 assert.equal(m.decompose().length,1)
}
const colour=makeRelief({...p,colour:1,lo:1.5,hi:2.5,vertical:true},img,false,true);
assert.ok(colour.pieces.length>1);
for(const r of colour.pieces)closed(r,'Globe colour piece');
const luna={...p,shape:2,lunaTop:1};
const disk=topRelief(luna,img);
closed(disk.mono,'Luna disc');
assert.ok(Math.abs(disk.mono.v[2]-layout(luna).zt-1.7)<4);
console.log('PASS closed Globe in mono and colour, Luna photo disc and folded Book stands');
