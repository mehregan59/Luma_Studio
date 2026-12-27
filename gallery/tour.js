// The tour explains the workspace without changing any design or control.
(()=>{
 const byId=id=>document.getElementById(id),dialog=byId('tour');
 const steps=[
  {title:'Welcome to Luma Studio',text:'Make a lamp, a photo lithophane or a Simple DIY project. This short tour shows where to start.',tip:'You can skip at any time and reopen this tour from the Tour button.',target:()=>null},
  {title:'Choose your workspace',text:'Lamps has ready-made shapes, bedside lithophanes and free design. Photo art has pictures, frames and stands. Simple DIY has Halo, Orbit and Luna with print files.',tip:'Switch collections whenever you need. Your edits stay until you close or reload the page.',target:()=>document.querySelector('.library > .row')},
  {title:'Pick a design, then make room',text:'Choose a design from the list. Use Hide designs to give the preview more space, and Show designs to bring the list back.',tip:'Hiding the list keeps your selected design and edits.',target:()=>byId('designShelf').hidden?byId('toggleDesigns'):byId('options')},
  {title:'Explore the preview',text:'In Live 3D, drag to rotate and pinch or scroll to zoom. Use Light on or Light off to compare the appearance.',tip:'The glow is only a simulation, not a guarantee of real brightness or heat safety.',target:()=>byId('simpleWorkspace').hidden?byId('stage'):byId('simpleWorkspace')},
  {title:'Make it yours',text:'Use the controls to adjust the shape, picture and lighting. Photo art also offers frame and stand choices. In Simple DIY, follow the controls for your selected family.',tip:'For a frameless picture, choose daylight or a flameless LED tea light. Never use a real candle.',target:()=>byId('simpleWorkspace').hidden?document.querySelector('.settings'):byId('simpleWorkspace')},
  {title:'Save and check before printing',text:'Save design downloads your settings. Open restores a saved design; keep the original picture separately. Use the print or test-file controls available for your design.',tip:'Print a fit test first. Check stability, mounting and heat before powering a lamp. The Guide button has more detail.',target:()=>document.querySelector('header nav')}
 ];
 let index=0,highlight=null,previous=null,queued=0;
 function position(){
  if(!dialog.open)return;
  const pad=16,gap=14,w=dialog.offsetWidth,h=dialog.offsetHeight,W=innerWidth,H=innerHeight;
  const clamp=(v,min,max)=>Math.max(min,Math.min(v,Math.max(min,max)));
  let x=(W-w)/2,y=(H-h)/2,side='center';
  if(highlight){
   const r=highlight.getBoundingClientRect();
   const candidates=[
    {side:'right',x:r.right+gap,y:clamp(r.top,pad,H-h-pad),space:W-r.right-gap-pad,need:w},
    {side:'left',x:r.left-gap-w,y:clamp(r.top,pad,H-h-pad),space:r.left-gap-pad,need:w},
    {side:'bottom',x:clamp(r.left,pad,W-w-pad),y:r.bottom+gap,space:H-r.bottom-gap-pad,need:h},
    {side:'top',x:clamp(r.left,pad,W-w-pad),y:r.top-gap-h,space:r.top-gap-pad,need:h}
   ];
   const fit=candidates.find(c=>c.space>=c.need);
   if(fit){({x,y,side}=fit)}
   else{x=clamp(r.left,pad,W-w-pad);y=r.top>H/2?pad:H-h-pad;side='docked'}
   dialog.style.setProperty('--tour-arrow-x',clamp((r.left+r.right)/2-x,28,w-28)+'px');
   dialog.style.setProperty('--tour-arrow-y',clamp((r.top+r.bottom)/2-y,28,h-28)+'px');
  }
  dialog.style.left=clamp(x,pad,W-w-pad)+'px';dialog.style.top=clamp(y,pad,H-h-pad)+'px';dialog.dataset.side=side;
 }
 function schedule(){if(!queued)queued=requestAnimationFrame(()=>{queued=0;position()})}
 window.addEventListener('resize',schedule);window.addEventListener('scroll',schedule,true);
 new ResizeObserver(schedule).observe(dialog);
 function clear(){highlight?.classList.remove('tourFocus');highlight=null}
 function render(){
  clear();const step=steps[index];
  byId('tourTitle').textContent=step.title;byId('tourText').textContent=step.text;byId('tourTip').textContent=step.tip;
  byId('tourProgress').textContent=`Step ${index+1} of ${steps.length}`;
  byId('tourBack').disabled=index===0;byId('tourNext').textContent=index===steps.length-1?'Start designing':'Next';
  highlight=step.target();
  if(highlight&&!highlight.getClientRects().length)highlight=byId('toggleDesigns');
  if(highlight){
   // Small-screen callouts point at the relevant toolbar rather than cover a tall preview.
   if(innerWidth<=700&&highlight.id==='stage')highlight=byId('viewerBar');
   if(innerWidth<=700&&highlight.classList.contains('settings'))highlight=highlight.querySelector('.tabrow');
   highlight.classList.add('tourFocus');highlight.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  position();schedule();
  // Rendering a new step must not leave focus on a newly disabled Back button.
  byId('tourNext').focus({preventScroll:true});
 }
 function start(){if(dialog.open)return;previous=document.activeElement;index=0;dialog.showModal();render()}
 byId('startTour').addEventListener('click',start);
 byId('tourNext').addEventListener('click',()=>{if(index===steps.length-1)dialog.close();else{index++;render()}});
 byId('tourBack').addEventListener('click',()=>{if(index>0){index--;render()}});
 for(const id of ['tourSkip','tourClose'])byId(id).addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{clear();const target=previous===document.body?byId('startTour'):previous;target?.focus({preventScroll:true})});
 // No saved flag: the tour is offered on each opening, including the offline file.
 start();
})();
