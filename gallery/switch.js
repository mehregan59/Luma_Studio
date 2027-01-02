// One collection switcher, file toolbar and estimate for all design tools.
(()=>{
 const pane=$('simpleWorkspace');
 let active=false,diy,lastDIY;
  // Outer size of the finished model in mm, including its stand: [width, height, depth].
  function orderSize(){
    const art=isArt(s),framed=art&&s.frame===1,box=art?artSize(s):deskStand(s)?lampBase(s):null;
    const range=()=>{const r=[Infinity,-Infinity];return Object.assign(v=>{r[0]=Math.min(r[0],v);r[1]=Math.max(r[1],v)},{r,len:()=>r[1]-r[0]})};
    let w,h,d;
    if(framed){w=box.W;h=box.H;d=box.seat}
    else if(art||panel(s)){
      const x=range(),y=range(),z=range();
      for(let i=0;i<=40;i++)for(let j=0;j<=40;j++){const q=tilePoint(s,i/40,j/40);x(q[0]);y(q[1]*s.h);z(q[2])}
      w=x.len();h=y.len();d=z.len()+(art?s.high:minTray(s));
    }else{w=d=analyse(s).span;h=s.h}
    if(box&&box.stand&&(!art||framed||!s.frame)){
      const x=range(),y=range(),z=range();
      for(const tri of standMesh(s))for(const q of tri.slice(0,3)){x(q[0]);y(q[1]);z(q[2])}
      w=Math.max(w,x.len());d=Math.max(d,z.len());h+=Math.max(0,-y.r[0]);
    }
    return [w,h,d];
  }
 function galleryState(){
   const art=isArt(s),light=hardware(s),problem=fitIssue(s);
   const name=gallery[s.i][0],title=name+' · '+s.w+' × '+s.h+' mm';
   const picture=(art?'Photo art':'Lamps')+' · '+(s.colour?'Full colour':'Monochrome');
   const standType=standPresets.find(([,kind,h,w,r,foot])=>kind===s.stand&&h===s.lift&&w===s.spread&&r===s.reach&&foot.every((v,i)=>v===s.foot[i]));
   const stand=art?(!artSize(s).stand?'':s.stand===3?teaDesigns[s.teaStyle][0]:
     standType?.[0]||['','Pedestal','Arch','','Grove','Trunk','Line','Minimal'][s.stand]):
     deskStand(s)?lampBases[s.pedestal][0]:'';
   const frame=art&&s.frame===1?materials[s.finish][0]+(s.power<2?' · M3 hardware':''):'';
   const finish=art?(frame|| (measured(s)?'Use existing frame':'Bare insert')):gallery[s.i][2];
   const colours=art?[...(frame?[s.finish]:[]),...(stand?[s.baseFinish]:[])].map(i=>'rgb('+materials[i].slice(1).join(',')+')'):[];
   const lines=[picture+' – '+title,finish,stand?'Stand – '+stand:'No stand','Lighting – '+light.name];
   if(s.power===0)lines.push(Wind.label(routeFor(s)),Wind.details(routeFor(s)));
   return {spec:{photoCount:s.picture===7?galleryPhotos().length:0,finishes:new Set(colours).size,size:orderSize(),w:s.w,h:s.h,stand,frame,shade:!art,colour:s.colour,power:s.power,holder:s.holder,
      teaCount:light.count,total:light.total,route:s.power===0?routeFor(s):null,problem},design:{title,picture,stand,finish,colours,lines},json:galleryJSON}
 }
 const refresh=lumaTools.orderUI(()=>active?{...lastDIY,print:()=>diy.action('printFiles')}:galleryState(),
   (name,blob)=>saveFile(name,blob,blob.type));
 globalThis.refreshPrice=refresh;
 function lockTools(busy){
   for(const id of ['info','open','save','diyPrint','diyReset'])$(id).disabled=busy;
   for(const b of $('diyFamilies').querySelectorAll('[data-family]'))b.disabled=busy
 }
 function sync(snapshot){
   lastDIY=snapshot;
   for(const b of $('diyFamilies').querySelectorAll('[data-family]'))press(b,+b.dataset.family===snapshot.p.shape);
   if(active){lockTools(snapshot.busy);refresh()}
 }
 function switchMode(on){
   active=on;
   document.documentElement.classList.toggle('simple',on);
   pane.hidden=$('diyFamilies').hidden=$('diyPrint').hidden=!on;
   $('options').hidden=on;press($('diyTab'),on);
   if(on){
     press($('lamps'),false);press($('art'),false);
     if(!diy){
       const root=pane.attachShadow({mode:'open'});
       root.append($('diy-source').content.cloneNode(true));
       diy=lumaTools.mount(root,sync)
     }
     diy.syncPhotos?.();sync(diy.state())
   }else{globalThis.syncGalleryPhotos?.();lockTools(false);refresh()}
   requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))
 }
 // Only device and pigment settings are passed to the reference print.
 document.addEventListener('click',e=>{
   const button=e.composedPath().find(node=>node.dataset?.calibrate);
   if(!button||button.disabled)return;
   const source=active?diy.state().p:s,options={};
   for(const k of ['nozzle','look','cyan','magenta','yellow','ink','strongDots','blend','cluster','x1'])options[k]=source[k];
   const status=button.closest('details').querySelector('[role=status]');
   const url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'}));
   const worker=new Worker(url);
   button.disabled=true;status.textContent='Preparing test…';
   const done=msg=>{status.textContent=msg;button.disabled=false;worker.terminate();URL.revokeObjectURL(url)};
   worker.onerror=()=>done('Unable to prepare test.');
   worker.onmessage=({data})=>{
     if(data.status)return;
     if(data.error){done(data.error);return}
     const a=document.createElement('a');a.download=data.name;a.href=URL.createObjectURL(data.file);
     document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);done(data.name)
   };
   worker.postMessage({kind:'reference',p:options,photo:button.dataset.calibrate==='colour',slicer:LumaSettings.slicer})
 },true);
 const actions={save:'save',info:'guide',diyPrint:'printFiles',diyReset:'reset'};
 document.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled)return;
   if(b.id==='lamps'||b.id==='art'){
     if(active)switchMode(false);
     return
   }
   if(b.id==='diyTab')switchMode(true);
   else if(active&&b.hasAttribute('data-family'))diy.family(+b.dataset.family);
   else if(active&&Object.hasOwn(actions,b.id))diy.action(actions[b.id]);
   else return;
   e.stopPropagation()
 },true);
 globalThis.openDIY=(file,photo)=>{switchMode(true);diy.load(file,false,photo)};
 globalThis.lumaDIY=()=>diy;
 globalThis.openFan=()=>{switchMode(true);diy.family(4)};
 globalThis.openGallery=()=>{if(active)switchMode(false)};
 switchMode(location.hash==='#simple-diy');
 // Links from the landing page open a chosen design: ?design=Aura, ?design=heart or ?design=luna.
 const wanted=(new URLSearchParams(location.search).get('design')||'').toLowerCase();
 if(wanted){
   const family=['halo','orbit','luna','globe','fan'].indexOf(wanted),n=gallery.findIndex((g,i)=>i!==6&&g[0].toLowerCase()===wanted);
   if(family>=0){switchMode(true);diy.family(family)}
   else if(n>=0)select(n);
   else if(wanted==='photo-art')$('art').click();
 }
 window.addEventListener('hashchange',()=>{if(location.hash==='#simple-diy')switchMode(true)});
})();
