// Simple DIY folding fan. No frame: separate lithophane blades turn on one pivot pin,
// a snap-on cap closes the stack, a snap-on clip holds the fan open and a two-arm stand carries it.
// Units are millimetres. The pivot is the origin, the fan opens around +Y and faces +Z.
export const fanTips=['Rounded','Flat','Lotus','Pointed'];
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const fanLimits={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};
export function fanSpec(p){
 const n=clamp(Math.round(p.fanBlades??12),10,15),A=clamp(p.fanAngle??140,120,160)*PI/180,R=clamp(p.fanR??160,100,230);
 const lo=p.lo,hi=Math.max(p.hi,lo+.25),T=hi+.35,lugT=T-.12,tStick=Math.min(hi,lugT-.4);
 const sigma=A/n,r0=Math.max(.3*R,46),alpha=sigma/2+.6/r0;
 const angle=Array.from({length:n},(_,k)=>(k-(n-1)/2)*sigma);
 // Centre blade at the back, then alternately right and left. Every blade then has free room
 // on its outer side in its own layer, which is where the clip stops it.
 const c=Math.floor((n-1)/2),order=[c];
 for(let s=1;order.length<n;s++){if(c+s<n)order.push(c+s);if(c-s>=0)order.push(c-s)}
 const layer=[];order.forEach((k,L)=>layer[k]=L);
 const stickHW=4.5,lugR=6.5,hole=2.25,rc=24,ra=37,half=Math.min(A/2+.6/r0,PI/2);
 const X=R*Math.sin(half),yb=r0*Math.cos(half),W=2*X,H=R-yb,S=n*T;
 const hw=y=>Math.max(stickHW,y*Math.tan(alpha));
 const bladeW=2*R*Math.tan(alpha),bladeL=R+lugR;
 const depth=Math.max(64,S+36,.34*(R+30)),stand=p.fanStand!==false;
 return {n,A,R,lo,hi,T,lugT,tStick,sigma,alpha,r0,angle,order,layer,c,stickHW,lugR,hole,rc,ra,X,yb,W,H,S,hw,bladeW,bladeL,depth,stand,tip:clamp(Math.round(p.fanTip??0),0,3),
  width:Math.max(W,stand?2*(ra+30):0),height:R+(stand?16.5:lugR),thick:stand?depth:S+8}
}
export function fanIssues(p){
 const f=fanSpec(p),out=[];
 if(f.bladeL>250)out.push('A blade is longer than a 256 mm plate. Reduce the fan radius.');
 return out
}
// How far the blade tip drops below the full radius, in blade half-widths, across the blade (u from -1 to 1).
export function tipDrop(tip,u){
 const a=Math.min(1,Math.abs(u));
 return tip===1?0:tip===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(a+.6)**2))):tip===3?.8*a:1-Math.sqrt(1-a*a)
}
function builder(){
 const v=[],t=[];
 return {v,t,add:(x,y,z)=>{v.push(x,y,z);return v.length/3-1},tri:(a,b,c)=>{t.push(a,b,c)},quad(a,b,c,d){t.push(a,b,c,a,c,d)},
  done(extra={}){return orient({v:new Float32Array(v),t:new Uint32Array(t),...extra})}}
}
function volume({v,t}){
 let s=0;
 for(let i=0;i<t.length;i+=3){
  const a=3*t[i],b=3*t[i+1],c=3*t[i+2];
  s+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])-v[a+1]*(v[b]*v[c+2]-v[b+2]*v[c])+v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
 }
 return s/6
}
// Every shell is built with one consistent winding. Turn it outward if it came out inside out.
function orient(m){
 if(volume(m)<0)for(let i=0;i<m.t.length;i+=3){const k=m.t[i+1];m.t[i+1]=m.t[i+2];m.t[i+2]=k}
 return m
}
export function move(m,f){
 const v=new Float32Array(m.v.length);
 for(let i=0;i<v.length;i+=3){const q=f(m.v[i],m.v[i+1],m.v[i+2]);v[i]=q[0];v[i+1]=q[1];v[i+2]=q[2]}
 return {...m,v}
}
export function join(list){
 let nv=0,nt=0;for(const m of list){nv+=m.v.length;nt+=m.t.length}
 const v=new Float32Array(nv),t=new Uint32Array(nt),th=list.every(m=>m.th)?new Float32Array(nv/3):null;let a=0,b=0;
 for(const m of list){v.set(m.v,a);if(th)th.set(m.th,a/3);for(let i=0;i<m.t.length;i++)t[b+i]=m.t[i]+a/3;a+=m.v.length;b+=m.t.length}
 return th?{v,t,th}:{v,t}
}
// Convex outline (x,y) pulled from h0 to h1 along the third axis, then placed with `place`.
function prism(poly,h0,h1,place=(x,y,z)=>[x,y,z]){
 const b=builder(),n=poly.length,lo=poly.map(([x,y])=>b.add(...place(x,y,h0))),hi=poly.map(([x,y])=>b.add(...place(x,y,h1)));
 for(let i=1;i+1<n;i++){b.tri(lo[0],lo[i+1],lo[i]);b.tri(hi[0],hi[i],hi[i+1])}
 for(let i=0;i<n;i++){const j=(i+1)%n;b.quad(lo[i],lo[j],hi[j],hi[i])}
 return b.done()
}
// Ring segment between two radii and two fan angles (measured from +Y towards +X), from z0 to z1.
function arcBlock(r1,r2,a0,a1,z0,z1){
 const full=a1-a0>2*PI-1e-6,seg=Math.max(2,Math.ceil((a1-a0)/(PI/36))),b=builder(),ring=[];
 for(let i=0;i<=seg-(full?1:0);i++){
  const a=a0+(a1-a0)*i/seg,s=Math.sin(a),c=Math.cos(a);
  ring.push([b.add(r1*s,r1*c,z0),b.add(r2*s,r2*c,z0),b.add(r2*s,r2*c,z1),b.add(r1*s,r1*c,z1)])
 }
 const m=ring.length;
 for(let i=0;i<(full?m:m-1);i++){
  const p=ring[i],q=ring[(i+1)%m];
  for(let k=0;k<4;k++){const l=(k+1)%4;b.quad(p[k],p[l],q[l],q[k])}
 }
 if(!full){const p=ring[0],q=ring[m-1];b.quad(p[3],p[2],p[1],p[0]);b.quad(q[0],q[1],q[2],q[3])}
 return b.done()
}
// Loft through matching convex sections along z, closed with a fan at both ends.
function loft(sections){
 const b=builder(),rows=sections.map(({z,pts})=>pts.map(([x,y])=>b.add(x,y,z))),n=rows[0].length;
 for(let j=0;j+1<rows.length;j++)for(let i=0;i<n;i++){const k=(i+1)%n;b.quad(rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i])}
 const first=rows[0],last=rows[rows.length-1];
 for(let i=1;i+1<n;i++){b.tri(first[0],first[i+1],first[i]);b.tri(last[0],last[i],last[i+1])}
 return b.done()
}
// Section of the pin: a circle with two flats so it prints lying down, optionally one half of a split tip.
function pinSection(radius,side=0,N=40){
 const flat=1.6,g=.5,cx=side*.95,pts=[];
 for(let i=0;i<N;i++){
  const a=2*PI*(i+.5)/N,dx=Math.cos(a),dy=Math.sin(a),q=cx*dx;
  let t=-q+Math.sqrt(Math.max(0,q*q-(cx*cx-radius*radius)));
  if(Math.abs(dy)>1e-9)t=Math.min(t,flat/Math.abs(dy));
  if(side&&dx*side<-1e-9)t=Math.min(t,(cx*side-g)/Math.abs(dx));
  pts.push([cx+t*dx,t*dy])
 }
 return pts
}
// Thickness of one blade over its own outline. `img` is the sampled photo over the open fan, or null for a plain blade.
export function fanBlade(p,f,k,img,quality=.5){
 const {R,alpha,r0,lo,hi,tStick,hw,W,H,yb}=f,ys=3.4,Wt=R*Math.sin(alpha),ta=Math.tan(alpha),th=f.angle[k],sn=Math.sin(th),cs=Math.cos(th);
 const nu=Math.max(6,2*Math.round(Math.min(360,2*Wt/quality)/2)),nv=Math.max(24,Math.round(Math.min(1800,(R-ys)/quality)));
 const top=u=>(R-tipDrop(f.tip,u)*Wt)/Math.sqrt(1+u*u*ta*ta);
 const light=(x,y)=>{
  if(!img)return 1;
  const X=x*cs+y*sn,Y=-x*sn+y*cs,a=clamp((X+W/2)/W,0,1)*(img.w-1),b=clamp(1-(Y-yb)/H,0,1)*(img.h-1),i=Math.min(img.w-2,a|0),j=Math.min(img.h-2,b|0),q=a-i,r=b-j,o=j*img.w+i;
  return ((1-r)*((1-q)*img.p[o]+q*img.p[o+1])+r*((1-q)*img.p[o+img.w]+q*img.p[o+img.w+1]))/255
 };
 const b=builder(),up=[],tk=[],at=(i,j)=>{const u=2*i/nu-1,y=ys+(top(u)-ys)*j/nv;return [u*hw(y),y]};
 for(let j=0;j<=nv;j++){
  const row=[];
  for(let i=0;i<=nu;i++){
   const [x,y]=at(i,j),z=Math.hypot(x,y)<r0?tStick:lo+(hi-lo)*(1-light(x,y));
   row.push(b.add(x,y,z));tk.push(z)
  }
  up.push(row)
 }
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)b.quad(up[j][i],up[j][i+1],up[j+1][i+1],up[j+1][i]);
 // Flat back: one vertex under every outline point, so the walls share each edge with the relief.
 const low=new Map(),under=(i,j)=>{const key=i+'/'+j;let id=low.get(key);if(id===undefined){const [x,y]=at(i,j);id=b.add(x,y,0);tk.push(tk[j*(nu+1)+i]);low.set(key,id)}return id};
 const loop=[];
 for(let i=0;i<nu;i++)loop.push([i,0]);
 for(let j=0;j<nv;j++)loop.push([nu,j]);
 for(let i=nu;i>0;i--)loop.push([i,nv]);
 for(let j=nv;j>0;j--)loop.push([0,j]);
 for(let q=0;q<loop.length;q++){const [i,j]=loop[q],[g,h]=loop[(q+1)%loop.length];b.quad(under(i,j),under(g,h),up[h][g],up[j][i])}
 for(let j=1;j<nv-1;j++)b.quad(under(0,j),under(0,j+1),under(nu,j+1),under(nu,j));
 for(let i=0;i<nu;i++)b.tri(under(0,1),under(i+1,0),under(i,0));
 b.tri(under(0,1),under(nu,1),under(nu,0));
 b.tri(under(0,nv-1),under(nu,nv),under(nu,nv-1));
 for(let i=nu-1;i>=0;i--)b.tri(under(0,nv-1),under(i,nv),under(i+1,nv));
 const body=b.done({th:new Float32Array(tk)});
 const lug=arcBlock(f.hole,f.lugR,0,2*PI,0,f.lugT);lug.th=new Float32Array(lug.v.length/3).fill(tStick);
 return join([body,lug])
}
// Assembly order number, raised 0.3 mm on the stick beside the pivot. The next blade covers it.
const segments={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
function numberMarks(f,number){
 const w=2.4,h=4.6,s=.6,text=String(number),out=[],x0=-(text.length*w+(text.length-1)*.9)/2,y0=8.3,z0=f.tStick-.1,z1=f.tStick+.3;
 const box={a:[0,h-s,w,h],d:[0,0,w,s],g:[0,h/2-s/2,w,h/2+s/2],f:[0,h/2,s,h],b:[w-s,h/2,w,h],e:[0,0,s,h/2],c:[w-s,0,w,h/2]};
 [...text].forEach((digit,i)=>{for(const key of segments[digit]){const [a,b,c,d]=box[key],x=x0+i*(w+.9);out.push(prism([[x+a,y0+b],[x+c,y0+b],[x+c,y0+d],[x+a,y0+d]],z0,z1))}});
 return out
}
const turn=(m,a,z)=>{const s=Math.sin(a),c=Math.cos(a);return move(m,(x,y,q)=>[x*c+y*s,-x*s+y*c,q+z])};
export function fanPin(f){
 const S=f.S+.4,full=r=>pinSection(r),half=(r,side)=>pinSection(r,side);
 const shells=[loft([{z:-2.2,pts:full(4.6)},{z:0,pts:full(4.6)},{z:0,pts:full(2)},{z:S-5,pts:full(2)}])];
 for(const side of [1,-1])shells.push(loft([{z:S-5.3,pts:half(2,side)},{z:S,pts:half(2,side)},{z:S,pts:half(1.6,side)},{z:S+2.3,pts:half(1.6,side)},{z:S+2.3,pts:half(2.1,side)},{z:S+5,pts:half(1.35,side)}]));
 return join(shells)
}
export const fanCap=f=>arcBlock(1.8,5.2,0,2*PI,f.S+.55,f.S+2.55);
// The clip slides on from the back. A ring locates it on the pin head, a stepped rim stops every blade
// on its outer side, and a lip at each end snaps over the outermost blade.
export function fanClip(f){
 const {n,angle,layer,T,tStick,rc,c,sigma}=f,ac=Math.max(f.alpha,Math.asin(f.stickHW/(rc-3.5)))+.5/rc,end=7/rc,r1=rc-3.5,r2=rc+3.5;
 const out=[arcBlock(4.95,8.8,0,2*PI,-2.2,0),arcBlock(8.2,r2+.5,angle[0]-ac-end,angle[n-1]+ac+end,-2.2,0)];
 for(let k=0;k<n;k++){
  const top=(layer[k]+1)*T-.3,lip=layer[k]*T+tStick;
  if(k>=c){
   const a=angle[k]+ac,last=k===n-1;
   out.push(arcBlock(r1,r2,a,last?a+end:a+sigma,-.2,last?lip+1.2:top));
   if(last)out.push(arcBlock(r1,r2,a-.9/rc,a+.02,lip+.2,lip+1.2))
  }
  if(k<=c){
   const a=angle[k]-ac,last=k===0;
   out.push(arcBlock(r1,r2,last?a-end:a-sigma,a,-.2,last?lip+1.2:top));
   if(last)out.push(arcBlock(r1,r2,a-.02,a+.9/rc,lip+.2,lip+1.2))
  }
 }
 return join(out)
}
// Lower edge of an outermost blade, as seen in the open fan, at `r` mm along the blade.
function restPoint(f,k,r){
 const a=f.angle[k],side=Math.sign(a)||1,x=side*f.hw(r),s=Math.sin(a),c=Math.cos(a);
 return [x*c+r*s,-x*s+r*c]
}
export function fanStand(f){
 const base=-(8.8+3.7),plate=4,out=[],cheek=Math.min(2.4,f.T-.5),zc=f.S/2;
 for(const k of [0,f.n-1]){
  const p=restPoint(f,k,f.ra-5),q=restPoint(f,k,f.ra+5),[a,b]=p[0]<q[0]?[p,q]:[q,p],z0=f.layer[k]*f.T-.4,z1=f.layer[k]*f.T+f.tStick+.4;
  const under=[[a[0],base-.5],[b[0],base-.5],[b[0],b[1]-.3],[a[0],a[1]-.3]],wall=[[a[0],base-.5],[b[0],base-.5],[b[0],b[1]+8],[a[0],a[1]+8]];
  out.push(prism(under,z0-cheek,z1+cheek),prism(wall,z0-cheek,z0),prism(wall,z1,z1+cheek))
 }
 const hx=Math.max(...[0,f.n-1].map(k=>Math.abs(restPoint(f,k,f.ra+5)[0])))+14,hz=f.depth/2,r=10,outline=[];
 for(const [cx,cz,a0] of [[hx-r,hz-r,0],[-hx+r,hz-r,PI/2],[-hx+r,-hz+r,PI],[hx-r,-hz+r,1.5*PI]])for(let i=0;i<=8;i++){const a=a0+PI/2*i/8;outline.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}
 out.push(prism(outline,base-plate,base,(x,z,y)=>[x,y,zc+z]));
 return join(out)
}
// Open fan as shown in the studio. Blades carry their thickness for the light simulation.
export function fanAssembly(p,img,quality=4){
 const f=fanSpec(p),blades=[];
 for(let k=0;k<f.n;k++)blades.push({...turn(fanBlade(p,f,k,img,quality),f.angle[k],f.layer[k]*f.T),idx:3});
 const hardware=[{...join([fanPin(f),fanCap(f)]),idx:0},{...fanClip(f),idx:0}];
 const parts=[{name:'Fan blades',zone:'picture',idx:3,pieces:blades},{name:'Pin, cap and clip',zone:'rear',idx:0,pieces:hardware}];
 if(f.stand)parts.push({name:'Fan stand',zone:'foot',idx:0,pieces:[{...fanStand(f),idx:0}]});
 return parts
}
export function toSTL(mesh,name='part'){
 const {v,t}=mesh,keep=[];let lo=Infinity;
 for(let i=2;i<v.length;i+=3)lo=Math.min(lo,v[i]);
 for(let i=0;i<t.length;i+=3){
  const a=3*t[i],b=3*t[i+1],c=3*t[i+2],x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],u=v[c]-v[a],w=v[c+1]-v[a+1],r=v[c+2]-v[a+2];
  const n=[y*r-z*w,z*u-x*r,x*w-y*u],L=Math.hypot(...n),same=(i,j)=>v[i]===v[j]&&v[i+1]===v[j+1]&&v[i+2]===v[j+2];
  // Drop a facet only when two of its corners are the same point; that keeps every shell closed.
  if(same(a,b)||same(b,c)||same(a,c))continue;
  keep.push(L>1e-12?[n[0]/L,n[1]/L,n[2]/L,a,b,c]:[0,0,1,a,b,c])
 }
 const buf=new Uint8Array(84+50*keep.length),d=new DataView(buf.buffer),head='LUMA / '+name+' / millimetres';
 for(let i=0;i<Math.min(79,head.length);i++)buf[i]=head.charCodeAt(i)&127;
 d.setUint32(80,keep.length,true);let pos=84;
 for(const q of keep){
  for(let i=0;i<3;i++){d.setFloat32(pos,q[i],true);pos+=4}
  for(let i=3;i<6;i++){d.setFloat32(pos,v[q[i]],true);d.setFloat32(pos+4,v[q[i]+1],true);d.setFloat32(pos+8,v[q[i]+2]-lo,true);pos+=12}
  pos+=2
 }
 return buf
}
// Printable plates: blades lie on their flat back, packed several to a 256 mm plate, with their numbers.
// The pin lies on its flat, the cap and clip lie flat, the stand prints upright.
export function fanPlates(p,img,{test=false,quality,tell=()=>{}}={}){
 const f=fanSpec(p),issues=fanIssues(p);
 if(issues.length)throw Error(issues.join(' '));
 const q=quality??Math.max(p.pitch||.12,Math.sqrt(f.bladeW*f.bladeL/180000)),plates=[];
 const cw=f.bladeW+4,ch=f.bladeL+4,cols=Math.max(1,Math.floor(248/cw)),rows=Math.max(1,Math.floor(248/ch)),per=cols*rows;
 const list=test?f.order.slice(0,2):f.order;
 for(let start=0;start<list.length;start+=per){
  const group=[];
  list.slice(start,start+per).forEach((k,i)=>{
   tell('Building fan blades',(start+i)/list.length);
   const blade=join([fanBlade(p,f,k,test?null:img,test?2:q),...numberMarks(f,f.layer[k]+1)].map(({v,t})=>({v,t})));
   group.push(move(blade,(x,y,z)=>[x+(i%cols)*cw,y+Math.floor(i/cols)*ch,z]))
  });
  const from=start+1,to=Math.min(list.length,start+per);
  plates.push({name:test?'Fan test blades 1 and 2':'Fan blades '+from+(to>from?' to '+to:''),zone:'picture',data:toSTL(join(group),'Fan blades')})
 }
 const pin=move(fanPin(f),(a,b,c)=>[c,a,b+1.6]),cap=move(fanCap(f),(x,y,z)=>[x,y+16,z-f.S-.55]),small=[pin,cap];
 if(!test){
  const clip=fanClip(f);let lo=Infinity;for(let i=1;i<clip.v.length;i+=3)lo=Math.min(lo,clip.v[i]);
  small.push(move(clip,(x,y,z)=>[x+f.S/2,y-lo+30,z+2.2]))
 }
 plates.push({name:test?'Fan test pin and cap':'Fan pin, cap and clip',zone:'part',data:toSTL(join(small),'Fan pin cap clip')});
 if(!test&&f.stand)plates.push({name:'Fan stand',zone:'part',data:toSTL(move(fanStand(f),(x,y,z)=>[x,-z,y]),'Fan stand')});
 return plates
}
export function fanNotes(p){
 const f=fanSpec(p);
 return `LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${f.n} separate blades, radius ${f.R} mm, opening ${Math.round(f.A*180/PI)}°, ${fanTips[f.tip].toLowerCase()} blade tips.

Printing
Print the blades flat on their smooth back at 100% scale in millimetres, with 100% infill and 0.10 mm layers in a translucent white filament. Each blade carries its number next to the pivot hole.
Print the pin lying on its flat side. Print the cap and the clip flat. Print the stand upright on its base plate. No supports are needed.
Print the fit test first: two plain blades, the pin and the cap. The blades must turn freely and the cap must snap on and hold.

Assembly
Put the pin through blade 1 from the back, then add blades 2, 3, 4 and so on with the picture facing you. Even numbers go to the right, odd numbers to the left of blade 1. Press the cap onto the split end of the pin until it snaps.
Open the fan and press the clip onto the pin head from the back. Each blade rests against one step of the clip. The two end lips snap over the outer blades. Pull the clip off to fold the fan.
${f.stand?'Lower the open fan into the stand so that the two outer blades sit in the two arms. Check that it stands firmly before leaving it.':'No stand was chosen. Lean the open fan safely or hold it against the light.'}

Light
The fan has no built-in light. Place it in front of a window or a lamp. Keep it away from heat, candles and open flames.
These parts have not been test printed for your printer. Check every fit before use.
`
}
