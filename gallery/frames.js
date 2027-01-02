'use strict';
// Furniture geometry uses the same coordinate system as the 3D view.
// X across the print, Y up, Z toward the viewer. Units in mm.
const materials=[
 ['Juniper',39,85,77],['Bronze',193,140,79],['Ink',53,60,65],['Linen',221,209,182],['Walnut',121,76,53],['Slate',93,122,142],['Midnight graphite',41,52,70],['Porcelain',247,246,242]
];
function piece(){
 const tris=[];
 function face(a,b,c,accent=0){tris.push([a,b,c,accent])}
 function quad(a,b,c,d,accent=0){face(a,b,c,accent);face(a,c,d,accent)}
 return {tris,face,quad}
}
function furnitureProfile(control,t){
 return profile({r:control,i:14},t)
}
// Parameterise every rim from the same boundary as the printable insert.
// The rear edge of a powered Bend meets the flat light carrier.
function contour(s,u,t,d){
 const [x,v]=tilePoint(s,u,t),w=s.w,h=s.h;
 if(s.i===14)return [x+(2*u-1)*d,(v-.5)*h+(t===1?d:t===0?-d:0)];
 return [x*(1+2*d/w),(v-.5)*(h+2*d)]
}
// Height of the lower outline above its lowest point, X mm from the centre.
// Read from the real boundary, so every outline gets a cradle that fits it:
// one point (Heart, Diamond), a curve (Oval, Drop, Cloud) or two feet (Star).
const edgeMemo={key:'',f:null};
function lowerEdge(s,d){
 const key=[s.i,s.w,s.h,s.r,s.sides,d].join('/');
 if(edgeMemo.key===key)return edgeMemo.f;
 const pts=boundaryOf(s,d,96),n=pts.length,N=1024,tab=new Float64Array(N+1).fill(Infinity);
 let lo=Infinity,left=Infinity,right=-Infinity;
 for(const [x,y] of pts){lo=Math.min(lo,y);left=Math.min(left,x);right=Math.max(right,x)}
 const span=right-left;
 for(let i=0;i<n;i++){
  const a=pts[i],b=pts[(i+1)%n],from=Math.max(0,Math.ceil((Math.min(a[0],b[0])-left)/span*N-1e-9)),to=Math.min(N,Math.floor((Math.max(a[0],b[0])-left)/span*N+1e-9));
  for(let k=from;k<=to;k++){
   const x=left+span*k/N,t=Math.abs(b[0]-a[0])<1e-9?0:clamp((x-a[0])/(b[0]-a[0]),0,1);
   tab[k]=Math.min(tab[k],a[1]+t*(b[1]-a[1]))
  }
  // A corner between two table cells still counts for both of them.
  const q=clamp((a[0]-left)/span,0,1)*N,c=Math.min(N-1,Math.floor(q));
  tab[c]=Math.min(tab[c],a[1]);tab[c+1]=Math.min(tab[c+1],a[1])
 }
 for(let k=1;k<=N;k++)if(tab[k]===Infinity)tab[k]=tab[k-1];
 for(let k=N-1;k>=0;k--)if(tab[k]===Infinity)tab[k]=tab[k+1];
 const f=x=>{const q=clamp((x-left)/span,0,1)*N,k=Math.min(N-1,Math.floor(q));return Math.min(tab[k],tab[k+1])-lo};
 edgeMemo.key=key;edgeMemo.f=f;
 return f
}
// The cradle climbs about a quarter of the height, enough to hold the piece
// upright on both flanks while the foot below stays flat and wide.
const cradleCap=g=>clamp(.26*g.H,11,52);
// The stand is faceted every `reach` mm across. Taking the lowest outline
// within one facet either side keeps every facet under the piece, even
// beside a sharp foot, at the cost of at most `reach` mm of side play.
function cradleRise(s,g,reach=1){
 const f=lowerEdge(s,g.bare?0:s.gap+s.bezel),cap=cradleCap(g);
 return x=>Math.min(cap,Math.max(0,Math.min(f(x-reach),f(x-reach/2),f(x),f(x+reach/2),f(x+reach))))
}
// True for every Photo art outline whose lower edge is not flat.
function curvedBase(s){
 if(!isArt(s)||s.i===9||s.i===26||s.i===BOOK||measured(s))return false;
 const f=lowerEdge(s,!s.frame?0:s.gap+s.bezel),w=s.w;
 return [-.3,-.15,0,.15,.3].some(k=>f(k*w)>.5)
}
function boundaryOf(s,d,N=160){
 const points=[];
 for(let e=0;e<4;e++)for(let j=0;j<N;j++){
  const k=j/N;
  points.push(contour(s,e===0?k:e===1?1:e===2?1-k:0,e===0?0:e===1?k:e===2?1:1-k,d))
 }
 return points
}
// Powered designs have a flat rear seat. Open Bend frames follow the picture.
function bendBack(s){
 if(s.i!==9||s.power<2)return ()=>0;
 const r=s.power===0?routeFor(s).outer+s.tape/2+2:s.power===1?32:0;
 return x=>tilePoint(s,clamp(Math.max(r,Math.abs(x))/s.w+.5,0,1),0)[2]
}
function frameMesh(s,quality=1){
 const back=bendBack(s);
 const obj=piece(),g=artSize(s),stock=measured(s);
 const rear=stock?s.high:s.high+.35,lit=!stock&&s.power<2;
 const n=s.i===8?4:4*Math.max(10,Math.round(48*quality));
 const at=Array.from({length:n},(_,i)=>i/n),bottom=at.slice();
 const width=contour(s,1,0,s.gap)[0];
 if(lit){
  // The cut leaves the centre vertex of the heart intact.
  for(const x of [-4.45,-3.6,3.6,4.45]){const u=.5+.5*x/width;const id=bottom.findIndex(k=>Math.abs(k-u)<.0001);if(id!==-1)bottom[id]=u;else bottom.push(u)}
 }
 const rows=[];
 for(let edge=0;edge<4;edge++)for(const k of edge===0?bottom.sort((a,b)=>a-b):at){
  const u=edge===0?k:edge===1?1:edge===2?1-k:0,t=edge===0?0:edge===1?k:edge===2?1:1-k;
  const X=u*2-1,Y=t*2-1;
  const inner=stock?[X*s.sightW/2,Y*s.sightH/2]:contour(s,u,t,-s.lip);
  const mid=stock?[X*s.recessW/2,Y*s.recessH/2]:contour(s,u,t,s.gap);
  const outer=stock?[X*g.W/2,Y*g.H/2]:contour(s,u,t,s.gap+s.bezel);
  const z=x=>s.i===9||s.i===2?tilePoint(s,clamp(x/s.w+.5,0,1),t)[2]:0;
  const cut=lit&&edge===0&&Math.abs(mid[0])<3.601?7.5:0;
  const line=[[...inner,z(inner[0])+rear]];
  if(stock)line.push([...inner,g.front],[...outer,g.front]);
  else{
   line.push([...inner,z(inner[0])+rear+2],[...mid,z(mid[0])+rear+2]);
   for(let j=1;j<=24;j++){
    const a=j/24,x=mix(mid[0],outer[0],a);
    line.push([x,mix(mid[1],outer[1],a),z(x)+rear+2+4*furnitureProfile(s.mould,a)])
   }
  }
  line.push([...outer,back(outer[0])-g.depth+cut],[...mid,back(mid[0])-g.depth+cut],[...mid,z(mid[0])+rear]);
  rows.push(line)
 }
 for(let i=0;i<rows.length;i++){
  const a=rows[i],b=rows[(i+1)%rows.length];
  for(let j=0;j<a.length;j++){
   const k=(j+1)%a.length;obj.quad(a[j],a[k],b[k],b[j],!stock&&j===7?1:0)
  }
 }
 return obj.tris
}
// One-piece cradle with a recessed channel running from the centre
// through the rear lip. The alternate base has a bridged arch below it.
const lampBases=[
 ['Low',14,[1,1,1,1,1,1,1]],
 ['Step',22,[1,1,.97,.88,.88,.88,.88]],
 ['Flare',36,[1,.88,.78,.72,.69,.76,.87]],
 ['Arc',44,[1,.96,.93,.91,.9,.89,.87]],
 ['Line',12,[.96,.97,1,1,1,1,1]],
 ['Grove',58,[1,1,.95,.98,1,1,1]],
 ['Trunk',58,[1,1,.95,.98,1,1,1]],
 ['Minimal',12,[1,1,1,1,1,1,1]],
 ['No stand',0,[1,1,1,1,1,1,1]]
];
const deskLamp=s=>s.power<2&&([3,4,5,6].includes(s.i)||bedside(s.i));
// A lamp may stand on its own rim: pedestal 8 prints and shows no stand.
const deskStand=s=>deskLamp(s)&&s.pedestal!==8;
function lampBase(s){
 const [name,foot,curve]=lampBases[s.pedestal||0];
 const w=s.i===3||s.i===5?s.w*1.04:Math.max(hardware(s).opening+12,s.w*Math.max(.7,s.r[0]));
 // Keep the full Ø seat and locating lip supported, even on a narrow shade.
 const width=s.i===5?w/curve[6]:Math.max(w,shadeOpening(s)+48)/curve[6],reach=s.i===5&&s.pedestal===7?Math.max(minTray(s)+12,.28*s.h):s.i===5?Math.max(58,s.w*.38):width;
 return {name,foot:s.pedestal>=5&&s.pedestal<7?s.treeRise:foot,curve,width,reach,slot:reach-10,W:width,H:s.h,stand:true}
}
// Build the whole tree on one grid. Two openings run through the
// branching crown. The unbroken top rows carry the seat and cord channel.
function treeShape(s){
 return deskLamp(s)?s.pedestal===5?1:s.pedestal===6?2:0:s.stand===4?1:s.stand===5?2:0
}
function treeRow(s,g,j,w,normal){
 const style=treeShape(s),t=j/24;
 if(!style||j>=24)return normal;
 const span=g.width*.5;
 const neck=Math.min(span*.54,s.treeStem*.5+span*.045);
 const drift=span*s.treeLean*.008*Math.sin(t*Math.PI)*(style===1?1:Math.cos(t*3));
 const u=clamp((t-.36)/.56,0,1),crown=u*u*(3-2*u);
 const root=1-Math.pow(clamp((t-.13)/.24,0,1),.6);
 let edge=neck+(w-neck)*root**2;
 const branch=style===1?(s.bough*.006+.35):1;
 edge=mix(edge,Math.max(neck,w*branch),style===1?crown:crown**2);
 const h=Math.min(edge*.28,neck*.55);
 const cols=[-edge,-edge*.85,-edge*.70,-h,0,h,edge*.70,edge*.85,edge];
 const finish=clamp((j-21)/3,0,1);
 return cols.map((x,i)=>mix(x+drift,normal[i],finish))
}
// Split triangles along planes of constant X. An edge is cut only when both
// ends lie in the region, and both neighbours cut it at the same points, so
// a closed mesh stays closed.
function sliceMesh(tris,step,region){
 const out=[],eps=.01;
 const meet=(p,q,c)=>{
  if(p[0]>q[0]||p[0]===q[0]&&(p[1]>q[1]||p[1]===q[1]&&p[2]>q[2]))[p,q]=[q,p];
  const t=(c-p[0])/(q[0]-p[0]);return [c,p[1]+t*(q[1]-p[1]),p[2]+t*(q[2]-p[2])]
 };
 const span=xs=>[Math.ceil((Math.min(...xs)+eps)/step),Math.floor((Math.max(...xs)-eps)/step)];
 const fan=(poly,accent)=>{for(let i=1;i+1<poly.length;i++)out.push([poly[0],poly[i],poly[i+1],accent])};
 for(const tri of tris){
  let poly=tri.slice(0,3);
  const inside=poly.map(region),count=inside.filter(Boolean).length;
  if(count<2){out.push(tri);continue}
  if(count===2){
   // Cut the one shared edge and fan the pieces from the far corner.
   const far=inside.indexOf(false),a=poly[(far+1)%3],b=poly[(far+2)%3],[from,to]=span([a[0],b[0]]),cuts=[];
   for(let k=from;k<=to;k++)cuts.push(meet(a,b,k*step));
   if(a[0]>b[0])cuts.reverse();
   const edge=[a,...cuts,b];
   for(let i=0;i+1<edge.length;i++)out.push([poly[far],edge[i],edge[i+1],tri[3]]);
   continue
  }
  const [from,to]=span(poly.map(p=>p[0]));
  for(let k=from;k<=to;k++){
   const c=k*step,side=poly.map(p=>Math.abs(p[0]-c)<eps?0:Math.sign(p[0]-c)),left=[],right=[];
   for(let i=0;i<poly.length;i++){
    const j=(i+1)%poly.length;
    if(side[i]<=0)left.push(poly[i]);
    if(side[i]>=0)right.push(poly[i]);
    if(side[i]*side[j]<0){const p=meet(poly[i],poly[j],c);left.push(p);right.push(p)}
   }
   if(left.length>2&&right.length>2){fan(left,tri[3]);poly=right}
  }
  fan(poly,tri[3])
 }
 return out
}
// Shape the stand to the model it carries. An open Bend gets a slot along
// its arc. Heart, Hex and Oval get a cradle that follows their lower outline.
const standMemo={key:'',tris:null};
function standMesh(s){
 if(!isArt(s))return plainStand(s);
 const g=artSize(s),tea=s.stand===3,saddle=!tea&&s.stand===7;
 const bow=g.bow>0,cradle=curvedBase(s)&&!saddle;
 if(!bow&&!cradle)return plainStand(s);
 const key=JSON.stringify(s);
 if(standMemo.key===key)return standMemo.tris;
 const arc=x=>tilePoint(s,clamp(x/s.w+.5,0,1),0)[2];
 const rise=cradle?cradleRise(s,g,1):()=>0;
 const p=g.tea,seen=new Map();
 const move=q=>{
  let v=seen.get(q);
  if(v)return v;
  let [x,y,z]=q;
  if(bow)z+=arc(x)*(tea?clamp((z+p.lip+s.setback)/s.setback,0,1):1);
  else if(tea){if(y>-1e-6&&Math.abs(z)<p.lip+1e-6&&(y>1e-6||Math.abs(z)<p.slot+1e-6))y+=rise(x)}
  // The cable channel floor, 6.5 mm down, keeps its depth.
  else y+=rise(x)*clamp((y+6.5)/6.5,0,1);
  seen.set(q,v=[x,y,z]);return v
 };
 // Put one cut exactly on each end of the arc and on the lower corners of the Hex.
 // Facets get finer on a tight arc so the slot stays within 0.1 mm of it.
 const bendHalf=s.arc*Math.PI/360,fine=clamp(Math.sqrt(.32*s.w/Math.sin(bendHalf)*Math.cos(bendHalf)**3),1,5);
 const step=s.i===BOOK?Math.max(s.w,g.width):bow?s.w/2/Math.ceil(s.w/2/fine):s.i===12?g.W/4/Math.max(1,Math.round(g.W/4)):1;
 // Only the part that changes shape needs the finer facets.
 const region=bow?tea?q=>q[2]>-p.lip-s.setback-1e-6:()=>true:tea?q=>Math.abs(q[2])<p.lip+1e-6:q=>q[1]>-6.5-1e-6;
 const tris=sliceMesh(plainStand(s,cradle),step,region).map(t=>[move(t[0]),move(t[1]),move(t[2]),t[3]]);
 standMemo.key=key;standMemo.tris=tris;
 return tris
}
function plainStand(s,level=false){
 if(s.stand===3)return teaMesh(s);
 const lamp=deskLamp(s),g=lamp?lampBase(s):artSize(s),obj=piece(),v=lamp?g.curve:s.foot,slot=g.slot/2,anchor=slot+5;
 const lift=lamp?g.foot:s.lift,minimal=lamp?s.pedestal===7:s.stand===7;
 const powered=s.power<2,n=30,m=8,tree=treeShape(s);
 const saddle=minimal&&!lamp&&curvedBase(s),riseAt=!level&&!lamp&&curvedBase(s)?cradleRise(s,g,g.width/80+.05):null;
 // Lowest corner or foot away from the centre, found on the outline itself.
 let foot=0;
 if(saddle){let best=Infinity;for(let x=5;x<g.width/2;x+=.25){const y=lowerEdge(s,g.bare?0:s.gap+s.bezel)(x);if(y<best-.02){best=y;foot=x}}if(s.i===12)foot=g.W/4;if(foot<=5.01)foot=0}
 let prev;
 for(let j=0;j<=n;j++){
  const t=j/n,u=Math.min(1,t/.8),w=Math.max(9,g.width*furnitureProfile(v,u)/2),d=anchor+(g.reach/2-anchor)*(1-u)**1.5;
  const normal=lamp?[-w,-w*.77,-4.5,-3.6,0,3.6,4.5,w*.77,w]:[-w,-w*.66,-4.5,-3.6,0,3.6,4.5,w*.66,w];
  // Sample the lower silhouette across the cradle. The slot stays straight
  // through its centre for the cable, even under the tip of a heart.
  const side=saddle?Array.from({length:40},(_,i)=>4.5+(w-4.5)*(i+1)/40):[];
  // Put one station exactly under a corner or a foot (Hex corners, Star tips).
  if(saddle&&foot>4.5&&foot<w){const at=side.findIndex(x=>x>=foot);side[at>0&&foot-side[at-1]<side[at]-foot?at-1:Math.max(0,at)]=foot}
  const xs=saddle?[...side.map(x=>-x).reverse(),-4.5,-3.6,0,3.6,4.5,...side]:treeRow(s,g,j,w,normal);
  const last=xs.length-1;
  const zs=[-d,-slot-1.6,-slot,-slot+.2,0,slot-.95,slot,slot+1.6,d];
  const a=xs.map((x,i)=>zs.map((z,k)=>{
   if(minimal&&!lamp){
    // Round just the two outside corners, preserving the full slot.
    if((!i||i===last)&&(!k||k===m))z-=Math.sign(z)*2.6
   }
   const lip=!lamp&&(k<=1||k>=7),channel=powered&&Math.abs(x)<=3.601&&k<=5; 
   if(lamp){
    const rect=s.i===3||s.i===5;
    const fac=tree&&j<24?1:rect?(Math.abs(x)>.98*w?.89:1):Math.sqrt(1-.93*(x/w)**2);
    z=fac*furnitureProfile(v,u)*[ -d,-.86*d,-.58*d,-.21*d,0,.14*d,.25*d,.7*d,d ][k]
   }
   if(tree&&j<24){
    const t=j/24,ratio=1-(lamp?.72:.32)*Math.sin(Math.PI*t)**2;
    z*=ratio
   }
   // Rise only where the actual lower contour rises, with clearance.
   const rise=riseAt?riseAt(x):0;
   const top=channel?-6.5:rise+(lip?g.lip:0)-(saddle?.18:0);
   const arch=(lamp?s.pedestal===3:s.stand===2)?Math.max(0,1-(x/(.76*w))**2)*.57*(lift-7):0;
   const y=mix(-lift+arch,-8,Math.min(1,t/.8))+(top+8)*Math.max(0,(t-.8)/.2);
   return [x,y,z]
  }));
  for(let i=0;i<last;i++)for(let k=0;k<m;k++){
   const p=[a[i][k],a[i+1][k],a[i+1][k+1],a[i][k+1]];
   if(!j)obj.quad(...p);
   if(j===n)obj.quad(...p.reverse())
  }
  if(j)for(let i=0;i<last;i++){
   const window=tree===1&&j>11&&j<=22;
   if(!window||i!==2&&i!==5){
    obj.quad(prev[i][0],a[i][0],a[i+1][0],prev[i+1][0]);
    obj.quad(prev[i+1][m],a[i+1][m],a[i][m],prev[i][m]);
   }
   if(tree===1)for(const col of [2,5]){
     if(j===11)obj.quad(a[col][i+1],a[col+1][i+1],a[col+1][i],a[col][i]);
     if(j===22)obj.quad(a[col][i],a[col+1][i],a[col+1][i+1],a[col][i+1]);
     if(window){
       obj.quad(prev[col][i],a[col][i],a[col][i+1],prev[col][i+1]);
       obj.quad(prev[col+1][i+1],a[col+1][i+1],a[col+1][i],prev[col+1][i])
     }
   }
  }
  if(j)for(let i=0;i<m;i++){
   obj.quad(prev[0][i+1],a[0][i+1],a[0][i],prev[0][i]);
   obj.quad(prev[last][i],a[last][i],a[last][i+1],prev[last][i+1])
  }
  prev=a
 }
 return obj.tris
}
function framePartSTL(s,kind){
 if(!(isArt(s)&&(s.frame||kind==='stand'&&s.stand)||kind==='stand'&&deskStand(s))||fitIssue(s))throw Error('Check the frame and light first.');
 if(kind==='frame'&&measured(s))throw Error('The measured frame is for reference only.');
 if(kind==='stand'&&!s.stand&&!deskStand(s))throw Error('Choose a stand.');
 if(kind==='stand'&&s.i===5)return framePartSTL(portalStand(s),kind);
 const foot=kind==='stand',f=foot?standMesh(s):frameMesh(s),g=deskLamp(s)?lampBase(s):artSize(s);
 return binaryPart(f,([x,y,z])=>foot?[x,-z,y+g.foot]:[x,y,z+g.depth])
}
function binaryPart(f,place){
 const buf=new ArrayBuffer(84+50*f.length),dv=new DataView(buf);dv.setUint32(80,f.length,true);
 let pos=84;
 const vec=p=>{for(const x of p){dv.setFloat32(pos,x,true);pos+=4}};

 for(const tri of f){
  const [a,b,c]=tri.slice(0,3).map(place);
  const [x,y,z]=b.map((v,j)=>v-a[j]),[u,v,w]=c.map((v,j)=>v-a[j]);
  const normal=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...normal);
  if(!(len>1e-10))throw Error('Please review the profile.');
  vec(normal.map(q=>q/len));vec(a);vec(b);vec(c);pos+=2
 }
 return buf
}


