import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {sampleArchive} from './artback.mjs';
import M from 'manifold-3d';
import {unzipSync,strFromU8} from 'fflate';
import {defaults,layout,ledFrameSettings} from './spec.mjs';
import {construct} from './geometry.mjs';
import {kit,project,guide,stl} from './print.mjs';
import {steps,manual} from './manual.mjs';
import {csv} from './electrical.mjs';
import {describe,estimate,priceParts,readSettings,summary,designFile} from './quotes.mjs';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const cost=readSettings(JSON.parse(read('../docs/settings.json')));
for(const shape of [0,1,2])for(const kit of [0,1]){const p=ledFrameSettings({...defaults,shape,kit,fastener:0});assert.equal(p.fastener,1);assert.equal(layout(p).posts.length,5)}
assert.equal(ledFrameSettings({...defaults,frame:false,kit:2,fastener:0}).fastener,0,'Frameless tea lights need no screw frame');
assert.equal(defaults.fastener,1,'New Simple DIY frames should start with the five M3 rear screws');
for(const shape of [0,1,2])assert.equal(layout({...defaults,shape}).posts.length,5);

const clean=t=>assert.doesNotMatch(t,/PAUTIX|B08S3TM81M|spiral wall|spiral backing|\bPCB\b|batter(y|ies)|wireless|usb[- ]c\b|touch (key|pad|module|sensor)|power mark|digispark|rechargeable|charger|TTP223|B08V11Z88Q|TP4056|electronics at cost|USB port/i);
const page=read('../docs/studio/index.html');
const diy=read('Luma_Studio.html');
assert.match(page,/<template id="diy-source">/);
assert.doesNotMatch(page,/<iframe\b/);
assert.match(page,/id="priceButton" data-estimate/);
assert.ok(page.includes(diy.split('<script>').at(-1).split('</script>')[0]));
// Words such as French "Télécharger" would trip the hardware wording check, so the French and German
// columns are removed from the built pages (also from the escaped copy inside the worker source).
const lines=read('../gallery/lang.js').split('`')[1].trim().split('\n').map(line=>line.split('|'));
clean(lines.map(line=>line[0]).join('\n'));
const englishOnly=text=>lines.reduce((out,[,fr,de])=>out.replaceAll('|'+fr+'|'+de,''),
 text.replace(/\\+u([0-9a-f]{4})/gi,(_,code)=>String.fromCharCode(parseInt(code,16))).replace(/\\+x([0-9a-f]{2})/gi,(_,code)=>String.fromCharCode(parseInt(code,16))).replace(/[0-9A-Za-z+/=]{200,}/g,''));
clean(englishOnly(page));
clean(englishOnly(diy));
assert.match(diy,/KISUFU/);
assert.match(page,/KISUFU/);
// Use a fixed test price list so changing the public rates does not break CI.
const rates=readSettings({mode:'quote',stripAtCost:12,puckAtCost:8,cordAtCost:10,teaAtCost:2,
  tiers:[{upToMm:150,printAndAssembly:24.90,colourExtra:5},{upToMm:350,printAndAssembly:64.90,colourExtra:10}]});
assert.equal(estimate(rates,defaults,layout(defaults)).total,3690);
for(const shape of [0,1,2])for(const kit of [0,1]){
 const p={...defaults,shape,kit};
 const price=estimate(rates,p,layout(p));
 assert.equal(price.total,(shape?6490:2490)+(kit?800:1200));
 assert.equal(price.total,price.items.reduce((v,i)=>v+i.value,0));
}
const spec={w:130,h:110,frame:'Juniper',stand:'Grove',power:3};
const price=opts=>priceParts(rates,{...spec,...opts});
assert.equal(price({}).total,2490);
assert.equal(price({power:4,teaCount:3}).total,3090);
assert.equal(price({power:2,shade:true,holder:27,stand:''}).total,3116);
assert.equal(price({power:0,total:2000,colour:true}).total,4190);
assert.equal(price({power:0,total:2001}).total,4890);
assert.equal(price({stand:'',frame:''}).total,1369);
assert.equal(price({w:350}).total,6490);
assert.equal(price({problem:'Too narrow'}).total,null);
assert.equal(readSettings({...rates,teaAtCost:-1}),null);
assert.equal(readSettings({...rates,standPercent:75}),null);
assert.equal(priceParts({...rates,teaAtCost:null},{...spec,power:4,teaCount:2}).incomplete,true);

