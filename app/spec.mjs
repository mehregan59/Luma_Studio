export const defaults={look:0,cyan:1,magenta:1,yellow:1,strongDots:false,mount:0,port:13.965,strip:0,voltage:5,watts:0,converter:0,eff:85,cellLimit:0,capacity:3000,loss:0,ceiling:0,manualCut:false,customCut:25,compact:true,cluster:false,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,quantity:1,stand:0,style:1,pin:2,tide:3,wood:0,metal:0,marble:0,cols:['#14343a','#e8b974','#448c82','#ffffff'],pitch:.12,nozzle:.2,colour:0,x1:true,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:false,vertical:true,brace:true,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:false,invert:false,lock:false,cut:25,tape:8,ledH:1.5};
export const families=['Halo','Orbit','Luna'],feet=['Simple','Blade','Arch','Tulip','Cross','Loop','Reed','Eclipse'],styles=['Plain','Pinstripe','Tide','Wood','Metal','Marble'];
export const plinths=['Simple','Blade','Arcade','Tulip','Lattice','Helix','Flute','Orrery'];
export const grains=[['Cathedral','Straight grain','Burls'],['Brushed','Rust pits','Matte'],['Veined','Rough stone','Slate']];
export const materials=[[['Walnut','#96552f'],['Honey oak','#c6914f'],['Dark ash','#544031']],[['Steel','#a8b2bc'],['Brass','#c59b56'],['Copper','#bc7653']],[['Carrara','#e6e5e0'],['Nero','#282830'],['Verde','#20534a']]];
export function palette(p){
 const m=p.style>2&&p.monoView?p.cols[0]:p.style>2?materials[p.style-3][[p.wood,p.metal,p.marble][p.style-3]][1]:p.cols[0],k=p.style===1?p.pin:p.style===2?p.tide:1;
 return [m,k>1?p.cols[1]:m,k>2?p.cols[2]:m,p.cols[3]]
}
export const pi=Math.PI,rad=a=>a*pi/180,polar=(r,a)=>[r*Math.cos(rad(a)),r*Math.sin(rad(a))],rnd=x=>+x.toFixed(2);
export function layout(p){
 let tube=p.shape===2,circle=p.shape===1,round=tube||circle;
 const w=tube?p.diam:circle?p.d:p.w,h=tube?p.tall:circle?w:p.h;
 const R=w/2,capA=R+9;
 // The electronics and their screw pattern require a minimum footprint.
 const A=round?Math.max(95,R+(tube?9:13)):Math.max(66,R+13),B=round?A:Math.max(68,h/2+13),X=round?A-20:A;
 const lift=p.mount===0?3:0,pcbWidth=p.mount===2?51:50;
 const by=round?-12: -B+59+.28*(B*2-136),xr=X-2.25,xl=xr-pcbWidth,usb=by-35+(p.port??13.965),ty=round?37:B-27;
 let posts=round?[53,115,180,245,307].map(a=>polar(A-(tube?5.8:6.45),a)):[[-A+16,B-6.5],[A-16,B-6.5],[-A+16,-B+6.5],[A-16,-B+6.5],[-A+6.5,0]];
 const dz=23+lift+p.ledH+p.gap,D=dz+1,C=D+p.edge+.23,F=C+3.45;
 const zi=26+lift,zt=zi+h,ri=R-p.edge,rd=ri-1.6,rt=rd-1-p.gap-p.ledH;
 // The centre aisle remains free for the LED leads. Retaining hooks need
 // space to either side. Each full run gets a stop at both ends.
 const segments=[],pitch=p.tape+3.45;
 // Use integer hundredths of a millimetre. Never shorten a run between cut marks.
 const ticks=Math.round(100*p.cut);
 if(!Number.isSafeInteger(ticks)||ticks<1||ticks>35000)throw Error('Use an LED interval from 0.01 to 350 mm.');
 let maxRun=0;
 function cutAt(limit){
  const room=Math.max(0,Math.floor(100*limit+.000001));
  maxRun=Math.max(maxRun,room/100);
  return Math.floor(room/ticks)*ticks/100
 }
 let n=0;
 if(tube){
  // Use facets at the tangent plane for a flat adhesive contact.
  n=4*Math.max(1,Math.floor(Math.PI/(4*Math.atan((pitch*.5)/(rt-.1)))));
  const len=cutAt(h-30);
  if(len>=24)for(let i=0;i<n;i++)segments.push({a:360*(i+.5)/n,len})
 }else{
  n=Math.max(2,2*Math.floor((w-12.4)/(2*pitch)));
  const sp=(w-12.4)/n;
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*sp+(i<n/2?-3.2:3.2);
   const reach=x=>Math.sqrt(Math.max(0,(R-1.6)**2-x*x));
   const max=circle?2*Math.min(reach(Math.abs(x)+p.tape/2+1.48)-2.15,reach(Math.abs(x)+1.85)-8.2):h-20.2;
   let len=cutAt(max);
   if(len>=24)segments.push({x,len})
  }
 }
 for(const s of segments)s.clips=stations(s.len);
 const pairs=segments.reduce((n,q)=>n+q.clips.length,0);
 const batteries=pack(p,A,B,X,xl,by,posts,round);
 const feed=[0,tube?-rt-4.2:-h/2+5.21];
 const spine=tube?[]:Array.from({length:Math.max(1,Math.ceil((h-28)/48))},(_,j)=>((j+.5)/Math.max(1,Math.ceil((h-28)/48))-.5)*(h-28));
 const leads=cableRoutes({A,B,X,xl,by,ty,round,posts,feed},batteries.slice(0,p.quantity));
 const wireCount=2+segments.length*2+spine.length+leads.reduce((n,q)=>n+q.floor.length+1+(q.pack?1:0),0);
 const fitLen=ticks*Math.max(Math.ceil(2400/ticks),Math.round(5000/ticks))/100;
 const cutError=segments.length?'':'No LED run fits. The longest space is '+maxRun+' mm. Choose a smaller cut interval or enlarge the picture.';
 return {lift,pcbWidth,fitLen,maxRun,cutError,feed,spine,leads,wireCount,w,h,A,B,X,R,capA,pairs,tube,circle,round,xr,xl,by,usb,ty,posts,dz,D,C,F,zi,zt,ri,rd,rt,n,segments,batteries,lightWidth:tube?2*pi*ri:w,lightHeight:h,total:rnd(segments.reduce((s,j)=>s+j.len,0))}
}
// Deterministic placements. Reserve room around the controller, the cable route, snaps and screw heads.
function pack(p,A,B,X,xl,y,posts,round){
 const blocked=[[xl-5,y-37.6,X,y+37.6],[X-14,round?26:B-38,X,round?47:B-15]];
 if(p.shape!==2)blocked.push([-5,-B,5,y-36.5]);
 else blocked.push([-6,-B,6,y-36.5]);
 const overlap=(a,b,c=0)=>a[2]+c>b[0]&&a[0]-c<b[2]&&a[3]+c>b[1]&&a[1]-c<b[3];
 const W=20.25,H=38.9;
 const valid=a=>{
  if(a[0]<-A+3||a[2]>X-3||a[1]<-B+3||a[3]>B-3)return false;
  if(round&&Math.hypot(Math.max(-a[0],a[2]),Math.max(-a[1],a[3]))>A-3.1)return false;
  if(!round&&Math.hypot(Math.max(0,Math.max(-a[0],a[2])-A+15),Math.max(0,Math.max(-a[1],a[3])-B+15))>12)return false;
  for(let [x,z] of posts)if(Math.hypot(Math.max(a[0]-x,0,x-a[2]),Math.max(a[1]-z,0,z-a[3]))<5.55)return false;
  return !blocked.some(b=>overlap(a,b,1.15))
 };
 let best=[],all=[];
 function candidate(x,z,rot){
  const u=rot?H:W,v=rot?W:H,r=[x-u,z-v,x+u,z+v];
  if(valid(r))all.push({x,y:z,rot,r})
 }
 candidate(xl-27.5,y,0);
 for(let rot of [0,1])for(let x=-A+3.6+(rot?H:W);x<X-2-(rot?H:W);x+=4)
 for(let z=-B+3.6+(rot?W:H);z<B-2-(rot?W:H);z+=4)candidate(x,z,rot);
 if(!all.length)return [];
 for(let iter=0;iter<20;iter++){
  let score=q=>iter===0?Math.abs(q.x-xl+27.5)+Math.abs(q.y-y)*.34+14*q.rot: (iter%2?1:-1)*q.x*(iter%8<4?1:2)+(iter%4<2?1:-1)*q.y*(iter%8<4?2:1)+(iter%3===0?110:iter%3===1?-110:0)*q.rot;
  all.sort((a,b)=>score(a)-score(b));let picked=[];
  for(let q of all)if(!picked.some(z=>overlap(q.r,z.r,1.55))){
    picked.push(q);if(picked.length===4)break
  }
  if(picked.length>best.length)best=picked;if(best.length===4)break
 }
 return best
}

