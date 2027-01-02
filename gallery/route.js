// Side-bending strips rest on a flat plate. Tower tape wraps a cylinder.
// The route follows the centreline. All dimensions in millimetres.
globalThis.Wind=(()=>{
 const tau=2*Math.PI,precision=n=>Math.round(n*100)/100;
 const integral=(a,b,k)=>{
   const term=r=>.5*(r*Math.hypot(r,k)+k*k*Math.asinh(r/k));
   return (term(b)-term(a))/k
 };
 function selectedPlan(p){
  const {radius,core,height,tape,cut,bend,cy=0,mounts=1,clipStep=40,clear=5.25,turnCount,sx=1,sy=1}=p;
  const tower=core!=null,T=turnCount,inner=tower?core:bend+tape/2+1;
  const low=tape+(mounts?(tower?5:clear):3),high=tower?(height-tape)/T:(radius-inner)/T;
  const bad=error=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower,error});
  if(!Number.isInteger(T)||T<1||T>30)return bad('Choose a whole turn count from 1 to 30.');
  if(core!=null&&core<bend||high<low)return bad('Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.');
  const n=Math.max(256,256*T),path=pitch=>Array.from({length:n+1},(_,i)=>{
   const t=i/n,a=-Math.PI/2+tau*T*(tower?t:t-1),r=tower?inner:inner+T*pitch*t;
   return [sx*r*Math.cos(a),cy+sy*r*Math.sin(a),tower?T*pitch*t:0,a,tower?a:a-Math.atan2(pitch/tau,r)]
  });
  const distance=pts=>pts.slice(1).reduce((v,b,i)=>v+Math.hypot(...b.slice(0,3).map((x,k)=>x-pts[i][k])),0);
  const available=Math.min(10000,p.length),minLength=distance(path(low)),maxLength=distance(path(high));
  const total=precision(Math.floor((Math.min(available,maxLength)+1e-7)/cut)*cut);
  if(!Number.isFinite(total)||total<minLength-.0001)return bad('Selected turns need at least '+Math.ceil(minLength/cut)*cut+' mm at the marked cut interval. Increase available strip or reduce the turn count.');
  let lo=low,hi=high;
  for(let i=0;i<38;i++){const mid=(lo+hi)/2;if(distance(path(mid))<total)lo=mid;else hi=mid}
  const pitch=(lo+hi)/2,points=path(pitch),clips=[],inset=Math.min(13,total/6);
  if(mounts){
   const count=Math.max(2,Math.ceil(total/clipStep));let j=1,walk=0;
   for(let i=0;i<count;i++){
    const target=inset+i*(total-2*inset)/(count-1);
    while(j<points.length-1&&walk+Math.hypot(...points[j].slice(0,3).map((x,k)=>x-points[j-1][k]))<target){walk+=Math.hypot(...points[j].slice(0,3).map((x,k)=>x-points[j-1][k]));j++}
    const a=points[j-1],b=points[j],d=Math.hypot(...b.slice(0,3).map((x,k)=>x-a[k])),t=(target-walk)/d;
    clips.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[4]+t*(b[4]-a[4]),a[2]+t*(b[2]-a[2])])
   }
  }
  return {points,clips,tower,total,capacity:Math.floor(maxLength),turns:T,pitch:precision(pitch),inner,outer:tower?inner:inner+T*pitch,cy,rise:tower?T*pitch:0,error:'',sparse:pitch>30,name:tower?'Continuous helix':sx!==1||sy!==1?'Oval':'Centre-out spiral'}
 }
 function plan(input){
  if(input.turnCount)return selectedPlan(input);
  const {radius,core,height,tape,thick,length=2000,cut=25,bend=20,cy=0,clear=5.25,mounts=1,clipStep=40}=input;
  const tower=core!=null,inner=bend+tape/2+1,step=tape+(mounts?clear:3),limit=Math.max(0,radius||0);
  const r=tower?core:inner,space=Math.max(0,height-tape);
  const minimum=tape+(mounts?5:3);
  const capacity=Math.max(0,Math.floor(tower?(core<bend||!space?0:space*Math.hypot(tau*r,minimum)/minimum):
    limit<=inner?0:integral(inner,limit,step/tau)));
  const ticks=Math.round(100*cut); const total=ticks>0?Math.floor(Math.min(10000,length,capacity)*100/ticks)*ticks/100:0;
  let error=total===0||total>capacity?'Space for '+capacity+' mm. '+(total?'A '+total+' mm strip will not fit. ':'')+'Increase size or check the marked interval.':'';
  if(!tower&&limit<=inner)error='Insufficient space for the selected bend radius. Enlarge the design or choose a different light.';
  if(tower&&core<bend)error='Core radius '+precision(core)+' mm is below the selected '+bend+' mm minimum. Increase the diameter or change the light.';
  if(!error&&tower&&total<tau*r*.94)error='Too short for one wrap. Choose at least '+Math.ceil(tau*r)+' mm.';
  if(!error&&!tower&&total<Math.PI*inner*1.18)error='Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.';
  const points=[],L=error?0:total;
  let pitch=0,turns=0,outer=0,rise=0;
  if(L&&tower){
   rise=Math.min(space,L*.29);
   turns=Math.sqrt(L*L-rise*rise)/(tau*r);pitch=rise/turns;outer=r;
  }else if(L){
   let lo=step,hi=32;
   for(let j=0;j<28;j++){
    const k=(lo+hi)/2;
    if(integral(inner,limit,k/tau)>=L)lo=k;else hi=k
   }
   pitch=lo;lo=inner;hi=limit;
   for(let j=0;j<29;j++){
    const q=(lo+hi)/2;
    if(integral(inner,q,pitch/tau)<L)lo=q;else hi=q
   }
   outer=(lo+hi)/2;turns=(outer-inner)/pitch;
  }
  if(L){
   const n=Math.max(96,Math.ceil(turns*130),Math.ceil(L/3.2));
   for(let i=0;i<=n;i++){
    const t=i/n,a=-Math.PI/2+tau*turns*(tower?t:t-1);
    const dist=tower?r:inner+(outer-inner)*t;
    points.push([dist*Math.cos(a),cy+dist*Math.sin(a),t*rise,a,tower?a:a-Math.atan2(pitch/tau,dist)])
   }
  }
  // Use arc length, leaving both ends clear for the lead and sealed tip.
  const clips=[];
  if(mounts&&points.length){
    const count=Math.max(2,Math.ceil(L/clipStep)),inset=Math.min(13,L/6);
    for(let i=0;i<count;i++){
      const target=inset+i*(L-2*inset)/(count-1),k=pitch/tau;
      if(tower){
        const t=target/L,angle=-Math.PI/2+tau*turns*t;
        clips.push([core*Math.cos(angle),core*Math.sin(angle),angle,t*rise]);continue
      }
      let lo=inner,hi=outer;
      for(let j=0;j<30;j++){
        const mid=(lo+hi)/2;
        if(integral(inner,mid,k)<target)lo=mid;else hi=mid
      }
      const r=(lo+hi)/2,a=-Math.PI/2+(r-outer)/k;
      clips.push([r*Math.cos(a),cy+r*Math.sin(a),a-Math.atan2(k,r)])
    }
  }
  const sparse=!error&&(turns<1.2||pitch>30||(!tower&&outer<limit*.78)||tower&&rise<space*.78);
  return {points,clips,tower,total,capacity,turns:precision(turns),pitch:precision(pitch),inner:r,outer,cy,rise,error,sparse,
   name:tower?'Continuous helix':'Centre-out spiral'}
 }
 function stripPoly(points,low,high){
  const side=(p,d)=>[p[0]+Math.cos(p[4])*d,p[1]+Math.sin(p[4])*d];
  return [...points.map(p=>side(p,high)),...points.slice().reverse().map(p=>side(p,low))]
 }
 // All flat carriers use these dimensions and this same path in preview and export.
 const options={turnCount:0,routing:0,axis:0,spacing:42,margin:4,sideMargin:4,join:0,wireHold:1,wireD:1.6,
   plugW:10,plugL:12,plugH:12,slack:.32};
 const limits={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],sideMargin:[2,30,1],join:[0,1],wireHold:[0,2],
   wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]};
 // Measured strip cross-sections. Width is along the carrier; mounted height is its thickness above it.
 const stripLimits={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]};
 const layouts=['Auto','Spiral','Oval','Serpentine','Cut & Join'];
 const mountNames=['Adhesive only','Snap-in clips','Locking bridges','Side retainers'];
 const wireNames=['No wire clips','Press-in clips','Locking covers'];
 const alt='Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.';
 const details=q=>!q?.joins?.length?'':q.runs.map((r,i)=>(i+1)+' · '+r.mm+' mm').join('   /   ')+
  '. '+q.joins.length+' two-wire links · '+q.joins.map(j=>Math.ceil(lengthOf(j.path)-(q.join?2*q.plugL:0))+' mm').join(' / ')+' between ends, plus slack · '+(q.join?2*q.joins.length+' strip-to-wire ends':'soldered wires')+' · '+wireNames[q.wireHold]+'.';
 const lengthOf=pts=>pts.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0);
 function sample(pts,d){
   for(let i=1;i<pts.length;i++){
    const p=pts[i-1],q=pts[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(d<=l&&l>1e-8){
     const a=Math.atan2(p[0]-q[0],q[1]-p[1]);
     return [p[0]+(q[0]-p[0])*d/l,p[1]+(q[1]-p[1])*d/l,0,a,a]
    }
    d-=l
   }
   return pts.at(-1)
 }
 function trim(points,L){
   const out=[points[0]];
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(L<d+1e-6){
     if(L>.0001)out.push(sample([a,b],L));
     break
    }
    out.push(b);L-=d
   }
   return out
 }
 function finish(p,q){
   if(q.error||q.tower)return q;
   q.runs??=[{points:q.points,mm:q.total}];q.joins??=[];
   q.plugW=p.plugW;q.plugL=p.plugL;q.join=p.join;q.wireHold=p.wireHold;q.mounts=p.mounts;
   q.clips=[];
   for(const run of q.runs){
    const L=run.mm,n=L<23?1:Math.max(2,Math.ceil(L/p.clipStep)),offset=Math.min(13,L/4);
    if(p.mounts)for(let i=0;i<n;i++){
     const [x,y,,,a]=sample(run.points,n===1?L/2:offset+(L-2*offset)*i/(n-1));
     q.clips.push([x,y,a])
    }
   }
   q.entry=q.runs[0].points[0].slice(0,2);
   q.lead??=[q.entry,[0,q.entry[1]-p.tape/2-2]];
   return q
 }
 // Erode the available section at each station by the full clip/connector
 // envelope. Only use the span that is free across the whole turn.
 function lanes(p,cutMode,horizontal){
   const {w,h,tape,bend,cut,spacing,margin,length,join,plugW,plugL}=p;
   const turn=horizontal?([x,y])=>[-y,x]:a=>a;
   const poly=p.outline?.map(turn);
   const W=(horizontal?h:w)/2,H=(horizontal?w:h)/2;
   const keep=Math.max(tape/2+(p.mounts===2?4:p.mounts?2.45:.5),cutMode&&join?plugW/2+2:0);
   const pad=keep+(horizontal?margin:p.sideMargin),endPad=keep+(horizontal?p.sideMargin:margin);
   const service=cutMode?(join?plugL:0)+Math.max(8,p.wireD+5+(p.wireHold===2?1.5:0)):0;
   const room=2*(W-pad-1);
   // Spacing is centre to centre. A semicircle needs a diameter of 2R.
   // For an explicit count, reduce the target only as far as the physical limit.
   const minimum=cutMode?Math.max(16,2*keep+3):Math.max(2*bend,2*keep+1);
   const dist=Math.max(minimum,!cutMode&&p.turnCount?Math.min(spacing,room/p.turnCount):spacing);
   if(room<dist)return;
   const spans=new Map();
   function station(x){
    if(spans.has(x))return spans.get(x);
    let lo=-H,hi=H;
    if(poly){
     const cuts=[];
     for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length];
      if((a[0]<=x&&x<b[0])||(b[0]<=x&&x<a[0]))cuts.push(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))
     }
     cuts.sort((a,b)=>a-b);lo=hi=0;
     for(let j=1;j<cuts.length;j+=2)if(cuts[j]-cuts[j-1]>hi-lo){lo=cuts[j-1];hi=cuts[j]}
    }
    const result=[lo+endPad+service+(!horizontal?5:0),hi-endPad-service];
    spans.set(x,result);return result
   }
   function space(a,b){
    let lo=-Infinity,hi=Infinity;
    for(let i=Math.floor(a-pad);i<=Math.ceil(b+pad);i++){
     const [l,h]=station(i);lo=Math.max(lo,l);hi=Math.min(hi,h)
    }
    return [lo,hi]
   }
   const point=(x,y,a=0)=>horizontal?[y,-x,0,a-Math.PI/2,a-Math.PI/2]:[x,y,0,a,a];
   const available=Math.min(10000,length);
   const chosen=!cutMode&&p.turnCount?p.turnCount+1:0,maxRows=Math.floor(room/dist+1e-8)+1;
   if(chosen>maxRows)return;
   for(let n=chosen||maxRows;n>=(chosen||2);n--){
    const pitch=cutMode?Math.min(room/(n-1),dist*1.17):dist,R=pitch/2;
    const cols=Array.from({length:n},(_,i)=>{
      const x=(n-1-2*i)*R,[lo,hi]=space(x,x);
      return {x,lo,hi}
    });
    let capacity=0,runs=[],joins=[],lead,failed=false;
    if(!cutMode){
     const path=[];let lastBend=0;
     for(let i=0;i<n;i++){
      const c=cols[i],next=cols[i+1],sign=i%2?-1:1;
      const y0=i?path.at(-1):point(c.x,c.lo);
      let end=sign===1?c.hi:c.lo;
      if(next){
       const [a,b]=space(next.x,c.x);
       end=sign===1?b-R:a+R
      }
      if(sign*(end-(horizontal?y0[0]:y0[1]))<4){failed=true;break}
      if(!i)path.push(y0);
      path.push(point(c.x,end,i%2?Math.PI:0));
      if(next)for(let j=1;j<=96;j++){
       const a=Math.PI*j/96;
       path.push(point(c.x-R+R*Math.cos(a),end+sign*R*Math.sin(a),sign*a+(sign===1?0:Math.PI)))
      }
     if(next)lastBend=lengthOf(path);
     }
     if(failed)continue;
     capacity=lengthOf(path);
     const mm=precision(Math.floor((Math.min(available,capacity)+1e-7)/cut)*cut);
     // Do not report a U-turn that was trimmed off by the last cut mark.
     // If the cut lands in the last bend, move the USB end forward along
     // the first straight. Keep a 4 mm straight at each end. All bends and
     // their clearances stay exactly where the outline solver placed them.
     const trimStart=Math.max(0,lastBend+4-mm);
     if(trimStart>0){
      const offset=horizontal?0:1;
      if(trimStart>path[1][offset]-path[0][offset]-4)continue;
      path[0][offset]+=trimStart;
      capacity-=trimStart
     }
     if((!chosen&&(mm<Math.max(20,capacity*.56)||n>2&&available<capacity*.92)))continue;
     runs=[{points:trim(path,mm),mm}]
    }else{
     if(join&&p.plugH>p.clearHeight-.5)return;
     // Keep the entire wire bridge inside both neighbouring cross sections.
     for(let i=0;i<n-1;i++){
      const a=cols[i],b=cols[i+1],span=space(b.x,a.x);
      if(i%2)a.lo=b.lo=span[0];else a.hi=b.hi=span[1]
     }
     const budget=Math.floor((available+.00001)/cut);
     if(budget<n)continue;
     const units=cols.map(c=>Math.floor((c.hi-c.lo+.00001)/cut));
     if(units.some(v=>v*cut<Math.max(12,join?16:10)))continue;
     capacity=units.reduce((s,j)=>s+j,0)*cut;
     if(capacity>available*1.3&&n>2)continue;
     let spare=budget;
     for(let i=0;i<n;i++){
      const c=cols[i],m=Math.min(units[i],Math.floor(spare/(n-i)));
      spare-=m;
      const mm=precision(m*cut);
      if(mm<12){failed=true;break}
      const dy=(c.hi+c.lo-mm)/2,pts=[point(c.x,dy),point(c.x,dy+mm)];
      if(i%2){pts.reverse();for(const t of pts)t[4]+=Math.PI}
      runs.push({points:pts,mm});
      if(!i)continue;
      const a=runs[i-1].points.at(-1),b=pts[0],d=i%2?1:-1;
      const reach=(join?plugL:0)+5.5;
      const shift=(v,k)=>[v[0]+(horizontal?k*d:0),v[1]+(horizontal?0:k*d)];
      const pa=shift(a,reach),pb=shift(b,reach);
      const mid=[(pa[0]+pb[0])/2,(pa[1]+pb[1])/2,Math.atan2(pb[1]-pa[1],pb[0]-pa[0])-Math.PI/2];
      joins.push({path:[a.slice(0,2),pa,pb,b.slice(0,2)],mid,
       sockets:join?[a,b].map(v=>[...shift(v,plugL/2),horizontal?-Math.PI/2:0]):[]})
     }
     if(failed)continue
    }
    const total=precision(runs.reduce((a,r)=>a+r.mm,0)),first=runs[0].points[0];
    // Route the feed under the links, following the lower outline to the
    // bottom notch. For horizontal rows the first end is on the bottom row.
    lead=[first.slice(0,2)];
    const steps=Math.max(1,Math.ceil(Math.abs(first[0])/3));
    for(let i=0;i<=steps;i++){
     const x=first[0]*(1-i/steps);
     let y=-p.h/2;
     if(p.outline){
      let min=Infinity;
      for(let j=0;j<p.outline.length;j++){
       const a=p.outline[j],b=p.outline[(j+1)%p.outline.length];
       if(a[0]!==b[0]&&(x-a[0])*(x-b[0])<=0)min=Math.min(min,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))
      }
      if(Number.isFinite(min))y=min
     }
     lead.push([x,y+4.4])
    }
    if(!p.outline)lead=[lead[0],lead[1],lead.at(-1)];
    const outer=Math.max(...runs.flatMap(r=>r.points.map(v=>Math.max(Math.abs(v[0]),Math.abs(v[1])))));
    return {runs,joins,lead,total,points:runs[0].points,clips:[],capacity:precision(capacity),outer,inner:0,cy:0,
     turns:cutMode?0:n-1,pitch:precision(pitch),horizontal,rows:n,error:'',sparse:pitch>45||room-(n-1)*pitch>pitch||total<capacity*.83,
     name:cutMode?'Cut & Join':'Serpentine'}
   }
 }
 function flat(input){
  const p={...options,sideMargin:input.margin??4,...input},b=p.bend,cy=p.cy||0;
  if(!Number.isInteger(p.turnCount)||p.turnCount<0||p.turnCount>30)return {points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:'Choose a whole turn count from 0 (Auto) to 30.'};
  if(p.core!=null)return plan(p);
  const penalty=Math.min(p.sideMargin,p.margin)-4+(p.mounts===2?2:0);
  const insetX=p.sideMargin+1+p.tape/2+(p.mounts===2?2:0),insetY=insetX+p.margin-p.sideMargin;
  const limit=p.radius-penalty;
  function spiral(oval){
   const k=oval?Math.max(1.05,Math.max(p.w,p.h)/Math.min(p.w,p.h)):1;
   const stretch=Math.min(k,Math.max(1,(limit-3)/(b+1)));
   const sx=p.w>=p.h?stretch:1,sy=p.h>p.w?stretch:1;
   if(oval&&stretch<1.03)return;
   const bend=oval?(b+1)*stretch:b;
   let radius=Math.min(limit,(p.w/2-insetX)/sx,(p.h/2-insetY-Math.abs(cy))/sy);
   if(p.outline&&(oval||p.sideMargin!==p.margin)){
    // Find the inscribed circle in scaled space, so stretching the path
    // cannot push the ends into the arch, heart or freeform rim.
    for(const [x,y] of p.outline){
     const a=x/sx,b=(y-cy)/sy,L=Math.hypot(a,b);
     radius=Math.min(radius,L-Math.hypot(insetX*a,insetY*b)/Math.max(.001,L))
    }
   }
   const q=plan({...p,bend,radius,clear:p.mounts===2?9:5.25,...(p.turnCount?{sx,sy}:{})});
   if(q.error)return;
   if(oval&&!p.turnCount){
    // Affine scaling preserves separation. Inflate the inner radius to
    // account for the higher curvature at the ends of the long axis.
    const path=q.points.map(([x,y])=>[sx*x,sy*(y-cy)+cy,0,0,0]);
    const L=lengthOf(path),baseLength=lengthOf(q.points);
    q.total=precision(Math.floor(Math.min(p.length,10000,L)/p.cut)*p.cut);
    if(!q.total||q.total<L*.5)return;
    q.points=trim(path.reverse(),q.total);
    for(let i=0;i<q.points.length;i++){
     const a=q.points[Math.max(0,i-1)],c=q.points[Math.min(i+1,q.points.length-1)];
     q.points[i][4]=Math.atan2(a[0]-c[0],c[1]-a[1])
    }
    q.capacity=Math.floor(q.capacity*L/baseLength);
    q.outer=Math.max(...q.points.map(v=>Math.hypot(v[0],v[1]-cy)));q.name='Oval';
    q.turns=precision(q.turns*q.total/L);return q
   }
   q.points.reverse();for(const t of q.points)t[4]+=Math.PI;
   if(p.turnCount)for(let i=0;i<q.points.length;i++){
    const a=q.points[Math.max(0,i-1)],b=q.points[Math.min(q.points.length-1,i+1)];q.points[i][4]=Math.atan2(a[0]-b[0],b[1]-a[1])
   }
   return q
  }
  const prefer=p.kind==='round'?1:p.kind==='oval'?2:3;
  const order=p.routing?[p.routing]:[...new Set([prefer,3,1])];
  for(const style of order){
   const axes=p.axis?[p.axis===2]:[p.w>p.h*1.25,p.w<=p.h*1.25];
   let best;
   for(const axis of style<3?[false]:axes){
    const q=style<3?spiral(style===2):lanes(p,style===4,axis);
    if(!q)continue;
    q.style=style;
    if(style!==3||p.routing!==3||p.axis)return finish(p,q);
    // Compare both orientations before settling on a sparse route.
    if(!best||q.turns>best.turns||q.turns===best.turns&&Math.abs(q.pitch-p.spacing)<Math.abs(best.pitch-p.spacing))best=q
   }
   if(best)return finish(p,best)
  }
  return {points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:
    p.turnCount&&p.routing!==4?'Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.':
    p.routing===4?'No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.':
    'No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection.'}
 }
 const lightSamples=new WeakMap();
 function flux(q,x,y,den){
  let samples=lightSamples.get(q);
  if(!samples){
   samples=[];
   for(const r of q.runs){
    const n=Math.ceil(r.mm/3);
    for(let i=0;i<n;i++)samples.push([...sample(r.points,(i+.5)*r.mm/n).slice(0,2),r.mm/n])
   }
   lightSamples.set(q,samples)
  }
  let sum=0;
  for(const [a,b,s] of samples){
   const f=den+(x-a)**2+(y-b)**2;sum+=s/(f*Math.sqrt(f))
  }
  return sum
 }
 function label(q){
  if(q.error||q.puck)return q.error||q.name;
  return q.name+' · '+q.total+' mm'+(q.joins?.length?' · '+q.runs.length+' sections':' in one piece')+
    (q.rows?' · '+q.rows+(q.horizontal?' rows':' columns'):' · '+q.turns+' turns')+
    (q.style===3?' · '+q.turns+(q.turns===1?' turn':' turns'):'')+' · '+q.pitch+' mm pitch'+(q.clips.length?' · '+q.clips.length+' mounts':' · adhesive only')
 }
 function fitting(p,q){
  const cut=q?.joins?.length;
  return (cut?'Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. '+details(q)+' '+alt+
    ' Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ':
    'Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ')+
    (p.mounts?mountNames[p.mounts]+'. Test a sample first. '+(p.mounts===2?'Print caps flat face down, then press them over the rails. ':'')+
     'Allow '+p.clipLift+' mm headroom and '+p.grip+' mm grip.':'Adhesive only. Check the bond before closing.')
 }
 function diagram(q,tape,scale=1){
  if(!q.runs?.length)return '';
  const line=(pts,c,w)=>'<polyline points="'+pts.map(([x,y])=>precision(x)+','+precision(-y)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  let v=line(q.lead,'#1ea7a4',2.7);
  for(const j of q.joins){
   v+=line(j.path,'#1ea7a4',2.8);
   for(const [x,y,a] of j.sockets)v+='<rect x="'+(-q.plugW/2)+'" y="'+(-q.plugL/2)+'" width="'+q.plugW+'" height="'+q.plugL+'" fill="#758ca8" transform="translate('+x+' '+(-y)+') rotate('+(-a*180/Math.PI)+')"/>';
   if(q.wireHold)v+='<circle cx="'+j.mid[0]+'" cy="'+(-j.mid[1])+'" r="2.6" fill="#8d7af1"/>'
  }
  for(const r of q.runs)v+=line(r.points,'#efaf50',tape)+line(r.points,'#ffde95',tape*.55);
  for(const [i,[x,y,a]] of q.clips.entries())for(const e of q.mounts===3?[i%2?-1:1]:[-1,1]){
    const tick=[q.mounts===2?0:tape/2-.45,tape/2+1.6].map(r=>[x+e*r*Math.cos(a),y+e*r*Math.sin(a)]);
    v+=line(tick,'#7893aa',2.1)
  }
  if(q.joins.length)q.runs.forEach((r,i)=>{
   const a=r.points[0],b=r.points.at(-1),k=Math.min(8,Math.max(4,6/scale));
   v+='<g transform="translate('+((a[0]+b[0])/2)+' '+(-(a[1]+b[1])/2)+')"><circle r="'+k+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+(k*1.35)+'" y="'+(.45*k)+'">'+(i+1)+'</text></g>'
  });
  return v
 }
 const note='With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.';
 const hardware={
   cozy:'https://www.amazon.de/dp/B0G8ZHQ8XF',
   strip:'https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss',
   dimmer:'https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter',
   tower:'https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB',
   reference:'https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/'
 };
 function supplies(tower){
  return tower?[[hardware.tower,'5 V dimmable wrap tape · Amazon.de search','Choose adhesive tape that wraps a tower and emits outwards.']]:
   [[hardware.cozy,'Cozylady · 5 × 12 mm · Amazon.de','Check side bending, minimum radius and cut marks on your reel.'],
    [hardware.reference,'XSTRON N5V-02 · size reference','5 V USB dimmer kit · 6 × 12 mm · 25 mm marks. Verify the bend direction and radius.'],
    [hardware.strip,'KISUFU Neon Flex · Amazon.de search','Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant.'],
    [hardware.dimmer,'USB inline dimmer · Amazon.de search','Only for compatible bare 5 V strips within the current rating. Use one controller only.']]
 }
 const guide='Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.';
 const caution='The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.';
 // Horizontal slices of the chamfered lip, measured from the plate surface.
 function tab(width,height,lift=.32,grip=.38){
   const g=width/2+.38,z=.1+height+lift;
   return [[g,0],[g,z],[g-.38-grip,z+.38+grip],[g-.38-grip,z+.63+grip],[g+.08,z+1.80]].map(([x,h])=>[x,g+1.35,h])
 }
 // The product dimensions alone do not establish its permitted bend radius.
 const presets={
   cozy:{width:5,height:12},standard:{width:6,height:12}
 };
 function stripPreset(p,key,diy=false){
  if(key==='dense')return {routing:3,spacing:20,bend:10,turnCount:0};
  const v=presets[key];
  return diy?{flatW:v.width,flatH:v.height}:{tape:v.width,tapeH:v.height}
 }
 function stripButtons(diy,tight=false){
  const button=(key,title)=>'<button type="button" class="custom wide" data-'+(diy?'diy-strip':'art-strip')+'="'+key+'">'+title+'</button>';
  return tight?'<p class="sub">20 mm centres require a 10 mm centreline radius. Use only if your strip allows this bend. Check the actual pitch below.</p>'+button('dense','My strip allows R10 · use 20 mm centres'):
   '<div class="stripChoices">'+button('cozy','Cozylady · 5 × 12 mm')+button('standard','6 × 12 mm')+'</div>'
 }
 return {stripPreset,stripButtons,flux,options,limits,stripLimits,layouts,mountNames,wireNames,details,diagram,alt,flat,plan,stripPoly,label,note,hardware,supplies,guide,caution,tab,fitting}
})();
