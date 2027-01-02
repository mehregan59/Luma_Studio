'use strict';
// A depth-buffered software preview. No GPU or external renderer is required.
function makeRenderer(canvas,viewport){
 const ctx=canvas.getContext('2d',{alpha:true});let target,depth,screen;
 return function render(s,img,cam,lit,fast){
  const area=viewport||canvas.getBoundingClientRect();
  if(!area.width)return;
  // The settled frame is drawn above screen resolution and scaled down, which smooths the edges.
  const density=Math.min(fast?.82:Math.max(1.5*devicePixelRatio,2),(fast?610:1800)/Math.max(area.width,area.height));
  const w=Math.round(area.width*density),h=Math.round(area.height*density);
  if(w!==canvas.width||h!==canvas.height||!target){
   canvas.width=w;canvas.height=h;target=ctx.createImageData(w,h);screen=target.data;depth=new Float32Array(w*h)
  }
  depth.fill(-Infinity);screen.fill(0);
  const joint=cam.joint,open=cam.inspection==='open',footReady=joint?.parts.some(p=>p.name==='Stand');
  const W=s.w,H=s.h,tilt=cam.tilt,rot=cam.yaw,c=Math.cos(rot),q=Math.sin(rot),b=Math.cos(tilt),r=Math.sin(tilt);
  const lamp=hardware(s),base=s.power===0?Math.max(31,W*.37):Math.max(39,W*.33);
  const framed=isArt(s)&&(s.frame||s.stand)&&!frameIssue(s),box=framed?artSize(s):null;
  const scale=(box?Math.min(w*.8/(Math.hypot(box.W,box.stand?box.reach+box.bow:box.seat)),h*.68/(box.H+box.foot+box.seat*.18)):Math.min(w*.83/(Math.max(!isArt(s)&&!panel(s)&&!lamp.top?base*2:0,W)*(s.i===3?1.35:1.04)+8),h*.67/(H+(isArt(s)?0:lamp.top?18:deskLamp(s)?lampBase(s).foot*1.5:24)+W*.12)))*cam.zoom;
  const mx=w*.5,my=h*.49-(box?box.foot*.5*scale:0);
  const trace=s.power===0?routeFor(s):null;
  const cy=s.power===1&&panel(s)?lightCircle(s)[1]:0;
  const issue=fitIssue(s);if(issue)lit=false;
  if(trace?.runs&&!trace.error&&!trace.map){
    const a=trace.map=new Float32Array(41*41);
    for(let j=0;j<=40;j++)for(let i=0;i<=40;i++)a[j*41+i]=Wind.flux(trace,(i/40-.5)*W,(j/40-.5)*H,144);
    const peak=Math.max(...a);
    for(let i=0;i<a.length;i++)a[i]=.53+.56*a[i]/peak
  }
  function projection(x,y,z,red,green,blue){
   if(box)z-=(box.front-box.depth)/2+(box.tea?(box.tea.front+box.tea.back)*.5:0);
   const z1=c*z-q*x,yy=b*y-r*z1;
   return [mx+(c*x+q*z)*scale,my-yy*scale,b*z1+r*y,red,green,blue]
  }
  function triangle(a,b,c){
   const x1=a[0],x2=b[0],x3=c[0],y1=a[1],y2=b[1],y3=c[1];
   const startX=Math.max(0,Math.ceil(Math.min(x1,x2,x3))),endX=Math.min(w-1,Math.floor(Math.max(x1,x2,x3)));
   const startY=Math.max(0,Math.ceil(Math.min(y1,y2,y3))),endY=Math.min(h-1,Math.floor(Math.max(y1,y2,y3)));
   if(startX>endX||startY>endY)return;
   const ex=x2-x1,ey=y2-y1,fx=x3-x1,fy=y3-y1,D=ex*fy-ey*fx;
   if(Math.abs(D)<1e-8)return;
   const inv=1/D,ux=fy*inv,uy=-fx*inv,vx=-ey*inv,vy=ex*inv;
   const za=a[2],zb=b[2]-za,zc=c[2]-za;
   for(let j=startY;j<=endY;j++){
    let u=(startX-x1)*ux+(j-y1)*uy,v=(startX-x1)*vx+(j-y1)*vy,i=j*w+startX;
    for(let k=startX;k<=endX;k++,u+=ux,v+=vx,i++){
     let o=1-u-v;if(u<-.00001||v<-.00001||o<-.00001)continue;
     let z=za+u*zb+v*zc;if(z<depth[i])continue;
     let p=i*4;depth[i]=z;
     screen[p]=o*a[3]+u*b[3]+v*c[3];screen[p+1]=o*a[4]+u*b[4]+v*c[4];screen[p+2]=o*a[5]+u*b[5]+v*c[5];screen[p+3]=255
    }
   }
  }
  function grid(n,m,fn){
   let last=null;
   for(let j=0;j<=m;j++){
    const row=[];
    for(let i=0;i<=n;i++){
     const v=fn(i/n,j/m);row.push(v);
     if(last&&i){triangle(last[i-1],last[i],v);triangle(last[i-1],v,row[i-1])}
    }
    last=row
   }
  }
  const paint=(x,y,z,a,gold=false)=>{
   const glow=.38+.52*Math.max(0,Math.cos(a+rot+.7))+.13*Math.cos(3*a+3*rot);
   const [,R,G,B]=materials[gold&&s.finish<6?1:s.finish];
   return projection(x,y,z,R*glow,G*glow,B*glow)
  };
  function cylinder(ra,y,h,gold=false,square=false,white=false){
   const point=(u,t,delta=0)=>{
    let a=(u-.5)*TAU,R=ra-delta;
    if(square)R/=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));
    if(white){let v=208+24*Math.cos(a+rot+.6);return projection(Math.sin(a)*R,y+t*h,Math.cos(a)*R,v,v,v)}
    return paint(Math.sin(a)*R,y+t*h,Math.cos(a)*R,a,gold)
   };
   grid(96,1,(u,t)=>point(u,t));
   if(!gold)for(let t of [0,1])grid(96,1,(u,f)=>point(u,t,ra*f));
  }
  const col=img.rgba;
  function surface(u,t){
   let x,y=(t-.5)*H,z,nx=0,ny=0,nz=1,trim=false,a=0;
   if(isArt(s)){
    const p=tilePoint(s,u,t);x=p[0];y=(p[1]-.5)*H;z=p[2];t=p[1];u=clamp(x/W+.5,0,1);
    if(s.i===9){nx=(2*u-1)*Math.sin(s.arc*Math.PI/360);nz=Math.sqrt(1-nx*nx)}
    if(s.i===32){nx=-Math.sign(2*u-1)*Math.sin(s.arc*Math.PI/360);nz=Math.sqrt(1-nx*nx)}
   }else if(s.i===2){
    a=(u-.5)*1.45;const R=W/(2*Math.sin(.725));
    x=Math.sin(a)*R;z=R*(Math.cos(a)-Math.cos(.725));y+=.061*H*Math.sin(TAU*u);
    nx=Math.sin(a);nz=Math.cos(a);trim=Math.min(t,1-t)*H<3
   }else if(s.i===5){
    x=(u-.5)*W;
    const k=Math.min(W*.5,H*.59);const v=Math.sqrt(Math.max(0,1-(2*u-1)**2));
    y=t*(H-k+k*v)-H/2;z=0;
    trim=Math.min(u,1-u)*W<5||t<.015||t>.97;
   }else{
    a=(u-.5)*TAU;
    let R=radius(s,a,t),der=(radius(s,a+.002,t)-radius(s,a-.002,t))/(.004*R);
    let slope=(radius(s,a,Math.min(1,t+.002))-radius(s,a,Math.max(0,t-.002)))/(.004*H);
    nx=Math.sin(a)-der*Math.cos(a);ny=-slope;nz=Math.cos(a)+der*Math.sin(a);
    x=R*Math.sin(a);z=R*Math.cos(a);
    if(s.i===4)y+=H*.055*Math.cos(8*a)*t*t*t;
    if(s.i===3)trim=(Math.abs(Math.cos(2*a))<.054||t<.019||t>.982)
   }
   if(trim)return paint(x,y,z,a);if(s.i===5||s.i===2)t=y/H+.5;
   const multi=s.picture===7&&s.photos?.length>1;const f=wrap?frac(.5+(photoU(s,u,t)-.5)*(multi?1:s.repeats)):u;const contrast=multi?1:s.contrast;
   const idx=4*(Math.floor(f*(img.w-1))+Math.floor(clamp(1-t,0,1)*(img.h-1))*img.w);
   const lum=(col[idx]*.2126+col[idx+1]*.7152+col[idx+2]*.0722)/255;
   const value=clamp(.5+(lum-.5)*contrast,.02,1);
   const inv=1/Math.hypot(nx,ny,nz),facing=((nz*c-nx*q)*b+ny*r)*inv,shine=(ny*.68-(nx*c+nz*q)*.48+(nz*c-nx*q)*.48)*inv;
   if(isArt(s))z+=mix(s.high,s.low,value);
   let A,B,C;
   if(lit){
    const transmission=isArt(s)||wrap?Math.exp(-.81*((isArt(s)?mix(s.high,s.low,value):wall(s,t,value))-1)):.29+.85*Math.pow(value,1.1);
    const light=(.83+.14*Math.abs(facing)+.075*shine)*(.86+.14*Math.sin(Math.PI*t));
    let teaGlow=0;
    if(s.power===4&&box?.tea){
     const dist=box.depth+s.setback+box.tea.A+5+z,dy=y+box.H/2-s.teaH+6;
     for(const cx of box.tea.centres)teaGlow+=1.3/(1+((x-cx)**2+dy**2+dist**2)/3400);
    }
    let lightField=1;
    if(s.power===4)lightField=.12+Math.min(.94,teaGlow);
    if(panel(s)&&s.power===1)lightField=.48+.85*Math.exp(-(x*x+(y-cy)**2)/(1.5*((box?.depth||18)+31)**2));
    if(trace?.map){
     const u=clamp(40*(x/W+.5),0,39.999),v=clamp(40*(y/H+.5),0,39.999),i=Math.floor(u)+41*Math.floor(v),m=trace.map;
     lightField=mix(mix(m[i],m[i+1],frac(u)),mix(m[i+41],m[i+42],frac(u)),frac(v))
    }else if(trace&&!trace.error){
     const dist=trace.tower?y+H/2-10-s.tape/2:Math.hypot(x,y-trace.cy);
     const phase=trace.tower?dist/trace.pitch-a/TAU:(dist-trace.outer)/trace.pitch-(Math.atan2(y-trace.cy,x)+Math.PI/2)/TAU;
     const fall=Math.max(0,dist-(trace.tower?trace.rise:trace.outer),trace.tower?-dist:trace.inner-dist);
     lightField=(1.03+Math.min(.14,.003*trace.pitch)*Math.cos(TAU*phase))*(.45+.55*Math.exp(-fall*fall/1400))
    }
    const l=transmission*light*lightField*(isArt(s)?1.09:wrap?1.54:1.04);
    if(s.colour){
     [A,B,C]=globalThis.lumaTools?.colourSample?globalThis.lumaTools.colourSample(s,...LumaSettings.adjustedRgb([col[idx],col[idx+1],col[idx+2]],contrast),l):[255*l,255*l,255*l]
    }else{
     A=B=C=255*l
    }
    // Warm white bulb preview. Daylight stays neutral white.
    if(s.glow===1){B*=.94;C*=.8}
   }else{
    const diff=idx>4?((col[idx]-col[idx-4])+(col[idx+1]-col[idx-3]))/510:0;
    const l=.71+.23*shine+.075*value+diff*.42;
    A=B=C=247*l;
   }
   if(wrap&&facing<0){A*=.77;B*=.77;C*=.77}
   return projection(x,y,z,A,B,C)
  }
  const wrap=!isArt(s)&&!panel(s);
  let n=fast?(wrap?160:96):(wrap?528:300),m=fast?72:236;
  if(s.sides)n=Math.ceil(n/s.sides)*s.sides;
    const showPart=(tris,material,dx=0,dy=0,dz=0)=>{
     for(const [A,B,C,accent] of tris){
      const [x,y,z]=B.map((v,j)=>v-A[j]),[u,v,k]=C.map((v,j)=>v-A[j]);
      const X=y*k-z*v,Y=z*u-x*k,Z=x*v-y*u;
      const len=Math.hypot(X,Y,Z)||1;
      const viewZ=Z*c-X*q;
      const shine=(.63*(viewZ*b+Y*r)+.54*(Y*b-viewZ*r)-.48*(X*c+Z*q))/len;
      const br=.62+.57*Math.max(0,shine)+.23*Math.max(0,shine)**10;
      const [,red,green,blue]=accent===3?['Metal',202,206,214]:accent===4?['Drive',26,28,34]:
       accent===2?(material===7||material===3?materials[2]:['Engraving',150,163,180]):materials[accent&&material<6?1:material];
      const p=V=>projection(V[0]+dx,V[1]+dy,V[2]+dz,red*br,green*br,blue*br);
      triangle(p(A),p(B),p(C))
     }
    };
  if(joint){
   for(const {name,tris} of joint.parts){
    const shift=open?Math.min(64,W*.29):0;
    const dx=name==='Left M3 collar'?-shift:name==='Right M3 collar'?shift:0;
    const dz=name==='Rear plate'?-shift:name==='Snap bezel'?shift:0;
    const dy=name==='LED seat'?-shift*.65:name==='Stand'?-shift*1.35:0;
    showPart(tris,name==='Stand'?s.baseFinish:name==='Frame'?s.finish:open?5:s.finish,dx,dy,dz)
   }
  }
  grid(n,m,surface);
  if(isArt(s)){
   const back=(u,v)=>{const [x,t,z]=tilePoint(s,u,v);return projection(x,(t-.5)*H,z,194,184,158)};
   grid(n,s.i===14||s.i===30?m:1,back);
   for(let end of [0,1]){
    grid(n,1,(u,k)=>k?surface(u,end):back(u,end));
    grid(1,m,(k,t)=>k?surface(end,t):back(end,t))
   }
   if(box){
    if(s.frame&&!joint?.flat)showPart(frameMesh(s,fast?.18:.75),s.finish);
    if(box.stand&&!footReady){
     const foot=standMesh(s);
     showPart(foot,s.baseFinish,0,-box.H/2-(open?24:0),box.mid)
    }
    if(box.tea){
     const y=-box.H/2-4,center=box.mid+box.tea.center;
     const radius=s.teaD/2,height=s.teaH*.68;
     for(const cx of box.tea.centres){
     function puck(u,t,rise,rad,bright=false){
      const theta=u*TAU,x=rad*Math.sin(theta),z=rad*Math.cos(theta);
      let v=bright?1:.76+.18*Math.cos(theta+rot+.7);
      return projection(x+cx,y+rise,center+z,bright&&lit?255:230*v,bright&&lit?207:220*v,bright&&lit?103:191*v)
     }
     grid(64,1,(u,t)=>puck(u,t,height*t,radius));
     grid(64,1,(u,t)=>puck(u,t,height,radius*t));
     grid(32,16,(u,t)=>puck(u,t,height+(s.teaH-height)*t,Math.sin(Math.PI*(.18+t*.82))*4.7,true))
     }
    }
    if(!open&&!issue&&s.power<2){
     const depth=box.depth,backZ=bendBack(s);
     if(!joint)grid(120,72,(u,t)=>{const [x,v]=tilePoint(s,u,t);return projection(x,(v-.5)*H,backZ(x)-depth+.05,...materials[s.finish].slice(1).map(v=>v*.8))});
     cord(0,-box.H/2-3.2,backZ(0)-depth+5.3,backZ(0)+(box.stand?box.slot/2+12:16));

    }
   }
  }else if(issue&&!panel(s)){
   // Leave the bare, unlit shade visible so the user can correct its profile.
  }else if(lamp.top){
   const white=s.holder===14;
   cylinder(25,H*.5,2,true);
   cylinder(white?15:21,H*.5+1,white?13:18,false,false,white);
   cylinder(white?19:24,H*.5+1,3,true);cylinder(1.7,H*.5+12,2500,false,false,white)
  }else if(s.i===3||s.i===4||s.i===6||bedside(s.i)){
   const v=s.i===3,rad=v?Math.max(base,W*.51):base,height=13;
   if(deskStand(s)&&!footReady)showPart(standMesh(s),s.baseFinish,0,-H*.5-5,0);
   if(s.power===1)cylinder(30,-H*.5,8,false,false,true);
   if(!open)cord(0,-H*.5-3.3,0,lampBase(s).reach/2+8);
   if(v){cylinder(rad,H*.5-1,5,false,true);cylinder(rad+.2,H*.5+1,1,true,true)}
  }else if(s.i===5||s.i===2){
   if(!open)cord(0,-H*.5-3.3,-7,s.i===5?lampBase(s).reach/2+8:12);
   if(!joint)for(const at of [0,1]){
    grid(120,1,(u,t)=>{
     const p=surface(u,at),a=cam.yaw;
     const Z=minTray(s);kdepth(p,Z*t,a);return p
    });
   }
   if(!joint)for(const at of [0,1])grid(1,75,(u,t)=>{
    let p=surface(at,t);kdepth(p,minTray(s)*u,rot);return p
   });
   if(s.i===5&&deskStand(s)){
    const ps=portalStand(s),g=artSize(ps);
    showPart(standMesh(ps),s.baseFinish,0,-g.H/2-(open?24:0),g.mid)
   }
  }
  // External lead and inline dimmer, illustrative only.
  function cord(x,y,z,run){
   const reach=clamp(W*.31,27,64);
   grid(24,12,(u,t)=>{
    const a=TAU*t,r=1.5,shade=92+25*Math.sin(a);
    return projection(x+r*Math.sin(a),y+r*Math.cos(a),z-run*u,shade,shade+7,shade+5)
   });
   grid(44,12,(u,t)=>{
    const a=TAU*t,r=s.power===0&&u>=.57&&u<.89?3.7:1.55,shade=(r>2?52:98)+25*Math.sin(a);
    return projection(x+reach*u*u,y+r*Math.cos(a)-3*u*u,z-run+r*Math.sin(a)-.45*u*reach,shade,shade+7,shade+5)
   })
  }
  function kdepth(p,Z,a){p[0]-=Z*Math.sin(a)*scale;p[1]-=r*Math.cos(a)*Z*scale;p[2]-=b*Math.cos(a)*Z;p[3]=32;p[4]=56;p[5]=52}
  ctx.putImageData(target,0,0);
 }
}
