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
export function lampKit(mod,s,q,opening){
 const M=mod.Manifold,r=opening/2+4,R=r+12;
 const disc=(r,z,h,x=0,y=0)=>M.cylinder(h,r,r,144).translate([x,y,z]);
 const block=(x,y,z,a,b,c)=>M.cube([a,b,c]).translate([x,y,z]);
 const lead=block(-4,-R,-4.8,8,R+2,9);
 let base=disc(R,-5,4.85).add(disc(r+3.9,-.35,1.95)).subtract(disc(r+2.42,-.15,3));
 // Exit under the raised skirt. Leave the outside wall closed above the cord.
 base=base.subtract(block(-4,-R-2,-5.3,8,R+2,4.25)).subtract(block(-4,-r+4.25,-5.4,8,Math.min(11,r-5),8));
 let collar=disc(R,0,8).subtract(disc(r+.42,-1,10)).subtract(disc(r+4.25,-1,3.8));
 if(s.power===1){
  const ring=disc(32,-.4,3.4).subtract(disc(30.35,-1,6)).subtract(lead);
  base=base.add(ring)
 }else{
  const a=q.inner-.23,h=q.rise+s.tape+7;
  const tower=disc(a,-.42,h+.42).subtract(disc(a-2,.1,h+.5)).subtract(block(-4,-a-1,-.7,8,a+1,3.4));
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
  base=base.subtract(disc(1.7,-6,7,x,y)).subtract(disc(3.25,-5.1,2.1,x,y));
  collar=collar.subtract(disc(2,-.25,5.85,x,y))
 }
 base=mark(mod,base,0,r*.51,-5,Math.min(32,r*.84));
 const left=collar.intersect(block(-R-1,-R-1,-1,R+.8,2*R+2,10));
 const right=left.mirror([1,0,0]);
 if(left.intersect(base).volume()>.001||right.intersect(base).volume()>.001)throw Error('Lamp collar interference.');
 return [part('LED seat',base),part('Left M3 collar',left,'flip'),part('Right M3 collar',right,'flip')]
}

export function fittings(mod,{panel,lamp,stand,preview,fan}){
 const result=panel?pairedArt(mod,panel):lamp?lampKit(mod,lamp.s,lamp.q,lamp.opening):[];
 if(preview)return result.filter(q=>q?.mono);
 const parts=result.filter(q=>q?.mono).map(q=>({name:q.name,zone:'part',data:stl(q).buffer}));
 const caps=result.find(q=>q&&!q.mono);
 if(caps){
  const m=caps.getMesh();
  parts.push({name:'Lock caps',zone:'part',data:stl({name:'Lock caps',orient:'z',mono:{v:m.vertProperties,t:m.triVerts}}).buffer})
 }
 if(stand){
  const {v,t}=meshFromSTL(stand);
  const solid=()=>new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:v,triVerts:t}));
  let m=solid();
  if(m.volume()<0){t.reverse();m=solid()}
  if(fan)m=mod.Manifold.union(m.decompose());
  parts.push({name:'Stand',zone:'part',data:stl(part('Stand',underside(mod,m))).buffer})
 }
 return parts
}
