import board from "./board.json" with {type:"json"};
import {finish} from './texture.mjs';
import {layout,stations,rad,polar,pi,rnd,styles,feet,plinths} from './spec.mjs';
export function construct(mod,p){
 const M=mod.Manifold;
 const {lift,pcbWidth,A,B,w,h,R,round,tube,circle,by,xl,xr,X,ty,usb,posts,dz,D,C,F,zi,zt,ri,rd,rt,n,segments,batteries,capA,spine:aisle,leads,fitLen}=layout(p);
 if(p.quantity>batteries.length)throw Error('Select fewer battery bays or enlarge the housing.');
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
 // A 4 x 2.05 mm channel carries a pair of insulated leads. Side lips
 // taper inward so the retaining nose is printable from the floor.
 const wireShapes=new Map();
 function channel(len=3.6,outer=3){
  let key=len+':'+outer;if(wireShapes.has(key))return wireShapes.get(key);
  const wall=xz([[2,-.14],[outer,-.14],[outer,4.13],[1.3,4.13],[.58,3.55],[.58,3.44],[2,2.05]],len);
  let u=U(wall,wall.mirror([1,0,0]));wireShapes.set(key,u);return u
 }
 // These short coloured samples show the threading direction, not a harness.
 const guides={front:[],rear:[]};
 function direction(part,transform,len){
  if(!p.lite||p.calibration)return;
  for(let sign of S){
   const lead=move(disk(.8,-len/2,len/2,0,0,12).rotate([90,0,0]),sign*.96,0,1.02);
   guides[part].push([sign,transform(lead)])
  }
 }
 // Short overhanging edge keepers share a flat printed landing. The
 // low end stops leave the centre open for wires and solder joints.
 const stripParts=new Map();
 function keepers(run){
  let key=run.len,old=stripParts.get(key);
  if(old)return old;
  const half=p.tape/2,inset=half+cf,outer=inset+1.06,lip=half-.65,base=p.ledH+.25;
  const right=xz([[inset,-.16],[outer,-.16],[outer,base+1.04],[lip+.25,base+1.04],[lip,base+.79],[lip,base],[inset,base]],4.2);
  const pair=U(right,right.mirror([1,0,0]));
  const stops=[];
  for(const end of S)for(const edge of S)stops.push(box(edge*(half-.89),end*(.5*run.len+.45+.64),.33,1.8,1.28,.94));
  const ends=S.map(sign=>move(turn(channel(),90),0,sign*(run.len*.5+5),0));
  const result=U(...run.clips.map(y=>move(pair,0,y,0)),stops,ends);
  stripParts.set(key,result);return result
 }
 // Rear shell, with serviceable electronics and one continuous floor.
 const trim=(o,z0,z1)=>round?cut(outline(o,z0,z1),slab(X+o,A+10,-B-4,B+4,z0-1,z1+1)):outline(o,z0,z1);
 let rear=cut(trim(0,0,21+lift),trim(-2,2,23+lift)),join=[],tools=[];
 let tracker=[];
 for(let [x,y] of posts){
  join.push(disk(4.6,1.8,20.98+lift,x,y,48));
  tools.push(disk(1.7,-.3,22+lift,x,y,40),disk(3.25,-.2,13+lift,x,y,48));
 }
 // The KiCad top edge faces the USB side. Rotate the component face in plane.
 const u=usb,uz=2+1.6+2.77+1.6+lift;
 const xy=([x,y])=>[xr-y,by-35+x],holes=board.holes.map(xy);
 let pcb=slab(xl,xr,by-35,by+35,2.01+lift,3.6+lift);
 if(p.mount!==2)pcb=cut(pcb,holes.map(([x,y])=>disk(1.05,1+lift,4+lift,x,y,28)));
 addRef('Controller',pcb,0x12665c);
 addRef('USB-C',box(xr-3.52,u,uz,7.36,7.81,3.2),0xadbab8);
 addRef('Plug clearance',xSlab(u,uz,12,6.5,2.22,xr+.18,X+15),0x87a5c3);
 addRef('Board envelope',slab(xl+1.25,xr-1.25,by-34.8,by+34.8,3.63+lift,20.01+lift),0x8bc4b1);
 if(p.lite&&!p.calibration){
  // Illustrative component bodies. Collision checks use the conservative full board envelope above.
  function body(x,y,w,h,t,z=0,c=0x202e36){addRef('Components',box(...xy([x,y]),3.6+lift+z+t/2,h,w,t),c,false)}
  body(16,14,16.3,21,1.3,0,0x286698);body(16,15,7,6,2,1.3);
  body(60,22.4,15.3,18.3,1.6,2.2,0x254556);body(60,22,8,7,3,3.8);
  body(38.85,12,10,14,4);body(38.85,5.5,10,5.5,.9,0,0x96a6a7);
  body(36.4,41,12,14,1.4,1.5,0x336894);body(36.4,40,7,7,3.8,3);
  body(38.45,28.35,6.3,2.5,2.5,0,0xe5bd8c);
  body(58.6,8.15,5,2.4,5,0,0xe3aa49);
  for(const [x,y,w,h] of [[17.63,46,6,7],[55.88,46,8,7],[4.2,36.32,7.8,6]])body(x,y,w,h,4.5,0,0xf1eddd);
  const [cx,cy]=xy([14.55,33.95]);
  addRef('Components',disk(4,3.6+lift,14+lift,cx,cy,32),0x243546,false);
  addRef('Components',disk(3.65,14+lift,14.18+lift,cx,cy,32),0xaebabb,false);
  for(const q of board.pads)if(q.id)addRef('Pad',disk(.61,3.53+lift,4.27+lift,...xy(q.pos),12),0xedba59,false);
 }
 if(lift){
  for(const [x,y] of holes){
   join.push(disk(2.5,1.83,5,x,y,44));
   tools.push(disk(.825,1.55,5.18,x,y,32));
   if(p.lite)addRef('M2 reference',U(disk(1,2.63,6.78,x,y),disk(1.9,6.61,8.05,x,y)),0x8b9b9f,false)
  }
 }else{
 for(let t of S){
  const y=by+t*36.1;
  for(let x of [xl+3.1,xr-3.95]) join.push(box(x,y,4.9,8.35,1.6,6.2));
  join.push(box(xl-1.11,by+t*32.85,4.9,1.6,7.9,6.2));
  // Horizontal lip over the outer edge, outside the connector.
  join.push(box(xr-.28,by+t*29,4.49,1.68,6.6,1.05));
  // Floor springs print on the bed. The U cuts leave a 1.38 mm beam and room for outward travel.
  const end=by+t*4.45,mid=by+t*9.35;
  tools.push(box(xl-2.49,mid,1.02,1.46,15.8,2.7),box(xl+.035,mid,1.02,.83,15.8,2.7),
    box(xl-1.38,by+t*1.9,1,3.5,1.06,2.9));
  join.push(box(xl-1.07,end,2.94,1.36,3.66,2.32));
  join.push(move(xz([[xl-1.74,3.87],[xl+.76,3.87],[xl+.76,4.52],[xl-.61,5.91],[xl-1.74,5.91]],3.62),0,end,0));
 }
 join.push(box(xl-2.18,u,4.94,3.89,6.16,6.25));
 }
 tools.push(xSlab(u,uz,12.5,7,2.5,X-3,X+1));
 // The connector guide remains above the PCB and outside the opening for the cable.
 for(let t of S)join.push(box(X-2.56,u+t*6.96,uz,1.74,1.17,6.9));
 // Side sensor seat and relieved transition. Two end rails grow vertically from the floor.
 const tz=13.08;
 rear=cut(rear,slab(X-3.96,X-1,ty-7.52,ty+7.52,tz-5.67,22+lift));
 addRef('Touch pad',box(X-1.73,ty,tz,1.4,14.62,10.9),0x23ac86);
 for(let sign of S){
  let y=ty+sign*6.8;
  join.push(slab(X-4.05,X-2.67,y-1.42,y+1.42,1.8,19.5),
    box(X-2.87,ty+sign*8.46,10.6,2.38,1.76,17.8));
 }
 join.push(slab(X-4.05,X-1.7,ty-7.75,ty+7.75,1.8,tz-5.67));
 // Power mark in the side plane, with an open arc around the upper stroke.
 const markPts=[];
 for(let i=0;i<=54;i++){const a=rad(125+290*i/54);markPts.push([3.97*Math.cos(a),3.97*Math.sin(a)])}
 for(let i=54;i>=0;i--){const a=rad(125+290*i/54);markPts.push([2.94*Math.cos(a),2.94*Math.sin(a)])}
 let icon=move(U(prism(markPts,X-.22,X+.3),slab(-.55,.55,.18,4.14,X-.22,X+.3)).rotate([0,90,0]),0,ty,tz);
 if(tube)icon=move(move(icon,0,-ty,-tz).rotate([90,0,0]),0,ty,tz);
 if(count===1)tools.push(icon);
 // Battery trays include two pass-throughs per strap and a lead exit facing the controller.
 batteries.slice(0,p.quantity).forEach(({x,y,rot},j)=>{
  let tr=m=>loc(m,x,y,rot?(y>by?-90:90):0);
  // Exit near the middle of the pack thickness, above the floor spring.
  join.push(tr(box(19.3,0,3.825,1.59,7.36,4.05)));
  const exit=m=>tr(move(turn(m,90),19.3,0,5.8));
  join.push(exit(channel(1.59,3.75)));
  direction('rear',exit,2.25);
  addRef('Battery '+(j+1),tr(box(0,0,7.21,36,67,10.4)),0x9caeb7);
  tools.push(tr(box(0,0,.33,11.7,74.9,1.1)));
  const strap=U(box(0,0,12.85,9.8,75.44,.7),box(0,0,.455,9.8,75.44,.7),
   S.map(t=>box(0,t*37.42,6.65,9.8,.7,12.9)));
  addRef('Strap '+(j+1),tr(strap),0x384b56);
  join.push(tr(box(-19.3,0,4.9,1.6,69.3,6.2)));
  for(let t of S){
   join.push(tr(box(0,t*34.8,4.9,40.2,1.6,6.2)),tr(box(19.3,t*19.2,4.9,1.6,31.7,6.2)));
   tools.push(tr(box(0,t*37.42,1,12,2,3.1)))
  }
 });
 // Optional high turns clear the PCB springs, stop and corner rails.
 for(const sign of S){
  const u=xl-3.18,v=by+sign*26.65;
  const at=m=>move(m,u,v,8.52);
  join.push(box(u,v,5.16,5.72,3.3,6.72),at(channel(3.3,2.86)));
  direction('rear',at,5)
 }
 for(const line of leads){
  const [x,y]=line.target;
  if(line.pack)join.push(box(x,y,5.16,6,1.96,6.72));
  const end=m=>move(m,x,y,line.pack?8.52:2);
  join.push(end(channel(1.96)));direction('rear',end,2.5);
  for(const [u,v,a] of line.floor){
   const at=m=>move(turn(m,a-90),u,v,2);
   join.push(at(channel()));direction('rear',at,7)
  }
 }
 rear=cut(U(rear,join),tools);
 put('Rear housing',rear,'rear',0,count>1?[[1,icon]]:[]);
 const screwCuts=posts.map(([x,y])=>disk(2,20.83+lift,26.6+lift,x,y,40));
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
 if(!tube){
  const outer=outline(0,21+lift,C);
  // One-piece lighting well and recessed seat for the opal sheet.
  let tray=cut(outer,plate(-.89,23+lift,C+1,2.4),plate(2.54+cf,dz,C+1,2.15),plate(cf,D,C+1,.63),screwCuts);
  // Lower pass-through partly covered by centre space between the columns of tape.
  tray=cut(tray,slab(-3.2,3.2,-h/2+2.01,-h/2+8.41,20.8+lift,23.5+lift));
  const snaps=circle?[6,86,151,213,268,337].map(a=>[...polar(R+8,a),a]):
  [[R+8,15,0],[-R-8,15,180],[0,h/2+8,90],[0,-h/2-8,270]];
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
  tray=U(tray,tabs,segments.map(q=>move(keepers(q),q.x,0,23+lift)),aisle.map(y=>move(channel(),0,y,23+lift)));
  for(const q of segments)for(const e of S)direction('front',m=>move(turn(m,90),q.x,e*(q.len*.5+5),23+lift),8);
  for(const y of aisle)direction('front',m=>move(m,0,y,23+lift),9);
  put('LED housing',tray,'light');
  let opal=plate(2.48,dz,dz+1,2.05);
  put('Opal diffuser',opal,'diffuser',3);
  const lip=Math.min(p.band-.85,3.1);
  let lipRing=cut(plate(2.42,D+.06,C+.2,2.08),plate(cf,D-.15,C+.45,.62),win.map(([x,y,a])=>loc(slab(-1.3,5.9,-4.0,4.0,D-.25,C+.5),x,y,a)));
  let frame=U(cut(outline(0,C,F),plate(-lip,C-.2,F+.4,2.4)),hooks,lipRing);
  let styled=styling(frame,F);put('Snap bezel',styled.frame,'rim',0,styled.paint,'flip');
  for(let {x,len} of segments)addRef('LED tape',box(x,0,23+lift+p.ledH/2,p.tape,len,p.ledH),0xffbd55);
 }else{
  // LUNA uses a one-piece spine and light well with open ring channels.
  // Lower shoulder: the two locking channels start above the screw inserts.
  const Df=rd-1, Q=zt+.3,loZ=zi+4;
  let lower=A>capA+.01?U(outline(0,21+lift,28.28+lift),disk(capA,28+lift,loZ,0,0,192)):outline(0,21+lift,loZ);
  lower=cut(lower,tubeR(ri-cf,R+cf,zi,loZ+.2),tubeR(Df-cf,rd+cf,zi,loZ+.2),
   disk(rt-2.25,23.05+lift,loZ+.3,0,0,192),screwCuts);
  // Screw zone check at radial edge. Leave an open pass from the inside into the LED annulus.
  lower=cut(lower,slab(-3.2,3.2,-rt-7.4,-rt-1.0,20.6+lift,loZ+.2));
  const tip=rt/Math.cos(pi/n);
  let spine=cut(disk(tip,23.9+lift,Q-.28,0,0,n),disk(rt-2.22,23.6+lift,Q+.05,0,0,192));
  const snaps=[0,90,180,270].map(a=>[...polar(rt-3.94,a),a]);
  let top=U(disk(capA,Q,Q+3.45,0,0,192),tubeR(R+cf,capA,Q-4.1,Q+.15),tubeR(rd+cf,ri-cf,Q-3.2,Q+.2),tubeR(tip+.46,Df-cf,Q-3.55,Q+.15),snaps.map(s=>hook(...s,Q)));
  spine=cut(spine,snaps.map(s=>socket(...s,Q)));
  // Windows stop short of the end. The tower is joined at its foot to the lower shelf.
  const zmid=(loZ+zt-10)/2;
  const guards=segments.length?keepers(segments[0]).rotate([90,0,90]):null;
  lower=U(lower,spine,segments.map(q=>turn(move(guards,rt,0,zmid),q.a)));
  for(const q of segments)for(const e of S)direction('front',m=>turn(move(turn(m,90).rotate([90,0,90]),rt,0,zmid+e*(q.len*.5+5)),q.a),8);
  const styled=styling(top,Q+3.45);
  put('Light tower',lower,'light');
  put('Opal sleeve',tubeR(Df,rd,zi,zt),'diffuser',3);
  put('Snap cap',styled.frame,'rim',0,styled.paint,'flip');
  for(let {a,len} of segments)addRef('LED tape',turn(box(rt+.015+p.ledH/2,0,(loZ+zt-10)/2,p.ledH,p.tape,len),a),0xffbd55);
 }
 // Eight different load paths. The actual outline cuts the seat on all flat lamps.
 const style=p.stand;
 if(!tube){
  const half=Math.min(A-4,Math.max(51,.83*A)),deep=Math.max(32,.225*h),m=F/2,L=[12,25,43,47,45,54,49,39][style],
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
   // Asymmetric crescent. The tall end rises opposite the USB connection.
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

  let support=cut(U(core,pads),clearance);
  const stripes=[];
  for(let k=1;k<count;k++)stripes.push([k,slab(-A-38,A+38,bottom+.1+k*1.35,bottom+1.05+k*1.35,m-deep-15,m+deep+15)]);
  if(style===1){
   S.forEach((v,j)=>put('Blade '+(j+1),I(support,slab(v<0?-A-20:0,v<0?0:A+20,bottom-5,0,-200,200)),'foot',0,stripes,'base'))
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

  const inlays=[];
  for(let i=1;i<count;i++)inlays.push([i,tubeR(ro-1.08,ro+.35,-6.8+i*1.34,-5.9+i*1.34)]);
  base=cut(base,slab(X-1.6,A+17,-45,49,-.87,6));
  put(plinths[style]+' base',base,'foot',0,inlays)
 }
 if(p.calibration){
  terms.length=0;refs.length=0;
  const coupon=I(rear,slab(xl-6.43,X+1,by-38.4,by+38.4,-1,25));
  put('PCB and USB test',move(coupon,90-(xl+xr)/2,-by,0),'rear');
  put('LED keeper test',move(U(box(0,0,1,p.tape+6,fitLen+20,2),move(keepers({len:fitLen,clips:stations(fitLen)}),0,0,2)),24,0,0),'light');
  put('Snap test',U(slab(-6,5,-10,10,12,15),hook(0,0,0,12)),'rim',0,[],'flip');
  put('Receiver and insert test',cut(slab(-6,5,-10,21,0,12),socket(0,0,0,12),disk(2,6.4,12.2,0,15,40),disk(1.7,-.1,7,0,15,40)),'light');
 }
 if(!p.calibration)for(const where of ['front','rear'])for(const sign of S){
  const sections=guides[where].filter(([i])=>i===sign).map(([,m])=>m);
  if(sections.length)addRef('Cable '+where,U(sections),sign<0?0xf88159:0x42c7e9,!!p.auditWire)
 }
 const blocks=[];
 function raw(m){
  if(m.status()!=='NoError'||m.isEmpty())throw Error('Empty or invalid surface. Adjust the dimensions.');
  // KiCad uses Y down. With components facing the opening and the port at the
  // lower end, put the USB wall on the left. Reflect every structural part
  // and reference together, including the screw pattern, but never the photo.
  const mesh=m.getMesh();
  if(p.mount!==2){
   const v=mesh.vertProperties,t=mesh.triVerts;
   for(let i=0;i<v.length;i+=3)v[i]=-v[i];
   for(let i=0;i<t.length;i+=3){let c=t[i+1];t[i+1]=t[i+2];t[i+2]=c}
  }
  return {v:mesh.vertProperties,t:mesh.triVerts}
 }
 const issues=[];
 for(let q of terms){
  let solid=q.m.simplify(.00018);
  if(solid.decompose().length!==1)issues.push(q.name+' has disconnected sections');
  let painted=q.paint.map(([idx,mask])=>({idx,m:I(solid,mask)})).filter(b=>b.m.volume()>.001);
  const carved=p.style>=3&&!p.calibration&&q.zone!=='diffuser'?finish(solid,q.zone,p,mod,p.lite):solid;
  let mono=raw(carved);
  const pieces=painted.length?[{idx:q.idx,...raw(cut(solid,painted.map(r=>r.m)).simplify(.00008))},...painted.map(b=>({idx:b.idx,...raw(b.m.simplify(.00008))}))]:[{idx:q.idx,...mono}];
  parts.push({name:q.name,zone:q.zone,orient:q.orient,idx:q.idx,mono,pieces,volume:carved.volume()});
  blocks.push({name:q.name,b:solid})
 }
 if(!p.calibration){
  // Conservative volume for any image, with the rim at the chosen fixed thickness.
  let edge=tube?tubeR(ri,R,zi,zt):plate(0,D,D+p.edge,.001),
  pic=tube?tubeR(ri,ri+p.hi,zi+p.band,zt-p.band):plate(-p.band,D,D+p.hi,.01);
  blocks.push({name:'Picture envelope',b:U(edge,pic)});
 }
 const tested=[...blocks,...refs.filter(r=>r.check)];
 let checks=0;
 for(let i=0;i<tested.length;i++)for(let j=i+1;j<tested.length;j++){
  const a=tested[i],b=tested[j];
  if(a.name==='USB-C'&&b.name==='Board envelope')continue;
  if(a.name==='LED tape'&&b.name==='LED tape')continue;
  const u=a.b.boundingBox(),v=b.b.boundingBox();checks++;
  if(u.max.some((d,k)=>d<v.min[k]+.00001||v.max[k]<u.min[k]+.00001))continue;
  const overlap=I(a.b,b.b).volume();
  if(overlap>.001)issues.push(a.name+' / '+b.name+' overlap '+rnd(overlap)+' mm³')
 }
 return {parts,refs:refs.map(r=>({name:r.name,c:r.c,...raw(r.b)})),issues:[...new Set(issues)],checks}
}
