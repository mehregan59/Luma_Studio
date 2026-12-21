// Side-bending strips rest on a flat plate. Tower tape wraps a cylinder.
// The route follows the centreline. All dimensions in millimetres.
globalThis.Wind=(()=>{
 const tau=2*Math.PI,precision=n=>Math.round(n*100)/100;
 const integral=(a,b,k)=>{
   const term=r=>.5*(r*Math.hypot(r,k)+k*k*Math.asinh(r/k));
   return (term(b)-term(a))/k
 };
 function plan({radius,core,height,tape,thick,length=2000,cut=25,bend=20,cy=0,mounts=1,clipStep=40}){
  const tower=core!=null,inner=bend+tape/2+1,step=tape+(mounts?5.25:3),limit=Math.max(0,radius||0);
  const r=tower?core:inner,space=Math.max(0,height-tape);
  const minimum=tape+(mounts?5:3);
  const capacity=Math.max(0,Math.floor(tower?(core<bend||!space?0:space*Math.hypot(tau*r,minimum)/minimum):
    limit<=inner?0:integral(inner,limit,step/tau)));
  const ticks=Math.round(100*cut); const total=ticks>0?Math.floor(Math.min(2000,length,capacity)*100/ticks)*ticks/100:0;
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
 function label(plan){if(plan.puck)return plan.error||plan.name;return plan.error||plan.name+' · '+plan.total+' mm in one piece · '+plan.turns+' turns · '+plan.pitch+' mm pitch'+(plan.clips.length?' · '+plan.clips.length+' clip pairs':' · adhesive only')}
 const note='With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.';
 const hardware={
   strip:'https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss',
   dimmer:'https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter',
   tower:'https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB',
   reference:'https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/'
 };
 function supplies(tower){
  return tower?[[hardware.tower,'5 V dimmable wrap tape · Amazon.de search','Choose adhesive tape that wraps a tower and emits outwards.']]:
   [[hardware.reference,'XSTRON N5V-02 · size reference','5 V USB dimmer kit · 6 × 12 mm · 25 mm marks. Verify the bend direction and radius.'],
    [hardware.strip,'KISUFU Neon Flex · Amazon.de search','Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant.'],
    [hardware.dimmer,'USB inline dimmer · Amazon.de search','Only for compatible bare 5 V strips within the current rating. Use one controller only.']]
 }
 const guide='Test a clip pair first. Use a side-bending strip that can curve flat with the light facing the picture. Dry-fit the free tip at the centre, then work out to the bottom USB lead. Press the adhesive onto the clean plate between the clips. Keep the centre of the emitting face clear. Do not force the strip.';
 function fitting(p){
   if(!p.mounts)return 'Adhesive only. Dry-fit the strip on the clean surface with the light facing the picture and the USB end at the bottom. Check the bond before closing.';
   return guide+' Allow '+p.clipLift+' mm above the strip. Each lip overlaps the edge by '+p.grip+' mm.'
 }
 const caution='The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.';
 // Horizontal slices of the chamfered lip, measured from the plate surface.
 function tab(width,height,lift=.32,grip=.38){
   const g=width/2+.38,z=.1+height+lift;
   return [[g,0],[g,z],[g-.38-grip,z+.38+grip],[g-.38-grip,z+.63+grip],[g+.08,z+1.80]].map(([x,h])=>[x,g+1.35,h])
 }
 return {plan,stripPoly,label,note,hardware,supplies,guide,caution,tab,fitting}
})();
