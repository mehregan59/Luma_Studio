// Skip points only when every hidden sample passes the height error test.
export function markLine(z,off,left,right,tol,span,keep){
 let a=left,count=1;
 keep[off+a]=1;
 while(a<right){
  const max=Math.min(right,a+span),base=z[off+a];
  let b=a+1,lo=-Infinity,hi=Infinity;
  for(let i=b;i<=max;i++){
   const k=i-a,delta=z[off+i]-base,v=delta/k;
   if(v>=lo&&v<=hi)b=i;
   lo=Math.max(lo,(delta-tol)/k);hi=Math.min(hi,(delta+tol)/k);
   if(lo>hi)break;
  }
  keep[off+b]=1;count++;a=b
 }
 return count
}
// Keep each pigment cell intact. Compare discrete rectangle packings.
export function packInk(g,slot,dx,dy){
 const {m,n,doses}=g,W=Math.max(1,Math.floor(m/dx)),H=Math.max(1,Math.floor(n/dy));
 const mask=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=3*(y*dy*m+x*dx),height=doses[i+slot];
  if(height)mask[y*W+x]=8*((slot?doses[i]:0)+(slot>1?doses[i+1]:0))+height
 }
 let best=null;
 for(let mode=0;mode<5;mode++){
  const a=mask.slice(),out=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x,c=a[i];if(c===0)continue;
   let width=1;
   while(x+width<W&&a[i+width]===c)width++;
   let w=width,h=1,score=width;
   for(let j=1;y+j<H&&a[i+j*W]===c;j++){
    let k=1;while(k<width&&a[i+j*W+k]===c)k++;
    if(mode===0&&k<width)break;
    width=k;
    const value=(j+1)*width;
    if(mode===1||value>score||value===score&&mode===3){
     w=width;h=j+1;score=value
    }
   }
   if(mode===4){
    w=1;while(x+w<W&&a[i+w]===c)w++;
    h=1;
    while(y+h<H){
     const u=i+h*W;
     if(x&&a[u-1]===c||x+w<W&&a[u+w]===c)break;
     let j=0;while(j<w&&a[u+j]===c)j++;
     if(j<w)break;
     h++
    }
   }
   for(let j=0;j<h;j++)a.fill(0,i+j*W,i+j*W+w);
   out.push(x*dx,x+w===W?m:(x+w)*dx,y*dy,y+h===H?n:(y+h)*dy,c)
  }
  if(best===null||out.length<best.length)best=out
 }
 return best
}
