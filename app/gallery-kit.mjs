import {pairedArt} from './artback.mjs';
import {mark,underside} from './revo.mjs';
import {meshFromSTL,stl} from './print.mjs';

function part(name,m,orient='z'){
 if(m.status()!=='NoError'||m.isEmpty()||m.decompose().length!==1)throw Error('Check the fit of '+name+'.');
 const a=m.getMesh();
 return {name,orient,mono:{v:a.vertProperties,t:a.triVerts}}
}

// A pair of split collars goes around the flanged neck from the sides.
// M3 screws enter from the underside. Z=0 is the bottom of the shade.
export function lampKit(mod,s,q,opening,bolted=false){
 const M=mod.Manifold,r=opening/2+4,R=r+12;
 const disc=(r,z,h,x=0,y=0)=>M.cylinder(h,r,r,144).translate([x,y,z]);
 const block=(x,y,z,a,b,c)=>M.cube([a,b,c]).translate([x,y,z]);
 const lead=block(-4,-2,-4.8,8,R+2,9);
 let base=disc(R,-5,4.85).add(disc(r+3.9,-.35,1.95)).subtract(disc(r+2.42,-.15,3));
 // Exit under the raised skirt. Leave the outside wall closed above the cord.
 base=base.subtract(block(-4,-.2,-5.3,8,R+2,4.25)).subtract(block(-4,r-4.25-Math.min(11,r-5),-5.4,8,Math.min(11,r-5),8));
 let collar=disc(R,0,8).subtract(disc(r+.42,-1,10)).subtract(disc(r+4.25,-1,3.8));
 if(s.power===1){
  const ring=disc(32,-.4,3.4).subtract(disc(30.35,-1,6)).subtract(lead);
  base=base.add(ring)
 }else{
  const a=q.inner-.23,h=q.rise+s.tape+7;
  const tower=disc(a,-.42,h+.42).subtract(disc(a-2,.1,h+.5)).subtract(block(-4,-.1,-.7,8,a+2,3.4));
  base=base.add(tower);
  if(s.mounts&&q.clips.length){
   // Same spring profile and helical tilt as the Simple DIY strip tower.
   const layers=globalThis.Wind.tab(s.tape,s.tapeH+.13,s.clipLift,s.grip);
   layers[0][2]=-.48;
   const path=[...layers.map(([x,,z])=>[x,z]),...layers.reverse().map(([,x,z])=>[x,z])].reverse();
   const lip=M.extrude([path],3.2).translate([0,0,-1.6]).rotate([90,0,0]);
   const pair=lip.add(lip.rotate([0,0,180])).rotate([0,90,0]).rotate([Math.atan2(q.pitch,2*Math.PI*q.inner)*180/Math.PI,0,0]);
   base=M.union([base,...q.clips.map(([,,angle,z])=>pair.translate([a,0,5+z+s.tape/2]).rotate([0,0,angle*180/Math.PI]))])
  }
 }
 for(const i of [-1,1])for(const j of [-1,1]){
  const x=i*(R-4)/Math.SQRT2,y=j*(R-4)/Math.SQRT2;
  base=base.subtract(disc(1.7,-6,7,x,y));
  if(!bolted)base=base.subtract(disc(3.25,-5.1,2.1,x,y));
  collar=collar.subtract(disc(2,-.25,5.85,x,y))
 }
 base=mark(mod,base,0,-r*.51,-5,Math.min(32,r*.84));
 const left=collar.intersect(block(-R-1,-R-1,-1,R+.8,2*R+2,10));
 const right=left.mirror([1,0,0]);
 if(left.intersect(base).volume()>.001||right.intersect(base).volume()>.001)throw Error('Lamp collar interference.');
 const seat=part('LED seat',base);
 if(!bolted){seat.screws=[];for(const x of [-1,1])for(const y of [-1,1])seat.screws.push([x*(R-4)/Math.SQRT2,y*(R-4)/Math.SQRT2,-3])}
 return [seat,part('Left M3 collar',left,'flip'),part('Right M3 collar',right,'flip')]
}

// The four screws pass through the last 2.5 mm of the pedestal and the
// 5 mm light seat, leaving 4.5 mm of M3 × 12 thread in the split collar.
function boltPedestal(mod,m,opening){
 const M=mod.Manifold,R=opening/2+16;
 const top=m.boundingBox().max[2];
 const cylinder=(r,z,h,x=0,y=0)=>M.cylinder(h,r,r,96).translate([x,y,z]);
 // Interrupt the locating lip over the rear cable groove.
 const lip=cylinder(R+2.1,top-.24,1.64).subtract(cylinder(R+.35,top-.5,2.4))
  .subtract(M.cube([10,R+4,3]).translate([-5,0,top-.7]));
 let solid=m.add(lip);
 const screws=[];
 for(const a of [-1,1])for(const b of [-1,1]){
  const x=a*(R-4)/Math.SQRT2,y=b*(R-4)/Math.SQRT2;
  const land=cylinder(4.5,top-2.45,2.4,x,y);
  if(land.subtract(m).volume()>.001)throw Error('Increase the stand width for the four screw seats.');
  solid=solid.subtract(cylinder(1.75,top-3,4,x,y)).subtract(cylinder(3.5,-1,top-1.5,x,y));
  screws.push([x,y,top-2.5])
 }
 return {solid,screws,top}
}

export function fittings(mod,{panel,lamp,stand,preview,fan}){
 const result=panel?pairedArt(mod,panel):lamp?lampKit(mod,lamp.s,lamp.q,lamp.opening,!!stand):[];

 const parts=result.filter(q=>q?.mono);
 const caps=result.find(q=>q&&!q.mono);
 if(stand){
  const {v,t}=meshFromSTL(stand);
  const solid=()=>new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:v,triVerts:t}));
  let m=solid();
  if(m.volume()<0){t.reverse();m=solid()}
  if(fan)m=mod.Manifold.union(m.decompose());
  const fit=lamp?boltPedestal(mod,m,lamp.opening):{solid:m};
  const foot=part('Stand',underside(mod,fit.solid));
  if(foot&&lamp){foot.screws=fit.screws;foot.top=fit.top}
  parts.push(foot)
 }
 if(preview)return parts;
 const files=parts.map(q=>({name:q.name,zone:'part',data:stl(q).buffer}));
 if(caps){
  const m=caps.getMesh();
  files.push({name:'Lock caps',zone:'part',data:stl({name:'Lock caps',orient:'z',mono:{v:m.vertProperties,t:m.triVerts}}).buffer})
 }
 return files
}
