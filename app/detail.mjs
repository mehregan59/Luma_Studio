import {markLine} from './compact.mjs';
// Each retained line segment stays within 10 microns in compact mode or 6 in the legacy scanline mode of every skipped sample,
// checked at the original grid coordinates. Each row, and both ends, survive.
export function detailedWhite(p,g,D,withBand){
 const {m,n,u,v,z}=g,round=p.shape===1,N=m+1;
 const step=u/m,maxSpan=Math.max(2,Math.floor(.62/step)),tol=.006;
 const keep=new Uint8Array(z.length),first=new Int32Array(n+1),last=new Int32Array(n+1);
 const half=j=>round?u*.5*Math.sqrt(Math.max(0,1-(2*j/n-1)**2)):u*.5;
 let npts=0;
 for(let j=0;j<=n;j++){
  const h=half(j),off=j*N;
  first[j]=npts;
  if(h<.00001){last[j]=npts++;continue}
  const L=round?Math.floor((.5-h/u)*m+1e-4):0,R=m-L;
  if(p.compact){
   const skip=round&&R-L>2?1:0;
   if(skip){keep[off+L]=keep[off+R]=1;npts+=2}
   npts+=markLine(z,off,L+skip,R-skip,.010,Math.max(1,Math.floor(1.6/step)),keep);
   last[j]=npts-1;continue
  }
  let a=L,b=0,sMin=-Infinity,sMax=Infinity;
  keep[off+L]=1;npts++;
  for(let i=L+1;i<=R;i++){
   const k=i-a,delta=z[off+i]-z[off+a],s=delta/k;
   if(k>1&&(s<sMin||s>sMax||k>maxSpan||round&&(i===L+2||i===R))){
    a=i-1;keep[off+a]=1;npts++;sMin=-Infinity;sMax=Infinity;
   }
   b=z[off+i]-z[off+a];
   sMin=Math.max(sMin,(b-tol)/(i-a));sMax=Math.min(sMax,(b+tol)/(i-a))
  }
  keep[off+R]=1;last[j]=npts++
 }
 const edge=[];
 for(let i=first[0];i<=last[0];i++)edge.push(i);
 for(let j=1;j<n;j++)edge.push(last[j]);
 for(let i=last[n];i>=first[n];i--)edge.push(i);
 for(let j=n-1;j>0;j--)edge.push(first[j]);
 const B=edge.length;
 const pts=new Float32Array(3*(npts+(withBand?3:1)*B+1)),tri=new Uint32Array(3*(2*npts+(withBand?6:2)*B-2));
 let c=0,t=0;
 function vertex(x,y,h){pts[c++]=x;pts[c++]=y;pts[c++]=D+h}
 function face(a,b,c){tri[t++]=a;tri[t++]=b;tri[t++]=c}
 for(let j=0;j<=n;j++){
  const h=half(j),y=v*(j/n-.5),off=j*N;
  if(h<.00001)vertex(0,y,z[off+(m>>1)]);
  else for(let i=0;i<=m;i++){
   if(!keep[off+i])continue;
   const x=Math.max(-h,Math.min(h,(i/m-.5)*u));
   vertex(x,y,z[off+i])
  }
  if(j===0)continue;
  // Merge the two ordered lists along X. No hanging edges on the row boundary.
  let a=first[j-1],b=first[j],ae=last[j-1],be=last[j];
  while(a<ae||b<be){
   if(b===be||a<ae&&pts[3*(a+1)]-pts[3*b]<=pts[3*(b+1)]-pts[3*a]){
    face(a,a+1,b);a++
   }else{face(a,b+1,b);b++}
  }
 }
 if(withBand){
  let old=0;
  for(const delta of [Math.min(.11,p.band*.25),p.band]){
   const base=c/3;
   for(let i=0;i<B;i++){
    const a=3*edge[i];vertex(pts[a]*((u+2*delta)/(u+2*old)),pts[a+1]*((v+2*delta)/(v+2*old)),p.edge)
   }
   for(let i=0;i<B;i++){
    const k=(i+1)%B;face(edge[i],base+i,base+k);face(edge[i],base+k,edge[k])
   }
   for(let i=0;i<B;i++)edge[i]=base+i;
   old=delta;
  }
 }
 const base=c/3;
 for(let a of edge)vertex(pts[3*a],pts[3*a+1],0);
 vertex(0,0,0);
 for(let i=0;i<B;i++){
  const j=(i+1)%B;
  face(edge[i],base+i,base+j);face(edge[i],base+j,edge[j]);face(base+B,base+j,base+i)
 }
 if(c!==pts.length||t!==tri.length)throw Error('Relief triangulation failed.');
 return {v:pts,t:tri}
}
