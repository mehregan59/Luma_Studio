'use strict';
const TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const mix=(a,b,t)=>a+(b-a)*t;
const frac=x=>x-Math.floor(x);
const mod=(x,n)=>(x%n+n)%n;
const profiles=[
 [.4,.64,.86,1,.75,.49,.25],
 [.89,.93,.97,1,.97,.93,.89],
 [1,1,1,1,1,1,1],
 [1,1,1,1,1,1,1],
 [.5,.65,.79,.9,.95,1,.98],
 [.96,.96,.96,.96,.96,.8,.42],
 [.76,.77,.9,1,.91,.72,.68],
 [1,.79,.62,.49,.39,.31,.23]
];
const gallery=[
 ['Kite','Pendant','Faceted pendant',218,140,6,0,0,2,1,'A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds.'],
 ['Twist','Pendant','Spiral pendant',124,224,4,62,0,2,3,'A slender lantern with gently turning edges. Fine botanical patterns follow the spiral.'],
 ['Tide','Wall','Wall sconce',240,125,0,0,0,0,1,'A bowed panorama with a wave along the upper and lower edges. Try a wide photo.'],
 ['Folio','Table','Photo lantern',144,164,4,0,0,0,4,'Four flat faces sit in a slim frame. The model repeats your picture on each side.'],
 ['Bloom','Bedside','Bedside lamp',194,126,0,0,8,1,3,'A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface.'],
 ['Portal','Desk','Portrait light',142,186,0,0,0,0,1,'A flat arched frame with room for a portrait. Try the colour setting with your own picture.'],
 ['Custom','Studio','Your own shade',156,170,0,0,0,1,1,''],
 ['Dune','Pendant','Fluted pendant',244,132,0,0,16,2,1,'A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist.'],
 ['Tile','Flat','Window tile',170,130,0,0,0,3,1,'A flat rectangular lithophane for a window or an existing frame.'],
 ['Bend','Curved','Curved panorama',230,110,0,0,0,3,1,'Wrap a landscape across a gentle arc. Width measures the straight line between the two ends.'],
 ['Arch','Flat','Arched portrait',118,170,0,0,0,3,1,'A soft arch for portraits and tall subjects.'],
 ['Heart','Flat','Heart keepsake',180,164,0,0,0,3,1,'Centre two faces under the lobes or frame a favourite detail.'],
 ['Hex','Flat','Hexagon tile',154,134,0,0,0,3,1,'A six-sided photo tile. Use the same dimensions for a matching collection.'],
 ['Oval','Flat','Oval medallion',124,160,0,0,0,3,1,'Make an oval portrait or set equal dimensions for a circle.'],
 ['Freeform','Custom','Custom photo art',150,175,0,0,0,3,1,'Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges.'],
 ['Aura','Bedside','Soft capsule',148,174,0,0,0,1,1,'A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape.'],
 ['Pebble','Bedside','Sculpted pebble',174,138,0,0,0,1,1,'A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface.'],
 ['Reed','Bedside','Fluted lantern',128,192,0,18,12,1,1,'A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image.'],
 ['Origami','Table','Pleated lantern',150,180,0,40,12,1,1,'Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds.'],
 ['Wave','Table','Rippled lantern',150,185,0,0,10,1,1,'Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo.'],
 ['Moon','Bedside','Globe lamp',170,147,0,0,0,1,1,'A round globe on a short neck. Wrap one panorama around it or combine up to four photos.'],
 ['Pagoda','Table','Tiered lantern',180,200,0,0,0,1,1,'Three stepped tiers narrow towards the top. Place the main subject on the widest tier.'],
 ['Hourglass','Table','Waisted lamp',170,200,0,0,0,1,1,'A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well.'],
 ['Dome','Bedside','Dome night light',170,140,0,0,0,1,1,'A rounded dome with a flat base and a small open top. A close-up works well on the curve.'],
 ['Cone','Table','Tapered shade',170,180,0,0,0,1,1,'A classic tapered shade that wraps your photo evenly from base to rim.'],
 ['Lantern','Table','Hexagon lantern',150,180,6,0,0,1,1,'Six flat faces around one light. Combine up to four photos or wrap one panorama.'],
 ['Fan','Flat','Folding fan',230,108,0,0,0,3,1,'An open fan with a curved top edge. A wide photo or a landscape fills it best.'],
 ['Diamond','Flat','Diamond tile',140,180,0,0,0,3,1,'A square turned on its point. Keep the main subject near the centre.'],
 ['Drop','Flat','Teardrop',124,160,0,0,0,3,1,'A soft drop with a pointed top for portraits or botanical photos.'],
 ['Cloud','Flat','Cloud',200,130,0,0,0,3,1,'A rounded cloud outline for nursery and family photos.'],
 ['Star','Flat','Five-point star',180,171,0,0,0,3,1,'A five-point star. Keep faces in the centre, away from the points.'],
 ['Polaroid','Flat','Instant photo',110,132,0,0,0,3,1,'A photo window with a white border and a wider strip below, like an instant print.'],
 ['Book','Folded','Folding diptych',220,150,0,0,0,3,1,'Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold.']
];
const bedsideProfiles=[
 [.76,.90,1,.98,.95,.88,.78],
 [.76,.93,1,.95,.84,.70,.57],
 [.90,.93,.96,1,.97,.93,.90],
 [.82,.92,.98,1,.98,.92,.82],
 [.9,.94,.98,1,.98,.94,.9],
 [.5,.745,.943,1,.943,.745,.5],
 [1,.72,.86,.6,.72,.46,.5],
 [1,.82,.64,.56,.64,.82,1],
 [1,.985,.94,.86,.74,.56,.3],
 [1,.9,.8,.7,.6,.5,.4],
 [1,1,1,1,1,1,1]
];
// One-line card explanations, written with AI from each preset's dimensions, profile, relief wall and default light.
// tests/bedside.cjs checks them against the preset data. Regenerate when a preset's defaults change.
const cardNotes={
 15:'148×174 mm rounded capsule, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm',
 16:'174×138 mm bulging, tapered top, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm',
 17:'128×192 mm 12 flutes, 18° twist, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm',
 0:'218×140 mm 6-face diamond, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm',
 1:'124×224 mm 4 sides, 62° twist, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm',
 7:'244×132 mm 16 flutes, top taper, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm',
 2:'240×125 mm bowed panel, wavy top/base, relief wall 1–2.8 mm, USB LED strip 500 mm',
 3:'144×164 mm 4 flat sides, relief wall 1–2.8 mm, USB LED strip 1550 mm',
 4:'194×126 mm flared 8-petal scalloped rim, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm',
 5:'142×186 mm flat panel, arched top, relief wall 1–2.8 mm, USB LED strip 425 mm'
};
// Printable shade presets: the three bedside lamps and the shapes added after them.
const bedside=i=>i>=15&&i<=25;
const BOOK=32,STAR=30,POLAROID=31;
const samples=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6];
const isArt=s=>s.i>=8&&s.i<=14||s.i>=26&&s.i<=32;
const panel=s=>isArt(s)||s.i===2||s.i===5;
const allowed=i=>isArt({i})?[3,0,1,4]:i===6?[0,1,2]:[0,1,7].includes(i)?[2]:[0,1];
function start(i){
 const [, , ,w,h,sides,twist,ribs,power,repeats]=gallery[i];
 return {...globalThis.Wind.options,...(globalThis.LumaSettings?.colourDefaults||{}),matchBase:1,i,w,h,sides,twist,ribs,power,repeats,r:i===14?[.67,.88,1,.85,.66,.84,.68]:(bedside(i)?bedsideProfiles[i-15]:profiles[i]||profiles[3]).slice(),low:1,high:2.8,
    photoLayout:0,picture:samples[i],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:false,glow:0,colour:i===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:panel({i})?6:8,tapeH:panel({i})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2000,cut:25,arc:i===BOOK?60:80,brightness:100,origin:i,
    frame:i===BOOK?0:1,fastener:1,bezel:[11,27,30].includes(i)?22:[12,26,28,29].includes(i)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],
    stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,
    recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:teaDesigns[0][1].slice()}
}
// Remix keeps the photo, light and base choices while moving to the editable shell.
function customShade(source){
 const fresh=start(6);fresh.origin=source.i===6?source.origin:source.i;
 for(const k of ['w','h','r','sides','ribs','twist','power','picture','repeats','contrast','tone','gamma','invert','glow','zoom','offset','vertical','holder','tape','tapeH','cut','bend','length','brightness','mounts','clipStep','clipLift','grip','treeRise','treeLean','treeStem','bough','pedestal','finish','baseFinish','matchBase','low','high'])if(!panel(source)||!['tape','tapeH'].includes(k))fresh[k]=structuredClone(source[k]);
 if(fresh.mounts>1)fresh.mounts=1;
 if(source.i===2||source.i===5)fresh.repeats=source.picture===6?1:3;
 return fresh
}
const roundMM=x=>Math.round(x*100)/100;
function measured(s){return isArt(s)&&s.frame===2}
function syncInsert(s){
 if(measured(s)){s.w=roundMM(s.recessW-2*s.gap);s.h=roundMM(s.recessH-2*s.gap)}
}
// Width and height describe the removable insert. Depth is measured behind its flat back.

