import {mark,underside} from './revo.mjs';
import {retainers,coupon} from './retainers.mjs';
import {finish} from './texture.mjs';
import {layout,rad,polar,pi,rnd,styles,feet,plinths} from './spec.mjs';
export const teaParts=['LED tea-light stand','LED tea-light base'];
export function construct(mod,p){
 const M=mod.Manifold;
 const {globe,towerH,latches,tape,thick,lift,A,B,w,h,R,round,tube,circle,posts,dz,D,C,F,zi,zt,ri,rd,rt,route,capA}=layout(p);
 const move=(m,x,y,z)=>m.translate([x,y,z]),turn=(m,a)=>m.rotate([0,0,a]);
 const U=(...a)=>M.union(a.flat()),cut=(a,...b)=>M.difference([a,...b.flat()]),I=(a,b)=>a.intersect(b);
 const box=(x,y,z,a,b,c)=>move(M.cube([a,b,c],true),x,y,z);
 const slab=(x0,x1,y0,y1,z0,z1)=>box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);
 const disk=(r,z0,z1,x=0,y=0,N=128)=>move(M.cylinder(z1-z0,r,r,N),x,y,z0);
 const tubeR=(ri,ro,z0,z1)=>cut(disk(ro,z0,z1,0,0,192),disk(ri,z0-.4,z1+.4,0,0,192));
 function rrpoints(a,b,r,N=10){
  let pts=[];for(let i=0;i<4;i++){let x=(i===0||i===3?1:-1)*(a-r),y=(i<2?1:-1)*(b-r);
  for(let j=0;j<=N;j++){let t=(i+j/N)*pi/2;pts.push([x+r*Math.cos(t),y+r*Math.sin(t)])}}return pts
 }
 function prism(pts,z0,z1){return move(M.extrude([pts],z1-z0),0,0,z0)}
 const rr=(a,b,r,z0,z1)=>prism(rrpoints(a,b,Math.min(r,a-.01,b-.01)),z0,z1);
 const outline=(k,z0,z1)=>round?disk(A+k,z0,z1,0,0,192):rr(A+k,B+k,Math.max(1,14+k),z0,z1);
 const plate=(o,z0,z1,corner=.42)=>circle?disk(R+o,z0,z1,0,0,192):rr(R+o,h/2+o,corner,z0,z1);
 const xSlab=(y,z,height,width,r,x0,x1)=>move(rr(width/2,height/2,r,x0,x1).rotate([0,90,0]),0,y,z);
 const xz=(points,width)=>prism(points,-width/2,width/2).rotate([90,0,0]);
 const pyz=(points,x0,x1)=>prism(points,x0,x1).rotate([90,0,90]);
 const loc=(m,x,y,a)=>move(turn(m,a),x,y,0);
 const terms=[],refs=[],parts=[],records=[],S=[-1,1],cf=p.fit;
 const addRef=(name,b,c,check=true)=>{refs.push({name,b,c,check})};
 const put=(name,m,zone,idx=0,paint=[],orient='z')=>{terms.push({name,m,zone,idx,paint,orient})};
 const count=p.style===1?p.pin:p.style===2?p.tide:1;
 // Open entry accommodates an attached plug and inline dimmer outside.
 const base=3.6;
 // Outward spring hooks with a lead-in bevel and a short retaining shoulder.
 // The slot opens through the side so the tab can be released without prying.
 function rearHook(){
   return xz([[0,1.8],[1.22,1.8],[1.22,10.36],[1.94,10.53],[1.94,11.02],[1.22,12.37],[0,12.37]],6.4)
 }
 function rearSocket(){
   return U(slab(-1.16,1.22+cf,-3.2-cf,3.2+cf,8.27,12.85),slab(-.2,7.3,-3.2-cf,3.2+cf,10.09,12.85))
 }
 let rear=cut(outline(0,0,21+lift),outline(-3.2,base,23+lift)),join=[],tools=[];
 if(!p.fastener)join.push(...latches.map(a=>loc(rearHook(),...a)));
 for(let [x,y] of posts){
  join.push(disk(4.6,1.8,20.98+lift,x,y,48));
  tools.push(disk(1.7,-.3,22+lift,x,y,40),disk(3.25,-.2,15+lift,x,y,48));
 }
 // Open at the seam so the factory plug and dimmer stay outside.
 const cableY=tube?-A+9:-B-3.55;
 tools.push(tube?slab(-3.6,3.6,-A-2,-A+12,-1,7):slab(-3.6,3.6,-B-2,-B+5,2,11));
 const run=(y0,y1,z)=>move(disk(1.5,y0,y1,0,0,20).rotate([-90,0,0]),0,0,z);
 const lightY=p.kit?-31.8:tube?-rt-4:route.lead?.at(-1)[1]??-route.outer-tape/2-.4;
 if(!route.error){
   const wire=tube?U(run(-A-17,cableY+.2,-2.36),disk(1.5,-2.45,5.35,0,cableY),run(cableY-.1,lightY+.1,5.35),disk(1.5,5.25,zi+8,0,lightY)):
    U(disk(1.5,-Math.max(33,.25*h),5.35,0,cableY),run(cableY-.1,lightY,5.25));
   addRef('Cable rear',wire,0x33c6c2,true)
 }
 // Overlap the joint inside the receiving shelf. Leave the screw shoulders unchanged.
 const seam=21+lift;
 join.push(cut(outline(-1.6,seam-.2,seam+1.6),outline(-2.9,seam-.4,seam+2)));
 if(!tube)for(const x of [-4.6,4.6])join.push(box(x,-B+7,4.5,1.8,11,5.3));
 rear=cut(U(rear,join),tools);
 if(tube)put('USB cable cover',rear,'rear');
 const rearCuts=p.fastener?posts.map(([x,y])=>disk(2,20.83+lift,26.6+lift,x,y,40)):latches.map(a=>loc(rearSocket(),...a));
 rearCuts.push(cut(outline(-1.6+cf,seam-.2,seam+1.85),outline(-2.9-cf,seam-.4,seam+2)));
 // Snap arms and receiver windows. Local positive X points outward.
 function hook(x,y,a,T,width=7.6){
  const z=T;
  let m=xz([[0,z+.35],[0,z-9.3],[1.16,z-9.3],[2.18,z-7.75],[2.18,z-6.64],[1.35,z-6.12],[1.35,z+.35]],width);
  return loc(m,x,y,a)
 }
 function socket(x,y,a,T,width=7.6){
  let m=U(slab(-1.3,1.35+cf,-width/2-cf,width/2+cf,T-9.67,T+1),slab(-.45,tube||p.calibration?8:Math.max(8,round?A-R-6:a%180?B-h/2-6:A-R-6),-width/2-.45,width/2+.45,T-9.56,T-5.94));
  return loc(m,x,y,a)
 }
 // Colour inserts intersect the parent and are removed from its matching solid.
 function ringContour(o,amp,cycles,depth,top){
   let pts=[];
   if(round){
    for(let i=0;i<360;i++){let a=2*pi*i/360, v=(tube?capA:A)-o+amp*Math.sin(cycles*a);pts.push([v*Math.cos(a),v*Math.sin(a)])}
   }else{
    let rx=A-14,ry=B-14,len=4*(rx+ry)+2*pi*(14-6.9),step=0;
    for(let i=0;i<4;i++){
     let d=i%2?rx:ry,an=i*pi/2,x=i===0||i===3?rx:-rx,y=i<2?ry:-ry;
     const m=Math.ceil(d*2/1.6);
     for(let j=0;j<m;j++){let t=2*d*j/m,r=14-o+amp*Math.sin(2*pi*cycles*(step+t)/len);
      pts.push([[rx+r,-ry+t],[rx-t,ry+r],[-rx-r,ry-t],[-rx+t,-ry-r]][i])}
     step+=2*d;
     let corner=[[rx,ry],[-rx,ry],[-rx,-ry],[rx,-ry]][i];
     for(let j=0;j<12;j++){let k=j*pi/24,t=an+k,r=14-o+amp*Math.sin(2*pi*cycles*(step+k*7.1)/len);
      pts.push([corner[0]+r*Math.cos(t),corner[1]+r*Math.sin(t)])}
     step+=pi*7.1/2
    }
   }
   return prism(pts,top-depth,top+.15)
 }
 function styling(frame,top){
  let paint=[];
  if(count>1){
   for(let [i,c,t] of (p.style===1?[[1,10.55,1.66],[2,3.33,2.44],[3,6.7,1.17]]:[[1,7.3,3.55],[2,4.0,1.89],[3,10.4,1.3]]).slice(0,count-1)){
    let a=p.style===2?1.67:0;
    const ring=(o)=>ringContour(o,a,round?8:10,.63,top);
    paint.push([i,cut(ring(c-t/2),ring(c+t/2))])
   }
  }else if(p.style>=3){
   // The entire exterior is textured after the mechanical checks.
  }
  return {frame,paint}
 }
 let retainer=null;
 if(p.mounts&&!p.kit&&tube){
   const layers=globalThis.Wind.tab(tape,thick+(tube?.13:0),p.clipLift,p.grip);
   layers[0][2]=tube?-.48:-.17;
   const lip=xz([...layers.map(([x,,h])=>[x,base+h]),...layers.reverse().map(([,x,h])=>[x,base+h])].reverse(),3.2);
   retainer=U(lip,turn(lip,180))
 }
 if(!tube){
  const outer=outline(0,21+lift,C);
  // One-piece lighting well and recessed seat for the opal sheet.
  let tray=cut(outer,plate(-.89,20.8+lift,C+1,2.4),plate(2.54+cf,dz,C+1,2.15),plate(cf,D,C+1,.63),rearCuts);
  // The cover floor carries the light. The ring spaces the diffuser and accepts inserts.
  const snaps=circle?[6,86,151,213,286,337].map(a=>[...polar(R+8,a),a]):
  [[R+8,15,0],[-R-8,15,180],[0,h/2+8,90],[13,-h/2-8,270]];
  // Prevent fastener/snap overlap on variable sizes.
  const hooks=snaps.map(s=>hook(...s,C));
  tray=cut(tray,snaps.map(s=>socket(...s,C)));
  const win=circle?[31,137,201,294].map(a=>[...polar(R,a),a]):
    [[R,-20,0],[-R,-20,180],[23,h/2,90],[-23,-h/2,270]];
  let tabs=[];
  for(let [x,y,a] of win){
   const f=m=>loc(m,x,y,a);
   tray=cut(tray,f(slab(-1.3,5.8,-3.65,3.65,dz-6.55,C+.35)));
   tabs.push(f(xz([[2.89,dz-6.8],[4.02,dz-6.8],[4.02,D+1.22],[2.98,D+1.22],[2.01,D+.59],[2.01,D+.17],[2.89,D+.17]],5.55)))
  }
  tray=U(tray,tabs);
  if(p.kit){
    const holder=cut(tubeR(30.35,32,base-.17,base+3.4),slab(-4.5,4.5,-34,-29,base-.4,base+4));
    rear=U(rear,holder);
    addRef('LED tape',disk(30,base+.1,base+8.1),0xffbd55)
  }else if(route.points.length){
    const m=retainers(mod,{...p,tape,tapeH:thick},route,base);
    if(m.feet.length)rear=U(rear,m.feet);
    if(m.shown.length){
      addRef('Lock covers',M.union(m.shown),0x92a6bd);
      put('Lock caps',m.rack(),'locks')
    }
    if(m.hardware.length)addRef('Connectors',M.union(m.hardware),0x97a4b4);
    for(const run of route.runs)addRef('LED tape',prism(globalThis.Wind.stripPoly(run.points,-tape/2,tape/2),base+.1,base+.1+thick),0xffbd55);
    const link=(pts,w,h)=>pts.slice(1).map(([x,y],j)=>{
     const [a,b]=pts[j],len=Math.hypot(x-a,y-b);
     if(len>.01)addRef('Cable link',loc(box(0,0,base+.1+h/2,len,w,h),(x+a)/2,(y+b)/2,Math.atan2(y-b,x-a)*180/pi),0x33c6c2,false)
    });
    link(route.lead,3,3);
    for(const j of route.joins)link(j.path,p.wireD*2,p.wireD)
  }
  put('USB cable cover',rear,'rear');
  put('LED housing',tray,'light');
  let opal=plate(2.48,dz,dz+1,2.05);
  put('Opal diffuser',opal,'diffuser',3);
  const lip=Math.min(p.band-.85,3.1);
  let lipRing=cut(plate(2.42,D+.06,C+.2,2.08),plate(cf,D-.15,C+.45,.62),win.map(([x,y,a])=>loc(slab(-1.3,5.9,-4.0,4.0,D-.25,C+.5),x,y,a)));
  let frame=U(cut(outline(0,C,F),plate(-lip,C-.2,F+.4,2.4)),hooks,lipRing);
  let styled=styling(frame,F);put('Snap bezel',styled.frame,'rim',0,styled.paint,'flip');
 }else{
  // LUNA uses a one-piece spine and light well with open ring channels.
  // Lower shoulder: the two locking channels start above the screw inserts.
  const Df=rd-1, Q=zi+towerH+.3,loZ=zi+4;
  let lower=A>capA+.01?U(outline(0,21+lift,28.28+lift),disk(capA,28+lift,loZ,0,0,192)):outline(0,21+lift,loZ);
  lower=cut(lower,tubeR(ri-cf,R+cf,zi,loZ+.2),tubeR(Df-cf,rd+cf,zi,loZ+.2),
   ...(p.kit?[]:[disk(rt-2.25,23.05+lift,loZ+.3,0,0,192)]),rearCuts);
  // Screw zone check at radial edge. Leave an open pass from the inside into the LED annulus.
  lower=cut(lower,slab(-6.3,6.3,lightY-3.1,lightY+2.8,20.6+lift,loZ+.2));
  const tip=rt;
  let spine=cut(disk(tip,23.9+lift,Q-.28,0,0,192),disk(rt-2.22,23.6+lift,Q+.05,0,0,192));
  const photo=p.shape===2&&p.lunaTop;
  const snaps=globe||photo?[]:[0,90,180,270].map(a=>[...polar(rt-3.94,a),a]);
  let top=U(disk(capA,Q,Q+3.45,0,0,192),tubeR(R+cf,capA,Q-4.1,Q+.15),tubeR(rd+cf,ri-cf,Q-3.2,Q+.2),tubeR(tip+.46,Df-cf,Q-3.55,Q+.15),snaps.map(s=>hook(...s,Q)));
  if(snaps.length)spine=cut(spine,snaps.map(s=>socket(...s,Q)));
  // Windows stop short of the end. The tower is joined at its foot to the lower shelf.
  if(p.kit){
    top=U(disk(capA,Q,Q+3.45,0,0,192),tubeR(R+cf,capA,Q-4.1,Q+.15),tubeR(rd+cf,ri-cf,Q-3.2,Q+.2));
    const ring=cut(tubeR(30.35,32,loZ-.15,loZ+3),slab(-7,7,-34,-28,loZ-1,loZ+4));
    lower=U(lower,ring);
    addRef('LED tape',disk(30,loZ+.1,loZ+8.1),0xffbd55)
  }else{
    const rows=route.points,clips=[];
    if(rows.length){
     // Closed swept reference for the exact continuous ribbon.
     const v=[],t=[];
     for(const [x,y,z,a] of rows){
      const k=v.length/3,h=zi+9+z;
      for(const [r,l] of [[rt+.23,h],[rt+.23+p.ledH,h],[rt+.23+p.ledH,h+p.tape],[rt+.23,h+p.tape]])v.push(r*Math.cos(a),r*Math.sin(a),l);
      if(k)for(let i=0;i<4;i++){const u=k-4+i,w=k-4+(i+1)%4;t.push(u,u+4,w+4,u,w+4,w)}
     }
     const n=v.length/3;t.push(0,1,2,0,2,3,n-1,n-2,n-3,n-1,n-3,n-4);
     addRef('LED tape',new M(new mod.Mesh({numProp:3,vertProperties:new Float32Array(v),triVerts:new Uint32Array(t)})),0xffbd55);
     if(retainer){
       const slope=Math.atan2(route.pitch,2*pi*route.inner)*180/pi;
       const pair=move(retainer,0,0,-base).rotate([0,90,0]).rotate([slope,0,0]);
       for(const [,,a,z] of route.clips)
         clips.push(turn(move(pair,rt,0,zi+9+z+tape/2),a*180/pi))
     }
    }
    lower=U(lower,spine,clips)
  }
  if(photo){
   // A drop-in disc seats on a 3 mm shelf and clears the light tower.
   top=cut(top,disk(R-7,Q-5,Q+4,0,0,192),disk(R-4+cf,Q+1.4,Q+4,0,0,192))
  }
  const styled=globe?null:styling(top,Q+3.45);
  put('Light tower',lower,'light');
  put('Opal sleeve',tubeR(Df,rd,zi,zi+towerH),'diffuser',3);
  if(!globe)put(photo?'Photo top ring':p.kit?'Lift-off cap':'Snap cap',styled.frame,'rim',0,styled.paint,'flip');
 }
 // Eight different load paths. The actual outline cuts the seat on all flat lamps.
 const style=p.stand;
 if(!tube){
  const half=style===11?A*(circle?.65:.985):style>=8?Math.max(35,(A-2)*p.baseWidth/100):Math.min(A-4,Math.max(51,.83*A)),deep=style===11?Math.max(F/2+5,(h+26)*.136):style>=8?Math.max(p.baseDepth/2,F/2+7):Math.max(32,.225*h),m=F/2,L=style===11?11:style===8?12:style>=9?p.baseRise:[12,25,43,47,45,54,49,39][style],
    bottom=-B-L,spacing=.61*half,clearance=outline(cf,-cf,F+cf);
  const sole=(a,b,y0,y1,r)=>move(rr(a,b,r,-y1,-y0).rotate([90,0,0]),0,0,m);
  const leg=(pts,dep=m+3.7)=>prism(pts.reduce((a,[x,y],j)=>a+x*pts[(j+1)%pts.length][1]-y*pts[(j+1)%pts.length][0],0)<0?pts.reverse():pts,-dep+m,dep+m);
  const core=[],pads=[];
  // Contour the actual load-bearing part to the lamp. Only Blade has
  // separate feet. All seats remain open above for vertical removal.
  const floorAt=x=>circle?-Math.sqrt(B*B-x*x):-B;
  const bearing=(u,depth,top,bottomZ=-1.85,front=1.85)=> {
   // Limit the height by the curved outline, leaving a continuous saddle.
   let l=slab(-u,u,-B-depth,floorAt(u)+top+.5,bottomZ,F+front);
   if(circle)l=cut(l,outline(-top,bottomZ-1,F+front+1));
   else l=cut(l,slab(-u-1,u+1,-B+top,-B+top+1,bottomZ-1,F+front+1));
   return l
  };
  if(style===1)for(let t of S){
   const x=t*spacing,Q=floorAt(x);
   pads.push(move(sole(10,m+4.1,-B-6,Q+(circle?10:7),3),x,0,0))
  }
  if(style===0){
   core.push(sole(half,deep,bottom,-B-4,10),bearing(half*.73,6,5.2,-2.6,2.6));
  }else if(style===1){
   for(let t of S){
    let x=t*spacing;
    core.push(move(sole(10.3,deep+7,bottom,bottom+5.8,6),x+t*10,0,0));
    core.push(leg([[x+t*1,bottom+4],[x+t*19,bottom+4],[x+t*7,-B-3],[x-t*7,-B-3]],m+2))
   }
  }else if(style===2){
   const arch=[];
   for(let i=0;i<=72;i++){
    let a=Math.PI*i/72; arch.push([(spacing+17)*Math.cos(a),bottom+4+(L-7)*Math.sin(a)])
   }
   for(let i=72;i>=0;i--){
    let a=Math.PI*i/72;arch.push([(spacing+7)*Math.cos(a),bottom+4+(L-17)*Math.sin(a)])
   }
   core.push(leg(arch),bearing(spacing+5,8,4.6,-2.6,2.6));
   for(let t of S){
    core.push(move(sole(12,deep,bottom,bottom+6.6,7),t*(spacing+12),0,0));
    core.push(slab(t*spacing-7,t*spacing+7,bottom+11,-B-4,.3,F-.3));
   }
  }else if(style===3){
   // Flared waist and a shallow concave yoke on an oval sole.
   const profile=[[0,0],[1,0],[1,5],[.91,7],[.78,8],[.63,10],[.45,14],[.33,19],[.26,25],[.265,29],[.33,32],[.43,35],[.62,38],[.81,41],[.81,43],[0,43]];
   let bell=M.revolve([profile],96);
   core.push(move(bell.scale([half*.89,deep+5,1]).rotate([-90,0,0]),0,bottom,m));
   // The top of the flared stem forms a single oval cup.
   const cup=move(M.cylinder(floorAt(.57*half)+B+17,1,1,112).scale([half*.74,m+6,1]).rotate([-90,0,0]),0,-B-9,m);
   core.push(I(cup,bearing(half*.73,9,6.6,-6.5,6.5)))
  }else if(style===4){
   for(let t of S){
    let x=t*spacing;
    core.push(move(sole(15,deep,bottom,bottom+6.5,6),x,0,0));
    const upper=floorAt(x)+6.4;
    core.push(leg([[x-8,bottom+4],[x+8,bottom+4],[-x+7,upper],[-x-7,upper]],m+2.7));
   }
  }
  if(style===5){
   // Loop has a single continuous groove in the oval itself.
   const oval=(rx,ry,dep)=>leg(Array.from({length:160},(_,i)=>{
    const a=2*pi*i/160;
    return [half*(rx*Math.cos(a)+.135*Math.sin(a)),bottom+31+ry*Math.sin(a)]
   }),dep);
   const loop=cut(oval(.87,32.6,m+3.1),oval(.693,15.2,m+5));
   core.push(sole(half,deep+3,bottom,bottom+6.6,12),
    circle?cut(loop,outline(-6.3,-10,F+10)):cut(loop,slab(-A,A,-B+6.3,-B+15,-10,F+10)))
  }else if(style===6){
   // Individual fins follow a wave in elevation and in plan.
   core.push(sole(half,deep+1,bottom,bottom+6,9));
   // Seven or more uninterrupted blades carry the frame. Their
   // return lips are continuations of the fins, with no second yoke.
   const steps=Math.max(6,Math.round((half-5)/7.6));
   const span=(half-5)/steps;
   for(let i=-steps;i<=steps;i++){
    const v=i/steps,x=v*(half-5),t=Math.abs(v),inside=t<=.55;
    const crest=floorAt(x)+5.5+1.4*Math.cos(5.1*v);
    const fall=Math.max(0,(t-.55)/.45);
    const ap=inside?crest:Math.min(floorAt(x)-2.4,-B-2-(24+9*Math.sin(v*5.7))*fall);
    const dep=inside?m+3.1+1.15*Math.sin(5.2*v):Math.min(deep-3,m+1+6*Math.sin(3.2*v));
    core.push(move(sole(Math.min(2.4,.33*span),dep,bottom+4,ap,1.8),x,0,0))
   }
  }else if(style===7){
   // Asymmetric crescent. The tall end rises beside the cable exit.
   const side=[[.88*A,bottom+5],[.86*A,bottom+12],[.78*A,-B-2],[.54*A,-B+4]];
   if(circle){
    for(let i=0;i<60;i++){
     let ang=(1.68-.35*i/60)*pi;
     side.push([(A-5.8)*Math.cos(ang),(A-5.8)*Math.sin(ang)])
    }
   }else side.push([-.5*A,-B+5]);
   if(circle){
    for(let i=0;i<=52;i++){
     const a=pi*(1.33-.31*i/52);
     side.push([(A-2.3)*Math.cos(a),(A-2.3)*Math.sin(a)])
    }
    for(let i=0;i<=72;i++){
     const t=i/72,a=pi*(1.02+.48*t),r=A+2+13*Math.sin(t*pi)+29*t;
     side.push([r*Math.cos(a),r*Math.sin(a)])
    }
   }else{
    const y=-B+Math.min(96,B*.89);
    side.push([-A+5,-B+2],[-A+5,y],[-A-3,y]);
    for(let i=1;i<=60;i++){
     let t=i*pi/120;
     side.push([-A-3-15*Math.sin(2*t)+(A+3)*(1-Math.cos(t))**2.5,y+(bottom+8-y)*Math.sin(t)])
    }
   }
   const crescent=leg(side,m+2.7);
   const moons=[0,1,2].map((j)=>disk([5.8,3.8,2.4][j],-3,F+3,-.24*A+j*14,bottom+16,42));
   core.push(sole(A+3,deep+4,bottom,bottom+10,9),cut(crescent,moons))
  }

  if(style===11){
    // Full-width, rounded foot. Cut a shallow flat seat or a curved saddle.
    const top=circle?Math.min(floorAt(half)+B+4,18):4.4;
    core.push(sole(half,deep,bottom,-B+top,Math.min(8,deep-2)));
  }else if(style===8){
   // A shadow line separates the slim plinth from its inset foot.
   core.push(sole(half-3,deep-3,bottom,bottom+2.7,5),sole(half,deep,bottom+2.4,-B-2.4,6),
     bearing(Math.min(half-4,A-15),4,4.2,-2.15,2.15))
  }else if(style>=9){
   const tilt=p.lean/100*half,arm=half*(.29+.005*p.branch),waist=p.stem*.5;
   const joint=(x,y,r,d)=>move(M.cylinder(1.16,1,1,36).scale([r,d,1]).rotate([-90,0,0]),x,y-.58,m);
   const sweep=(sections)=>{
    const rings=sections.map(a=>joint(...a));
    for(let i=1;i<rings.length;i++)core.push(M.hull([rings[i-1],rings[i]]))
   };
   core.push(sole(half,deep,bottom,bottom+5.2,Math.min(14,deep-3)));
   if(style===9){
    // Branches rise into the seat. The three root flares share a single foot.
    const node=[tilt,bottom+L*.44,waist,m+1];
    sweep([[-tilt*.38,bottom+4,waist*1.65,m+6],[-tilt*.44,bottom+L*.25,waist*1.18,m+3],node,[0,-B-5,waist*.72,m+1]]);
    for(const t of S){
     sweep([[t*half*.72,bottom+4,waist*.85,m], [t*half*.35,bottom+L*.17,waist*.70,m-.8],[-tilt*.44,bottom+L*.26,waist,m+1]]);
     const mid=[tilt*.55+t*arm*.48,bottom+L*(t===1?.59:.68),waist*.72,m+.9];
     sweep([node,mid,[t*arm,-B-4,waist*.63,m+1.2]]);
     sweep([mid,[t*arm*.42,-B-5,waist*.53,m+.7]])
    }
   }else{
    const trunk=[];
    for(let j=0;j<=16;j++){
     const a=j/16,t=2*a-1;
     trunk.push([tilt*Math.sin(a*pi*1.4),bottom+4+a*(L-9),waist+(half*.44-waist)*t**4,m+.8+(deep-m-3)*t**4])
    }
    sweep(trunk)
   }
   core.push(bearing(Math.min(A-15,Math.max(24,arm+2)),8,5.2,-2.5,2.5))
  }
  // A common grooved saddle links the seat to the rear edge.
  const span=style===1||style===4?spacing+4:12;
  if(style!==11)core.push(slab(-span,span,-B-9.6,-B-.65,-5,13));
  let support=cut(U(core,pads),clearance,slab(-3.6,3.6,-B-6.5,-B+130,-110,10.75));
  const stripes=[];
  for(let k=1;k<count;k++)stripes.push([k,slab(-A-38,A+38,bottom+.1+k*1.35,bottom+1.05+k*1.35,m-deep-15,m+deep+15)]);
  if(style===1){
   S.forEach((v,j)=>put('Blade '+(j+1),I(support,slab(v<0?-A-20:.1,v<0?-.1:A+20,bottom-5,0,-200,200)),'foot',0,stripes,'base'))
  }else put(feet[style]+' stand',support,'foot',0,stripes,'base')
 }else{
  const ro=A+4,seat=U(tubeR(A-14,ro,-7,0),tubeR(A+cf,ro,-.15,3.8));
  let base=seat;
  if(style===1){
   let blades=[];
   for(let a of [60,180,300]){
    blades.push(turn(xz([[A-12,-6],[A+2,-6],[A+8,-35],[A-25,-35]].reverse(),12),a))
   }
   base=U(base,blades)
  }else if(style===2){
   let skirt=tubeR(A-5,ro,-42,-6);
   let arch=U(slab(A-12,A+16,-22,22,-46,-32),move(disk(22,A-12,A+16,0,0,64).rotate([0,90,0]),0,0,-32));
   skirt=cut(skirt,Array.from({length:8},(_,j)=>turn(arch,j*45)));
   base=U(base,skirt)
  }else if(style===3){
   const path=[[A-8,-6],[A-8,-9],[A-13,-13],[A-20,-20],[A-24,-26],[A-24,-31],[A-18,-37],[A-9,-41],[A-2,-44],[A-2,-49],[A-12,-49],[A-26,-40],[A-31,-32],[A-31,-25],[A-24,-16],[A-14,-6]];
   base=U(base,M.revolve([path.reverse()],160))
  }else if(style===4){
   let beams=[];
   for(let j=0;j<10;j++)for(let sign of S){
    let q=turn(move(disk(4.35,-43,-40,0,0,18),A-4,0,0),j*36);
    let r=turn(move(disk(4.35,-8,-6,0,0,18),A-4,0,0),j*36+sign*18);
    beams.push(M.hull([q,r]))
   }
   base=U(base,tubeR(A-10,ro,-46,-41.5),beams)
  }
  if(style===5){
   // Twelve swept vanes run in one direction between the two bearing rings.
   const blades=[];
   for(let i=0;i<12;i++){
    const a=30*i;
    const profiles=[];
    for(let j=0;j<=5;j++){
     const t=j/5,z=-52+45.6*t,r=A-4-9*Math.sin(pi*t),theta=a+(t-.5)*Math.min(19,1740/A);
     profiles.push(turn(move(rr(8.7,3.5,3,z-.6,z+.6),r,0,0),theta))
    }
    for(let j=0;j<5;j++)blades.push(M.hull([profiles[j],profiles[j+1]]))
   }
   base=U(base,tubeR(A-14,ro,-57,-51),blades)
  }else if(style===6){
   const fins=[],N=Math.ceil(2*pi*(A-7)/9);
   for(let j=0;j<N;j++){
    const angle=360*j/N,b=A+1.8+3.8*Math.sin(3*rad(angle));
    const fin=[[A-12,-6.4],[A+2,-6.4],[A-3,-12],[A-7,-23],[A-5,-34],[b,-45],[A-14,-45],[A-21,-28],[A-20,-18]];
    fins.push(turn(xz(fin.reverse(),3.4),angle))
   }
   base=U(base,tubeR(A-16,ro+2,-50,-44),fins)
  }else if(style===7){
   // Opposing tilted orbits intersect a recessed, continuous central drum.
   const drum=tubeR(A-19,A-14,-52,-5.7);
   const ring=tubeR(A-16,A+10,-2.35,2.35);
   const a=180/pi*Math.asin(22/(A+10));
   base=U(base,drum,tubeR(A-19,ro,-57,-50),tubeR(A-19,A-9,-10,-6.2),
    move(ring.rotate([a,0,17]),0,0,-29),move(ring.rotate([-a,0,17]),0,0,-29))
  }

  if(style===11){
    // Low, solid rim with a chamfered lower edge, no external legs.
    base=U(base,tubeR(A-14,ro,-9,-6.8),
      cut(move(M.cylinder(1.3,ro-1.2,ro,128),0,0,-10.15),disk(A-14,-11,-8)))
  }
  if(style>=8&&style!==11){
   const outer=ro+(p.baseWidth-72)*.32,H=style===8?12:p.baseRise;
   if(style===8){
    base=U(base,tubeR(A-14,outer,-10,-6.5),tubeR(A-13,outer-2,-12,-9.6))
   }else{
    const strength=p.stem*.42,root=outer-10;
    base=U(base,tubeR(root-8,outer,-H,-H+5.5));
    const discs=[];
    const knot=(r,a,z,v)=>move(disk(v,z-.55,z+.55,0,0,24),...polar(r,a),0);
    const limbs=style===9?5:10;
    for(let i=0;i<limbs;i++){
     const a=360*i/limbs+9,lean=p.lean*.35;
     const bottom=knot(root,a,-H+4,strength+1);
     const mid=knot(A-9,a+lean,-H*.57,strength);
     discs.push(M.hull([bottom,mid]));
     if(style===9)for(let side of S){
       const fork=knot(A-6,a+lean+side*p.branch*.12,-H*.36,strength*.76);
       discs.push(M.hull([mid,fork]),M.hull([fork,knot(A-5,a+side*p.branch*.25,-6.2,strength*.69)]))
     }else discs.push(M.hull([mid,knot(A-5,a+lean*1.65,-6.2,strength+.8)]))
    }
    base=U(base,discs)
   }
  }
  base=cut(base,slab(-3.6,3.6,-A-10,-A+15,-4.95,6));
  const inlays=[];
  for(let i=1;i<count;i++)inlays.push([i,tubeR(ro-1.08,ro+.35,-6.8+i*1.34,-5.9+i*1.34)]);
  put(plinths[style]+' base',base,'foot',0,inlays)
 }
 if(p.calibration){
  terms.length=0;refs.length=0;
  put('USB lead test',cut(U(slab(42,72,-6,6,0,2),slab(42,72,-1,1,1.8,10)),slab(53.4,60.6,-7,7,3.5,11)),'rear');
  put('Stand groove test',cut(slab(13,33,-12,12,0,9),slab(19.4,26.6,-13,13,2.5,10)),'light');
  if(!tube&&!p.kit&&(p.mounts||p.routing===4)){
   const [piece,caps]=coupon(mod,{...p,tape,tapeH:thick},p.routing===4);
   put('Strip clip test',piece.translate([0,44,0]),'rear');
   if(caps)put('Lock caps',caps,'locks')
  }
  if(retainer)put('Strip clip test',U(slab(-tape/2-5,tape/2+5,-10,10,0,base),retainer).translate([-24,0,0]),'rear');
  put('Snap test',U(slab(-6,5,-10,10,12,15),hook(0,0,0,12)),'rim',0,[],'flip');
  if(p.fastener)put('Receiver and insert test',cut(slab(-6,5,-10,21,0,12),socket(0,0,0,12),disk(2,6.4,12.2,0,15,40),disk(1.7,-.1,7,0,15,40)),'light');
  else {
   put('Front receiver test',cut(slab(-6,5,-10,10,0,12),socket(0,0,0,12)),'light');
   put('Rear latch test',move(U(slab(-6,5.8,-8,8,0,2),rearHook()),-47,0,0),'rear');
   put('Rear release window test',move(cut(slab(-5.3,5.8,-8,8,8.5,15),rearSocket()),-47,0,0),'light')
  }
 }
 if(p.kit===2&&!p.calibration){
  // Frameless: the picture stands in a deep slot. Flameless LED tea lights sit in recesses behind it.
  terms.length=0;refs.length=0;
  const {r,centres}=layout(p).tea,lights=[],framed=!globe&&p.frame===true;
  const T=Math.max(p.edge,p.hi);
  if(framed){
   if(tube){
    const outer=R+13,post=outer-3.8;
    const positions=[0,120,240].map(a=>polar(post,a));
    let cage=tubeR(Math.max(R+.35,ri+p.hi+.4),outer,zi,zi+4);
    for(const [x,y] of positions)cage=U(cage,disk(3.2,zi+3.9,zt+.1,x,y,48));
    cage=cut(cage,positions.map(([x,y])=>disk(2,zt-5.6,zt+.3,x,y,40)));
    const cap=cut(tubeR(ri+1.2,outer,zt+.25,zt+3.45),positions.map(([x,y])=>disk(1.7,zt,zt+4,x,y,40)));
    put('Open M3 frame',cage,'light');put('M3 retaining ring',cap,'rim',0,[],'flip');
   }else{
    const z0=D-2.8,z1=D+T+2.8,mid=D+T/2;
    const positions=circle?[45,135,225,315].map(a=>polar(A-6,a)):[[-A+6,-B+6],[A-6,-B+6],[-A+6,B-6],[A-6,B-6]];
    const front=cut(outline(0,mid+.15,z1),plate(.4,mid-.5,D+T+.25),plate(-1.2,D+T+.25,z1+.5),positions.map(([x,y])=>disk(1.7,mid,z1+.5,x,y,40)));
    const back=cut(U(outline(0,z0,mid-.15),positions.map(([x,y])=>disk(3.2,z0-3.2,z0+.1,x,y,48))),plate(-1.2,z0-.5,D-.25),plate(.4,D-.25,mid+.5),positions.map(([x,y])=>disk(2,mid-5.75,mid+.5,x,y,40)));
    put('Open M3 frame',back,'light');put('M3 retaining frame',front,'rim',0,[],'flip');
   }
  }
  if(tube){
   let foot=U(disk((framed?R+13:R)+5,zi-10,zi,0,0,192),tubeR(R+.25,R+5,zi-.1,zi+7),tubeR(ri-3.25,ri-.25,zi-.1,zi+7));
   // Relief thicker than the edge stands proud of the rim above the flat border: relieve the outer wall there.
   if(p.hi>p.edge&&p.band<7.2)foot=cut(foot,tubeR(R,ri+p.hi+.25,zi+p.band-.4,zi+8));
   if(framed)foot=cut(foot,tubeR(R+.1,R+13.3,zi-.1,zi+8));
   foot=cut(foot,centres.map(x=>disk(r,zi-4,zi+8,x,0,96)));
   for(const x of centres)lights.push(disk(r-.4,zi-3.95,zi+16,x,0,48));
   put(teaParts[1],foot,'foot')
  }else{
   const zA=framed?D-6.2:D-.2,zB=framed?D+T+3:D+T+.2,seat=framed?-B:circle?-R:-h/2,low=seat-10,top=seat+(circle?16:9);
   const cz=zA-5-p.teaGap-r,back=cz-r-6,front=zB+16,half=Math.max(centres.at(-1)+r+6,circle?.62*R:.9*R);
   const flat=(a,b,y0,y1,rad,zc)=>move(rr(a,b,rad,-y1,-y0).rotate([90,0,0]),0,0,zc);
   const reach=circle?Math.min(half-6,Math.sqrt((framed?B:R)**2-((framed?B:R)-16)**2)+4):half-6;
   let foot=U(flat(half,(front-back)/2,low,seat,8,(front+back)/2),slab(-reach,reach,low+1,top,zA-5,zB+5));
   foot=cut(foot,framed?outline(.2,zA,zB):plate(.2,zA,zB,.42),centres.map(x=>move(disk(r,-seat-1,-seat+4,0,0,96).rotate([90,0,0]),x,0,cz)));
   for(const x of centres)lights.push(move(disk(r-.4,-seat-12,-seat+3.95,0,0,48).rotate([90,0,0]),x,0,cz));
   put(teaParts[0],foot,'foot',0,[],'base')
  }
  addRef('LED tea light',U(lights),0xffbd55)
 }
 const blocks=[];
 function raw(m){
  if(m.status()!=='NoError'||m.isEmpty())throw Error('Empty or invalid surface. Adjust the dimensions.');
  const mesh=m.getMesh();
  return {v:mesh.vertProperties,t:mesh.triVerts}
 }
 const issues=[];
 for(let q of terms){
  let solid=q.m.simplify(.00018);
  if(!p.calibration&&q.zone==='rear')solid=mark(mod,solid,0,0,0,Math.min(38,A*.99));
  if(!p.calibration&&p.kit===2&&q.zone==='foot'){
   solid=tube?underside(mod,solid):underside(mod,solid.rotate([90,0,0])).rotate([-90,0,0])
  }
  if(q.zone!=='locks'&&solid.decompose().length!==1)issues.push(q.name+' has disconnected sections');
  if(q.zone==='foot'&&!p.matchBase){
   q.idx=p.standInk;
   q.paint=q.paint.map(([i,m])=>[i===p.standInk?0:i,m])
  }
  let painted=q.paint.map(([idx,mask])=>({idx,m:I(solid,mask)})).filter(b=>b.m.volume()>.001);
  const carved=p.style>=3&&!p.calibration&&p.kit!==2&&q.zone!=='diffuser'&&q.zone!=='locks'?finish(solid,q.zone,p,mod,p.lite):solid;
  let mono=raw(carved);
  const pieces=painted.length?[{idx:q.idx,...raw(cut(solid,painted.map(r=>r.m)).simplify(.00008))},...painted.map(b=>({idx:b.idx,...raw(b.m.simplify(.00008))}))]:[{idx:q.idx,...mono}];
  parts.push({name:q.name,zone:q.zone,orient:q.orient,idx:q.idx,mono,pieces,volume:carved.volume()});
  if(q.zone!=='locks')blocks.push({name:q.name,b:solid})
 }
 if(!p.calibration){
  // Conservative volume for any image, with the rim at the chosen fixed thickness.
  let edge=tube?tubeR(ri,R,zi,zt):plate(0,D,D+p.edge,.001),
  swell=layout(p).swell,pic=tube?tubeR(ri,ri+swell+p.hi,zi+(swell?8:p.band),zt-(swell?8:p.band)):plate(-p.band,D,D+p.hi,.01);
  if(globe){
   edge=tubeR(ri,R,zi,zi+7.5);
   pic=U(tubeR(ri,w/2,zi+7.5,zi+towerH+.2),disk(w/2,zi+towerH+.1,zt,0,0,192))
  }
  blocks.push({name:'Picture envelope',b:U(edge,pic)});
  if(p.shape===2&&p.lunaTop&&p.kit!==2)
   blocks.push({name:'Top photo',b:disk(R-4,zt+1.7,zt+1.7+Math.max(1.75,p.hi),0,0,192)});
 }
 const tested=[...blocks,...refs.filter(r=>r.check)];
 let checks=0;
 for(let i=0;i<tested.length;i++)for(let j=i+1;j<tested.length;j++){
  const a=tested[i],b=tested[j];
  if(a.name==='LED tape'&&b.name==='LED tape')continue;
  const u=a.b.boundingBox(),v=b.b.boundingBox();checks++;
  if(u.max.some((d,k)=>d<v.min[k]+.00001||v.max[k]<u.min[k]+.00001))continue;
  const overlap=I(a.b,b.b).volume();
  if(overlap>.001)issues.push(a.name+' / '+b.name+' overlap '+rnd(overlap)+' mm³')
 }
 return {parts,refs:refs.map(r=>({name:r.name,c:r.c,...raw(r.b)})),issues:[...new Set(issues)],checks}
}
