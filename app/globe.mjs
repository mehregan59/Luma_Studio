import {atField,separate,flatPieces} from './pigments.mjs';
import {warpMesh} from './surface-colour.mjs';

// A single printable shell. Each side ends in one pole. Shorter rings near
// the crown limit triangle count without duplicating a vertex at the seam.
export function globeRelief(p,d,img,preview,separateOutput,{m,n}){
 const {orb,angle,ri,R,zi,towerH,lightWidth,lightHeight}=d,zc=zi+towerH;
 const field=p.colour?separate(p,img,preview):null;
 const rows=[],sides=[];
 let count=0;
 for(const inside of [false,true]){
  const N=inside?Math.min(n,Math.ceil(lightHeight/1.35)):n;
  const M=inside?Math.min(m,Math.ceil(lightWidth/1.35)):m;
  const line=(v,a,size,z)=>{rows.push({v,a,size,z,start:count,inside});count+=size};
  const ring=a=>Math.max(12,Math.round(M*Math.sin(a)));
  sides.push(rows.length);
  line(0,angle,ring(angle),zi);
  line(0,angle,ring(angle),zi+7.5);
  for(let j=0;j<N;j++){
   const a=angle*(1-j/N);
   line(j/N,a,ring(a))
  }
  line(1,0,1)
 }
 const pts=new Float32Array(count*3),tri=new Uint32Array(6*(count-2));
 const ink=field?new Uint8Array(count*3):null;
 let k=0;
 function stitch(l,r,reverse){
  let i=0,j=0;
  while(i<l.size||j<r.size){
   const a=l.start+i%l.size,b=r.start+j%r.size;
   const left=(i+1)*r.size<=(j+1)*l.size;
   const c=left?l.start+(++i)%l.size:r.start+(++j)%r.size;
   if(c===a||c===b)continue;
   tri[k++]=a;tri[k++]=reverse?b:c;tri[k++]=reverse?c:b
  }
 }
 for(const [index,row] of rows.entries()){
  const {size,start,v,a,z,inside}=row;
  for(let i=0;i<size;i++){
   const u=i/size,t=2*Math.PI*(u-.5),off=(start+i)*3;
   let thickness=0;
   if(!inside){
    const pixel=Math.round((1-v)*(img.h-1))*img.w+Math.round(u*(img.w-1));
    const value=field?atField(field,(u-.5)*lightWidth/field.u+.5,(v-.5)*lightHeight/field.v+.5,ink,off):
     p.hi-(p.hi-p.lo)*img.p[pixel]/255;
    const edge=Math.min(v,1-v)*lightHeight;
    thickness=p.edge+(value-p.edge)*Math.max(0,Math.min(1,(edge-p.band)/2));
    if(ink&&Math.min(edge,Math.min(u,1-u)*lightWidth)<p.band)ink.fill(0,off,off+3)
   }
   // Extend the outside of the neck to meet the lower hemisphere.
   // Otherwise the sphere cuts into the wall above a narrow seat.
   const radial=(orb+thickness)*Math.sin(a);
   const radius=z!==undefined?(inside?ri:R):!inside&&a>Math.PI/2?Math.max(R,radial):radial;
   pts[off]=radius*Math.sin(t);pts[off+1]=-radius*Math.cos(t);
   pts[off+2]=z??zc+(orb+thickness)*Math.cos(a)
  }
  if(index&&index!==sides[1])stitch(rows[index-1],row,inside)
 }
 stitch(rows[0],rows[sides[1]],true);
 if(k!==tri.length)throw Error('Globe topology mismatch');
 const mono={v:pts,t:tri,ink},colour=field&&!preview&&separateOutput;
 const pieces=[{idx:colour?0:3,name:'White relief',...mono}];
 if(colour){
  const map=(x,y,z)=>{
   const a=angle*(.5-y/lightHeight),b=2*Math.PI*x/lightWidth,r=(orb+z)*Math.sin(a);
   return [r*Math.sin(b),-r*Math.cos(b),zc+(orb+z)*Math.cos(a)]
  };
  for(const pigment of flatPieces({...p,lazy:false},field,mono,0).slice(1))
   pieces.push(warpMesh(pigment,map,{span:2.5}))
 }
 return {name:'Lithophane',idx:colour?0:3,zone:'picture',orient:'z',mono,pieces}
}
