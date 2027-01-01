// Run from the repository root with node tests/stands.cjs. No hardware required.
// Places every Photo art picture, framed and frameless, in every stand and
// checks the printed parts against each other: nothing overlaps, the picture
// rests on the stand and both slot walls sit close to it.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const src=['route','shape','frames'].map(n=>fs.readFileSync(path.join(root,'gallery',n+'.js'),'utf8')).join('\n');
const M=vm.runInNewContext(src+'\n;({start,artSize,fitIssue,standMesh,frameMesh,tilePoint,framePartSTL,gallery})');
const {start,artSize,fitIssue,standMesh,frameMesh,tilePoint,framePartSTL,gallery}=M;
const names=['','Pedestal','Arch','LED tea light','Grove','Trunk','Line','Minimal'];
function index(tris){
  const m=new Map();
  for(const t of tris){
    const xs=t.map(p=>p[0]);
    for(let k=Math.floor(Math.min(...xs)/2);k<=Math.floor(Math.max(...xs)/2);k++){let l=m.get(k);if(!l)m.set(k,l=[]);l.push(t)}
  }
  return m
}
// Count the surfaces above a point. An odd count means the point is inside the stand.
function inside(idx,[px,py,pz]){
  let n=0;
  for(const [a,b,c] of idx.get(Math.floor(px/2))||[]){
    const d=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);
    if(Math.abs(d)<1e-12)continue;
    const u=((b[2]-c[2])*(px-c[0])+(c[0]-b[0])*(pz-c[2]))/d,v=((c[2]-a[2])*(px-c[0])+(a[0]-c[0])*(pz-c[2]))/d,w=1-u-v;
    if(u<0||v<0||w<0)continue;
    if(u*a[1]+v*b[1]+w*c[1]>py)n++
  }
  return n%2===1
}
function closed(s,label){
  const buf=framePartSTL(s,'stand'),dv=new DataView(buf),edges=new Map();
  assert.equal(buf.byteLength,84+dv.getUint32(80,true)*50);
  for(let off=84;off<buf.byteLength;off+=50){
    const v=[0,1,2].map(k=>[0,1,2].map(j=>dv.getFloat32(off+12+12*k+4*j,true)));
    for(const q of v)assert.ok(Number.isFinite(q[0]+q[1]+q[2])&&q[2]>=-1e-4,'Stand below the print bed: '+label);
    for(let k=0;k<3;k++){const a=v[k].join(),b=v[(k+1)%3].join();if(a!==b)edges.set(a+'|'+b,(edges.get(a+'|'+b)||0)+1)}
  }
  for(const [k,n] of edges){const [a,b]=k.split('|');assert.equal(edges.get(b+'|'+a),n,'Open edge: '+label)}
}
function check(s,label){
  assert.equal(fitIssue(s),'',label);
  const g=artSize(s),dy=-g.H/2;
  const stand=index(standMesh(s).map(t=>t.slice(0,3).map(([x,y,z])=>[x+.0137,y+dy,z+g.mid+.0071])));
  // Sample as high as the cradle climbs, so a deep V is checked along both flanks.
  const pts=[],top=dy+g.lip+2+Math.min(52,Math.max(11,.26*g.H));
  if(s.frame)for(const [a,b,c] of frameMesh(s,.5)){
    // Sample across each facet. A flat Tile frame has corners only.
    if(Math.min(a[1],b[1],c[1])>=top)continue;
    const n=Math.max(1,Math.ceil(Math.max(Math.hypot(...a.map((v,k)=>v-b[k])),Math.hypot(...a.map((v,k)=>v-c[k])),Math.hypot(...b.map((v,k)=>v-c[k])))/4));
    for(let i=0;i<=n;i++)for(let j=0;i+j<=n;j++){
      const u=i/n,v=j/n,q=a.map((x,k)=>x*(1-u-v)+b[k]*u+c[k]*v);
      if(q[1]<top)pts.push(q)
    }
  }
  else for(let i=0;i<=200;i++)for(let j=0;j<=60;j++){
    const [x,v,z]=tilePoint(s,i/200,j/60*.35),y=(v-.5)*s.h;
    if(y<top)for(const k of [0,.5,1])pts.push([x,y,z+k*s.high])
  }
  assert.ok(pts.length>20,label);
  // 1. The stand never cuts into the picture or frame.
  for(const p of pts)assert.ok(!inside(stand,[p[0],p[1]+.15,p[2]]),'Stand overlaps the insert: '+label+' at '+p.map(v=>v.toFixed(1)));
  // 2. The lowest edge rests on the stand.
  const minY=Math.min(...pts.map(p=>p[1])),low=pts.filter(p=>p[1]<minY+.6);
  assert.ok(low.filter(p=>inside(stand,[p[0],p[1]-1.5,p[2]])).length>=.5*low.length,'Insert is not supported: '+label);
  // 3. Across the slot, a wall stands close in front of and behind the insert.
  const bins={};
  for(const p of pts)(bins[Math.round(p[0]/4)]??=[]).push(p);
  for(const k in bins){const y=Math.min(...bins[k].map(p=>p[1]));bins[k]=bins[k].filter(p=>p[1]<y+3)}
  let held=0,loose=0;
  for(const a of Object.values(bins)){
    const z0=Math.min(...a.map(p=>p[2])),z1=Math.max(...a.map(p=>p[2])),x=a[0][0],y=Math.min(...a.map(p=>p[1]))+2;
    if(!inside(stand,[x,y-4,(z0+z1)/2]))continue;
    let f=0,b=0;
    for(let d=.3;d<20&&!f;d+=.3)if(inside(stand,[x,y,z1+d]))f=d;
    for(let d=.3;d<20&&!b;d+=.3)if(inside(stand,[x,y,z0-d]))b=d;
    // A tightly curved frame gets extra room behind its sagging rear facets.
    if(f&&b&&f+b<=(s.frame?9+(g.bow?g.slot-g.seat+g.curve:0):3))held++;else loose++
  }
  assert.ok(held>=3&&loose<=Math.max(1,.35*held),'Slot does not hold the insert: '+label+' ('+held+' held, '+loose+' loose)');
}
let fits=0;
for(const i of [8,9,10,11,12,13,14,26,27,28,29,30,31])for(const frame of [0,1])for(const stand of [1,2,3,4,5,6,7]){
  const s={...start(i),frame,stand,power:stand===3?4:3},label=gallery[i][0]+(frame?' framed':' frameless')+' in '+names[stand];
  // A Diamond rests on one point, so the LED tea-light stand is refused for it.
  if(i===27&&stand===3){assert.match(fitIssue(s),/one point/);continue}
  check(s,label);closed(s,label);fits++
}
// A frameless Bend keeps a close slot at every curve angle and size.
let bends=0;
for(const arc of [20,60,100,135])for(const w of [80,230,350])for(const stand of [1,3,7])for(const frame of [0,1]){
  const s={...start(9),frame,stand,power:stand===3?4:3,arc,w},label='Bend '+w+' mm at '+arc+'°'+(frame?' framed':' frameless')+' in '+names[stand];
  const g=artSize(s);
  const room=g.slot-(frame?g.seat-g.curve+.8:s.high+(stand===3?.8:.5));
  assert.ok(room>-1e-9&&room<(frame?8.01:1e-9),label);
  check(s,label);closed(s,label);bends++
}
// USB-lit Bend frames have a flat back and keep the straight slot.
for(const power of [0,1]){
  const s={...start(9),frame:1,stand:7,power,depth:30},g=artSize(s);
  assert.equal(g.bow,0);assert.ok(g.slot>g.curve)
}
console.log('PASS '+fits+' picture and stand fits; '+bends+' curved Bend slots.');