// Build one continuous shell. The four edges of the square void are
// stitched to a circular lip, a 4 mm wall and a solid floor below the LED.
function teaMesh(s){
 const obj=piece(),g=artSize(s),p=g.tea,{A,r,center,rows,slot,lip}=p,N=32,C=N*p.count,M=C+2;
 const band=d=>Math.abs(d)>slot&&Math.abs(d)<lip?7:0;
 const line=({x,d,stage},y)=>{
  const a=stage>=3&&stage<=5?A+p.extra:x*.72;
  return [[-x,y,d],...Array.from({length:C+1},(_,i)=>[-a+2*a*i/C,y,d]),[x,y,d]]
 };
 const inner=[],low=rows.map(row=>line(row,-s.teaBase));
 const level=(a,b,flip=false,hole=false)=>{
  for(let i=0;i<M;i++){
   if(hole&&i>0&&i<M-1)continue;
   if(flip)obj.quad(a[i],b[i],b[i+1],a[i+1]);else obj.quad(a[i],a[i+1],b[i+1],b[i])
  }
 };
 const side=(a,b,c,d,flip)=>{
  if(flip)obj.quad(a,d,c,b);else obj.quad(a,b,c,d)
 };
 let prev=null,prevY;
 for(let j=0;j<rows.length-1;j++){
  const row=rows[j],next=rows[j+1],y=band((row.d+next.d)/2);
  const a=line(row,y),b=line(next,y);
  if(!j)level(low[0],a);
  if(prev&&prevY!==y)level(prev,a);
  const hole=row.stage>=3&&next.stage<=5;
  level(a,b,false,hole);level(low[j],low[j+1],true);
  if(hole){if(row.stage===3)inner.push(a);inner.push(b)}
  // Split side walls at seat level to preserve shared edges at lip steps.
  const am=line(row,0),bm=line(next,0);
  for(const i of [0,M]){
   side(low[j][i],low[j+1][i],bm[i],am[i],i===0);
   if(y>0)side(am[i],bm[i],b[i],a[i],i===0)
  }
  prev=b;prevY=y
 }
 level(prev,low[low.length-1]);
 for(let cup=0;cup<p.count;cup++){
  const boundary=[],off=cup*N,cx=p.centres[cup];
  for(let i=0;i<N;i++)boundary.push(inner[0][off+i+1]);
  for(let j=0;j<N;j++)boundary.push(inner[j][off+N+1]);
  for(let i=N;i>0;i--)boundary.push(inner[N][off+i+1]);
  for(let j=N;j>0;j--)boundary.push(inner[j][off+1]);
  const rim=boundary.map(([x,_,z])=>{
   const q=r/Math.hypot(x-cx,z-center);return [cx+(x-cx)*q,0,center+(z-center)*q]
  });
  const well=rim.map(([x,_,z])=>[x,-4,z]);
  for(let j=0;j<rim.length;j++){
   const k=(j+1)%rim.length;
   obj.quad(boundary[j],boundary[k],rim[k],rim[j]);
   obj.quad(rim[j],rim[k],well[k],well[j]);
   obj.face(well[j],well[k],[cx,-4,center])
  }
 }
 return obj.tris
}

