import {globeRelief} from './globe.mjs';
import {warpMesh,combine} from './surface-colour.mjs';
import {highMono} from './mono.mjs';
import {detailedWhite} from './detail.mjs';
import {grid,atField,flatPieces,separate} from './pigments.mjs';
import {layout,pi,rnd} from './spec.mjs';
export function resolution(p,preview=false){
 if(p.colour&&!preview){const g=grid(p);return {m:g.m,n:g.n,step:g.u/g.m,limited:false}}
 const l=layout(p),u=l.lightWidth,v=l.lightHeight;
 const cap=preview?355000:Infinity;
 const target=Math.max(.06,p.pitch);
 let pitch=Math.max(target,Math.sqrt((u*v*(l.circle?.8:1))/cap));
 let m=Math.max(16,Math.floor(u/pitch)),n=Math.max(16,Math.floor(v/pitch));
 if(l.tube)m=Math.max(16,Math.floor(m/4)*4);
 if(l.circle)m=n=2*Math.floor(m/2);
 return {m,n,step:u/m,limited:pitch>target+.000005}
}
// The printed and illuminated views are sampled from the same thickness field.
export function makeRelief(p,img,preview=false,separateOutput=true){
 let {h,w,R,ri,D,zi,circle,tube,bulge}=layout(p),{m,n}=resolution(p,preview);
 if(p.shape===3)return globeRelief(p,layout(p),img,preview,separateOutput,{m,n});
 let pts,tri,c=0,f=0;
 const color=!!p.colour;
 if(color&&!preview){
  if(tube){
   const l=layout(p),flat={...p,shape:0,w:l.lightWidth,h:l.h,vertical:false,lazy:false},q=makeRelief(flat,img,false,separateOutput),D=layout(flat).D;
   const map=(x,y,z)=>{const a=2*pi*x/l.lightWidth,r=l.ri+l.bulge(y/l.h+.5)+z-D;return [r*Math.sin(a),-r*Math.cos(a),l.zi+y+l.h/2]};
   const pieces=q.pieces.map(r=>warpMesh(r,map,{seamWidth:l.lightWidth}));return {...q,orient:'z',pieces,mono:combine(pieces)};
  }
  const field=separate(p,img);
  const mono=detailedWhite(p,field,D,circle||!separateOutput);
  const pieces=separateOutput?flatPieces(p,field,mono,D):[{idx:3,...mono}];
  return {name:'Lithophane',idx:separateOutput?0:3,zone:'picture',orient:'z',mono,pieces}
 }
 const ink=color?new Uint8Array((m+1)*(n+1)*3):null;
 const index=(u,v)=>Math.max(0,Math.min(img.w-1,Math.round(u*(img.w-1))))+img.w*Math.max(0,Math.min(img.h-1,Math.round((1-v)*(img.h-1))));
 const field=color?separate(p,img,true):null;

 function thick(u,v,e){
  if(e<=p.band+.0001)return p.edge;
  if(color)return atField(field,(u-.5)*(tube?layout(p).lightWidth:w)/field.u+.5,(v-.5)*h/field.v+.5,ink,c);
  let l=img.p[index(u,v)]/255;
  const rel=p.lo+(1-l)*(p.hi-p.lo);
  return p.edge+(rel-p.edge)*Math.min(1,(e-p.band)/(tube?.85:Math.max(.115,p.pitch)));
 }
 if(!color&&!preview&&(p.compact||m*n>3600000)){
  const mono=highMono(p,layout(p),m,n,thick);
  return {name:'Lithophane',idx:3,zone:'picture',orient:'z',mono,pieces:[{idx:3,...mono}]}
 }
 const vertex=(x,y,z)=>{pts[c++]=x;pts[c++]=y;pts[c++]=z;return c/3-1};
 const face=(a,b,d)=>{tri[f++]=a;tri[f++]=b;tri[f++]=d};
 const wall=(a,b,aa,bb)=>{face(a,aa,bb);face(a,bb,b)};
 let edge=[];
 if(!circle){
  const prevT=tube?new Float64Array(m):null,row=tube?m:m+1,nn=2*(m+n),nv=row*(n+1)+(tube?2*m:nn+1);
  pts=new Float32Array(nv*3);tri=new Uint32Array(3*(2*m*n+(tube?6*m:3*nn)));
  for(let j=0;j<=n;j++)for(let i=0;i<row;i++){
   let u=i/m,v=j/n;
   if(tube){
    // Limit outward growth between consecutive heights for an upright FDM sleeve.
    const raw=thick(u,v,h*Math.min(v,1-v)),upper=Math.max(0,h*(1-v)-p.band);
    let next=j?Math.min(prevT[i]+.92*h/n,Math.max(raw,p.edge-.92*upper)):p.edge;
    prevT[i]=next;
    let a=2*pi*(u-.5),r=ri+bulge(v)+next;
    vertex(r*Math.sin(a),-r*Math.cos(a),zi+v*h)
   }else vertex((u-.5)*w,(v-.5)*h,D+thick(u,v,Math.min(w*Math.min(u,1-u),h*Math.min(v,1-v))));
   if(j<n&&i<m){
    let a=j*row+i,b=j*row+(i+1)%row;
    face(a,b,a+row);face(b,b+row,a+row)
   }
  }
  if(tube){
   let bottom=c/3;
   for(let j=0;j<2;j++)for(let i=0;i<m;i++){
    let a=2*pi*(i/m-.5);vertex(ri*Math.sin(a),-ri*Math.cos(a),zi+j*h)
   }
   for(let i=0;i<m;i++){
    let k=(i+1)%m,a=bottom+i,b=bottom+k;
    wall(i,k,a,b);wall(n*m+k,n*m+i,b+m,a+m);
    face(a,a+m,b);face(b,a+m,b+m)
   }
  }else{
   for(let i=0;i<m;i++)edge.push(i);
   for(let j=0;j<n;j++)edge.push(j*row+m);
   for(let i=m;i>0;i--)edge.push(n*row+i);
   for(let j=n;j>0;j--)edge.push(j*row)
  }
 }else{
  const k=Math.ceil(m/2),counts=Array.from({length:k},(_,j)=>4*Math.ceil(pi*(j+1)*.5));
  const len=counts.reduce((a,b)=>a+b,0),boundary=counts[k-1];
  pts=new Float32Array(3*(2+len+boundary));tri=new Uint32Array(3*(2*len+2*boundary));
  vertex(0,0,D+thick(.5,.5,R));
  let prev=0,last=0;
  for(let j=0;j<k;j++){
   let start=c/3,r=R*(j+1)/k,ct=counts[j];
   for(let a=0;a<ct;a++){
    let t=2*pi*a/ct,x=r*Math.cos(t),y=r*Math.sin(t);
    vertex(x,y,D+thick(x/w+.5,y/w+.5,R-r))
   }
   if(!j){for(let i=0;i<ct;i++)face(0,start+i,start+(i+1)%ct)}
   else{
    let i=0,o=0;
    while(i<last||o<ct){
     if((o+1)*last<=(i+1)*ct){face(prev+i%last,start+o%ct,start+(o+1)%ct);o++}
     else{face(prev+i%last,start+o%ct,prev+(i+1)%last);i++}
    }
   }
   last=ct;prev=start
  }
  for(let i=0;i<boundary;i++)edge.push(prev+i)
 }
 if(!tube){
  let base=c/3;
  for(let i of edge)vertex(pts[3*i],pts[3*i+1],D);
  let mid=vertex(0,0,D);
  for(let i=0;i<edge.length;i++){
   let k=(i+1)%edge.length;
   wall(edge[i],edge[k],base+i,base+k);face(mid,base+k,base+i)
  }
 }
 if(c!==pts.length||f!==tri.length)throw Error('Incorrect relief topology');
 const mono={v:pts,t:tri,ink},q={name:'Lithophane',idx:3,zone:'picture',orient:'z',mono,pieces:[{idx:3,v:pts,t:tri}]};
 return q
}

// Luna's top prints separately, flat side down. Its annular seat is below
// the upper edge of the lift-off ring. The side photo can still use CMYW.
export function topSettings(p){
 return {...p,shape:1,d:p.diam-8,edge:1.75,band:3,colour:0,vertical:false,brace:false}
}
export function topRelief(p,img,preview=false){
 const flat=topSettings(p),q=makeRelief(flat,img,preview),z=layout(flat).D;
 const seat=layout(p).zt+1.7,{v}=q.mono,th=preview?new Float32Array(v.length/3):null;
 for(let i=2;i<v.length;i+=3){
  if(th)th[(i-2)/3]=v[i]-z;
  v[i]+=seat-z
 }
 if(th)q.mono.th=th;
 q.name='Top photo';
 return q
}