// Profile along the front-to-back axis. The square around the circular
// recess reserves material even when an outline handle is pulled inward.
const teaDesigns=[
 ['Lagoon',[.08,.68,1,.91,.77,.44,.05]],
 ['Prism',[.5,1,.84,.35,.29,.26,.23]],
 ['Manta',[1,.74,.19,.12,.19,.65,1]],
 ['Petal',[.14,.92,.34,.96,.19,.77,.05]]
];
function teaSizing(s){
 const pitch=s.teaD+7.8;
 const visible=measured(s)?s.sightW:s.w-2*s.lip;
 const height=measured(s)?s.sightH:s.h-2*s.lip;
 // Planning heuristics only. Optical output depends on the actual LED and print.
 const maxCount=Math.max(0,Math.min(4,Math.floor((visible-12+1e-6)/pitch)));
 const suggested=Math.max(1,Math.min(4,Math.ceil(visible/100)));
 const count=Math.max(1,Math.min(maxCount,s.teaCount||suggested));
 const clipped=s.teaCount>maxCount;
 const tall=height>105,wide=visible/count>100;
 const deep=(measured(s)?s.stockDepth:s.depth)+s.setback+(s.i===9?s.w*.5*Math.tan(s.arc*Math.PI/720):0)>62;
 const dim=tall||wide||deep;
 const note=[];
 if(clipped)note.push('Reduced to '+count+' to fit this width.');
 if(wide){
  note.push('The edges may look dark.');
  if(maxCount>=suggested)note.push('Try '+suggested+' LED tea lights.');
 }
 if(tall)note.push('The top may look dark even with more lights along the base.');
 if(deep&&!wide&&!tall)note.push('The image may look dark at this distance.');
 if(dim)note.push(measured(s)?'Consider a strip backlight in a suitably deep frame or use a smaller lithophane.':'Consider an LED strip backlight or reduce the lithophane size.');
 else note.push('Allow for a soft glow. Test brightness with your actual LED and print.');
 const tip=note.join(' ');
 // Spread the LEDs across the window while preserving the recess wall and spacing.
 const room=count>1?(visible-12-pitch)/(count-1):100;
 const spacing=Math.max(pitch,Math.min(100,visible/count,room));
 return {pitch,spacing,maxCount,suggested,count,tall,wide,deep,clipped,dim,tip}
}
function teaPlan(s,g){
 const r=s.teaD/2+.4,A=r+3.5,slot=g.slot/2,lip=slot+5;
 const center=-lip-s.setback-A,front=lip+13,back=center-A-12;
 const z=[front,lip,-lip,center+A,center,center-A,back];
 const guide=teaSizing(s),count=guide.count,extra=guide.spacing*(count-1)/2;
 const centres=Array.from({length:count},(_,i)=>(2*i+1-count)*guide.spacing/2);
 const max=Math.max(extra+A+6+(s.spread-38)*.24,g.W*s.spread/200);
 const limits=[10,20,20,A+3+extra,A+3+extra,A+3+extra,10];
 const half=(i,k)=>{
  const t=(i+k)/6;
  const f=s.teaStyle===1?mix(s.plan[i],s.plan[i+1],k):profile({i:14,r:s.plan},t);
  const min=limits;
  return mix(mix(min[i],min[i+1],k),max,f)
 };
 const rows=[],steps=[12,10,12,16,16,12];
 let maxWidth=0;
 for(let i=0;i<6;i++)for(let j=0;j<=steps[i];j++){
  if(j===0&&i)continue;
  const k=j/steps[i],d=mix(z[i],z[i+1],k),x=half(i,k);
  rows.push({x,d,stage:i+k});maxWidth=Math.max(maxWidth,2*x)
 }
 // Extra stations at both walls of the U channel.
 for(let sign of [1,-1]){
  const d=sign*slot,idx=rows.findIndex(o=>o.d<d);
  if(Math.abs(rows[idx-1].d-d)<1e-5)continue;
  if(Math.abs(rows[idx].d-d)<1e-5)continue;
  const {x,stage}=rows[idx-1],k=(d-rows[idx-1].d)/(rows[idx].d-rows[idx-1].d);
  rows.splice(idx,0,{x:mix(x,rows[idx].x,k),stage:mix(stage,rows[idx].stage,k),d})
 }
 return {r,A,slot,lip,center,front,back,z,max,rows,maxWidth,depth:front-back,half,guide,count,extra,limits,centres}
}