// Use the same tessellation for both the shell and the mating rear plate.
function pairedInput(s){
 if(s.frame!==1||s.power>1||fitIssue(s))throw Error(fitIssue(s)||'Choose a USB light and a designed frame first.');
 return {s,tris:frameMesh(s),inner:boundaryOf(s,s.gap,192),outer:boundaryOf(s,s.gap+s.bezel,192),cy:lightCircle(s)[1],route:s.power===0?routeFor(s):null}
}

// The seat of a Portal stand follows the full framed depth.
function portalStand(s){
 return {...s,i:10,depth:Math.ceil(minTray(s)),bezel:16,stand:[1,1,1,2,1,5,6,7,0][s.pedestal],lift:lampBases[s.pedestal][1]||12,foot:lampBases[s.pedestal][2]}
}
function fixingType(s){
 if(s.power>=2||measured(s))return '';
 return panel(s)?s.frame===1?'panel':'':'collar'
}
function mountInput(s,preview=false){
 const kind=fixingType(s),args={preview};
 if(kind==='panel'){
  const p={...s,fastener:1};
  if(!isArt(s))Object.assign(p,{depth:Math.ceil(minTray(s)),bezel:16});
  args.panel=pairedInput(p);
 }else if(kind==='collar')args.lamp={s,opening:shadeOpening(s),q:s.power===0?routeFor(s):null};
 if(kind!=="panel"&&(isArt(s)&&s.stand||deskStand(s)))args.stand=framePartSTL(s,'stand');
 return args
}
