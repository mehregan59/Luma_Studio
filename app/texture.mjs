import {noise,marbleNoise} from './surface.mjs';
import {layout,pi} from './spec.mjs';
const {sin,cos,hypot,abs,exp,min,max,floor}=Math;
const sat=x=>min(1,max(0,x));
function relief(p,u,v,x,y){
 const g=p.grain;
 if(p.style===3){
  let a=(u+11)%63-31.5,b=v-6.4-1.6*sin(u*.042),r=hypot(a*.33,b);
  let warp=1.6*noise(u/29,v/6)+.45*noise(u/9,v/3);
  let grain=v+warp+1.15*sin(u*.075+v*.49)+2.4*exp(-r*r/13)*b;
  if(g===1)grain=v+.52*sin(.08*u)+.43*warp+.08*sin(.28*u+v);
  if(g===2)grain=(r+1.9*warp)*.86+sin(.22*u)*.43;
  let track=sin(grain*3.3+noise(u/8,v/3)*1.1);
  return max(sat((track-.18)*1.34)*(.69+.26*noise(u/10,v)),g===1?0:sat((1.24-r)*1.8))
 }
 if(p.style===4){
  if(g===0)return sat((noise(u/12,v/1.1)+.56*sin(v*4.2+.65*noise(u/11,v/4))-.12)*1.42)*.76;
  if(g===1)return sat((.85*noise(x/4,y/4)+.48*noise(x/1.6,y/1.6)+.29*noise(x*.92,y*.92)-.07)*1.65);
  return sat((noise(x*1.35,y*1.35)+.4*noise(x*2,y*2)-.03)*2.1)*.52
 }
 let k=marbleNoise(x*.65,y*.65);
 if(g===1)return sat((k+.42*noise(x/2,y/2)+.32*noise(x*1.25,y*1.25)+.12)*1.13);
 if(g===2)return sat((.64*sin(.44*u+2.35*v+1.7*noise(u/8,v/4))+.46*noise(u/5,v/.97)-.035)*1.27);
 let vein=abs(sin((x+.73*y)*.155+k*.91)),fork=abs(sin((x-.51*y)*.26+k*.95));
 return max(sat((.268-vein)*5.45),sat((.17-fork)*5)*sat(.55+noise(x/8,y/11)))
}
// Texture the exterior only. Every unmodified feature retains its own topology.
// Non-coplanar edges and the registering faces are fixed during inward displacement.
export function finish(solid,zone,p,mod,lite=false){
 const l=layout(p),{A:bodyA,B,tube,round,X,zt,F}=l;
 const A=tube&&zone==='rim'?l.capA:bodyA;
 const foot=zone==='foot',back=zone==='rear',rim=zone==='rim',light=zone==='light';
 const threshold=Math.max(lite?.83:rim?.465:foot?.665:.69,Math.max(A,B,tube?zt/2:0)/(lite?116:245));
 const mesh=solid.refineToLength(threshold).getMesh(),v=mesh.vertProperties,t=mesh.triVerts;
 const normals=new Float32Array(v.length),hit=new Uint8Array(v.length/3);
 function accum(i,a,b,c){
  if(hit[i]===2)return;
  const j=i*3;
  if(hit[i]&&normals[j]*a+normals[j+1]*b+normals[j+2]*c<.961){hit[i]=2;return}
  if(!hit[i]){
   normals[j]=a;normals[j+1]=b;normals[j+2]=c;hit[i]=1;
  }
 }
 for(let i=0;i<t.length;i+=3){
  let j=t[i]*3,k=t[i+1]*3,h=t[i+2]*3,dx=v[k]-v[j],dy=v[k+1]-v[j+1],dz=v[k+2]-v[j+2],x=v[h]-v[j],y=v[h+1]-v[j+1],z=v[h+2]-v[j+2];
  let a=dy*z-dz*y,b=dz*x-dx*z,c=dx*y-dy*x,L=Math.sqrt(a*a+b*b+c*c);
  if(!L)continue;
  a/=L;b/=L;c/=L;accum(t[i],a,b,c);accum(t[i+1],a,b,c);accum(t[i+2],a,b,c)
 }
 const floor=solid.boundingBox().min[tube?2:1],top=tube?zt+3.75:F;
 let displaced=0;
 for(let i=0;i<v.length;i+=3){
  if(hit[i/3]!==1)continue;
  const x=v[i],y=v[i+1],z=v[i+2],a=normals[i],b=normals[i+1],c=normals[i+2];
  const ax=abs(x),ay=abs(y),r=hypot(x,y),angle=Math.atan2(y,x);
  let u=x,w=y,depth=0,ox=a,oy=b,oz=c;
  if(foot&&y< -B+16&&abs(x)<7)continue;
  if(foot){
   if(tube){
    if(z<floor+.6||z>-.5&&r<A+1.25||abs(z)<.18&&r<A+1)continue;
    if(abs(c)<.74){u=angle*(A-2);w=z+15}
   }else{
    if(y<floor+.6)continue;
    if(z>-.9&&z<F+.9&&(round?r<A+1.45:y>-B-1.5))continue;
    if(abs(c)<.6){u=z;w=abs(a)>.58?y-floor:x}
   }
   depth=.34;
  }else if(back&&c<-.99&&z<.01){
   // Keep the entire bed-facing surface flat in fast mode. Retain the
   // exterior wall detail, cable exit, latches and insert geometry.
   if(p.smoothBack)continue;
   // Keep screw access clear.
   if(l.posts.some(([a,b])=>hypot(a-x,b-y)<5.35))continue;
   depth=.265;u=x;w=y;ox=oy=0;oz=-1;
  }else if(rim&&c>.99&&abs(z-top)<.02){
   if(tube&&p.smoothCap)continue;
   const f=round?A-r:min(A-ax,B-ay);
   if(f<.58||!tube&&f>13.2)continue;
   u=round?angle*(A-6):A-ax<B-ay?y:x;w=f;depth=.61;ox=oy=0;oz=1;
   // Luna has a full disk rather than a narrow rim. Polar sampling squeezes
   // thousands of tiny pits into the centre. Sample matte grain in physical
   // XY with a minimum noise grid spacing of 1.25 mm on the bed-facing cap.
   if(tube&&p.style===4&&p.grain===2){u=x*.4;w=y*.4}
  }else if(abs(c)<.075){
   if((back||foot)&&y< -B+16&&abs(x)<7)continue;
   if(tube&&light&&z>29.54+l.lift)continue;
   const d=round?A-r:14-hypot(max(0,ax-A+14),max(0,ay-B+14));
   if(abs(d)>.115||x*a+y*b<.52*A&&round)continue;
   if(round){u=angle*A;ox=x/r;oy=y/r;oz=0}
   else{
    const x0=max(0,ax-A+14),y0=max(0,ay-B+14),r=hypot(x0,y0);
    if(r<.1)continue;
    ox=Math.sign(x)*x0/r;oy=Math.sign(y)*y0/r;oz=0;
    u=x0>y0?y:x
   }
   if(a*ox+b*oy<.965)continue;
   w=z;depth=back?.29:.385;
  }else continue;
  const du=(p.style===3||p.style===4&&p.grain===0)?u*.70:u, dv=w*.69;
  let amount=relief(p,du,dv,u,w)*depth*p.texture;
  if(amount<.028)continue;
  v[i]-=ox*amount;v[i+1]-=oy*amount;v[i+2]-=oz*amount;displaced++
 }
 if(displaced<20)throw Error('Insufficient surface for the selected texture');
 // Decimate flat regions only and preserve the cut surfaces.
 const changed=new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:v,triVerts:t})).simplify(.004);
 if(changed.status()!=='NoError'||changed.isEmpty())throw Error('Texture processing failed');
 return changed
}
