// Powered Photo art uses the exact front mesh from the gallery. Work in
// millimetres, measuring Z from the outside of its removable back.
import {zipSync,strToU8} from 'fflate';
import {retainers,coupon} from './retainers.mjs';
import {mark} from './revo.mjs';
import {stl} from './print.mjs';

function stations(inner,outer){
 function edge(poly,y){
  let x=-Infinity;
  for(let j=0;j<poly.length;j++){
   const u=poly[j][0],v=poly[j][1],q=poly[(j+1)%poly.length],a=q[0],b=q[1];
   if((v<=y&&y<b)||(b<=y&&y<v))x=Math.max(x,u+(a-u)*(y-v)/(b-v));
  }
  return x
 }
 const H=Math.max(...inner.map(p=>p[1]))-Math.min(...inner.map(p=>p[1]));
 const sites=[];
 // Choose two broad sections of each side. The entire slot and its lands
 // must fit even on a sloping or highly curved border.
 for(const sign of [-1,1]){
  let best=-Infinity,site;
  for(let k=0;k<=70;k++){
   const y=sign*(8+H*.004*k);
   let lo=Infinity,hi=-Infinity,out=Infinity;
   for(let j=-22;j<=22;j++){
    const a=edge(inner,y+j*.25);
    lo=Math.min(lo,a);hi=Math.max(hi,a);out=Math.min(out,edge(outer,y+j*.25));
   }
   const x=hi+.35,score=-(hi-lo)-Math.abs(sign*y-.18*H)*.18;
   if(lo>12&&out-x>8.85&&score>best){best=score;site={x,y,reach:x-lo+1.6}}
  }
  if(!site)throw Error('Increase the border width to leave room for the four fasteners. Try 22 mm or more.');
  sites.push(site)
 }
 return sites
}