function artSize(s){
 const stock=measured(s),bare=!s.frame;
 const W=bare?s.w:stock?s.stockW:s.w+2*(s.gap+s.bezel);
 const H=bare?s.h:stock?s.stockH:s.h+2*(s.gap+s.bezel);
 const curve=s.i===9?s.w*.5*Math.tan(s.arc*Math.PI/720):0;
 const depth=bare?0:stock?s.stockDepth-s.high:s.depth;
 const front=bare?s.high:stock?s.stockT-depth:curve+s.high+2.35+4*Math.max(...s.mould);
 const seat=depth+front,stand=!!s.stand;
 // An open Bend keeps one thickness along its arc, so its stand slot follows the arc.
 const bow=s.i===BOOK?s.w*.5*Math.tan(s.arc*Math.PI/360):s.i===9&&s.power>=2?curve:0,hold=seat-(bare?0:bow);
 // The rear facets of a curved frame span its border width and sag behind
 // the arc. Give the rear wall that much extra room on a tight arc.
 const half=s.arc*Math.PI/360,ease=bow&&!bare?Math.min(8,s.bezel**2*Math.sin(half)/(4*s.w*Math.cos(half)**3)):0;
 const mid=(front-(bare?0:bow)-depth-ease)/2;
 const slim=stand&&s.stand===7;
 // A bare insert stands in a closer, deeper slot than a framed one.
 const width=slim?W*([11,13,27,28,30].includes(s.i)?.69:.98):W*s.spread/100,slot=hold+(s.i===BOOK?.5/Math.cos(half):bare&&s.stand!==3?.5:.8)+ease,lip=bare&&s.stand!==3?9:5;
 const reach=slim?Math.max(slot+(bare?26:10),H*([11,27,30].includes(s.i)?.34:.28)):slot+s.reach,foot=stand?s.lift:0;
 const geom={W,H,curve,depth,front,seat,width,reach,slot,foot,stand,lip,bare,bow,mid};
 if(stand&&s.stand===3){
  const tea=teaPlan(s,geom);
  Object.assign(geom,{tea,reach:tea.depth,width:tea.maxWidth,foot:s.teaBase})
 }
 return geom
}
function minTray(s,p=s.power){
 // Rear skin, tape or puck, air gap and diffuser.
 return p===0?3.6+Math.max(8,s.tapeH)+6+1.5:p===1?3.6+8+6+1.5:5
}
function frameIssue(s){
 if(!isArt(s))return '';
 if(measured(s)){
  if(s.i!==8)return 'A measured rectangular frame needs a flat Tile insert.';
  if(s.w<80||s.w>350||s.h<80||s.h>350)return 'The resulting insert must be 80–350 mm on each side.';
  if(s.stockW<=s.recessW||s.stockH<=s.recessH||s.stockT<=s.stockDepth)return 'Check the outside dimensions. Each must exceed the matching recess measurement.';
  if(s.w-s.sightW<2||s.h-s.sightH<2)return 'Leave at least 1 mm of overlap per edge beyond the visible window.';
  if(s.stockDepth<s.high+.3)return 'The relief needs more recess depth. Reduce the shadows or use a deeper frame.';
 }
 return ''
}
function hardware(s){
 if(s.power===4){const c=teaSizing(s);return {name:c.count+' × LED tea light'+(c.count===1?'':'s'),opening:roundMM(s.teaD+.8),count:c.count,brightnessAdvice:c.tip}}
 if(s.power===3)return {name:'Daylight',opening:0};
 if(s.power===2)return {name:'E'+s.holder+' · Ø42 mm shade',opening:42,top:true,adapter:s.holder===14?28:0};
 if(s.power===1)return {name:'USB · Ø60 × 8 mm',opening:60.6,top:false};
 const q=routeFor(s),side=q.tower?2*q.inner:0;
 return {name:(q.tower?'USB wrap · ':'USB side bend · ')+s.tape+' mm strip',supply:'5 V USB with inline dimmer',sources:globalThis.Wind.supplies(q.tower),mounts:q.clips.length,clipPairs:s.mounts===1?q.clips.length:0,sections:q.runs?.map(r=>r.mm),links:q.joins?.length,level:s.brightness/10,opening:q.tower?Math.ceil(side+2*s.tapeH+12):0,top:false,core:side,side,len:q.tower?q.rise+s.tape:q.outer*2+s.tape,count:q.total?1:0,total:q.total,turns:q.turns,path:q.name}
}
// Largest centred lighting circle on a planar carrier, with room for
// the keeper and return lead. Shift the circle away from heart lobes.
const routeMemo=new WeakMap();
function lightCircle(s){
 const m=Math.min(s.w,s.h);
 if(s.i===2)return [Math.min(.428*s.h,s.w/2),0];
 if(s.i===5){const r=Math.min(s.w/2,s.h/2);return [r,r-s.h/2]}
 if(!isArt(s))return [m/2,0];
 let best=0,axis=0;
 for(let j=-10;j<=10;j++){
  const y=s.h*j/50;
  let r=m/2;
  for(let i=0;i<=120;i++){
   const k=i/120;
   for(const [u,t] of [[k,0],[k,1],[0,k],[1,k]]){
    const p=tilePoint(s,u,t);r=Math.min(r,Math.hypot(p[0],(p[1]-.5)*s.h-y))
   }
  }
  if(r>best+1e-5||Math.abs(r-best)<1e-5&&Math.abs(y)<Math.abs(axis)){best=r;axis=y}
 }
 return [best,axis]
}
function carrierOutline(s){
 if(isArt(s))return boundaryOf(s,0,96);
 const a=[],b=[];
 for(let i=0;i<=120;i++){
  const u=i/120,x=(u-.5)*s.w,h=s.i===5?0:.061*s.h*Math.sin(TAU*u);
  a.push([x,-s.h/2+h]);b.unshift([x,s.h/2+h-(s.i===5?Math.min(s.w*.5,s.h*.59)*(1-Math.sqrt(1-(2*u-1)**2)):0)])
 }
 return a.concat(b)
}
function routeFor(s){
 const key=[s.i,s.w,s.h,s.tape,s.tapeH,s.length,s.cut,s.bend,s.r,s.mounts,s.clipStep,s.depth,s.arc,...Object.keys(globalThis.Wind.options).map(k=>s[k])].join('/');
 const old=routeMemo.get(s);if(old&&old.key===key)return old.value;
 const [r,cy]=panel(s)?lightCircle(s):[0,0];
 const core=panel(s)?null:Math.max(s.bend,clamp(s.w*.166,21,35));
 const kind=s.i===13?(Math.abs(s.w-s.h)<2?'round':'oval'):'rect';
 const outline=panel(s)?carrierOutline(s):null;
 const value=globalThis.Wind.flat({...s,kind,outline,clearHeight:(isArt(s)?artSize(s).depth:minTray(s))-3.6,radius:r-5-s.tape/2,cy,core,height:s.h-22,tape:s.tape,thick:s.tapeH,length:s.length,cut:s.cut,bend:s.bend,mounts:s.mounts,clipStep:s.clipStep});
 routeMemo.set(s,{key,value});return value
}
const bloomBlock='Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.';
function throat(s){
 const hw=hardware(s),f=s.sides>=3?Math.cos(Math.PI/s.sides)*(s.i===3?Math.SQRT2:1):1;
 const flutes=s.ribs?.91:1;
 // Monotone profiles have no internal extrema between handles. Use the
 // polygon inradius and deepest flute, including when a section is twisted.
 const end=s.power===0?Math.min(1,(hw.len+10)/s.h):10/s.h;
 let t=0,raw=s.r[0];
 for(let k=1;k<=6;k++){
  const z=Math.min(k/6,end),v=profile(s,z);
  if(v<raw){raw=v;t=z}
  if(z===end)break
 }
 return {available:Math.floor((s.w*raw*f*flutes-8)*10)/10,z:Math.round(t*s.h),minimum:Math.ceil((hw.opening+8)/(raw*f*flutes))}
}
function fitIssue(s){
 if(!allowed(s.i).includes(s.power))return 'This light is incompatible with the selected shape.';
 if(s.i===BOOK&&(s.frame||s.power!==3))return bookOnly;
 if(s.i===27&&s.stand===3)return pointOnly;
 if(frameIssue(s))return frameIssue(s);
 if(isArt(s)&&((s.power===4)!==(s.stand===3)))return 'Choose a compatible stand and light.';
 if(s.power===4){
  if(teaSizing(s).maxCount<1)return 'The visible width is too small for this LED recess. Use a smaller LED or a wider frame.';
  const g=artSize(s);
  if(s.teaH-4<(g.H-(measured(s)?s.sightH:s.h-2*s.lip))/2+4)return 'The LED sits below the window. Choose a taller LED or a narrower bottom border.';
  return ''
 }
 if(s.power===3||s.power===2)return '';
 if(isArt(s)){
  if(!s.frame)return frameless;
  const available=artSize(s).depth;
  if(available+1e-6<minTray(s))return 'This light needs '+roundMM(minTray(s))+' mm behind the insert. Only '+roundMM(available)+' mm is available.';
 }
 if(panel(s)){
  if(s.power===1&&lightCircle(s)[0]<33.5)return 'A Ø60 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.';
 }
 if(s.power===0&&(s.i===4||s.origin===4))return bloomBlock;
 const hw=hardware(s);
 if(s.power===0){
  if(routeFor(s).error)return routeFor(s).error;
 }
 if(!panel(s)){
  const m=throat(s);
  if(m.available<hw.opening)return 'At '+m.z+' mm from the base, the profile allows Ø'+m.available+' mm. '+(s.power===0?'The wired tower':'The USB seat')+' needs Ø'+hw.opening+' mm. '+(m.minimum<=350?'Increase width to at least '+m.minimum+' mm or widen the profile.':'Widen the profile or use another light.');
 }
 return ''
}
const pointOnly='Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.';
const bookOnly='Book uses daylight and a frameless fold. Add a matching folded stand if desired.';
const frameless='USB lights need a frame. A frameless picture uses daylight or an LED tea light.';
function withLight(s,power){
 const config={...s,power};
 if(isArt(s)&&power<2)config.fastener=1;
 if(isArt(s)&&power===4){
  config.stand=3;
  return config
 }
 if(isArt(s)&&config.stand===3)config.stand=7;
 if(isArt(s)&&power!==3&&s.frame===1){
  // The tapered edges need wider screw lands than the daylight defaults.
  if(power<2&&[26,28].includes(s.i)&&s.bezel===16)config.bezel=22;
  config.depth=Math.max(s.depth,Math.ceil(minTray(s,power)))
 }
 return config
}
function choiceIssue(s,p){
 if(!allowed(s.i).includes(p))return 'Unavailable for this shape.';
 if(s.i===BOOK&&p!==3)return bookOnly;
 if(p===3||p===2)return '';
 if(isArt(s)&&!s.frame&&p<2)return frameless;
 const next=withLight(s,p);
 // A user must be able to select the strip in order to edit the route.
 // Keep hard size and fixture exclusions, and block exports on a bad fit.
 const reason=fitIssue(next);
 if(p===0&&panel(next)&&reason&&reason===routeFor(next).error)return '';
 return reason
}
function border(s,t){
 const top=s.power===2,d=(top?1-t:t)*s.h;
 const end=top?Math.min(50,s.h*.29):Math.min(32,s.h*.24);
 return clamp((d-(top?3:10))/end,0,1)
}
function wall(s,t,lum){
 return mix(4,mix(s.high,s.low,lum),border(s,t))
}
// Five-point star. The unit square maps to the star around its centre, so the
// four square edges follow the outline and the picture grid stays well formed.
function starRadius(th){
 const step=TAU/5,d=mod(th-Math.PI/2,step),f=d<=step/2?d:step-d,x=.55*Math.cos(step/2),y=.55*Math.sin(step/2);
 return y/(Math.cos(f)*y-Math.sin(f)*(x-1))
}
function starPoint(s,u,t){
 const px=2*u-1,py=2*t-1,m=Math.max(Math.abs(px),Math.abs(py));
 if(m<1e-9)return [0,.809017/1.809017,0];
 // The four corners of the square sit on four points of the star and the fifth
 // point sits mid-way along the top edge, so every corner of the outline lies on a grid line.
 // Easing the angle towards each corner keeps the cells beside a point from folding over.
 const k=Math.PI/5,ease=q=>1.5*q-.5*q*q*q;
 const th=Math.abs(px)>=Math.abs(py)?(px>0?-.1:1.1)*Math.PI+k*ease(py/px):py>0?.5*Math.PI-2*k*ease(px/py):1.5*Math.PI-k*ease(px/py),r=m*starRadius(th);
 return [r*Math.cos(th)/.9510565*s.w/2,(r*Math.sin(th)+.809017)/1.809017,0]
}
// Photo window of the instant-photo tile as fractions of the tile, measured from the top left.
function photoWindow(s){
 if(s.i!==POLAROID)return null;
 const m=.06*s.w;return {x:m/s.w,y:m/s.h,w:1-2*m/s.w,h:1-m/s.h-.22}
}
function tilePoint(s,u,t){
 const a=2*u-1,v=Math.abs(a),q=Math.min(.99999,v);
 let lo=0,hi=1,z=0;
 if(s.i===5)hi=1-Math.min(.59,s.w/(2*s.h))*(1-Math.sqrt(Math.max(0,1-a*a)));
 if(s.i===2){
  const R=s.w/(2*Math.sin(.725));
  return [(u-.5)*s.w,t+.061*Math.sin(TAU*u),Math.sqrt(R*R-(a*s.w*.5)**2)-R*Math.cos(.725)]
 }
 if(s.i===14)return [(u-.5)*s.w*profile(s,t),t,0];
 if(s.i===STAR)return starPoint(s,u,t);
 if(s.i===9){
  const half=s.arc*Math.PI/360,R=s.w/(2*Math.sin(half));
  z=Math.sqrt(R*R-(a*s.w*.5)**2)-R*Math.cos(half)
 }else if(s.i===10)hi=1-Math.min(.58,s.w/(2*s.h))*(1-Math.sqrt(1-a*a));
 else if(s.i===11){lo=.66*q**1.25;hi=.66+.34*Math.sqrt(1-(2*q-1)**2)}
 else if(s.i===12){lo=Math.max(0,q-.5);hi=1-lo}
 else if(s.i===13){lo=.5-.5*Math.sqrt(1-q*q);hi=1-lo}
 else if(s.i===26){
  // Open fan: 140° between the two straight sides, inner radius 35% of the outer one.
  const x=q*.9396926,y=x<=.3288924?Math.sqrt(.1225-x*x):x/2.7474774;
  lo=(y-.119707)/.880293;hi=(Math.sqrt(1-x*x)-.119707)/.880293
 }
 else if(s.i===27){lo=.5*q;hi=1-lo}
 else if(s.i===28){lo=.5-.5*Math.sqrt(1-q*q);hi=.5+.5*(1-q)**1.25}
 else if(s.i===29){
  const side=q>=.1?.36*Math.sqrt(Math.max(0,1-((q-.55)/.45)**2)):-1;
  hi=Math.max(q<.52?.55+.45*Math.sqrt(1-(q/.52)**2):0,side<0?0:.36+side);
  lo=q>.55?.36-side:0
 }
 else if(s.i===BOOK)z=v*s.w*.5*Math.tan(s.arc*Math.PI/360);
 // Truncate sub-millimetre tips to leave a usable edge.
 const pad=Math.max(0,1.2/s.h-(hi-lo))*.5;
 return [(u-.5)*s.w,mix(lo-pad,hi+pad,t),z]
}
// Monotone cubic interpolation through seven editable radii. All sections stay star-shaped.
function profile(s,t){
 const v=clamp(6*t,0,6),n=Math.min(5,Math.floor(v)),u=v-n,a=s.r[n],b=s.r[n+1];
 if(s.i===0||s.i===3||s.i===21)return mix(a,b,u);
 const m=(x,y)=>x*y>0?2*x*y/(x+y):0;
 const l=n===0?b-a:m(a-s.r[n-1],b-a),r=n===5?b-a:m(b-a,s.r[n+2]-b);
 return a+u*(l+u*(3*(b-a)-2*l-r+u*(l+r-2*(b-a))))
}
function shadeOpening(s){
 if(s.power===1)return 60.6;
 if(s.power===2)return 42;
 return Math.ceil(2*Math.max(s.bend,clamp(s.w*.166,21,35))+2*s.tapeH+12)
}
function radius(s,theta,t){
 const n=s.sides,angle=theta-s.twist/360*TAU*(t-.5);
 let a=s.w/2*profile(s,t);
 if(n>=3){
  let x=mod(angle+Math.PI/n,TAU/n)-Math.PI/n;
  let m=Math.cos(Math.PI/n)/Math.cos(x);
  if(s.i===3)m*=Math.SQRT2;
  if(s.i===1)m=mix(1,m,.72);
  a*=m
 }
 if(s.ribs){
  // Origami folds are straight pleats. Wave sways its flutes from side to side with height.
  const turn=s.ribs*(angle+(s.i===19?.3*Math.sin(TAU*t):0));
  a*=s.i===18?1-.2*Math.abs(frac(turn/TAU)-.5):1-(s.i===19?.07:.045)*(1-Math.cos(turn))
 }
 if(s.power<2||s.power===2){
  a=mix(shadeOpening(s)/2+4,a,border(s,t));
  if(s.power<2)a+=2*clamp((2.3-t*s.h)/.6,0,1)
 }
 return a
}
function analyse(s){
 let peak=0,diam=0,min=Infinity;
 for(let j=0;j<=96;j++){
   let prev=radius(s,TAU*j/96,0);
   for(let k=1;k<=90;k++){
    let r=radius(s,TAU*j/96,k/90);peak=Math.max(peak,Math.abs(r-prev)*90/s.h);diam=Math.max(diam,2*r,2*prev);min=Math.min(min,r,prev);prev=r
   }
 }
 return {slope:Math.round(Math.atan(peak)*360/TAU),span:Math.round(diam),neck:Math.floor(2*(min-s.high))}
}
// Sample a picture using angular position. Fade to a consistent thickness at joins and rims.
function tone(s,pic,u,t){
 const multi=s.picture===7&&s.photos?.length>1;const f=panel(s)?u:frac(.5+(photoU(s,u,t)-.5)*(multi?1:s.repeats));
 const u0=clamp(f,0,1)*(pic.w-1),v0=(1-clamp(t,0,1))*(pic.h-1);
 const ix=Math.floor(u0),iy=Math.floor(v0),p=(ix+iy*pic.w)*4;
 const contrast=multi||pic.edited?1:s.contrast,z=pic.rgba;
 const light=i=>z[i]*.2126+z[i+1]*.7152+z[i+2]*.0722;
 const dx=ix===pic.w-1?0:4,dy=iy===pic.h-1?0:4*pic.w;
 const l=mix(mix(light(p),light(p+dx),u0-ix),mix(light(p+dy),light(p+dy+dx),u0-ix),v0-iy);
 const lum=clamp((l/255-.5)*contrast+.5,0,1);
 return mix(.52,lum,Math.min(1,Math.min(f,1-f)*60,Math.min(t,1-t)*s.h/2.5))
}
function dimensions(s){
 const width=panel(s)?s.w:wrapWidth(s),target=Math.max(.06,s.pitch??.2);
 // Bound the size of one binary STL before allocating it, especially on phones.
 const pitch=target;
 if(panel(s)){
   const cols=4*Math.ceil(s.w/pitch/4),rows=Math.ceil(s.h/pitch);
   return {cols,rows,triangles:4*(cols*rows+cols+rows)}
 }
 let m=s.sides||6;
 const cols=Math.ceil(Math.max(64,width/pitch)/m)*m,rows=Math.ceil(s.h/pitch);
 return {cols,rows,triangles:4*cols*(rows+1)}
}
// Closed annular wall, open at both ends. Coordinates are in millimetres, Z up.
function testSTL(s,pic,indexed=false){

 if(!allowed(s.i).includes(s.power)||![14,27].includes(s.holder)||fitIssue(s))throw Error('Review the lighting fit.');
 const {cols,rows,triangles}=dimensions(s);
 if(triangles>24000000)throw Error('Large print. Increase image spacing or reduce the size. No detail was silently removed.');
 const xyz=indexed?new Float32Array(6*(cols+1)*(rows+1)):null,ids=indexed?new Uint32Array(3*triangles):null;
 let next=0,offset=0;
 const finish=()=>indexed?{v:xyz.subarray(0,next*3),t:ids}:b;
 const b=new ArrayBuffer(indexed?84:84+50*triangles),dv=new DataView(b);
 dv.setUint32(80,triangles,true);
 let pos=84;
 function f(x){dv.setFloat32(pos,x,true);pos+=4}
 function face(a,b,c){
  const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],i=c[0]-a[0],j=c[1]-a[1],k=c[2]-a[2];
  const x=v*k-w*j,y=w*i-u*k,z=u*j-v*i,len=Math.hypot(x,y,z);
  if(!(len>1e-10))throw Error('Degenerate face. Change the outline.');
  if(indexed){
   for(const p of [a,b,c]){
    if(p.id===undefined){p.id=next++;xyz.set(p,3*p.id)}
    ids[offset++]=p.id
   }
   return
  }
  f(x/len);f(y/len);f(z/len);for(const q of [a,b,c]){f(q[0]);f(q[1]);f(q[2])}pos+=2
 }
 if(panel(s)){
  const quad=(a,b,c,d)=>{face(a,b,c);face(a,c,d)};
  let prev;
  for(let j=0;j<=rows;j++){
   let row=[];
   for(let i=0;i<=cols;i++){
    let u=i/cols,[x,v,z]=tilePoint(s,u,j/rows),y=v*s.h;
    const h=mix(s.high,s.low,tone(s,pic,clamp(x/s.w+.5,0,1),v));
    let B=[x,y,z],F=[x,y,z+h];row.push([B,F]);
    if(i){
     const [a,b]=row[i-1];
     if(j===0)quad(a,B,F,b);
     if(j===rows)quad(a,b,F,B);
     if(j){
      const [c,d]=prev[i-1],[e,f]=prev[i];
      quad(d,f,F,b);quad(c,a,B,e)
     }
    }
    if(j&&(!i||i===cols)){
     const [a,b]=prev[i];
     if(i)quad(a,B,F,b);else quad(a,b,F,B)
    }
   }
   prev=row
  }
  if(indexed?offset!==ids.length:pos!==b.byteLength)throw Error('Incomplete file.');
  return finish()
 }
 function ring(k){
  let a=[],b=[],t=k/rows,z=t*s.h;
  for(let i=0;i<cols;i++){
   const u=i/cols,theta=TAU*(u-.5),r=radius(s,theta,t),x=Math.sin(theta),y=-Math.cos(theta);
   const inner=r-wall(s,t,tone(s,pic,u,t))-(s.power<2?2*clamp((2.3-z)/.6,0,1):0);
   if(!(inner>1))throw Error('Increase the neck diameter.');
   a.push([x*r,y*r,z]);b.push([x*inner,y*inner,z])
  }
  return [a,b]
 }
 function join(a,b){
  for(let j=0;j<cols;j++){
   let r=(j+1)%cols;face(a[j],a[r],b[r]);face(a[j],b[r],b[j])
  }
 }
 let [a,b0]=ring(0);join(b0,a);
 for(let i=1;i<=rows;i++){
  const [c,d]=ring(i);join(a,c);join(d,b0);a=c;b0=d
 }
 join(a,b0);
 if(indexed?offset!==ids.length:pos!==b.byteLength)throw Error('Incomplete file.');
 return finish()
}
if(typeof module!=='undefined')module.exports={photoWindow,bedside,isArt,gallery,lightCircle,teaSizing,artSize,frameIssue,withLight,choiceIssue,minTray,syncInsert,throat,start,analyse,testSTL,dimensions,hardware,fitIssue,allowed,tilePoint,radius,wall};

