import {separate,grid,patchSize,flatPieces} from './pigments.mjs';
import {detailedWhite} from './detail.mjs';

// Repeat one centre crop on the same 3MF plate. Use whole patches, the same
// physical sample pitch and the same dither origin as in the actual lamp.
export function proof(p,img){
 if(!p.colour||p.shape===2||p.vertical)throw Error('Use a flat colour picture for the comparison strip.');
 const full=grid(p),[dx,dy]=patchSize(p,full),sx=full.u/full.m,sy=full.v/full.n;
 const W=dx*Math.max(1,Math.floor(26/(dx*sx))),H=dy*Math.max(1,Math.floor(30/(dy*sy)));
 const ox=dx*Math.floor((full.m-W)/(2*dx)),oy=dy*Math.floor((full.n-H)/(2*dy));
 const gap=dx*Math.max(2,Math.ceil(1.3/(sx*dx))),m=3*W+2*gap,n=H;
 const z=new Float32Array((m+1)*(n+1)).fill(p.edge),doses=new Uint8Array(3*m*n);
 const g={m,n,u:m*sx,v:n*sy,z,doses};
 const c={...p,shape:0,band:1.2,w:g.u+2.4,h:g.v+2.4,lazy:false,separations:true};
 for(let look=0;look<3;look++){
  const tile=separate({...p,shape:0,look},img,false,{m:W,n:H,u:W*sx,v:H*sy,ox,oy,full});
  const X=look*(W+gap);
  for(let j=0;j<=H;j++){
   z.set(tile.z.subarray(j*(W+1),(j+1)*(W+1)),j*(m+1)+X);
   if(j<H)doses.set(tile.doses.subarray(j*W*3,(j+1)*W*3),3*(j*m+X));
  }
 }
 const mono=detailedWhite(c,g,0,false);
 const q={name:'Classic - Balanced - Rich',idx:0,zone:'picture',orient:'z',mono,pieces:flatPieces(c,g,mono,0)};
 return {q,c,g,W,H,gap,ox,oy}
}