assert.equal(estimate({...rates,stripAtCost:7},defaults,layout(defaults)).total,3190);
assert.equal(price({}).total,priceParts({...rates,discountPercent:0},spec).total);
assert.equal(priceParts({...rates,discountPercent:10},spec).total,2241);
assert.equal(priceParts({...rates,minimumPrice:30},spec).total,3000);
assert.equal(priceParts({...rates,roundTo90:true,discountPercent:10},spec).total,2290);
assert.equal(readSettings({...rates,discountPercent:101}),null);
assert.equal(price({size:[230,100,50]}).total,2490);
for(const size of [[231,100,50],[100,231,50],[100,100,231],null])assert.equal(price({size}).total,null);
assert.equal(readSettings({...rates,roundTo90:'yes'}),null);
function triangles(bytes){
 const f=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),n=f.getUint32(80,true);
 assert.equal(84+n*50,bytes.length);const edges=new Map(),vertices=[];
 for(let i=0;i<n;i++){
  const tri=[];
  for(let j=0;j<3;j++){
   const v=[0,1,2].map(k=>f.getFloat32(96+i*50+j*12+k*4,true));
   assert.ok(v.every(Number.isFinite));tri.push(v.join(','));vertices.push(v)
  }
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3];assert.notEqual(a,b);
   const id=a<b?a+'/'+b:b+'/'+a;
   const v=edges.get(id)||[0,0];v[0]++;v[1]+=a<b?1:-1;edges.set(id,v)
  }
 }
 for(const v of edges.values())assert.ok(v[0]===2&&!v[1],'non-manifold edge');
 return vertices
}
const f=vm.runInNewContext(['route','shape','frames','studio','hardware'].map(n=>read('../gallery/'+n+'.js')).join('\n')+'\n;({start,withLight,fitIssue,artSize,framePartSTL,hardware,standPresets,bendBack,carrierOutline,routeFor})');
const testMod=await M();testMod.setup();
let gallery=0,plates=0;
for(let i=8;i<=14;i++)for(const type of [0,1]){
 const opt=f.withLight(f.start(i),type);
 assert.ok(!f.fitIssue(opt));
 const points=triangles(new Uint8Array(f.framePartSTL(opt,'frame')));
 for(const x of [-3.6,3.6])assert.ok(points.some(v=>Math.abs(v[0]-x)<.001&&v[1]<0&&Math.abs(v[2]-6.5-(i===9?f.bendBack(opt)(x):0))<.001));
 if(i===9)assert.ok(Math.max(...points.filter(v=>Math.abs(v[0])<1).map(v=>v[2]))>f.artSize(opt).curve);
 if([10,11,12,13,14].includes(i))assert.ok(!points.some(([x,y])=>x>f.artSize(opt).W/2-.2&&y>f.artSize(opt).H/2-.2));
 for(const [,stand,lift,spread,reach,foot] of f.standPresets){
   const pts=triangles(new Uint8Array(f.framePartSTL({...opt,stand,lift,spread,reach,foot},'stand')));
   for(const x of [-3.6,3.6])assert.ok(pts.some(v=>Math.abs(v[0]-x)<.001&&Math.abs(v[2]-lift+6.5)<.001));
 }
 gallery++;
}
for(const i of [3,4,5,6,15,16,17])for(const pedestal of [0,1,2,3,4,5,6,7]){
 const opt={...f.start(i),pedestal},pts=triangles(new Uint8Array(f.framePartSTL(opt,'stand')));
 assert.ok(pts.some(v=>Math.abs(v[0]-3.6)<.001&&v[1]>5));
}
for(const size of [80,160,250,350])for(let i=0;i<18;i++){
 const opt=f.withLight({...f.start(i),w:size,h:size},0),hw=f.hardware(opt);
 assert.ok(hw.total<=2000);
 if(!f.fitIssue(opt)&&hw.path==='Centre-out spiral'&&hw.clipPairs){const parts=unzipSync(sampleArchive(testMod,{s:opt,route:f.routeFor(opt),outline:f.carrierOutline(opt)}));triangles(parts['LED_plate.stl']);plates++}
}
assert.match(page,/Installation.svg/);
assert.match(page,/plateTest/);
assert.ok(layout({...defaults,bend:65}).cutError);
for(const [flatW,flatH,cut] of [[4,1,10],[7,2,16.67],[10,14,25]]){
 const mod=await M();mod.setup();
 const p={...defaults,flatW,flatH,cut,auditWire:true},d=layout(p);
 assert.ok(d.route.clips.length>=3&&!d.cutError);
 const data=construct(mod,p);assert.deepEqual(data.issues,[]);
 triangles(stl(data.parts.find(part=>part.zone==='rear')))
}
for(const [tape,ledH] of [[5,12],[20,16]]){
 const p={...defaults,shape:2,diam:250,tall:300,tape,ledH,turnCount:2,length:5000,auditWire:true},d=layout(p);
 assert.equal(d.cutError,'');assert.equal(d.route.turns,2);
 const data=construct(testMod,{...p,lite:true});assert.deepEqual(data.issues,[]);
 triangles(stl(data.parts.find(part=>part.zone==='light')));
}
assert.ok(plates>0);console.log('PASS',plates,'closed gallery clip plates and adjustable Luna strip towers');
// Test both real rear meshes and the object-level overrides read by Bambu.
// The cover is not always first, e.g. when exporting individual plates.
async function checkProject(parts,p){
 const archive=unzipSync(new Uint8Array(await project(parts,p,()=>{}).arrayBuffer()));
 const cfg=JSON.parse(strFromU8(archive['Metadata/project_settings.config']));
 if(cfg.filament_colour.length>1)
  assert.deepEqual(cfg.filament_start_gcode,cfg.filament_colour.map(()=>''));
 const xml=strFromU8(archive['Metadata/model_settings.config']);
 const objects=[...xml.matchAll(/<object id="\d+">([\s\S]*?)<\/object>/g)];
 assert.equal(objects.length,parts.length);
 for(const [i,q] of parts.entries()){
  const attributes=objects[i][1].split('<part ')[0];
  const expected=p.style>=3&&((q.zone==='rim'&&!(p.shape===2&&p.smoothCap))||(q.zone==='rear'&&!p.smoothBack));
  assert.equal(attributes.includes('key="bridge_angle" value="45"'),expected);
  const tree=q.zone==='foot'&&p.stand===0&&(p.shape===1||(p.shape===0&&p.style===5&&p.grain===2));
  const normal=(q.zone==='light'&&p.shape===2&&!p.kit&&!!p.mounts&&!p.calibration)||
    (q.zone==='foot'&&p.stand===0&&p.shape===2&&p.style===5&&p.grain>0);
  assert.equal(attributes.includes('key="enable_support" value="1"'),tree||normal);
  assert.equal(attributes.includes('key="support_type" value="normal(auto)"'),normal);
  assert.equal(attributes.includes('key="support_type" value="tree(auto)"'),tree);
 }
 return archive
}
{
 const meshes=[];
 for(const smoothBack of [false,true]){
  const mod=await M();mod.setup();
  const p={...defaults,shape:1,d:90,kit:1,style:3,stand:0,smoothBack,nozzle:.4};
  const {parts,issues}=construct(mod,p);assert.deepEqual(issues,[]);
  const cover=parts.find(q=>q.zone==='rear'),stand=parts.find(q=>q.zone==='foot');
  const rim=parts.find(q=>q.zone==='rim');
  for(const smoothCap of [false,true])await checkProject([rim],{...p,shape:2,smoothCap});
  const light=parts.find(q=>q.zone==='light');
  for(const kit of [0,1])for(const mounts of [0,1])await checkProject([light],{...p,shape:2,kit,mounts});
  const verts=triangles(stl(cover));
  const inside=verts.filter(([x,y])=>Math.hypot(x,y)<40);
  assert.equal(inside.some(([,,z])=>z>.025&&z<.3),!smoothBack);
  await checkProject(parts,p);
  // Check all style and grain settings on the same small fixture.
  // tests/patterns.mjs exercises actual geometry and the native slicer.
  if(!smoothBack)for(let style=0;style<6;style++){
    for(let grain=0;grain<(style>=3?3:1);grain++)await checkProject([cover],{...p,style,grain});
  }
  await checkProject([stand],p);
  for(const shape of [0,2])for(const grain of [0,1,2])await checkProject([stand],{...p,shape,style:5,grain});
  await checkProject([cover],p);
  meshes.push(parts.filter(q=>q!==cover).map(q=>stl(q)));
 }
 assert.deepEqual(meshes[0],meshes[1]);
 console.log('PASS textured and smooth covers, per-object bridge and support settings, and unchanged mating parts.');
}
// Check the face that contacts the bed after the cap is flipped for print.
for(const smoothCap of [false,true]){
 const mod=await M();mod.setup();
 const p={...defaults,shape:2,diam:100,tall:105,style:4,grain:2,smoothCap,nozzle:.4};
 const {parts,issues}=construct(mod,p);assert.deepEqual(issues,[]);
 const cap=parts.find(q=>q.zone==='rim'),tower=parts.find(q=>q.zone==='light');
 const verts=triangles(stl(cap));
 assert.equal(verts.some(([x,y,z])=>Math.hypot(x,y)<40&&z>.025&&z<.35),!smoothCap);
 await checkProject([cap,tower],p);
}
console.log('PASS Luna matte and smooth cap surfaces and strip tower support settings.');
let cases=0,pairs=0;
const all=process.argv.includes('--all');
for(const fastener of [0,1])for(const shape of [0,1,2])for(const size of [0,80,350])for(const kitType of [0,1]){
 const mod=await M();mod.setup();
 const p={...defaults,kit:kitType,fastener,shape,...size?{w:size,h:size,d:size,diam:size,tall:size}:{}},d=layout(p);
 assert.ok(!d.cutError&&d.total<=2000);
 for(const step of [5,16.67,25,33,50,67,100,250,350]){
  const L=layout({...p,cut:step});assert.ok(L.total<=2000);
  if(!kitType&&!L.cutError){
   const {points,total}=L.route;
   assert.ok(Math.abs(total/step-Math.round(total/step))<.00001);
   const length=points.slice(1).reduce((a,r,j)=>a+Math.hypot(...r.slice(0,3).map((v,i)=>v-points[j][i])),0);
   assert.ok(Math.abs(length-total)<.3)
  }
 }
 assert.equal(d.posts.length,fastener?5:0);
 assert.equal(csv(p).includes('M3'),!!fastener);
 if(!kitType&&!size){
  const no=construct(mod,{...p,mounts:0});
  assert.deepEqual(no.issues,[]);
  assert.equal(layout({...p,mounts:0}).route.clips.length,0);
  assert.ok(layout({...p,clipStep:24}).route.clips.length>layout({...p,clipStep:72}).route.clips.length);
  for(const [grip,clipLift,clipStep] of [[.1,1.2,75],[.65,.15,26]]){
   const variant=construct(mod,{...p,grip,clipLift,clipStep});
   assert.deepEqual(variant.issues,[]);
   assert.ok(variant.parts[shape===2?1:0].volume>no.parts[shape===2?1:0].volume)
  }
 }
 for(let stand=0;stand<(all?12:1);stand++){
  const data=construct(mod,{...p,stand,lite:true,auditWire:true});
  assert.deepEqual(data.issues,[]);cases++;pairs+=data.checks;
  if(stand>=8&&size===0)triangles(stl(data.parts.find(part=>part.zone==='foot')));
  if(stand!==0)continue;
  const rear=data.parts.find(q=>q.zone==='rear');
  assert.equal(rear.name,'USB cable cover');assert.equal(rear.pieces.length,1);
  const pts=triangles(stl(rear));
  for(const x of [-3.6,3.6])assert.ok(pts.some(v=>Math.abs(v[0]-x)<.001&&v[1]<-d.B+12.1));
    assert.equal(pts.filter(v=>Math.abs(v[1])>d.B-.2).reduce((a,v)=>Math.max(a,v[2]),0),8.5);
  if(!shape)assert.equal(+d.F.toFixed(2),kitType?25.48:29.48);
  for(const q of data.parts.filter(q=>['light','foot'].includes(q.zone)))triangles(stl(q));
  assert.equal(steps(p).length,10);
  for(const t of [manual(p,guide(p),[]),guide(p),csv(p),summary(describe(p,d,100),estimate(cost||rates,p,d)),designFile(p)]){
   clean(t);assert.match(t,/KISUFU|dimmer|puck|USB disc/i);
  }
  if(!size){
   const log=()=>{};
   const test=construct(mod,{...p,calibration:true});assert.equal(test.parts.length,(fastener?4:6)+(kitType?0:1));assert.deepEqual(test.issues,[]);
   for(const q of test.parts)triangles(stl(q));
   const parts=construct(mod,p).parts;
   const files=unzipSync(new Uint8Array(await kit(parts,p,log).arrayBuffer()));
   assert.ok(files['usb_cable_cover.stl']);clean(strFromU8(files['Parts.csv']));clean(strFromU8(files['Assembly.txt']));
   const projectFiles=await checkProject(parts,p);
   assert.ok(projectFiles['3D/3dmodel.model']);assert.ok(projectFiles['Metadata/model_settings.config']);
   clean(strFromU8(projectFiles['Metadata/model_settings.config']));
  }
 }
}
console.log('PASS',gallery,'photo frame exports,',cases,'Simple DIY layouts,',pairs,'pair checks, Photo Art and lamp stand exports, 12 sets of fit coupons, STL and 3MF archives, pricing and guides.');