// Surface coordinates shared by crop fitting and colour exports.
function wrapWidth(s){
 if(panel(s))return s.w;
 let total=0,prev;
 for(let i=0;i<=720;i++){const a=(i/720-.5)*TAU,r=radius(s,a,.5),p=[r*Math.sin(a),-r*Math.cos(a)];if(prev)total+=Math.hypot(p[0]-prev[0],p[1]-prev[1]);prev=p}return total;
}
function photoOutline(s){
 const points=[],at=(u,t)=>{if(s.i===5){const k=Math.min(s.w*.5,s.h*.59);return [(u-.5)*s.w,t*(s.h-k+k*Math.sqrt(Math.max(0,1-(2*u-1)**2)))-s.h/2]}if(s.i===2)return [(u-.5)*s.w,(t-.5)*s.h+.061*s.h*Math.sin(TAU*u)];const [x,v]=tilePoint(s,u,t);return [x,(v-.5)*s.h]};
 for(let edge=0;edge<4;edge++)for(let j=0;j<128;j++){const k=j/128;points.push(at(edge===0?k:edge===1?1:edge===2?1-k:0,edge===0?0:edge===1?k:edge===2?1:1-k))}return points;
}
globalThis.LumaGallerySurface={wrapWidth,outline:photoOutline,radius,panel,tilePoint,isArt,photoWindow,BOOK};

