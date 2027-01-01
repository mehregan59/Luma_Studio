import {markLine} from './compact.mjs';
import {detailedWhite} from './detail.mjs';
// Retain the requested sampling grid on large upright and flat pictures.
// On flat pictures heights are reduced along rows. The border is already
// included in the sampled picture, so no additional edge band is needed.
export function highMono(p,d,m,n,thick){
 if(d.tube)return tubeMono(p,d,m,n,thick);
 const {w,h,R,circle,D}=d,z=new Float32Array((m+1)*(n+1));
 for(let j=0;j<=n;j++){
  const y=j/n;
  for(let i=0;i<=m;i++){
   const x=i/m,e=circle?R-Math.hypot((x-.5)*w,(y-.5)*h):Math.min(w*Math.min(x,1-x),h*Math.min(y,1-y));
   z[j*(m+1)+i]=thick(x,y,e)
  }
 }
 return detailedWhite(p,{m,n,u:w,v:h,z},D,false)
}
// On an upright sleeve use vertical columns instead of scanlines. The
// slope constraint remains linear between retained points. Each angular
// column includes both edges and shares the inner cylinder at the rims.
function tubeMono(p,d,m,n,thick){
 const {ri,zi,h}=d,N=n+1,z=new Float32Array(m*N),keep=new Uint8Array(z.length),first=new Uint32Array(m+1);
 const maxSpan=Math.max(2,Math.floor(.82*n/h)),tol=.006;
 let count=0;
 for(let i=0;i<m;i++){
  const off=i*N;first[i]=count;
  let a=0,lo=-Infinity,hi=Infinity;
  keep[off]=1;count++;z[off]=p.edge;
  for(let j=1;j<=n;j++){
   let f=j/n,raw=thick(i/m,f,h*Math.min(f,1-f)),upper=Math.max(0,h*(1-f)-p.band);
   z[off+j]=j===n?p.edge:Math.min(z[off+j-1]+.92*h/n,Math.max(raw,p.edge-.92*upper));
   if(p.compact)continue;
   const span=j-a,s=(z[off+j]-z[off+a])/span;
   if(span>1&&(s<lo||s>hi||span>maxSpan)){
    a=j-1;keep[off+a]=1;count++;lo=-Infinity;hi=Infinity
   }
   const delta=z[off+j]-z[off+a];
   lo=Math.max(lo,(delta-tol)/(j-a));hi=Math.min(hi,(delta+tol)/(j-a))
  }
  if(p.compact){
   count+=markLine(z,off,0,n,.010,Math.max(1,Math.floor(1.6*n/h)),keep)-1;
  }else{keep[off+n]=1;count++}
 }
 first[m]=count;
 const v=new Float32Array(3*(count+2*m)),t=new Uint32Array(3*(2*count+4*m));let c=0,k=0;
 const face=(a,b,c)=>{t[k++]=a;t[k++]=b;t[k++]=c};
 for(let i=0;i<m;i++){
  const angle=2*Math.PI*(i/m-.5),x=Math.sin(angle),y=-Math.cos(angle);
  for(let j=0;j<=n;j++)if(keep[i*N+j]){
   const r=ri+d.bulge(j/n)+z[i*N+j];v[c++]=r*x;v[c++]=r*y;v[c++]=zi+h*j/n
  }
  for(let j=0;j<2;j++){let q=3*(count+i+m*j);v[q]=ri*x;v[q+1]=ri*y;v[q+2]=zi+j*h}
 }
 for(let i=0;i<m;i++){
  const j=(i+1)%m,ae=first[i+1]-1,be=first[j+1]-1,A=count+i,B=count+j;
  let a=first[i],b=first[j];
  face(a,A,B);face(a,B,b);face(be,B+m,A+m);face(be,A+m,ae);
  face(A,A+m,B);face(B,A+m,B+m);
  while(a<ae||b<be){
   if(b===be||a<ae&&v[3*(a+1)+2]-v[3*b+2]<=v[3*(b+1)+2]-v[3*a+2]){
    face(a,b,a+1);a++
   }else{face(a,b,b+1);b++}
  }
 }
 if(k!==t.length)throw Error('Sleeve triangulation failed.');
 return {v,t}
}
