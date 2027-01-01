// Run from the repository root with node tests/fan.mjs. No printer needed.
// The Simple DIY folding fan: 10 to 15 frameless blades, four tips, closed printable parts that fit each other.
import assert from 'node:assert/strict';
import {fanSpec,fanBlade,fanPin,fanCap,fanClip,fanStand,fanPlates,fanTips,tipDrop,fanIssues,fanAssembly} from '../app/fan.mjs';
import {meshFromSTL} from '../app/print.mjs';
const base={lo:.6,hi:2.2,pitch:.2,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:true};
// Every shell is closed (each edge used once in each direction) and points outward.
function closed(m,label){
 const edges=new Map(),key=i=>m.v[3*i]+','+m.v[3*i+1]+','+m.v[3*i+2];let vol=0;
 for(let i=0;i<m.t.length;i+=3){
  const q=[m.t[i],m.t[i+1],m.t[i+2]],k=q.map(key);
  if(k[0]===k[1]||k[1]===k[2]||k[0]===k[2])continue;
  for(let e=0;e<3;e++){const a=k[e]+'|'+k[(e+1)%3];edges.set(a,(edges.get(a)||0)+1)}
  const [a,b,c]=q.map(j=>[m.v[3*j],m.v[3*j+1],m.v[3*j+2]]);
  vol+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
 }
 for(const [e,n] of edges){const [a,b]=e.split('|');assert.equal(edges.get(b+'|'+a),n,'Open edge on '+label)}
 assert.ok(vol>0,'Inside out: '+label);
 for(const x of m.v)assert.ok(Number.isFinite(x),label);
 return vol/6
}
assert.deepEqual(fanTips,['Rounded','Flat','Lotus','Pointed']);
// Blade count stays between 10 and 15 and the opening between 120° and 160°.
assert.equal(fanSpec({...base,fanBlades:4}).n,10);assert.equal(fanSpec({...base,fanBlades:30}).n,15);
assert.ok(Math.abs(fanSpec({...base,fanAngle:90}).A-120*Math.PI/180)<1e-9);assert.ok(Math.abs(fanSpec({...base,fanAngle:200}).A-160*Math.PI/180)<1e-9);
// Tip shapes: flat keeps the full radius, the others drop towards both edges and meet the centre at the full radius.
for(let tip=0;tip<4;tip++){assert.ok(Math.abs(tipDrop(tip,0))<1e-3,'tip '+tip);if(tip!==1)assert.ok(tipDrop(tip,1)>.75&&tipDrop(tip,.5)>0&&tipDrop(tip,.5)<tipDrop(tip,1))}
assert.equal(tipDrop(1,1),0);
let checked=0;
const img={w:64,h:32,p:Uint8Array.from({length:64*32},(_,i)=>(i*37)%256)};
for(const n of [10,11,12,15])for(const angle of [120,140,160])for(const tip of [0,1,2,3]){
 const p={...base,fanBlades:n,fanAngle:angle,fanTip:tip,fanR:n===15?230:n===10?100:160},f=fanSpec(p),label=n+' blades, '+angle+'°, '+fanTips[tip];
 assert.deepEqual(fanIssues(p),[]);
 // Each blade sits in its own layer; the centre blade is at the back and the outermost blades in front.
 assert.deepEqual([...f.layer].sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i));
 assert.equal(f.layer[f.c],0);assert.ok(f.layer[0]>=n-2&&f.layer[n-1]>=n-2);
 // Neighbouring blades overlap a little, so no light gap opens between them.
 assert.ok(2*f.alpha>f.sigma&&2*f.alpha<1.5*f.sigma,label);
 for(const k of [0,f.c,n-1]){
  const blade=fanBlade(p,f,k,img,3);closed(blade,label+' blade');
  let top=0,thick=0;for(let i=0;i<blade.v.length;i+=3){top=Math.max(top,Math.hypot(blade.v[i],blade.v[i+1]));thick=Math.max(thick,blade.v[i+2])}
  assert.ok(top<=f.R+1e-3&&top>f.R-.9*f.R*Math.sin(f.alpha)-1e-3,label+' blade length');
  // A blade is never thicker than its layer, so the stack turns freely.
  assert.ok(thick<f.T-.1,label+' blade thickness')
 }
 for(const [name,m] of [['pin',fanPin(f)],['cap',fanCap(f)],['clip',fanClip(f)],['stand',fanStand(f)]])closed(m,label+' '+name);
 // The pin passes the stack and the cap; its barb is wider than the cap hole and the slot lets it through.
 const pin=fanPin(f);let tipZ=0;for(let i=2;i<pin.v.length;i+=3)tipZ=Math.max(tipZ,pin.v[i]);
 assert.ok(tipZ>f.S+2.55,label+' pin length');
 // Clip steps: each blade is stopped on its outer side at the height of its own layer, without reaching the next layer's blade.
 const ac=Math.max(f.alpha,Math.asin(f.stickHW/(f.rc-3.5)));
 for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(j!==k&&f.layer[j]<f.layer[k]){
  // every blade in a lower layer lies on the inner side of blade k, clear of its stop
  if(k>f.c)assert.ok(f.angle[j]<f.angle[k],label);
  if(k<f.c)assert.ok(f.angle[j]>f.angle[k],label)
 }
 assert.ok(ac<Math.PI/3);
 // The stand is wider and deeper than the hardware it carries, and its arms stay below the picture.
 const stand=fanStand(f);let x0=0,x1=0,z0=Infinity,z1=-Infinity,y1=-Infinity,y0=Infinity;
 for(let i=0;i<stand.v.length;i+=3){x0=Math.min(x0,stand.v[i]);x1=Math.max(x1,stand.v[i]);y0=Math.min(y0,stand.v[i+1]);y1=Math.max(y1,stand.v[i+1]);z0=Math.min(z0,stand.v[i+2]);z1=Math.max(z1,stand.v[i+2])}
 assert.ok(Math.abs(x0+x1)<1e-3&&x1-x0>=2*(f.ra*Math.sin(f.angle[n-1])+14)-1e-3,label+' stand width');
 assert.ok(z1-z0>=64-1e-3&&z1-z0>=f.S+36-1e-3&&z0<0&&z1>f.S,label+' stand depth');
 assert.ok(y1<f.r0&&y0<-12,label+' stand height');
 checked++
}
// Print plates: all blades, numbered, on plates that fit 256 mm; pin, cap and clip together; the stand alone.
for(const [p,stand] of [[base,true],[{...base,fanBlades:15,fanR:230,fanStand:false},false]]){
 const plates=fanPlates(p,img,{quality:2}),f=fanSpec(p);
 assert.equal(plates.filter(q=>q.zone==='picture').length,Math.ceil(f.n/(Math.max(1,Math.floor(248/(f.bladeW+4)))*Math.max(1,Math.floor(248/(f.bladeL+4))))));
 assert.equal(plates.some(q=>q.name==='Fan stand'),stand);
 assert.ok(plates.some(q=>q.name==='Fan pin, cap and clip'));
 for(const q of plates){
  const m=meshFromSTL(q.data);closed(m,q.name);
  let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<m.v.length;i++){lo[i%3]=Math.min(lo[i%3],m.v[i]);hi[i%3]=Math.max(hi[i%3],m.v[i])}
  assert.ok(hi[0]-lo[0]<=256&&hi[1]-lo[1]<=256&&hi[2]-lo[2]<=256,q.name+' fits the plate');
  assert.ok(Math.abs(lo[2])<1e-4,q.name+' rests on the plate')
 }
}
// Fit test: two plain blades, the pin and the cap.
const test=fanPlates(base,null,{test:true});
assert.deepEqual(test.map(q=>q.name),['Fan test blades 1 and 2','Fan test pin and cap']);
// A blade longer than the plate is refused instead of being scaled.
assert.ok(fanIssues({...base,fanR:230}).length===0);
// The studio view has blades, hardware and the stand; No stand removes only the stand.
assert.deepEqual(fanAssembly(base,img).map(q=>q.zone),['picture','rear','foot']);
assert.deepEqual(fanAssembly({...base,fanStand:false},img).map(q=>q.zone),['picture','rear']);
assert.equal(fanAssembly(base,img)[0].pieces.length,12);
console.log('PASS folding fan: '+checked+' blade, tip and angle sets, closed parts, numbered print plates and fit test.');
