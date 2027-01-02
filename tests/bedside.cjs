// Bedside presets are lithophane shells, never Photo art tiles. Run with node tests/bedside.cjs.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const code=['route','shape','frames','studio'].map(n=>fs.readFileSync(path.join(root,'gallery',n+'.js'),'utf8')).join('\n');
const m=vm.runInNewContext(code+'\n;({start,isArt,panel,allowed,deskLamp,fitIssue,customShade,readFurniture,testSTL,framePartSTL,dimensions,tone,wall,gallery,cardNotes,hardware})',{structuredClone});
const photo=level=>({w:8,h:8,rgba:new Uint8ClampedArray(256).fill(level)});
assert.deepEqual([8,9,10,11,12,13,14].map(i=>m.gallery[i][0]),['Tile','Bend','Arch','Heart','Hex','Oval','Freeform']);
const outlines=new Set();
for(const [i,name] of [[15,'Aura'],[16,'Pebble'],[17,'Reed']]){
 const s=m.start(i);
 assert.equal(m.gallery[i][0],name);
 assert.equal(m.isArt(s),false);assert.equal(m.panel(s),false);assert.equal(m.deskLamp(s),true);
 assert.deepEqual(Array.from(m.allowed(i)),[0,1]);assert.equal(s.power,1);assert.equal(m.fitIssue(s),'');
 outlines.add(s.r.join()+s.ribs+','+s.twist);
 // Bright photo regions make thinner walls than dark regions.
 assert.ok(m.wall(s,.5,m.tone(s,photo(255),.5,.5))<m.wall(s,.5,m.tone(s,photo(0),.5,.5)));
 const b=m.testSTL(s,photo(160)),dv=new DataView(b);
 assert.equal(b.byteLength,84+50*m.dimensions(s).triangles);assert.equal(dv.getUint32(80,true),m.dimensions(s).triangles);
 let zmin=Infinity,zmax=-Infinity;
 for(let p=84;p<b.byteLength;p+=50)for(let k=0;k<12;k++){
  const v=dv.getFloat32(p+4*k,true);assert.ok(Number.isFinite(v));
  if(k===5||k===8||k===11){zmin=Math.min(zmin,v);zmax=Math.max(zmax,v)}
 }
 assert.equal(zmin,0);assert.equal(zmax,s.h);
 for(const pedestal of [0,1,2,3,4,5,6,7]){
  const b=m.framePartSTL({...s,pedestal},'stand'),dv=new DataView(b);
  assert.ok(dv.getUint32(80,true)>0);assert.equal(b.byteLength,84+50*dv.getUint32(80,true));
 }
 const edited={...s,picture:7,zoom:1.6,offset:23,vertical:-17,pedestal:2,baseFinish:3,finish:3,low:1.2,high:3.2};
 const free=m.customShade(edited);
 assert.equal(free.i,6);assert.equal(free.origin,i);assert.equal(m.isArt(free),false);
 for(const k of ['w','h','ribs','twist','picture','zoom','offset','vertical','pedestal','finish','baseFinish','low','high'])assert.equal(free[k],edited[k]);
 assert.notEqual(free.r,edited.r);assert.deepEqual(Array.from(free.r),Array.from(edited.r));
 // Both the preset and its editable remix survive JSON save/reopen validation.
 for(const v of [edited,free]){
  const json=JSON.parse(JSON.stringify(v)),restored=m.start(v.i);
  Object.assign(restored,json);m.readFurniture(restored,json,8);
  assert.equal(restored.origin,v.origin);assert.equal(restored.picture,7);assert.equal(m.fitIssue(restored),'');
 }
 assert.throws(()=>m.readFurniture({...free}, {...free,origin:8},8));
 assert.match(m.fitIssue({...s,w:80}),/profile allows/);
 console.log('PASS '+name+' lithophane, eight stands, editable remix and saved design');
}
assert.equal(outlines.size,3,'Three distinct bedside silhouettes');
// Card explanations stay grounded in the preset: real size, relief wall range, default light, both translations.
{
 const lang=fs.readFileSync(path.join(root,'gallery','lang.js'),'utf8'),lamps=[15,16,17,0,1,7,2,3,4,5];
 assert.deepEqual(Object.keys(m.cardNotes).map(Number).sort((a,b)=>a-b),lamps.slice().sort((a,b)=>a-b));
 for(const i of lamps){
  const s=m.start(i),note=m.cardNotes[i],hw=m.hardware(s);
  assert.ok(note.length<=90,m.gallery[i][0]+' card note is too long');
  assert.ok(note.startsWith(s.w+'×'+s.h+' mm '),m.gallery[i][0]+' card note must give the preset size');
  assert.ok(note.includes('relief wall '+s.low+'–'+s.high+' mm'),m.gallery[i][0]+' card note must give the relief wall');
  assert.ok(note.includes(s.power===1?'USB puck opening Ø'+hw.opening+' mm':s.power===2?'Ø'+hw.opening+' mm':'USB LED strip '+hw.total+' mm'),m.gallery[i][0]+' card note must match the default light');
  if(s.ribs)assert.ok(note.includes(String(s.ribs)));
  if(s.twist)assert.ok(note.includes(s.twist+'°'));
  if(s.sides)assert.ok(note.includes(String(s.sides)));
  const row=lang.split('\n').find(l=>l.startsWith(note+'|'));
  assert.ok(row&&row.split('|').length===3&&row.split('|').every(Boolean),m.gallery[i][0]+' card note needs French and German');
  if(s.power===0)for(const text of row.split('|')){
   assert.ok(text.endsWith(hw.total+' mm'),m.gallery[i][0]+' strip length must match the route in every language: '+text);
  }
 }
 console.log('PASS 10 lamp card explanations match preset size, relief wall and light');
}
