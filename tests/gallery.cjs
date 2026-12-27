// Run from the repository root with node tests/gallery.cjs. No hardware required.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root,f), 'utf8');
assert.match(read('docs/index.html'), /id="diy-source"/);
assert.match(read("gallery/index.html"), /data-diy/);
assert.match(read('gallery/picture-sheet.js'), /scenes\.webp/);
const src = ['route','shape','frames'].map(n=>read('gallery/'+n+'.js')).join('\n');
const model = vm.runInNewContext(src+'\n;({start,withLight,artSize,fitIssue,framePartSTL,teaSizing,teaDesigns,syncInsert,gallery})');
const {start,withLight,artSize,fitIssue,framePartSTL,teaSizing,teaDesigns,syncInsert}=model;
assert.equal(model.gallery.length,15);
for(const i of [8,9,10,11,12,13,14])assert.equal(start(i).fastener,1,'New Photo art frame should start with M3 screws: '+model.gallery[i][0]);
assert.match(fitIssue({...start(4),power:0}), /Bloom/);
assert.match(fitIssue({...start(6),origin:4,power:0}), /Bloom/);
const measured={...start(8),frame:2};
syncInsert(measured);
assert.equal(measured.w,149.4);
assert.equal(measured.h,99.4);
assert.ok(fitIssue({...measured,power:0}));
let cases=0, meshes=0;
for(const w of [80,90,120,164,215,298,350])
for(const h of [80,145,350])
for(const teaCount of [0,1,2,3,4])
for(const teaD of [30,38,48]){
  const s={...withLight(start(8),4),w,h,teaD,teaCount};
  const p=artSize(s).tea;
  const c=teaSizing(s);
  assert.equal(fitIssue(s),'');
  assert.ok(p.count>=1&&p.count<=4);
  assert.ok(p.count*2*p.A+12<=w-2*s.lip+1e-6);
  assert.ok(p.centres.at(-1)+p.A+6<=(w-2*s.lip)/2+1e-6);
  if(w===80)assert.equal(p.count,1);
  if(h>110)assert.ok(c.dim);
  if(w===350&&!teaCount)assert.equal(p.count,4);
  if(w===350&&teaCount===1)assert.ok(c.wide && c.dim);
  for(const row of p.rows)if(row.stage>=3&&row.stage<=5)assert.ok(row.x>=p.extra+p.A+3-1e-6);
  cases++;
}
// Verify the mesh payload and measure each circular floor from the exported vertices.
for(let i=8;i<15;i++)for(let style=0;style<4;style++){
  const s={...withLight(start(i),4),teaStyle:style,plan:teaDesigns[style][1].slice()};
  const p=artSize(s).tea;
  const buf=framePartSTL(s,'stand'),dv=new DataView(buf);
  assert.equal(buf.byteLength,84+dv.getUint32(80,true)*50);
  const hits=p.centres.map(()=>new Set());
  for(let off=84;off<buf.byteLength;off+=50)for(let k=off+12;k<off+48;k+=12){
    const x=dv.getFloat32(k,true),y=dv.getFloat32(k+4,true),z=dv.getFloat32(k+8,true);
    assert.ok(Number.isFinite(x+y+z)&&z>=0);
    if(z!==s.teaBase-4)continue;
    const j=p.centres.findIndex(cx=>Math.abs(x-cx)<=p.r+.001);
    assert.ok(j>=0);
    const radius=Math.hypot(x-p.centres[j],y+p.center);
    assert.ok(radius<.001||Math.abs(radius-p.r)<.001);
    hits[j].add(x+','+y);
  }
  for(const ring of hits)assert.equal(ring.size,129);
  meshes++;
}
console.log('PASS gallery navigation, fit rules, '+cases+' LED sizing cases and '+meshes+' stand meshes.');

