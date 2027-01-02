import {pigmentTransmission} from './colour.mjs';
// Display approximation in linear light. The inputs are material thicknesses, not a photograph.
// Small diffuse-light grid sampled from the installed strip centreline.
export function irradiance(p,d){
 const n=48,stride=n+1,map=new Float32Array(stride*stride);
 const gap=p.gap+1+(d.tube?p.tape*.44:p.kit?0:Math.max(0,8-d.thick)),den=gap*gap;
 let peak=0;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const y=(j/n-.5)*d.h,x=(i/n-.5)*d.w;
  let sum=p.kit===2?1/(1+(.25*x*x+(y+d.h/2)**2)/2500):p.kit?1/(1+(d.tube?(y+d.h/2)**2:x*x+y*y)/1600):0;
  if(d.route.runs)sum=globalThis.Wind.flux(d.route,x,y,den);
  else for(let k=1;k<d.route.points.length;k++){
   let [a,b,z,t]=d.route.points[k],prev=d.route.points[k-1];
   const ds=Math.hypot(a-prev[0],b-prev[1],z-prev[2]);
   const dx=2*d.rt*Math.sin((Math.PI*2*i/n-1.5*Math.PI-t)*.5),dy=9+p.tape*.5+z-j/n*d.h;
   const q=den+dx*dx+dy*dy;sum+=ds/(q*Math.sqrt(q))
  }
  peak=Math.max(peak,sum);map[i+stride*j]=sum
 }
 const factor=.61/Math.max(.00001,peak);
 return (x,y,z)=>{
  let u=d.tube?Math.atan2(x,-y)/(2*Math.PI)+.5:x/d.w+.5,v=d.tube?(z-d.zi)/d.h:y/d.h+.5;
  let a=Math.min(n-.00001,Math.max(0,u*n)),b=Math.min(n-.00001,Math.max(0,v*n)),i=a|0,j=b|0,k=stride*j+i;
  a-=i;b-=j;
  return (.39+factor*((1-b)*((1-a)*map[k]+a*map[k+1])+b*((1-a)*map[k+stride]+a*map[k+stride+1])))*p.exposure
 }
}
// Fan blades carry their own thickness per point: light from behind, or the plain printed surface.
export function bladeLight(r,p,tint,on){
 const a=new Float32Array(r.v.length);
 for(let i=0,k=0;i<a.length;i+=3,k++){
  const th=r.th[k];
  if(on)a.set(pigmentTransmission(0,0,0,Math.max(.003,.62*p.exposure*Math.exp(-1.55*(th-1)))),i);
  else{const q=.74+.18*Math.max(0,Math.min(1,(p.hi-th)/(p.hi-p.lo)));a[i]=q*tint.r;a[i+1]=q*tint.g;a[i+2]=q*tint.b}
 }
 return a
}
export function transmission(r,p,d,tint,on){
 const v=r.v,a=new Float32Array(v.length),illum=on?irradiance(p,d):null;
 for(let i=0;i<v.length;i+=3){
  let x=v[i],y=v[i+1],z=v[i+2];
  const th=d.globe?Math.hypot(x,y,z-d.zi-d.towerH)-d.orb:d.tube?Math.hypot(x,y)-d.ri-d.bulge((z-d.zi)/d.h):z-d.D;
  const C=r.ink?.[i]||0,M=r.ink?.[i+1]||0,Y=r.ink?.[i+2]||0;
  if(on){
   // White attenuates throughout the remaining stack. CMY selectively attenuate the bands.
   const white=Math.max(.2,th-.1*(C+M+Y)),lambda=p.colour?2.16:1.55;
   const flux=illum(x,y,z)*Math.exp(-lambda*(white-1)-.132*(C+M+Y));
   const b=Math.max(.003,flux);
   const rgb=pigmentTransmission(C,M,Y,b);
   a.set(rgb,i)
  }else{
   const k=.74+.18*Math.max(0,Math.min(1,(p.hi-th)/(p.hi-p.lo)));
   a[i]=k*tint.r*Math.exp(-.06*C);a[i+1]=k*tint.g*Math.exp(-.06*M);a[i+2]=k*tint.b*Math.exp(-.06*Y)
  }
 }
 // Local optical scatter. Exclude the large triangles of the base from the filter.
 if(on&&p.scatter>0){
  const b=new Float32Array(a.length),ct=new Uint16Array(a.length/3),t=r.t;
  for(let pass=0;pass<2;pass++){
   b.fill(0);ct.fill(0);
   for(let i=0;i<t.length;i+=3){
    const u=t[i],j=t[i+1],w=t[i+2];
    if(!d.tube&&(v[3*u+2]<=d.D+.01||v[3*j+2]<=d.D+.01||v[3*w+2]<=d.D+.01))continue;
    ct[u]+=2;ct[j]+=2;ct[w]+=2;
    for(let k=0;k<3;k++){
     const x=3*u+k,y=3*j+k,z=3*w+k;
     b[x]+=a[y]+a[z];b[y]+=a[x]+a[z];b[z]+=a[x]+a[y]
    }
   }
   for(let i=0;i<a.length;i++)if(ct[i/3|0])a[i]+=p.scatter*(b[i]/ct[i/3|0]-a[i])
  }
 }
 return a
}