const photoSurfaceMemo=new WeakMap();
function photoSurface(s){
 const key=[s.w,s.sides,s.ribs,s.r,s.power,s.holder,s.twist].join('/'),old=photoSurfaceMemo.get(s);if(old?.key===key)return old;
 const lengths=[0],N=720;let prev;
 for(let j=0;j<=N;j++){const a=(j/N-.5)*TAU,r=radius(s,a,.5),p=[r*Math.sin(a),-r*Math.cos(a)];if(prev)lengths.push(lengths.at(-1)+Math.hypot(p[0]-prev[0],p[1]-prev[1]));prev=p}
 const total=lengths.at(-1);const value={key,lengths:Float64Array.from(lengths,x=>x/total),total};photoSurfaceMemo.set(s,value);return value;
}
function photoU(s,u,t){const a=frac(u-s.twist/360*(t-.5))*720,j=Math.floor(a),lengths=photoSurface(s).lengths;return mix(lengths[j],lengths[j+1],a-j)}
function photoAngle(s,u,t){const lengths=photoSurface(s).lengths;let lo=0,hi=720;while(hi-lo>1){const k=(lo+hi)>>1;if(lengths[k]>u)hi=k;else lo=k}const f=(lo+(u-lengths[lo])/(lengths[hi]-lengths[lo]))/720;return (f-.5)*TAU+s.twist/360*TAU*(t-.5)}
Object.assign(globalThis.LumaGallerySurface,{photoU,photoAngle});