export function stations(len){
 if(len<42)return [0];
 const span=len-28,n=1+Math.ceil(span/52);
 return Array.from({length:n},(_,i)=>(i/(n-1)-.5)*span);
}
export function bedInfo(p,onlyPhoto=false){
 const l=layout(p),{tube,circle,A,B,w,h,zt}=l;
 const upright=!tube&&p.vertical&&!p.colour;
 const size=tube?w:upright?Math.max(w,h+(circle&&p.brace?3:0)):Math.max(w,h);
 const outer=tube?Math.max(2*A+(p.stand===7?20:p.stand===1?17:p.stand===6?12:8),zt-21-l.lift+.3):Math.max(2*A+(p.stand===7?(circle?16:24):0),2*B);
 const span=Math.ceil(Math.max(size,onlyPhoto?0:outer));
 const large=span>256,near=span>244||p.colour&&h>144&&!circle;
 return {large,near,span}
}

// A comb at the board edge and at each pack outlet anchors the ends.
// Place intermediate floor guides only where the whole footprint clears
// batteries, strap slots, service access, the feed hole and flex fingers.
function cableRoutes({A,B,X,xl,by,ty,round,posts,feed},bays){
 const used=[],routes=[];
 const free=(x,y)=>{
  if(Math.abs(x)>A-7.5||x>X-7.5||Math.abs(y)>B-7.5)return false;
  if(round?Math.hypot(x,y)>A-7.5:Math.hypot(Math.max(0,Math.abs(x)-A+14),Math.max(0,Math.abs(y)-B+14))>6.5)return false;
  if(x>xl-10.1&&Math.abs(y-by)<43.1||x>X-10&&Math.abs(y-ty)<15)return false;
  if(bays.some(q=>x>q.r[0]-5&&x<q.r[2]+5&&y>q.r[1]-5&&y<q.r[3]+5))return false;
  if(posts.some(([i,j])=>Math.hypot(x-i,y-j)<9.8))return false;
  return [feed,...used].every(([i,j])=>Math.hypot(x-i,y-j)>10)
 };
 function route(start,target,pack){
  let [x,y]=start,[u,v]=target;
  const dist=Math.hypot(u-x,v-y),floor=[],a=Math.atan2(v-y,u-x),nx=-Math.sin(a),ny=Math.cos(a);
  const steps=Math.max(1,Math.ceil(dist/38));
  for(let i=1;i<steps;i++){
   const t=i/steps;
   for(const k of [0,4,-4,8,-8,12,-12,16,-16,20,-20]){
    const px=x+(u-x)*t+k*nx,py=y+(v-y)*t+k*ny;
    if(!free(px,py))continue;
    used.push([px,py]);floor.push([px,py,a*180/Math.PI]);break
   }
  }
  routes.push({start,target,floor,pack})
 }
 route(feed,[xl+11.8,by-36.35],0);
 let upper=0,lower=1;
 bays.forEach(({x,y,rot},i)=>{
  const sign=y>=by?1:-1;
  const start=rot?[x,y-sign*19.3]:[x+19.3,y];
  let side=sign;
  if(side<0&&lower===4)side=1;
  const slot=side>0?upper++:lower++;
  route(start,[xl+11.8+9*slot,by+36.35*side],i+1)
 });
 return routes
}
