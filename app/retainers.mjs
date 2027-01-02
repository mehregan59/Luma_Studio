// Millimetres, Z=2 is the adhesive surface. Local X crosses the strip.
// Caps are shown assembled, but nested together flat side down on their
// own print plate. No electrical contacts are represented by printed parts.
export function retainers(mod,p,q,floor=2){
 const M=mod.Manifold,feet=[],caps=[],shown=[],hardware=[];
 const pos=(m,x,y,a)=>m.rotate([0,0,a*180/Math.PI]).translate([x,y,0]);
 const box=(x,y,z,w,l,h)=>M.cube([w,l,h],true).translate([x,y,z]);
 const mirror=m=>m.rotate([0,0,180]);
 const both=m=>m.add(mirror(m));
 const slice=(a,d=3.2)=>M.extrude([a],d).translate([0,0,-d/2]).rotate([90,0,0]).translate([0,0,2]);
 function pair(w,h,type,lift,grip){
  const g=w/2+p.slack,z=h+lift+.12;
  if(type===2){
   // Two chamfered catches on the outside of the posts. The cap straddles
   // them with clearance. Print inverted to keep its roof on the bed.
   const r=g+1.25,t=Math.max(3.25,z);
   const hook=Math.min(grip,.35);
   const post=both(slice([[g,-.16],[r,-.16],[r,t-1.6],[r+.45,t-1.15],[r+.45,t-.75],[r,t],[g,t]]));
   const a=r+.45+p.slack,inner=r+.45-hook;
   const edge=[[a,t+.2],[a,t-1.32],[inner,t-2.28],[inner,t-2.49],[a,t-3.1],[a+1.15,t-2.7],[a+1.15,t+1.45]];
   const cap=slice([...edge,...edge.slice().reverse().map(([x,y])=>[-x,y])],3.4);
   return {post,cap,span:2*(a+1.15)}
  }
  const d=p.slack+grip;
  const post=slice([[g,-.16],[g+1.35,-.16],[g+1.35,z+d+1.16],[g+.28,z+d+1.16],
   [g-d,z+d+.22],[g-d,z+d],[g,z]]);
  return {post:both(post),side:post}
 }
 function place(pair,where,side=0){
  const [x,y,a]=where;
  feet.push(pos(side?pair.side:pair.post,x,y,a+(side<0?Math.PI:0)));
  if(pair.cap){caps.push(pair);shown.push(pos(pair.cap,x,y,a))}
 }
 if(p.mounts){
  const part=pair(p.tape,p.tapeH,p.mounts,p.clipLift,p.grip);
  q.clips.forEach((v,i)=>place(part,v,p.mounts===3?(i%2?-1:1):0))
 }
 const socket=()=>both(box(p.plugW/2+p.slack+.65,0,1.9+Math.min(5,p.plugH)*.5,1.3,p.plugL,Math.min(5,p.plugH)+.2));
 const wire=pair(2*p.wireD,p.wireD,p.wireHold,.25,.3);
 for(const j of q.joins||[]){
  if(p.wireHold)place(wire,j.mid);
  for(const a of j.sockets){
   feet.push(pos(socket(),...a));
   hardware.push(pos(box(0,0,2.1+p.plugH/2,p.plugW,p.plugL,p.plugH),...a))
  }
 }
 function rack(){
  if(!caps.length)return;
  let x=0,y=0;
  const flat=caps.map(({cap,span})=>{
   if(x+span>155){x=0;y+=7}
   const part=cap.rotate([180,0,0]).translate([x+span/2,y,cap.boundingBox().max[2]]);
   x+=span+3;return part
  });
  return M.union(flat)
 }
 const lift=items=>items.map(m=>floor===2?m:m.translate([0,0,floor-2]));
 return {feet:lift(feet),shown:lift(shown),hardware:lift(hardware),rack}
}
export function coupon(mod,p,withWire){
 const q={clips:p.mounts===3?[[-14,-5,0],[-14,5,0]]:[[-14,0,0]],joins:withWire?[{mid:[3,0,0],sockets:p.join?[[24,0,0]]:[]}]:[]};
 const m=retainers(mod,p,q);
 const L=withWire&&p.join?Math.max(24,p.plugL+5):24;
 const stop=withWire?p.join?39:11:0;
 const base=mod.Manifold.cube([stop+27,L,2]).translate([-27,-L/2,0]);
 return [mod.Manifold.union([base,...m.feet]),m.rack()]
}
