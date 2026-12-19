import {layout} from './spec.mjs';
export const upright=p=>p.shape!==2&&!p.colour&&p.vertical;
export function scaffold(mod,p){
 const {w,h,D,R,circle}=layout(p),H=h/2,M=mod.Manifold,parts=[];
 if(!upright(p)||!p.brace)return [];
 const b=-H-(circle?3:0),gap=p.nozzle===.2?.14:.18;
 const box=(x,y,z,dx,dy,dz)=>M.cube([dx,dy,dz],true).translate([x,y,z]);
 function add(m,name){
  if(m.isEmpty()||m.decompose().length!==1)throw Error('Disconnected print support');
  const g=m.getMesh();parts.push({name,v:g.vertProperties,t:g.triVerts,idx:3})
 }
 for(let sign of [-1,1])for(let front of [-1,1]){
  const X=circle?.68*R:R-.55,x=sign*X,hw=circle?.59:.46;
  const L=circle?Math.sqrt(R*R-(X+hw)**2)-.82:H;
  const sheet=D+(front===1?p.edge:0),near=sheet+front*gap;
  const axis=circle||front===-1?Math.max(0,front*(p.hi-p.edge)):0;
  let yz=[[b+.15,axis+.42],[b+.15,28.5],[b+8,28.5],[L,6.7+axis],[L,axis+.42]];
  const prism=pts=>M.extrude([pts.map(([y,z])=>[y,near+front*z])],hw*2).rotate([90,0,90]).translate([x-hw,0,0]);
  let body=prism(front===1?yz.reverse():yz);
  const width=Math.min(45,X-5);
  let objs=[body,box(x-sign*(width/2-hw),b+.2,near+front*21.3,width,.4,40.4),
    box(x,b+(L-b)/2,near+front*(axis+.36),hw*2,L-b,.72),
    box(x-sign*1.12,b+(L-b)/2,near+front*(axis+5.23),2.95,L-b,.85)];
  let contacts=circle?[-L+.65,L-.65]:Array.from({length:Math.ceil(h/17)+1},(_,i)=>-H+1+i*(h-2)/Math.ceil(h/17));
  for(let y of contacts){
   objs.push(box(x,y,sheet+front*(gap+axis+.62)/2,hw*1.9,1.08,gap+axis+.62))
  }
  add(M.union(objs),'Tear-away rib '+(front===1?'front ':'back ')+(sign>0?'R':'L'))
 }
 if(circle){
  const poly=[[-R*.745,b],[R*.745,b]];
  for(let j=160;j>=0;j--){
   const x=R*.745*(2*j/160-1);poly.push([x,-Math.sqrt(R*R-x*x)-(j%5===0?.025:.175)])
  }
  const rack=M.extrude([poly],Math.max(.7,p.edge-.48)).translate([0,0,D+.24]);
  add(rack,'Breakaway arc cradle')
 }
 return parts
}
export function attach(q,p,mod){
 if(!upright(p))return q;
 q.orient='up';
 let ribs=scaffold(mod,p);
 if(!ribs.length)return q;
 q.pieces.push(...ribs);
 let v=new Float32Array(q.pieces.reduce((a,b)=>a+b.v.length,0)),t=new Uint32Array(q.pieces.reduce((a,b)=>a+b.t.length,0)),n=0,k=0;
 for(let a of q.pieces){
  v.set(a.v,n);for(let i=0;i<a.t.length;i++)t[k++]=n/3+a.t[i];n+=a.v.length
 }
 q.mono={v,t};return q
}