export function pairedArt(mod,{s,tris,inner,outer,cy,route}){
 const M=mod.Manifold,C=mod.CrossSection;
 const cube=(a,b,c,x,y,z)=>M.cube([a,b,c]).translate([x,y,z]);
 const slot=(x0,x1,y,z0,z1)=>cube(x1-x0,y,z1-z0,x0,-y/2,z0);
 const disk=(r,z0,z1,x,y)=>M.cylinder(z1-z0,r,r,64).translate([x,y,z0]);
 const xz=(points,w)=>M.extrude([points],w).translate([0,0,-w/2]).rotate([90,0,0]);
 const verts=[],ids=[],seen=new Map();
 for(const tri of tris)for(const p of tri.slice(0,3)){
  const a=[p[0],p[1],p[2]+s.depth].map(Math.fround),key=a.join(',');
  if(!seen.has(key)){seen.set(key,verts.length/3);verts.push(...a)}
  ids.push(seen.get(key))
 }
 const mesh=()=>new M(new mod.Mesh({numProp:3,vertProperties:Float32Array.from(verts),triVerts:Uint32Array.from(ids)}));
 let front=mesh();
 if(front.volume()<0){ids.reverse();front=mesh()}
 const outline=new C([inner],'EvenOdd').offset(-.32,'Miter',2);
 // A shallow flange covers the gap around the slide-in carrier.
 const seat=outline.extrude(3.6).add(outline.offset(1.95,'Round').extrude(1.4));
 const rim=outline.subtract(outline.offset(-1.9,'Miter',2)).extrude(s.depth-2.08).translate([0,0,1.88])
  .subtract(cube(9,390,s.depth+1,-4.5,-390,0));
 const parts=[seat,rim],tools=[outline.offset(2.27,"Round").extrude(1.95).translate([0,0,-.35])],drills=[];
 const hook=xz([[0,1.8],[1.22,1.8],[1.22,10.36],[1.94,10.53],[1.94,11.02],[1.22,12.37],[0,12.37]],6.4).translate([3,0,0]);
 const socket=slot(1.84,4.52,7,1.95,12.85).add(slot(2.8,400,7,10.09,12.85));
 for(const {x,y,reach} of stations(inner,outer))for(const side of [-1,1]){
  const at=m=>m.rotate([0,0,side===1?0:180]).translate([side*x,y,0]);
  parts.push(at(slot(-reach,8,9,0,2)));
  tools.push(at(slot(-reach-.3,8.35,9.7,-.5,2.24)));
  if(s.fastener){
   drills.push(at(disk(1.7,-.4,2.5,4,0)));
   tools.push(at(disk(2,2,7.84,4,0)));
  }else{
   parts.push(at(hook));tools.push(at(socket))
  }
 }
 let mounts;
 if(s.power===1){
  parts.push(disk(31.85,3.44,7,0,cy).subtract(disk(30.35,3.2,7.2,0,cy))
   .subtract(cube(9,6,7,-4.5,cy-34,1)));
 }else{
  mounts=retainers(mod,s,route,3.6);
  parts.push(...mounts.feet)
 }
 front=M.difference([front,...tools]);
 const back=mark(mod,M.difference([M.union(parts),...drills]),0,cy,0,Math.min(38,s.w*.39,s.h*.33));
 // The slide-in bezel traps the insert against the carrier. Four hooks
 // deflect inward into pockets and release through the outer side wall.
 let bezel;
 if(s.fastener){
  const z=s.depth+.12,slab=cube(860,860,z+1,-430,-430,-1);
  const tabs=[],sockets=[];
  for(const {x,y} of stations(inner,outer))for(const side of [-1,1]){
   const at=m=>m.rotate([0,0,side===1?0:180]).translate([side*(x+3.3),y,z]);
   tabs.push(at(xz([[0,.55],[0,-9.3],[1.16,-9.3],[2.18,-7.75],[2.18,-6.64],[1.35,-6.12],[1.35,.55]],7.6)));
   sockets.push(at(slot(-1.3,1.66,8.2,-9.67,1)),at(slot(-.45,100,8.5,-9.56,-5.94)))
  }
  bezel=M.union([front.subtract(slab),...tabs]);
  front=M.difference([front.intersect(cube(860,860,z+.85,-430,-430,-1)),...sockets]);
  if(bezel.intersect(back).volume()>.0001||bezel.intersect(front).volume()>.0001)throw Error('Increase the depth to clear the front hooks.');
 }
 if(front.intersect(back).volume()>.0001)throw Error('Rear plate interference. Increase the border or adjust the profile.');
 function solid(m,name){
  if(m.status()!=='NoError'||m.volume()<1||m.decompose().length!==1)throw Error('Check the '+name+' fit. Try a wider border.');
  const mesh=m.getMesh();
  return {name,orient:'z',mono:{v:mesh.vertProperties,t:mesh.triVerts}}
 }
 const result=[solid(front,'Frame'),solid(back,'Rear plate')];
 if(bezel){
  result[1].screws=[];
  for(const {x,y} of stations(inner,outer))for(const side of [-1,1])result[1].screws.push([side*(x+4),y,0])
 }
 if(bezel)result.push({...solid(bezel,'Snap bezel'),orient:'flip'});
 if(mounts){
  for(const a of [...mounts.shown,...mounts.hardware]){
   if(a.intersect(back).volume()>.001||a.intersect(front).volume()>.001)throw Error('Connector or locking cap interference. Increase spacing or edge clearance.')
  }
  result.push(mounts.rack())
 }
 return result
}
export function artArchive(mod,p){
 const [frame,back,...rest]=pairedArt(mod,p),s=p.s,bezel=s.fastener?rest.shift():null,caps=rest[0];
 const guide=[
 'Luma Studio · Photo art · test fit in millimetres',
 'Use these two parts together. The separate open frame has no fastener sockets.',
 'Export your picture insert and optional stand separately with the same measurements.',
 'Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping flange fully.',
 'Print flat backs down. Review bridges, overhangs and the release windows in your slicer. Keep supports clear of the snap fingers.',
 'Try the fit unpowered. Check insert clearance, tab flexibility and cable space before installation.',
 s.fastener?'Use four M3 heat-set inserts for 4 mm bores (5.6 mm deep). Confirm the insert maker’s dimensions first. Fit M3 × 7 mm pan heads from behind. Check the screw length before tightening.':'Press the four tabs into their windows. To open, gently depress the tabs through the side windows, one side at a time.',
 s.power?'Seat the USB puck on its adhesive in the locating ring with the wire facing down.':globalThis.Wind.label(p.route)+' · '+globalThis.Wind.note+' '+globalThis.Wind.fitting(s,p.route),
 'Set the picture relief facing out against the inner ledge. Align the front bezel and press all four hooks into their side windows. Run the wire out through the bottom notch and the stand groove. Keep the dimmer outside. Never pinch the cable.'
 ].join('\n');
 const files={...extras(caps,p),...(bezel?{'Snap_bezel.stl':stl(bezel)}:{}),'Frame.stl':stl(frame),'Rear_plate.stl':stl(back),'Assembly.txt':strToU8(guide)},i18n=globalThis.I18n;
 if(i18n&&i18n.lang!=='en')files['Assembly_'+i18n.lang+'.txt']=strToU8(i18n.doc(guide));
 return zipSync(files)
}

function meshFile(m){
 if(m.status()!=='NoError'||m.isEmpty())throw Error('Invalid mount geometry. Check dimensions.');
 const mesh=m.getMesh();
 return stl({orient:'z',mono:{v:mesh.vertProperties,t:mesh.triVerts}})
}
function extras(caps,{s,route}){
 const files={};
 if(caps)files['Lock_caps.stl']=meshFile(caps);
 if(route?.runs){
  const k=Math.max(s.w,s.h)*.55;
  files['Installation.svg']=strToU8('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="'+[-k,-k,2*k,2*k].join(' ')+'">'+globalThis.Wind.diagram(route,s.tape)+'</svg>')
 }
 return files
}
export function sampleArchive(mod,p){
 const {s,route,outline,small}=p;
 let body,caps;
 if(small)[body,caps]=coupon(mod,s,s.routing===4);
 else{
  const mounts=retainers(mod,s,route,3.6);
  const plate=new mod.CrossSection([outline],'EvenOdd').offset(-.8,'Round').extrude(3.6);
  body=mod.Manifold.union([plate,...mounts.feet]);
  caps=mounts.rack()
 }
 if(body.decompose().length!==1)throw Error('A holder is outside the carrier. Increase the margin.');
 return zipSync({...extras(caps,small?{}:p),[small?'Clip_test.stl':'LED_plate.stl']:meshFile(body),
  'Readme.txt':strToU8((small?'Try this small sample with your actual strip, wire and clips. ':globalThis.Wind.label(route)+' · ')+globalThis.Wind.fitting(s,small?null:route)+' Check the clearances before installation.')})
}
