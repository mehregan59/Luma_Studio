'use strict';
const $=id=>document.getElementById(id);
const icons={frame:'M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4',stand:'M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16',pendant:'M12 2v6m-2 0h4l7 11H3L10 8M9 19a3 3 0 0 0 6 0',guide:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 17v-6M12 7v.4',
 pen:'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4M3 4v5M.5 6.5h5',
 shape:'M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5',
 photo:'M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 open:'M3 18V5h7l2 3h8v3M3 19l3-8h16l-3 8z',
 save:'M4 3h13l4 4v14H4zM8 3v6h8V3M8 21v-8h9v8',share:'M8.6 10.7l6.8-3.9M8.6 13.3l6.8 3.9M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 18.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 download:'M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5',
 cube:'M12 2L3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',
 expand:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',
 x:'M5 5l14 14m0-14L5 19',reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .8 6',
 puck:'M2 10a10 5 0 1 0 20 0 10 5 0 1 0-20 0M2 10v4c0 6 20 6 20 0v-4',
 strip:'M2 16c3-10 9 2 13-7s10 2 5 5-7 8-16 5zM4 10l2-4M10 9l2-5',
 upload:'M4 16v5h16v-5M12 16V3M6 9l6-6 6 6'
};
const icon=name=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',icon(x.dataset.icon)));
const pos=(n,photo=false)=>'--x:'+([.4,50,99.6][n%3])+'%;--y:'+(photo?(n<3?50:99.2):(n<3?.35:90.5))+'%';
function studioPreset(i){
 const p={...start(i),...LumaSettings.colourDefaults};
 return isArt(p)&&p.frame===1&&i!==26?withLight(p,1):p
}
const defaults=gallery.map((_,i)=>studioPreset(i));let s=defaults[0],tab=0,live=false,lit=true,personal=null,needsPhoto=false;
const cam={yaw:0,tilt:.1,zoom:1};
const render=makeRenderer($('model'));
const sheet=new Image(),tex=document.createElement('canvas'),tc=tex.getContext('2d',{willReadFrequently:true});
let section=false;
let image,raf=0,timer,toastTimer,working=false;
const selectedPictures=new Map();let activePhoto=0;
const photoSession=LumaPhoto.session;
const cropKeys=["zoom","offset","vertical","contrast","tone","gamma","invert","rotation","mirror"];
const cropStart={zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:false,rotation:0,mirror:false};
function keepCrop(){
 if(s.photos?.[activePhoto]){
  for(const k of cropKeys)s.photos[activePhoto][k]=s[k]??cropStart[k];
  photoSession.edits[activePhoto]=LumaPhoto.fromGallery(s.photos[activePhoto]);
 }
 photoSession.active=activePhoto;if(s.photoLayout!==undefined)photoSession.layout=s.photoLayout;
}
function restoreCrop(){if(s.photos?.[activePhoto])Object.assign(s,s.photos[activePhoto])}
function galleryPhotos(){return photoSession.photos}
function adoptGalleryPhotos(){
 const set=galleryPhotos();if(!set.length)return false;
 activePhoto=Math.min(photoSession.active,set.length-1);s.picture=7;s.photoLayout=photoSession.layout;
 s.photos=photoSession.edits.map(LumaPhoto.toGallery);personal=set[activePhoto].img;selectedPictures.set(s.i,personal);needsPhoto=false;restoreCrop();return true;
}
function syncGalleryPhotos(){
 if(!adoptGalleryPhotos()){if(s.picture!==7)return;forgetPhotos()}
 menu();controls(false);texture();view(true);
}
sheet.onload=()=>{texture();draw();paintCards()};sheet.src=sampleArt;
const cards=new Map();let cardSet='',cardJob=0,cardObserver;
const photoIds=new WeakMap();let photoId=0;
// Every card shows the visitor's own photos once they add any, and the samples otherwise.
function photoSetKey(){return galleryPhotos().map(q=>{if(!photoIds.has(q.img))photoIds.set(q.img,++photoId);return photoIds.get(q.img)}).join('|')}
function showOwnPhoto(){
 const set=galleryPhotos(),box=$('options');box.classList.toggle('ownPhoto',!!set.length);
 if(!set.length){box.style.removeProperty('--own');return}
 const img=set[0].img,k=Math.min(1,260/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 box.style.setProperty('--own','url("'+c.toDataURL('image/jpeg',.82)+'")')
}
// Draw each lamp card with the same geometry and image crop as the large view.
function paintCards(){
 if(!sheet.naturalWidth)return;
 const key=photoSetKey(),own=galleryPhotos();
 if(key!==cardSet){cardSet=key;cards.clear()}
 cardObserver?.disconnect();
 const job=++cardJob,todo=[];
 for(const node of document.querySelectorAll('.tile.lamp')){
   const i=+node.dataset.design;
   if(cards.has(i))node.style.setProperty('--thumb','url("'+cards.get(i)+'")');else{node.style.removeProperty('--thumb');todo.push(node)}
 }
 const paint=node=>{
   const i=+node.dataset.design;
   if(!cards.has(i)){
    const c=document.createElement('canvas'),out=document.createElement('canvas'),state=start(i);
    if(own.length){state.picture=7;state.repeats=1;state.photos=own.map(()=>({...cropStart}));state.photoLayout=LumaPhoto.autoLayout(own,panel(state)?state.w:LumaPhoto.wrapWidth(state),state.h)}
    const frame=sampleTexture(state,own.length?own[0].img:null,c,c.getContext('2d',{willReadFrequently:true}));
    makeRenderer(out,{width:212,height:176})(state,frame,{yaw:[.14,-.12,.08,-.52,.08,-.22,.04,.05][i]??-.18,tilt:i===4?.23:.08,zoom:1.15},true,!!own.length);
    cards.set(i,out.toDataURL('image/webp',.94))
   }
   node.style.setProperty('--thumb','url("'+cards.get(i)+'")')
 };
 // Never queue invisible cards. Yield between renders, including the samples.
 if(typeof IntersectionObserver==='undefined'){todo.forEach(paint);return}
 const visible=new Set();
 let scheduled=false;
 const schedule=()=>{
   if(scheduled||!visible.size||job!==cardJob)return;
   scheduled=true;
   const run=()=>{
     scheduled=false;
     if(job!==cardJob||!visible.size)return;
     const node=visible.values().next().value;
     visible.delete(node);cardObserver.unobserve(node);
     if(node.isConnected&&node.getClientRects().length)paint(node);
     schedule()
   };
   if(window.requestIdleCallback)requestIdleCallback(run,{timeout:150});else setTimeout(run,24)
 };
 cardObserver=new IntersectionObserver(entries=>{
   if(job!==cardJob)return;
   for(const entry of entries){
     if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target)
   }
   schedule()
 });
 for(const node of todo)cardObserver.observe(node)
}
function sampleTexture(s,personal,tex,tc,printing=false){
 const own=s.picture===7&&personal,src=own?personal:sheet;if(!src.naturalWidth)return;
 const k=s.picture===7?6:s.picture,pan=k===6;
 const sw=src.naturalWidth/(own||pan?1:3)-(own?0:8),sh=src.naturalHeight/(own?1:3)-(own?0:8);
 const aw=own?-4:k%3*src.naturalWidth/3,ah=own?-4:pan?0:(k<3?1:2)*src.naturalHeight/3;
 const sources=s.picture===7?galleryPhotos():[],multi=sources.length>1;
 const width=panel(s)?s.w:LumaPhoto.wrapWidth(s),count=multi?1:s.repeats;
 const ratio=width/s.h/(panel(s)?1:count);const long=Math.max(width/count,s.h),target=long/Math.max(.06,s.pitch||.2);
 const pixels=printing?Math.max(720,Math.ceil(target)+1):720;
 if(printing&&(pixels>16384||pixels*pixels*Math.min(ratio,1/ratio)>32000000))throw Error('Photo grid too large. Increase image spacing or reduce the design size.');
 let partW=Math.max(32,Math.round(pixels*Math.min(1,ratio))),partH=Math.max(32,Math.round(pixels*Math.min(1,1/ratio)));
 tex.width=partW;tex.height=partH;tc.fillStyle='#fff';tc.fillRect(0,0,tex.width,tex.height);
 // An instant-photo tile keeps a white border: the photos fill its window only.
 const win=LumaGallerySurface.photoWindow(s),whole=tc,fullW=partW,fullH=partH;
 if(win){
  const part=document.createElement('canvas');part.width=Math.max(8,Math.round(fullW*win.w));part.height=Math.max(8,Math.round(fullH*win.h));
  tc=part.getContext('2d',{willReadFrequently:true});tc.fillStyle='#fff';tc.fillRect(0,0,part.width,part.height);
  const full=[partW,partH];[partW,partH]=[part.width,part.height];
  paintPhotos();whole.drawImage(part,Math.round(win.x*full[0]),Math.round(win.y*full[1]));tc=whole
 }else paintPhotos();
 function paintPhotos(){
  tc.imageSmoothingQuality=printing?"high":"medium";
  if(multi){
   LumaPhoto.compose(tc,sources.map(q=>q.img),s.photos,partW,partH,s.photoLayout,true);
   if(printing)return;
   const pixels=tc.getImageData(0,0,partW,partH),a=pixels.data;
   for(let y=0;y<partH;y++)for(let x=0;x<partW;x++){const i=4*(y*partW+x),edit=s.photos[LumaPhoto.slotAt(sources.length,s.photoLayout,x/partW,y/partH)];for(let k=0;k<3;k++)a[i+k]=clamp((a[i+k]-127.5)*edit.contrast+127.5,0,255)}
   tc.putImageData(pixels,0,0);
   LumaPhoto.tones(tc,partW,partH,(x,y)=>s.photos[LumaPhoto.slotAt(sources.length,s.photoLayout,x,y)]);
  }else{LumaPhoto.draw(tc,src,partW,partH,{zoom:s.zoom,x:s.offset/100,y:s.vertical/100,rotation:s.rotation||0,mirror:s.mirror},own?null:{x:aw+4,y:ah+4,w:sw,h:sh});if(!printing)LumaPhoto.tones(tc,partW,partH,s)}
 }

 return {rgba:tc.getImageData(0,0,tex.width,tex.height).data,w:tex.width,h:tex.height}
}
// Part of the shape the photos fill, as fractions measured from the top left.
function photoArea(){return LumaGallerySurface.photoWindow(s)||{x:0,y:0,w:1,h:1}}
function texture(){
 if(s.picture===7&&galleryPhotos().length){
  const width=panel(s)?s.w:LumaPhoto.wrapWidth(s),count=galleryPhotos().length>1?1:s.repeats;
  const area=photoArea();LumaPhoto.adapt(width/(panel(s)?1:count)*area.w,s.h*area.h);s.photoLayout=photoSession.layout;s.photos=photoSession.edits.map(LumaPhoto.toGallery);restoreCrop();
 }
 image=sampleTexture(s,personal,tex,tc);if(!image)return;
 if($('crop')){
  const area=photoArea(),W0=tex.width*area.w,H0=tex.height*area.h,X0=tex.width*area.x,Y0=tex.height*area.y;
  const a=$('crop'),count=s.picture===7?galleryPhotos().length||1:1,q=LumaPhoto.slots(count,s.photoLayout)[activePhoto]||LumaPhoto.slots(1)[0],w=Math.round(W0*q.w),h=Math.round(H0*q.h);
  a.width=w;a.height=h;a.style.filter=count>1?'none':'contrast('+s.contrast+')';const c=a.getContext('2d');c.drawImage(tex,X0+q.x*W0,Y0+q.y*H0,w,h,0,0,w,h);
  const overview=$('controls').querySelector('[data-photo-overview]');if(overview){overview.width=tex.width;overview.height=tex.height;overview.style.cssText='width:100%;max-height:260px;object-fit:contain';const g=overview.getContext('2d');g.drawImage(tex,0,0);if(panel(s)){g.globalCompositeOperation='destination-in';g.beginPath();LumaPhoto.outline(s).forEach(([x,y],i)=>i?g.lineTo((x/s.w+.5)*tex.width,(.5-y/s.h)*tex.height):g.moveTo((x/s.w+.5)*tex.width,(.5-y/s.h)*tex.height));g.closePath();g.fill();g.globalCompositeOperation='source-over'}g.save();g.translate(X0,Y0);LumaPhoto.outlineSelection(g,W0,H0,count,s.photoLayout,activePhoto);g.restore()}
  if(panel(s)&&count===1){c.globalCompositeOperation='destination-in';c.beginPath();const points=LumaPhoto.outline(s);points.forEach(([x,y],i)=>i?c.lineTo((x/s.w+.5)*w,(.5-y/s.h)*a.height):c.moveTo((x/s.w+.5)*w,(.5-y/s.h)*a.height));c.closePath();c.fill();c.globalCompositeOperation='source-over'}
  LumaPhoto.bind(a,()=>({zoom:s.zoom,xOffset:s.offset/100,yOffset:s.vertical/100}),q=>{if(s.photos?.[activePhoto])s.photos[activePhoto].auto=false;if(q.x!==undefined)s.offset=clamp(q.x*100,-100,100);if(q.y!==undefined)s.vertical=clamp(q.y*100,-100,100);if(q.zoom!==undefined)s.zoom=clamp(q.zoom,.05,5);keepCrop();for(const k of ['zoom','offset','vertical']){const input=$('controls').querySelector('[data-param="'+k+'"]');if(input)input.value=s[k];if($('out_'+k))$('out_'+k).textContent=s[k].toFixed(2)+({zoom:'×',offset:'%',vertical:'%'}[k])}texture();draw(true)});
 }
}
// Compare: the left half shows the piece with the light off, the right half with the light on.
let compare=false,ghost=null,ghostRender=null;
function splitView(fast){
 const m=$('model');
 if(!ghost){ghost=document.createElement('canvas');ghostRender=makeRenderer(ghost,{get width(){return m.getBoundingClientRect().width},get height(){return m.getBoundingClientRect().height}})}
 ghostRender(s,image,cam,false,fast);
 const g=m.getContext('2d'),half=Math.round(m.width/2);
 g.clearRect(0,0,half,m.height);g.drawImage(ghost,0,0,half,ghost.height,0,0,half,m.height);g.fillStyle='#c78024';g.fillRect(half-1,0,2,m.height)
}
function draw(fast=false){
 if(document.documentElement.classList.contains("simple"))return;
 previewFittings();
 if(section){drawInside();return}
 if(!live||!image)return;
 cancelAnimationFrame(raf);clearTimeout(timer);
 raf=requestAnimationFrame(()=>{render(s,image,cam,lit||compare,fast);if(compare)splitView(fast)});
 if(fast)timer=setTimeout(()=>draw(),145)
}
function notify(text){
 $('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('toast').hidden=true,3700)
}
const press=(x,b)=>x.setAttribute('aria-pressed',String(!!b));
function fit(){
 let el=$('stage');el.style.setProperty('--size',Math.floor(Math.min(el.clientWidth*1.03,el.clientHeight*1.03))+'px');draw()
}
new ResizeObserver(fit).observe($('stage'));
function reset(){
 cam.inspection=null;
 cam.yaw=[.14,-.12,.08,-.52,.08,-.22,.04,.05][s.i]??-.21;cam.tilt=[-.1,-.04,0,.114,.19,.075,.12,-.12][s.i]??.105;cam.zoom=1;draw()
}
function dimensionsUI(){
 globalThis.refreshPrice?.();
 updateHardware();
 const problem=fitIssue(s);updateArtUI();
 $('status').textContent=problem?'Fit needs attention':s.power===3?'Daylight'+(s.frame?' · framed':' · bare insert'):hardware(s).name;
 if(!problem&&s.power===4&&teaSizing(s).dim)$('status').textContent=teaSizing(s).count+' × LED · dim areas';
 $('status').classList.toggle('problem',!!problem);
 $('bulb').disabled=!!problem;
 $('bulb').innerHTML=icon('sun')+(problem?'Fit blocked':(s.power===3?'Daylight ':'Light ')+(lit?'on':'off'));
 press($('bulb'),!problem&&lit);$('glow').classList.toggle('off',!lit||!!problem);
 if($('export'))$('export').disabled=!!problem;
 for(let b of document.querySelectorAll('button[data-part]:not(#build)'))b.disabled=!!problem;
 if($('guard')){$('guard').hidden=!problem;$('guard').textContent=problem}

 if($('mount'))$('mount').textContent=s.power===2?'E'+s.holder+' · top opening Ø42 mm':hardware(s).name+' · base Ø'+hardware(s).opening+' mm';
 $('dims').textContent=(s.i===6?'≤ ':'')+(s.i===14?Math.round(s.w*Math.max(...s.r)*10)/10:s.w)+' × '+s.h+' mm';
 if($('checkForm')){
  const a=analyse(s),msg=a.slope>45;
  $('checkForm').className='note'+(msg?' warn':'');
  $('checkForm').textContent='Steepest side ≈ '+a.slope+'° from vertical. '+(msg?'Try a taller shade or a gentler profile to reduce overhang.':'Inspect the wall and overhangs in your slicer.')
 }
}
function view(mode,fast=false){
 if(!mode)section=false;
 live=true;
 const n=s.i;
 $('name').textContent=gallery[n][0];$('purpose').textContent=gallery[n][2];
 $('model').hidden=$('glow').hidden=$('resetCam').hidden=false;
 $('sectionBtn').hidden=false;
 $('sectionBtn').textContent=section?'Back to 3D':'Inside';$('sectionView').hidden=!section;$('bulb').hidden=section;
 if(section){$('model').hidden=$('glow').hidden=$('resetCam').hidden=true}
 press($('sectionBtn'),section);
 $('glow').classList.toggle('off',!lit);
 press($('live'),!section&&!cam.inspection);press($('bulb'),lit);
 $('bulb').innerHTML=icon('sun')+(isArt(s)?'Daylight ':'Light ')+(lit?'on':'off');
 $('hint').textContent=section?(s.power===4?'Top view · LED only':panel(s)?'Light layout':'Centre section · nominal wall'):'Drag to rotate · Pinch to zoom';
 dimensionsUI();draw(fast)
}
function toggleLive(){
 if(!live)view(true);else draw(true)
}
let lastLamp=0,lastArt=9;
function menu(){
 const art=isArt(s),list=art?[8,9,10,11,12,13,27,28,29,30,31,32,14]:[0,1,7,15,16,17,20,23,22,21,18,19,24,25,4,2,3,5];
 $('options').innerHTML=list.map(i=>{
  let [name,label]=gallery[i],pic=samples[i];if(bedside(i))label=gallery[i][1]+' · '+gallery[i][2];
  return `<button class="tile ${art?'gift g'+i:'lamp'}" data-design="${i}"${!art&&cardNotes[i]?' title="'+cardNotes[i]+'"':''} aria-pressed="${s.i===i}"><span class="art" style="${art?pos(pic,true):''}"></span><span>${name}</span><small>${label}</small>${!art&&cardNotes[i]?'<small class="why">'+cardNotes[i]+'</small>':''}</button>`
 }).join('')+(!art?'<button id="freeBedside" class="custom bedsideFree">'+icon('pen')+'Free bedside design</button>':'');
 showOwnPhoto();paintCards();
 press($('lamps'),!art);press($('art'),art);press($('create'),s.i===6);
 $('create').innerHTML=icon('pen')+(s.i===6?'Custom shade':'Create shade');
 $('create').hidden=art;
 $('createArt').hidden=!art;
 $('frameTab').hidden=$('standTab').hidden=false;
 $('lighting').hidden=false;
 $('lighting').parentElement.classList.toggle('artTabs',art);
 if(innerWidth<=750){
  const btn=$('options').querySelector('[aria-pressed=true]');
  if(btn)$('options').scrollLeft=btn.offsetLeft-$('options').offsetLeft-190
 }
}
// Hiding the shelf never changes the selected design or rebuilds its controls.
function toggleDesignShelf(){
 const hidden=!$('designShelf').hidden;
 $('designShelf').hidden=hidden;
 document.body.classList.toggle('designsHidden',hidden);
 $('toggleDesigns').textContent=hidden?'Show designs':'Hide designs';
 $('toggleDesigns').setAttribute('aria-expanded',String(!hidden));
 requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))
}
// Choices a visitor changed stay with them on the next shape of the same kind.
const carriedArt=['frame','bezel','depth','gap','lip','finish','mould','stand','foot','lift','spread','reach','baseFinish','power','teaStyle','teaCount','teaD','teaH','teaBase','setback','plan','low','high','colour'];
const carriedLamp=['power','holder','pedestal','baseFinish','finish','matchBase','low','high','colour'];
const settingsNotice='Some of your settings do not fit this shape. Its own settings are shown instead.';
// Returns true when the earlier choices had to be dropped because the new shape cannot use them.
function carrySettings(from,to){
 if(from===to||from.i===6||to.i===6)return false;
 const preset=studioPreset(from.i),same=isArt(from)===isArt(to),keys=(same?isArt(to)?carriedArt:carriedLamp:['colour']).filter(k=>JSON.stringify(from[k])!==JSON.stringify(preset[k])&&JSON.stringify(from[k])!==JSON.stringify(to[k]));
 if(!keys.length)return false;
 const before={};for(const k of keys){before[k]=structuredClone(to[k]);to[k]=structuredClone(from[k])}
 if(isArt(to)&&to.power<2&&to.frame===1)to.depth=Math.max(to.depth,Math.ceil(minTray(to,to.power)));
 const issue=(measured(to)&&to.i!==8)||!allowed(to.i).includes(to.power)||(to.colour&&!LumaSettings.supportsColour(to))||fitIssue(to);
 if(!issue)return false;
 Object.assign(to,before);return true
}
function select(n,mode=false,useShared=true){
 // The flat Photo art fan is retired: the folding fan in Simple DIY replaces it. Old links and saved designs open that one.
 if(n===26){globalThis.openFan?.();notify('The fan now lives in Simple DIY as a folding fan with separate blades.');return}
 if(useShared)keepCrop();else LumaPhoto.clearSession();
 const dropped=useShared&&carrySettings(s,defaults[n]);
 section=false;s=defaults[n];syncInsert(s);tab=0;lit=true;activePhoto=0;personal=null;
 if(useShared&&galleryPhotos().length)adoptGalleryPhotos();
 else{personal=selectedPictures.get(n)||null;restoreCrop();needsPhoto=s.picture===7&&!personal}
 if(isArt(s))lastArt=n;else lastLamp=n;
 menu();texture();reset();view(mode);controls();
 if(dropped)notify(settingsNotice)
}
function range(k,title,min,max,unit='',step=1){
 return `<label class="field"><span class="data">${title}<output id="out_${k}">${Number(s[k].toFixed(2))}${unit}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${s[k]}" data-param="${k}" data-unit="${unit}" aria-label="${title}"></label>`
}
const segments=(k,options)=>'<div class="segments">'+options.map(([label,v])=>`<button data-choice="${k}" data-val="${v}" aria-pressed="${s[k]===v}">${label}</button>`).join('')+'</div>';
const title=(t,resetText='')=>'<div class="row"><h2>'+t+'</h2>'+(resetText?'<button class="link" id="undo">'+resetText+'</button>':'')+'</div>';
const sizes=()=>range('w',s.i===6?'Diameter limit':s.i===14?'Width limit':'Width',80,350,' mm')+range('h','Height',80,350,' mm');
function shapeControls(){
 if(isArt(s))return artShape();
 if(s.i===6)return title(bedside(s.origin)?'Free bedside design':'Edit the profile','Reset')+
 '<button id="mount" class="choice" data-switch="2"></button><div class="row"><small>Fixed opening</small><button class="link" data-switch="2">Change lighting ↗</button></div><div id="fitAlert" hidden></div>'+
 '<div class="sub">Drag the handles to shape both sides. The live view adds the fixed rim.</div><div id="profile"></div>'+
 '<div class="row"><small id="diamHint">Bottom to top</small><button class="link" id="straight">Straighten</button></div>'+
 segments('sides',[['Round',0],['Square',4],['Hex',6],['Octagon',8]])+
 range('twist','Twist',-100,100,'°')+range('ribs','Flutes',0,16)+sizes()+
 '<div class="note" id="checkForm"></div><h3>Relief thickness</h3>'+range('low','Highlights',.8,1.5,' mm',.1)+range('high','Shadows',1.8,3.8,' mm',.1)+
 '<button class="primary wide" id="export">'+icon('cube')+'Export test STL</button><p class="sub">Monochrome shell only. The base and light holder are separate design work.</p>';
 if(bedside(s.i))return title(gallery[s.i][2],'Reset')+'<p>'+gallery[s.i][10]+'</p>'+powerRow(s.power,true)+'<div id="fitAlert" hidden></div><hr><h3>Dimensions</h3>'+sizes()+
 ([17,19].includes(s.i)?range('ribs','Flutes',0,16)+range('twist','Twist',-100,100,'°'):s.i===18?range('ribs','Pleats',6,20)+range('twist','Twist',-100,100,'°'):s.i===25?range('sides','Facets',4,12):'')+
 '<h3 class="spaced">Relief thickness</h3>'+range('low','Highlights',.8,1.5,' mm',.1)+range('high','Shadows',1.8,3.8,' mm',.1)+
 '<button class="custom wide spaced" data-switch="1">'+icon('photo')+'Choose picture</button><button id="remix" class="custom wide spaced">'+icon('pen')+'Edit as a free bedside design</button><button id="export" class="primary wide spaced">'+icon('cube')+'Export shade test STL</button><p class="sub">Shade and stand are separate test prints. The light holder, retention, stability and heat must be checked before use.</p>';
 let options=[range('sides','Facets',4,12),range('twist','Twist',-100,100,'°'),'','',range('ribs','Petals',5,14),'','',range('ribs','Flutes',4,16)][s.i];
 return title(gallery[s.i][2],'Reset')+'<p>'+gallery[s.i][10]+'</p>'+powerRow(s.power,true)+'<div id="fitAlert" hidden></div><hr><h3>Dimensions</h3>'+sizes()+options+
 '<button id="remix" class="custom wide">'+icon('pen')+'Edit as a custom shade</button><p class="sub">Start from this silhouette and shape a new open-ended shell.</p>'
}
function lowResNote(){
 const set=galleryPhotos();if(s.picture!==7||!set.length)return '';
 const area=photoArea(),width=(panel(s)?s.w:LumaPhoto.wrapWidth(s))/(panel(s)||set.length>1?1:s.repeats);
 return LumaPhoto.softNote(set.map(q=>q.img),s.photos||[],width*area.w,s.h*area.h,s.photoLayout)
}
function pictureControls(){
 return title('Picture','Reset this photo')+'<p>View your photo as a backlit relief.</p>'+
 '<button class="primary wide" id="addPhoto" style="margin-top:14px">'+icon('upload')+(needsPhoto?'Restore original photo':personal?'Add photos':'Choose a photo')+'</button>'+
 (needsPhoto?'<div class="note warn">Reopen the original image to restore this crop.</div>':'')+
 '<div class="sub">JPG, PNG or WebP · Stays on this device</div>'+
 (galleryPhotos().length?'':'<div class="samples"><button class="sample panorama" title="Alpine lake panorama" data-pic="6" aria-pressed="'+(s.picture===6)+'"><span>Alpine lake · Panorama</span></button>'+['Peony','Crane','Lemon courtyard','Hummingbird','Owlets','Horse'].map((l,n)=>`<button class="sample" title="${l}" aria-label="${l}" data-pic="${n}" style="${pos(n,true)}" aria-pressed="${s.picture===n}"></button>`).join('')+'</div>')+
 photoSelector()+'<h3>Photo crop</h3><canvas id="crop" aria-label="Adjust photo crop"></canvas><p class="sub">Drag to move the photo. Scroll to zoom in or out.</p><div class="segments" style="flex-wrap:wrap"><button style="min-width:0;white-space:normal" id="fitPhoto">Fit whole photo</button><button style="min-width:0;white-space:normal" id="fillPhoto">Fill shape</button><button style="min-width:0;white-space:normal" id="rotatePhoto">Rotate photo</button></div>'+range('zoom','Zoom',.05,5,'×',.05)+range('offset','Horizontal',-100,100,'%')+range('vertical','Vertical',-100,100,'%')+
 (galleryPhotos().length||isArt(s)||s.i===2||s.i===5||s.i===3?'':range('repeats','Images around shade',1,6))+
 '<div id="lowRes">'+lowResNote()+'</div>'+
 '<h3 class="spaced">Image tones</h3>'+range('tone','Brightness',-.5,.5,'',.05)+range('contrast','Contrast',.5,1.7,'×',.05)+range('gamma','Gamma',.4,2.6,'',.05)+
 '<div class="segments"><button id="invertPhoto" aria-pressed="'+!!s.invert+'" style="flex:1 1 100%">Invert tones</button></div>'+pictureType()+
 '<p class="sub">The glow approximates light transmission. Always inspect the sliced picture before printing.</p>'
}

function pictureType(){
 const available=LumaSettings.supportsColour(s),warning=s.colour&&!LumaSettings.flatColour(s)?'<p class="note warn">'+LumaPhoto.warning+'</p>':'';
 const selection='<h3 class="spaced">Choose picture type</h3><div class="segments"><button data-choice="colour" data-val="false" aria-pressed="'+!s.colour+'">Monochrome</button><button data-choice="colour" data-val="true" aria-pressed="'+!!s.colour+'" '+(available?'':'disabled title="Colour needs a flat print"')+'>Full colour</button></div>';
 if(!available)return selection+'<p class="note">Colour needs a flat print. Choose a flat Photo art shape or Portal. Curved shades and Bend stay monochrome.</p>';
 return selection+warning+(s.colour?LumaSettings.colourControls(s,{
  heading:t=>title(t)+'<button class="link" data-reset-colour>Reset</button>',segments,range:(k,t)=>{const [min,max,step]=LumaSettings.colourBounds[k];return range(k,t,min,max,'',step)},
  checkbox:(k,t)=>'<label class="match"><input type="checkbox" data-colour-check="'+k+'" '+(s[k]?'checked':'')+'> '+t+'</label>',
  note:t=>'<p class="note">'+t+'</p>',spacing:'<label class="field">Image spacing<select data-colour-select="pitch" aria-label="Image spacing">'+[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42].map(v=>'<option value="'+v+'" '+(s.pitch===v?'selected':'')+'>'+v.toFixed(2)+' mm</option>').join('')+'</select></label>'
 })+'<h3>Relief thickness</h3>'+range('low','Highlights',1,1.5,' mm',.1)+range('high','Shadows',1.8,3.8,' mm',.1)+'<button class="primary wide spaced" data-colour-export>'+(LumaSettings.slicer==='stl'?'Colour picture set (ZIP)':'CMY + white picture 3MF')+'</button>':range('pitch','Image spacing',.06,.42,' mm',.02)+'<p class="sub">Finer spacing makes larger files. The STL grid is limited to 6 million samples. Larger jobs require a spacing change before export.</p>');
}
// What the main download holds for this design, in the same words as in Simple DIY.
function galleryFiles(){
 const kinds=projectKinds(),stl=LumaSettings.slicer==='stl';
 if(!kinds.length)return LumaSettings.fileList([['Picture','Preview only']],'This design has no printable file yet. The complete download keeps your settings and photos.');
 const detail={picture:s.colour?'Full colour':'Monochrome',frame:materials[s.finish][0],stand:isArt(s)?baseLabel(s):lampBases[s.pedestal][0]};
 const list=kinds.map(k=>[{picture:'Picture',frame:'Frame',stand:'Stand'}[k],detail[k]]);
 if(fixingType(s)==='panel')list.push(['Snap bezel','Four hooks'],['Housing','M3 inserts'],['LED back','REVO · four M3 screws']);
 if(fixingType(s)==='collar')list.push(['LED seat','REVO'],['Split collar','Two halves · four M3 screws']);
 return LumaSettings.fileList(list,stl?'One STL per part':'One ready 3MF project, one plate per part')
}
// Download everything: the print files for the chosen slicer, the design file with every setting and photo, and the photos.
let capture=null;
async function downloadEverything(button){
 if(projectBusy||colourBusy||capture)return;
 if(needsPhoto||!image){notify('First restore the original photo or select a sample.');return}
 if(fitIssue(s)){notify(fitIssue(s));return}
 const name=gallery[s.i][0],kinds=projectKinds();
 try{
  if(s.colour&&LumaSettings.supportsColour(s)){capture=data=>data.file.arrayBuffer().then(buf=>packEverything([{name:'Print files/'+data.name,data:buf}],button));await prepareColour(button,true);if(!colourBusy)capture=null;return}
  if(!kinds.length){packEverything([],button);return}
  const parts=await projectParts(true);
  if(LumaSettings.slicer==='stl'){packEverything(parts.map(q=>({name:'Print files/Luma_'+name+'_'+q.name+'.stl',data:q.data})),button);return}
  capture=data=>data.file.arrayBuffer().then(buf=>packEverything([{name:'Print files/'+data.name,data:buf}],button));
  saveProject(name,parts,button);if(!projectBusy)capture=null
 }catch(error){capture=null;notify(error.message)}
}
function packEverything(files,button){
 const name=gallery[s.i][0],photos=galleryPhotos().map(q=>q.src),design=new TextEncoder().encode(galleryJSON(true)).buffer;
 if(joinNotes())files.push({name:'Assembly.txt',data:new TextEncoder().encode(joinNotes()).buffer});
 files.push({name:'Design/Luma_'+name+'_Design.json',data:design});
 const url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})),worker=new Worker(url);
 projectBusy=true;LumaBusy.show('Packing everything…');
 const finish=()=>{projectBusy=false;worker.terminate();URL.revokeObjectURL(url);LumaBusy.hide()};
 worker.onerror=()=>{finish();notify('Unable to prepare the complete download. Review the design and try again.')};
 worker.onmessage=({data})=>{
  if(data.status){LumaBusy.show(data.status,data.progress);return}
  finish();if(data.error){notify(data.error);return}
  const a=document.createElement('a');a.href=URL.createObjectURL(data.file);a.download=data.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  notify('Complete download saved: print files, design file and photos.')
 };
 worker.postMessage({kind:'bundle',p:{files,photos,title:name,readme:LumaSettings.everythingNotes(name+' · '+(isArt(s)?'Photo art':'Lamps'),files.length>1,photos.length)},lang:globalThis.I18n?.lang,slicer:LumaSettings.slicer},files.map(f=>f.data))
}
let printAssembly=false;
function printControls(){
 const sections='<div class="printSections" role="group" aria-label="Print sections"><button data-print-section="files" aria-pressed="'+!printAssembly+'">Print files</button><button data-print-section="assembly" aria-pressed="'+printAssembly+'">Assembly</button></div>';
 if(printAssembly)return sections+title('Assembly notes')+(jointControls()||'<p>'+joinNotes()+'</p>')+'<p>Print the picture, frame and stand separately. Test fit and stability before installing the light.</p><p class="note">For LED-lit Photo art, use the matching M3 screw frame and LED back plate. Keep the rear open for daylight and LED tea lights.</p><button class="custom wide spaced" data-switch="3">Frame settings</button><button class="custom wide spaced" data-switch="4">Stand settings</button><button class="custom wide spaced" data-switch="2">Lighting settings</button>';
 const sample=s.picture!==7,warning=fitIssue(s);
 const ready=LumaSettings.checklist([[!sample&&!needsPhoto,sample?'A sample picture is in use. Add your own photo under Picture.':needsPhoto?'Reopen your original photo under Picture.':'Your photo is in place.'],[!warning,warning?'A fit warning is open. Review it before printing.':'No fit warnings.'],[true,'Size '+s.w+' × '+s.h+' mm']]);
 const included=LumaSettings.slicer==='stl'?[]:projectKinds();
 return sections+(s.colour&&!LumaSettings.flatColour(s)?'<p class="note warn">'+LumaPhoto.warning+'</p>':'')+LumaSettings.exportCentre('parts')+title('Print files')+ready+lowResNote()+printQuality()+galleryFiles()+(included.length?'<button class="primary wide spaced" data-project-export>'+icon('download')+(LumaSettings.slicer==='orca'?'Complete 3MF project for OrcaSlicer':'Complete 3MF project for Bambu Studio')+'</button><p class="sub" id="projectParts">'+(fixingType(s)?'Includes the matching mounting parts on separate plates.':projectNotes[included.join('+')])+'</p><p class="sub">The picture is set to fine layers and 100% infill.</p>'+''+'':'')+LumaSettings.everything()+(s.colour&&LumaSettings.supportsColour(s)?'<button class="primary wide spaced" data-colour-export>'+(LumaSettings.slicer==='stl'?'Colour picture set (ZIP)':'CMY + white picture 3MF')+'</button><p class="note">'+(LumaSettings.flatColour(s)?'Print flat. ':'Print the curved surface in its supplied orientation. ')+'White, cyan, magenta and yellow use four filament slots. Open the 3MF as a project and keep all parts together. Check sliced layers and purge tower space at 100% scale. STL retains only the monochrome relief.</p>':'')+
 '<button class="'+(s.colour||included.length?'custom':'primary')+' wide spaced" id="export">'+icon('cube')+'Picture test STL</button>'+
 '<button class="custom wide spaced" data-switch="3">Frame files and settings</button><button class="custom wide spaced" data-switch="4">Stand files and settings</button><button class="custom wide spaced" data-switch="2">Lighting fit tests</button><p class="sub">Test with the actual filament and light. Physical fit, electrical and thermal safety require hands-on checks.</p>';
}
function modelFrameControls(){
 if(isArt(s))return frameControls();
 return title('Lamp connection')+(jointControls()||'<p class="note">'+joinNotes()+'</p>')+
 '<button class="custom wide spaced" data-switch="5">Print files</button>'
}
function modelStandControls(){return isArt(s)?standControls():deskLamp(s)?title('Stand')+'<div class="baseList">'+segments('pedestal',[8,7,0,1,2,3,4,5,6].map(i=>[lampBases[i][0],i]))+'</div>'+(deskStand(s)?'<h3 class="spaced">Trim colour</h3>'+palette('finish')+colourLink()+treeControls(true)+'<p class="sub">A 7.2 mm channel carries the lead from the bottom to the rear. Check balance and light attachment separately.</p><button id="lampBase" class="primary wide spaced">Stand fit test · STL ↓</button>':'<p class="note">No stand: the shade rests on its own rim. Give the light and its lead their own safe support, and check that the shade stands firmly.</p>'):title('Stand')+'<p class="note">A separate stand is not available for this hanging or wall-mounted design.</p>'}

function controls(resetScroll=true){
 let panel=$('controls'),top=panel.scrollTop;
 for(let b of document.querySelectorAll('[data-tab]'))press(b,+b.dataset.tab===tab);
 panel.innerHTML=[shapeControls,pictureControls,lightControls,modelFrameControls,modelStandControls,printControls][tab]()+
  LumaSettings.stepNav(Array.from(document.querySelectorAll('.tabrow [data-tab]')).filter(b=>!b.hidden).map(b=>[+b.dataset.tab,b.textContent.trim()]),tab);
 if(s.power===4){
   const advice='<div id="lightAdvice" role="status"></div>';
   const anchor=panel.querySelector('.teaNotice')||panel.querySelector('h2')?.closest('.row');
   if(anchor)anchor.insertAdjacentHTML('afterend',advice);else panel.insertAdjacentHTML('afterbegin',advice)
  }
 if(!panel.querySelector('#fitAlert'))panel.insertAdjacentHTML('afterbegin','<div id="guard" class="note warn" hidden></div>');
 if($('drawCurve'))initCurve();
 if($('planEditor'))initTea();
 if($('profile'))initProfile();
 if(wantsProject())for(const b of panel.querySelectorAll('button'))for(const n of b.childNodes)if(n.nodeType===3&&n.data.includes('STL'))n.data=n.data.replaceAll('STL','3MF');
 dimensionsUI();texture();panel.scrollTop=resetScroll?0:top;
}

function initProfile(){
 const root=$('profile');
 root.innerHTML=`<svg viewBox="0 0 280 184" aria-label="Profile editor"><path id="envelope" fill="#41867327" stroke="#1b6658" stroke-width="2"/><path d="M140 10v164" stroke="#91aaa1" stroke-dasharray="4 4"/>${s.r.map((v,i)=>`<circle role="slider" tabindex="0" aria-label="Width from base, point ${i+1}" aria-valuemin="22" aria-valuemax="100" data-point="${i}" cy="${170-26*i}" r="6.3" stroke="#146250" stroke-width="2.6" fill="white"/>`).join('')}</svg>`;
 const svg=root.firstElementChild;
 function drawProfile(){
  let a=[],b=[];
  for(let i=0;i<=90;i++){
   let f=profile(s,i/90)*120;a.push([140+f,170-156*i/90]);b.unshift([140-f,170-156*i/90])
  }
  $('envelope').setAttribute('d','M'+a.concat(b).join('L')+'Z');
  svg.querySelectorAll('circle').forEach((el,i)=>{el.setAttribute('cx',140+s.r[i]*120);el.setAttribute('aria-valuenow',Math.round(s.r[i]*100))})
 }
 let handle=-1;
 const toXY=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 function move(i,x){
  s.r[i]=clamp(Math.round(x*100)/100,.22,1);
  $('diamHint').textContent='Point '+(i+1)+' · '+Math.round(s.r[i]*s.w)+' mm';
  drawProfile();dimensionsUI();toggleLive()
 }
 svg.onpointerdown=e=>{
  let p=toXY(e);handle=clamp(Math.round((170-p.y)/26),0,6);svg.setPointerCapture(e.pointerId);
  move(handle,Math.abs(p.x-140)/120)
 };
 svg.onpointermove=e=>{if(handle>=0)move(handle,Math.abs(toXY(e).x-140)/120)};
 svg.onpointerup=svg.onlostpointercapture=svg.onpointercancel=()=>{handle=-1;draw()};
 svg.onkeydown=e=>{
  let i=+e.target.dataset.point;
  if(!Number.isFinite(i)||!e.key.startsWith('Arrow'))return;
  move(i,s.r[i]+(['ArrowRight','ArrowUp'].includes(e.key)?.02:-.02));e.preventDefault()
 };drawProfile()
}
function galleryJSON(includePhotos=false){
 keepCrop();return JSON.stringify({lumaGallery:8,shape:s,photoActive:activePhoto,hardware:hardware(s),fitWarning:fitIssue(s)||undefined,...(includePhotos?{photoFiles:galleryPhotos().map(q=>q.src)}:{})},null,2)
}
// With Bambu Studio or OrcaSlicer chosen, every part download is a ready 3MF project instead of an STL.
const wantsProject=()=>LumaSettings.slicer!=='stl';
const fileWord=text=>wantsProject()?text.replaceAll('STL','3MF'):text;
const slicerName=()=>LumaSettings.slicer==='orca'?'OrcaSlicer':'Bambu Studio';
let projectBusy=false;
function saveProject(file,parts,button){
 if(projectBusy)return;projectBusy=true;
 const title=gallery[s.i][0],url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})),worker=new Worker(url),original=button?.innerHTML;
 if(button){button.disabled=true;LumaBusy.button(button,true)}LumaBusy.show('Preparing 3MF project…');
 const finish=()=>{projectBusy=false;worker.terminate();URL.revokeObjectURL(url);LumaBusy.hide();if(button){button.disabled=false;button.innerHTML=original;LumaBusy.button(button,false)}};
 worker.onerror=()=>{capture=null;finish();notify('Unable to prepare the 3MF project. Review the design and try again.')};
 worker.onmessage=({data})=>{
  if(data.status){LumaBusy.show(data.status,data.progress);return}
  finish();if(data.error){capture=null;notify(data.error);return}
  if(capture){const take=capture;capture=null;take(data);return}
  saveFile(data.name,data.file,'model/3mf');notify('3MF project saved. Open it in '+slicerName()+' with File → Open Project.')
 };
 worker.postMessage({kind:'galleryProject',p:{name:title,file,parts},lang:globalThis.I18n?.lang,slicer:LumaSettings.slicer},parts.flatMap(q=>q.indexed?[q.data.v.buffer,q.data.t.buffer]:[q.data]));
}
// Every printable part of the current design, for one complete project.
function projectKinds(){
 const kinds=[];
 kinds.push('picture');
 if(isArt(s)&&s.frame&&s.power>=2&&!measured(s))kinds.push('frame');
 if((isArt(s)&&s.stand)||deskStand(s))kinds.push('stand');
 return kinds
}
async function completeProject(button){
 if(needsPhoto||!image){notify('First restore the original photo or select a sample.');return}
 if(fitIssue(s)){notify(fitIssue(s));return}
 if(s.colour){prepareColour(button,true);return}
 try{
  const parts=await projectParts(true);
  saveProject(gallery[s.i][0],parts,button)
 }catch(error){notify(error.message)}
}
const projectNotes={picture:'One plate: the picture.','picture+frame':'Two plates: picture and frame.','picture+stand':'Two plates: picture and stand.','picture+frame+stand':'Three plates: picture, frame and stand.',stand:'One plate: the stand.','frame+stand':'Two plates: frame and stand.',frame:'One plate: the frame.'};
function saveFile(filename,data,type,zone='part'){
 if(type==='model/stl'&&wantsProject()){const base=filename.replace(/^Luma_/,'').replace(/\.stl$/,'');saveProject(base,[{name:base.replaceAll('_',' '),zone,data}]);return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=filename;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function handleTab(i){
 tab=i;if((isArt(s)&&tab!==2)||tab===1)section=false;controls();if(tab===1||tab===2||isArt(s))view(true);
 if(matchMedia('(max-width:750px)').matches)document.querySelector('.display').scrollIntoView({block:'start'})
}
function setMode(mode){
 if(mode<2){document.body.classList.toggle('expanded',!!mode);$('full').innerHTML=icon(mode?'x':'expand');$('full').setAttribute('aria-label',mode?'Collapse design':'Expand design');fit()}
}
function saveShape(){
 saveFile('Luma_'+gallery[s.i][0]+'_Design.json',galleryJSON(true),'application/json');
 notify(galleryPhotos().length?'Saved design with all photos.':'Saved design settings without the image.')
}
function choosePicture(n,restore=false){
 if(!restore){s.zoom=1;s.offset=s.vertical=0;s.contrast=1}
 section=false;s.picture=n;activePhoto=n===7?activePhoto:0;if(n===6&&s.i!==3)s.repeats=1;needsPhoto=false;texture();controls(false);view(true)
}
$('controls').addEventListener('input',e=>{
 let t=e.target,k=t.dataset.param;
 if(t.id==='matchBase'){
  s.matchBase=+t.checked;if(s.matchBase)s.baseFinish=s.finish;controls(false);view(true);return
 }
 if(t.dataset.size){
  if(!t.validity.valid||!t.value){t.classList.add('bad');$('fitAlert').hidden=false;$('fitAlert').textContent='Enter '+t.min+'–'+t.max+' mm.';if($('export'))$('export').disabled=true;return}
  t.classList.remove('bad');s[t.dataset.size]=+t.value;syncInsert(s);texture();dimensionsUI();toggleLive();return
 }
 if(t.dataset.colourSelect){s[t.dataset.colourSelect]=+t.value;view(true);return}
 if(t.dataset.colourCheck){s[t.dataset.colourCheck]=t.checked;view(true);return}
 if(!k)return;
 s[k]=+t.value;if(s.colour&&k==='low')s.high=Math.max(s.high,s.low+.4);if(s.colour&&k==='high')s.high=Math.max(s.high,s.low+.4);if((k==="tape"||k==="tapeH")&&isArt(s)&&s.power===0&&!measured(s))s.depth=Math.max(s.depth,Math.ceil(minTray(s)));$('out_'+k).textContent=t.value+t.dataset.unit;
 if(k==='brightness'){section=false;lit=true;view(true,true);return}
 if(cropKeys.includes(k)){if(s.photos?.[activePhoto])s.photos[activePhoto].auto=false;keepCrop()}if(['w','h',...cropKeys,'repeats'].includes(k)){texture();if($('lowRes'))$('lowRes').innerHTML=lowResNote()}
 dimensionsUI();toggleLive();
});
$('controls').addEventListener('focusout',e=>{
 const el=e.target;if(el.dataset.size&&el.classList.contains('bad')){
  el.value=s[el.dataset.size];el.classList.remove('bad');dimensionsUI();notify('Restored the last valid measurement.')
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.artStrip&&panel(s)&&s.power===0){
  Object.assign(s,Wind.stripPreset(s,d.artStrip));
  if(isArt(s))s.depth=Math.max(s.depth,Math.ceil(minTray(s)));
  section=true;cam.inspection=null;controls(false);view(true);return
 }
 if(d.joint){inspectJoints(d.joint);return}
 if(b.id==='jointView'){inspectJoints(cam.inspection==='rear'?'close':'rear');return}
 if(b.id==='jointOpen'){inspectJoints(cam.inspection==='open'?'close':'open');return}
 if(b.id==='live'||b.id==='sectionBtn'){if(cam.inspection)reset();cam.inspection=null}
 if(d.photoLayout!==undefined){s.photoLayout=+d.photoLayout;photoSession.layout=s.photoLayout;photoSession.layoutAuto=false;controls(false);texture();view(true);return}
 if(d.photoAction){photoAction(d.photoAction);return}
 if(d.photoIndex!==undefined){keepCrop();activePhoto=+d.photoIndex;photoSession.active=activePhoto;personal=galleryPhotos()[activePhoto].img;selectedPictures.set(s.i,personal);restoreCrop();controls(false);texture();view(true);return}
 if(b.id==='fitPhoto'||b.id==='fillPhoto'){const src=personal||sheet;const q=LumaPhoto.slots(galleryPhotos().length||1,s.photoLayout)[activePhoto]||LumaPhoto.slots(1)[0];if(s.photos?.[activePhoto])s.photos[activePhoto].auto=false;s.zoom=b.id==='fillPhoto'?1:LumaPhoto.fit(src,(panel(s)?s.w:LumaPhoto.wrapWidth(s))*q.w*photoArea().w,s.h*q.h*photoArea().h,s.rotation||0);s.offset=s.vertical=0;keepCrop();controls(false);texture();view(true);return}
 if(b.id==='invertPhoto'){if(s.photos?.[activePhoto])s.photos[activePhoto].auto=s.photos[activePhoto].auto;s.invert=!s.invert;keepCrop();controls(false);texture();view(true);return}
 if(b.id==='rotatePhoto'){if(s.photos?.[activePhoto])s.photos[activePhoto].auto=false;s.rotation=((s.rotation||0)+90)%360;keepCrop();controls(false);texture();view(true);return}
 if(d.resetColour!==undefined){Object.assign(s,LumaSettings.colourDefaults);controls(false);view(true);return}
 if(d.colourExport!==undefined){prepareColour(b);return}
 if(d.projectExport!==undefined){completeProject(b);return}
 if(d.everything!==undefined){downloadEverything(b);return}
 if(d.printSection){printAssembly=d.printSection==='assembly';controls();return}
 if(d.slicer){LumaSettings.setSlicer(d.slicer);controls(false);return}
 if(d.choice==='colour'&&d.val==='true'&&!LumaSettings.supportsColour(s))return;
 if(b.id==='toggleDesigns'){toggleDesignShelf();return}
 if(b.id==='rearKit'){downloadRear(b);return}
 if(isArt(s)&&furnitureAction(b))return;
 if(b.id==='lampBase'&&deskStand(s)){
  if(fitIssue(s)){notify('Check the light fit first.');return}
  saveStand('Luma_'+gallery[s.i][0]+'_'+lampBase(s).name+'_Stand_Test.stl');if(!wantsProject())notify('Stand only. Check fit and mounting before use.');return
 }
 if(b.id==='plateTest'||b.id==='coupon'){downloadRear(b,'mountSample');return}
 if(d.parts!==undefined){$('partLinks').innerHTML=[0,1,2,3,4].map(buy).join('')+'<h3>Size reference</h3>'+ringSource;$('partsDialog').showModal();return}
 if(d.design!==undefined){const i=+d.design;select(i,JSON.stringify(defaults[i])!==JSON.stringify(start(i)));return}
 if(d.tab!==undefined||d.switch!==undefined){handleTab(+(d.tab??d.switch));return}
 if(d.glow!==undefined){const v=+d.glow;compare=false;if(v===2)lit=false;else{s.glow=v;lit=true}controls(false);view(true);return}
 if(d.choice){
  if(d.choice==='teaCount'&&+d.val>teaSizing(s).maxCount)return;
  if(d.choice==='power'){
   if(choiceIssue(s,+d.val))return;
   const next=withLight(s,+d.val);
   if(+d.val===0&&!panel(next)&&next.mounts>1)next.mounts=1;
   if(isArt(s)&&+d.val<2&&(next.frame!==s.frame||next.depth!==s.depth))notify('Custom frame set to '+next.depth+' mm behind the insert.');
   if(s.power===4&&+d.val!==4)reset();
   Object.assign(s,next);lit=true;
   if(s.power===4&&!section){cam.yaw=-.48;cam.tilt=.25}
  }
  if(d.choice==='finish'&&s.matchBase)s.baseFinish=+d.val;
  if(d.choice==='routing')section=true;
  if(d.choice==='stand'&&s.stand===7&&+d.val===1)Object.assign(s,{foot:[1,.94,.66,.48,.51,.75,.81],lift:27,spread:62,reach:66});
  s[d.choice]=d.choice==='colour'?d.val==='true':+d.val;if(d.choice==='colour'&&s.colour){s.low=Math.max(1,s.low);s.high=Math.max(s.high,s.low+.4)}controls(d.choice==='power');view(true);return
 }
 if(d.pic!==undefined){choosePicture(+d.pic);return}
 switch(b.id){
  case 'lamps':select(lastLamp,true);break;
  case 'art':select(lastArt,true);break;
  case 'createArt':handleTab(1);break;
  case 'fullPower':section=false;s.brightness=100;lit=true;controls(false);view(true);break;
  case 'create':{
   if(s.i!==6&&!isArt(s))for(const k of ['turnCount','power','holder','tape','tapeH','cut','bend','length','brightness','mounts','clipStep','clipLift','grip','treeRise','treeLean','treeStem','bough'])if(!panel(s)||!['tape','tapeH'].includes(k))defaults[6][k]=s[k];
   if(defaults[6].mounts>1)defaults[6].mounts=1;select(6,true);break
  }
  case 'freeBedside':{
   const fresh=customShade(bedside(s.i)||s.i===6&&bedside(s.origin)?s:start(15));
   if((bedside(s.i)||s.i===6&&bedside(s.origin))&&personal)selectedPictures.set(6,personal);else selectedPictures.delete(6);
   defaults[6]=fresh;select(6,true);break
  }
  case 'remix':{
   const fresh=customShade(s);
   if(personal){selectedPictures.set(6,personal);fresh.photos=structuredClone(s.photos||[]);fresh.photoLayout=s.photoLayout}else selectedPictures.delete(6);defaults[6]=fresh;select(6,true);break
  }
  case 'straight':s.r.fill(1);controls(false);view(true);break;
  case 'undo':{
   // Picture tab: put only the selected photo back to its automatic fit and plain tones. The other photos keep their edits.
   if(tab===1){Object.assign(s,cropStart);if(s.photos?.[activePhoto])s.photos[activePhoto].auto=true;keepCrop();if(photoSession.edits[activePhoto])photoSession.edits[activePhoto].auto=true;texture();controls(false);texture();view(true);notify(galleryPhotos().length>1?'Photo '+(activePhoto+1)+' reset. Your other photos are unchanged.':'Photo edits reset.')}
   else {let n=s.i,init=studioPreset(n);
    for(const k of ['w','h','twist','sides','ribs','r','low','high','arc'])s[k]=init[k];controls();reset();view(live)}
   break
  }
  case 'sectionBtn':section=!section;view(true);break;
  case 'live':section=false;view(true);break;
  case 'bulb':lit=!lit;compare=false;if(tab===2)controls(false);view(true);break;
  case 'compareLight':compare=!compare;if(compare)lit=true;controls(false);view(true);break;
  case 'resetCam':reset();break;
  case 'full':setMode(document.body.classList.contains('expanded')?0:1);break;
  case 'addPhoto':$('picture').click();break;
  case 'info':$('guide').showModal();break;
  case 'close':$('guide').close();break;
  case 'save':saveShape();break;
  case 'open':$('project').click();break;
  case 'export':{
   delete $('build').dataset.part;
   const art=panel(s),a=art?{span:s.i===14?Math.round(s.w*Math.max(...s.r)*10)/10:s.w}:analyse(s),{triangles,cols,rows}=dimensions(s),issue=fitIssue(s);
   $('fileTitle').textContent=art?gallery[s.i][0]+' · test print':'Custom shade test';
   $('fileInfo').textContent=a.span+' mm across × '+s.h+' mm high · '+s.low+'–'+s.high+' mm relief · '+cols+' × '+rows+' samples · '+(triangles*.00005).toFixed(1)+' MB';
   $('fileNotes').textContent=art?'Monochrome relief only. Check the orientation, bed size and supports in the slicer.':'Open shell only · Ø'+hardware(s).opening+' mm '+(s.power===2?'top':'base')+' opening · 4 mm rim. No holder or hardware. '+(s.power===2?safetyNote:'For unpowered fit checks only.');
   const warn=!art&&(a.slope>45||a.neck<15);
   const report=needsPhoto?'First restore the original photo or select a sample.':issue||(!image?'Please wait for the image to load.':warn?'Steep or narrow profile. Inspect supports and wall thickness.':'Preview resolution. Fine photo details may be lost.');
   $('report').innerHTML='<p class="'+(issue||needsPhoto||warn?'warn':'')+'">'+report+'</p>';
   $('build').disabled=!image||needsPhoto||!!issue;$('exportDialog').showModal();break
  }
  case 'cancel':$('exportDialog').close();break;
  case 'build':{
   if(working||needsPhoto||fitIssue(s))break;working=true;b.disabled=true;b.textContent=fileWord('Preparing STL…');LumaBusy.button(b,true);LumaBusy.show(fileWord('Preparing STL…'));
   setTimeout(()=>{
    try{
     saveFile('Luma_'+gallery[s.i][0]+'_'+(isArt(s)?'Insert':s.power===2?'Pendant_42mm':s.power===1?'USB':'USB_Strip')+'_Test.stl',testSTL(s,printPhoto()),'model/stl','picture');$('exportDialog').close();if(!wantsProject())notify('Check the test STL in your slicer.')
    }catch(error){$('report').textContent=error.message}
    finally{working=false;b.disabled=false;LumaBusy.button(b,false);LumaBusy.hide();b.innerHTML=icon('download')+fileWord('Download test STL')}
   },45);break
  }
 }
});
function photoSelector(){return LumaPhoto.layoutControls(galleryPhotos().length,s.photoLayout,activePhoto,'segments')}
// Forget every uploaded photo and put the sample pictures back on all designs.
function forgetPhotos(){
 LumaPhoto.clearSession();selectedPictures.clear();activePhoto=0;personal=null;needsPhoto=false;
 for(const q of defaults)if(q.picture===7){const fresh=start(q.i);Object.assign(q,{picture:fresh.picture,repeats:fresh.repeats,...cropStart,photos:[],photoLayout:0})}
}
function photoAction(action){
 const set=galleryPhotos();if(!set.length)return;
 if(action==='clear'){forgetPhotos();menu();controls(false);texture();view(true);notify('Photos cleared. Add new photos to start again.');return}
 keepCrop();
 if(action==='remove'){set.splice(activePhoto,1);photoSession.edits.splice(activePhoto,1);activePhoto=Math.min(activePhoto,set.length-1)}
 else{const next=activePhoto+(action==='earlier'?-1:1);if(next<0||next>=set.length)return;[set[next],set[activePhoto]]=[set[activePhoto],set[next]];[photoSession.edits[next],photoSession.edits[activePhoto]]=[photoSession.edits[activePhoto],photoSession.edits[next]];activePhoto=next}
 photoSession.active=activePhoto;
 if(!set.length){LumaPhoto.clearSession();activePhoto=0;personal=null;selectedPictures.delete(s.i);s.photos=[];s.picture=6;s.repeats=1}
 else{s.photos=photoSession.edits.map(LumaPhoto.toGallery);personal=set[activePhoto].img;selectedPictures.set(s.i,personal);restoreCrop()}
 controls(false);texture();view(true);
}
$('picture').onchange=e=>{const files=Array.from(e.target.files);e.target.value='';if(files.length)loadPictures(files)};
async function loadPictures(files,restoreIndex=null){
 const existing=needsPhoto?[]:galleryPhotos(),existingCount=existing.length;try{LumaPhoto.checkCount(existingCount+files.length)}catch(e){notify(e.message);return}
 keepCrop();
 LumaBusy.stage('Reading your photo…');
 try{
  const set=[];
  for(const f of files){
   if(!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error('Use JPG, PNG or WebP.');
   const img=new Image(),url=URL.createObjectURL(f);try{img.src=url;await img.decode();if(img.width<10||img.height<10)throw Error('Could not read the image. Choose a larger JPG, PNG or WebP.')}finally{URL.revokeObjectURL(url)}
   const src=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(f)});set.push({img,file:f,src});
  }
  const restore=needsPhoto,all=[...existing,...set],saved=restore&&s.photos?.length?s.photos.map(LumaPhoto.fromGallery):photoSession.edits.slice(0,existing.length);
  photoSession.photos.splice(0,photoSession.photos.length,...all);activePhoto=restore&&Number.isInteger(restoreIndex)?Math.max(0,Math.min(restoreIndex,all.length-1)):existingCount;photoSession.active=activePhoto;personal=all[activePhoto].img;selectedPictures.set(s.i,personal);
  const fresh=()=>LumaPhoto.fromGallery({auto:true});
  photoSession.edits=restore&&saved.length===all.length?saved:[...saved.slice(0,existingCount),...set.map(fresh)];
  s.photos=photoSession.edits.map(LumaPhoto.toGallery);s.photoLayout=photoSession.layout;restoreCrop();s.repeats=1;choosePicture(7,true);texture();view(true);showOwnPhoto();paintCards();for(const q of all)globalThis.LumaDraft?.photo(q.file,q.img);
 }catch(error){notify(error.message)}finally{LumaBusy.stage('')}
}
async function loadPicture(f){return loadPictures([f])}
$('project').onchange=async e=>{
 const files=Array.from(e.target.files);e.target.value='';
 const designs=files.filter(f=>/\.json$/i.test(f.name)||f.type==='application/json');
 if(designs.length!==1||files.length>5){notify('Choose one Luma design JSON and optionally its original photo.');return}
 const f=designs[0],photos=files.filter(v=>v!==f),photo=photos[0];
 try{
  const file=JSON.parse(await f.text()),a=file.shape;
  if(photos.length&&file.originalSlots){
    const slots=file.originalSlots;
    if(!Array.isArray(slots)||slots.length!==photos.length||!slots.every(n=>photos.some(q=>q.name===n)))throw Error('Choose all original photos with the design JSON.');
    photos.sort((a,b)=>slots.indexOf(a.name)-slots.indexOf(b.name))
  }
  if(file.luma===1&&file.settings){openDIY(f,photo?photos:undefined);return}
  if(f.size>100000)throw Error();
  if(![1,2,3,4,5,6,7,8].includes(file.lumaGallery)||!Number.isInteger(a.i)||a.i<0||a.i>=(file.lumaGallery===1?7:gallery.length))throw Error();
  if(a.i===26){select(26);return}
  const v=start(a.i),legacy=file.lumaGallery===1;
  if(file.lumaGallery<3&&a.power>2&&!(isArt(a)&&a.power===3))throw Error();
  if(legacy){
    if(!Number.isInteger(a.picture)||a.picture<0||a.picture>6||![0,1,2].includes(a.power))throw Error();
    a.picture=a.picture===6?7:samples[a.i];
    if(a.picture===6)a.repeats=1;
    if(a.i<2)a.power=2;else if(a.power===2)a.power=0;
    for(let k of ['holder','tape','tapeH','cut','bend','length','brightness','arc'])a[k]=v[k]
  }
  if(file.lumaGallery<7)for(const k of ['mounts','clipStep','clipLift','grip','treeRise','treeLean','treeStem','bough'])a[k]=v[k];
  if(isArt(v)){
   if(file.lumaGallery<7)a.fastener=0;
   if(![0,1].includes(a.fastener))throw Error();
   v.fastener=v.power<2?1:a.fastener
  }
  if(![0,1,2,3].includes(a.mounts))throw Error();
  if(!panel(v)&&a.mounts>1)a.mounts=1;
  if(file.lumaGallery<8){
   v.routing=1;v.matchBase=0
  }else{
   if(![0,1].includes(a.matchBase))throw Error();
   v.matchBase=a.matchBase;
   for(const [k,[lo,hi,step]] of Object.entries(Wind.limits)){
    if(k==='sideMargin'&&!Object.hasOwn(a,k)){v[k]=v.margin;continue}
    if(k==='turnCount'&&!Object.hasOwn(a,k)){v[k]=0;continue}
    if(k==='turnCount'&&!Number.isInteger(a[k]))throw Error();
    if(!Number.isFinite(a[k])||a[k]<lo||a[k]>hi||(!step&&!Number.isInteger(a[k])))throw Error();
    v[k]=a[k]
   }
  }
  if(file.lumaGallery<6&&panel(v)){a.tape=v.tape;a.tapeH=v.tapeH}
  if(file.lumaGallery<5){a.bend=20;a.length=2000;a.pedestal=0}
  if(!Number.isInteger(a.pedestal)||a.pedestal<0||a.pedestal>8)throw Error();v.pedestal=a.pedestal;
  const bounds={treeRise:[40,95],treeLean:[-24,24],treeStem:[10,24],bough:[30,95],mounts:[0,3],clipStep:[24,90],clipLift:[.15,1.2],grip:[.1,.65],w:[80,350],h:[80,350],sides:[0,12],power:[0,4],twist:[-100,100],ribs:[0,16],low:[.8,1.5],high:[1.8,3.8],repeats:[1,6],zoom:[.05,5],offset:[-100,100],vertical:[-100,100],contrast:[.5,1.7],picture:[0,7],holder:[14,27],tape:Wind.stripLimits.tape,tapeH:Wind.stripLimits.tapeH,cut:[.01,350],length:[50,10000],bend:[10,100],arc:[20,135],brightness:[10,100]};
  for(let [k,[min,max]] of Object.entries(bounds)){
   if(!Number.isFinite(a[k])||a[k]<min||a[k]>max)throw Error();v[k]=a[k]
  }
  v.brightness=Math.round(v.brightness/10)*10;
  for(const key of ['ribs','picture','sides','repeats','power'])if(!Number.isInteger(v[key]))throw Error();
  if(!allowed(v.i).includes(v.power)||![14,27].includes(v.holder)||[1,2,3].includes(v.sides))throw Error();
  if(isArt(v)||panel(v)){v.sides=0;v.repeats=1;v.twist=0;v.ribs=0}
  if(!Array.isArray(a.r)||a.r.length!==7||a.r.some(x=>!Number.isFinite(x)||x<.22||x>1))throw Error();
  v.r=a.r.slice();v.rotation=[0,90,180,270].includes(a.rotation)?a.rotation:0;v.mirror=a.mirror===true;v.tone=Number.isFinite(a.tone)&&Math.abs(a.tone)<=.5?a.tone:0;v.gamma=Number.isFinite(a.gamma)&&a.gamma>=.4&&a.gamma<=2.6?a.gamma:1;v.invert=a.invert===true;v.glow=a.glow===1?1:0;v.photos=LumaPhoto.readEdits(a.photos,true);v.photoLayout=LumaPhoto.readLayout(a.photoLayout);LumaSettings.readColour(a,v);if(v.colour){v.low=Math.max(1,v.low);v.high=Math.max(v.high,v.low+.4)}
  readFurniture(v,a,file.lumaGallery);if(treeShape(v)&&isArt(v)&&v.lift<40)throw Error();if(file.lumaGallery<6&&isArt(v)&&v.power<2&&!measured(v))v.depth=Math.max(v.depth,Math.ceil(minTray(v)));
  let replacement=false;
  if(fitIssue(v)&&v.power===0&&[4].includes(v.origin)){v.power=1;replacement=true}
  selectedPictures.delete(v.i);
  openGallery();defaults[v.i]=v;select(v.i,true,false);
  if(needsPhoto)handleTab(1);
  if(photo){await loadPictures(photos,file.photoActive);return}
  if(Array.isArray(file.photoFiles)&&file.photoFiles.length){LumaPhoto.checkCount(file.photoFiles.length);const embedded=[];for(const src of file.photoFiles){if(typeof src!=='string'||!/^data:image\/(png|jpeg|webp);base64,/.test(src))throw Error();const blob=await fetch(src).then(r=>r.blob());embedded.push(new File([blob],'photo',{type:blob.type}))}await loadPictures(embedded,file.photoActive);return}
  notify(replacement?'Bloom excludes strips. Restored with the USB puck.':needsPhoto?'Choose the original photo to restore the saved crop.':legacy?'Older design restored. Review the updated light and photos.':'Design restored.')
 }catch{notify('Choose a design JSON saved in this gallery.')}
};
globalThis.syncGalleryPhotos=syncGalleryPhotos;
const pointers=new Map();
const distance=()=>{const [a,b]=Array.from(pointers.values());return Math.hypot(a.x-b.x,a.y-b.y)};
const el=$('model');
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})};
el.onpointermove=e=>{
 const old=pointers.get(e.pointerId);if(!old)return;
 const d=pointers.size===2?distance():0;
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pointers.size===1){cam.yaw+=(e.clientX-old.x)*.011;cam.tilt=clamp(cam.tilt+(e.clientY-old.y)*.009,-Math.PI/2,Math.PI/2)}
 else if(d>0)cam.zoom=clamp(cam.zoom*distance()/d,.5,2.4);
 draw(true)
};
el.onpointerup=el.onlostpointercapture=el.onpointercancel=e=>{pointers.delete(e.pointerId);draw()};
el.onwheel=e=>{e.preventDefault();cam.zoom=clamp(cam.zoom*Math.exp(-e.deltaY*.0012),.5,2.4);draw(true)};
el.onkeydown=e=>{
 if(e.key==='ArrowLeft')cam.yaw-=.15;else if(e.key==='ArrowRight')cam.yaw+=.15;
 else if(e.key==='ArrowUp')cam.tilt=clamp(cam.tilt+.12,-Math.PI/2,Math.PI/2);
 else if(e.key==='ArrowDown')cam.tilt=clamp(cam.tilt-.12,-Math.PI/2,Math.PI/2);
 else if(['+','=','-'].includes(e.key))cam.zoom=clamp(cam.zoom+(e.key==='-'?-.1:.1),.5,2.4);
 else return;e.preventDefault();draw()
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))setMode(0)});
select(7);fit()

// Reuse the bundled Simple DIY worker, including its offline geometry engine.
async function downloadRear(b,kind='pairedArt'){
 const original=b.textContent;
 let worker,url;
 const done=()=>{worker?.terminate();if(url)URL.revokeObjectURL(url);b.disabled=false;b.textContent=original;LumaBusy.button(b,false);LumaBusy.hide()};
 try{
  const small=b.id==='coupon';
  if(!small&&fitIssue(s))throw Error(fitIssue(s));
  const p=kind==='pairedArt'?pairedInput({...structuredClone(s),fastener:1}):{s,small,outline:carrierOutline(s),route:routeFor(s)};
  b.disabled=true;b.textContent='Preparing parts…';LumaBusy.button(b,true);LumaBusy.show('Preparing parts…');
  url=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));
  worker=new Worker(url);
  worker.onmessage=({data})=>{
   if(data.status){b.textContent=data.status+' · '+data.progress+'%';LumaBusy.show(data.status,data.progress);return}
   done();
   if(data.error)notify(data.error);
   else{saveFile(data.name,data.file,data.name.endsWith('.3mf')?'model/3mf':'application/zip');notify('Parts saved. Verify fit before use.')}
  };
  worker.onerror=()=>{done();notify('Unable to build these parts. Check your profile and try again.')};
  worker.postMessage({kind,p,lang:globalThis.I18n?.lang,slicer:LumaSettings.slicer})
 }catch(err){done();notify(err.message)}
}

// Generate first, then expose a real download button: no delayed mobile user activation.
let colourBusy=false;
function colourOutline(state){
 const points=[],N=128;
 const at=(u,t)=>{
  if(state.i===5){const k=Math.min(state.w*.5,state.h*.59),hi=state.h-k+k*Math.sqrt(Math.max(0,1-(2*u-1)**2));return [(u-.5)*state.w,t*hi-state.h/2]}
  const [x,v]=tilePoint(state,u,t);return [x,(v-.5)*state.h];
 };
 for(let edge=0;edge<4;edge++)for(let j=0;j<N;j++){const t=j/N;points.push(at(edge===0?t:edge===1?1:edge===2?1-t:0,edge===0?0:edge===1?t:edge===2?1:1-t))}
 return points.filter((q,i)=>!i||Math.hypot(q[0]-points[i-1][0],q[1]-points[i-1][1])>1e-6);
}
async function prepareColour(button,complete=false){
 if(colourBusy)return;
 if(needsPhoto||!image){notify('First restore the original photo or select a sample.');return}
 if(fitIssue(s)){notify(fitIssue(s));return}
 if(!s.colour||!LumaSettings.supportsColour(s)){notify('Colour needs a flat print. Choose a flat Photo art shape or Portal.');return}
 let parts,pic;
 try{parts=complete?await projectParts(false):[];pic=printPhoto()}
 catch(e){capture=null;notify(e.message);return}
 colourBusy=true;const state=structuredClone(s),outline=colourOutline(state);

 const original=button.textContent,url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})),worker=new Worker(url);
 button.disabled=true;const busy=LumaSettings.slicer==='stl'?'Preparing colour set…':'Preparing colour 3MF…';button.textContent=busy;LumaBusy.button(button,true);LumaBusy.show(busy);
 const finish=()=>{colourBusy=false;worker.terminate();URL.revokeObjectURL(url);button.disabled=false;button.textContent=original;LumaBusy.button(button,false);LumaBusy.hide()};
 worker.onerror=()=>{capture=null;finish();notify('Unable to prepare colour print. Review the picture and try again.')};
 worker.onmessage=({data})=>{
  if(data.status){button.textContent=data.status+' · '+data.progress+'%';LumaBusy.show(data.status,data.progress);return}
  finish();if(data.error){capture=null;notify(data.error);return}
  if(capture){const take=capture;capture=null;take(data);return}
  const dialog=$('colourDownload'),ready=$('colourReady');
  const set=data.name.endsWith('.zip');$('colourHow').textContent=set?'A standard 3MF with four named colours and one STL per colour part, with a read-me. Import the parts together as one object and assign white, cyan, magenta and yellow.':'Open as a project. White, cyan, magenta and yellow use four slots. Keep all parts together and check sliced layers and the purge tower before printing.';ready.textContent=set?'Download colour set':'Download colour 3MF';
  ready.onclick=()=>{saveFile(data.name,data.file,set?'application/zip':'model/3mf');dialog.close()};dialog.showModal();
 };
 worker.postMessage({kind:'galleryColour',p:{s:state,outline,parts,name:gallery[state.i][0]},img:pic,lang:globalThis.I18n?.lang,slicer:LumaSettings.slicer},[pic.rgba.buffer]);
}

// Keep the fast preview separate from the source pixels used for manufacturing.
function printQuality(){
 const {cols,rows,triangles}=dimensions(s),wide=panel(s)?s.w:LumaPhoto.wrapWidth(s);
 const large=triangles>4000000;
 const size=s.colour?Math.ceil(wide/s.pitch)+' × '+Math.ceil(s.h/s.pitch):cols+' × '+rows;
 return '<p class="note'+(large?' warn':'')+'">'+size+' · '+s.pitch+' mm'+(large?' · Large mesh. Saving and slicing can be slow.':'')+'</p>'
}
function printPhoto(){
 const c=document.createElement('canvas');
 const ctx=c.getContext('2d',{willReadFrequently:true});
 const pic=sampleTexture(s,personal,c,ctx,true);
 if(!pic)throw Error('Wait for your photo to load.');
 const multi=s.picture===7&&galleryPhotos().length>1,a=pic.rgba,win=photoArea();
 for(let y=0;y<pic.h;y++)for(let x=0;x<pic.w;x++){
  const i=(x+y*pic.w)*4,u=(x/pic.w-win.x)/win.w,v=(y/pic.h-win.y)/win.h;
  if(u<0||u>1||v<0||v>1)continue;
  const e=multi?s.photos[LumaPhoto.slotAt(s.photos.length,s.photoLayout,u,v)]:s;
  if(s.colour)for(let k=0;k<3;k++)a[i+k]=Math.round(255*LumaPhoto.exposure(a[i+k]/255,e));
  else a[i]=a[i+1]=a[i+2]=Math.round(255*LumaPhoto.exposure((.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/255,e))
 }
 pic.edited=true;
 return pic
}
function getFittings(args,signal){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})),w=new Worker(url);
  const abort=()=>{close();reject(Error('Cancelled'))};
  const close=()=>{signal?.removeEventListener('abort',abort);w.terminate();URL.revokeObjectURL(url)};
  signal?.addEventListener('abort',abort,{once:true});
  w.onerror=()=>{close();reject(Error('Could not build mounting parts.'))};
  w.onmessage=({data})=>{
   if(data.status)return;
   close();if(data.error)reject(Error(data.error));else resolve(data.items)
  };
  w.postMessage({kind:'fittings',p:args})
 })
}
async function projectParts(picture){
 const state=JSON.stringify(s),args=mountInput(s);
 const parts=[];
 if(args.panel||args.lamp||args.stand){
  if(projectBusy)throw Error('Please wait for the other export.');
  projectBusy=true;LumaBusy.show('Checking frame and rear plate…');
  try{parts.push(...await getFittings(args))}finally{projectBusy=false;LumaBusy.hide()}
  if(JSON.stringify(s)!==state)throw Error('Design changed. Please start the download again.')
 }
 for(const k of projectKinds()){
  if(k==='picture'&&picture){
   const indexed=wantsProject(),data=testSTL(s,printPhoto(),indexed);
   parts.unshift({name:'Picture',zone:'picture',data,indexed,upright:panel(s)&&s.i!==32,nozzle:s.nozzle})
  }
  if(k==='frame'||(k==='stand'&&!args.stand))parts.push({name:k==='frame'?'Frame':'Stand',zone:'part',data:framePartSTL(s,k)})
 }
 return parts
}
async function saveStand(file){
 try{
  let data=framePartSTL(s,'stand');
  if(fixingType(s)!=='panel')data=(await getFittings(mountInput(s))).find(q=>q.name==='Stand').data;
  saveFile(file,data,'model/stl')
 }catch(e){notify(e.message)}
}
function joinNotes(){
 const type=fixingType(s);
 if(!type)return s.power===2?'Metal socket rings clamp the Ø42 mm shade opening. Use a matching reducer for E14. Support the fixture independently.':'';
 return type==='panel'?'Press four M3 inserts into the housing from behind. Fit the LED, route its wire down and seat the REVO back inside the stepped rim. Fit four M3 × 7 mm screws from behind. Place the picture relief outwards, then press the bezel until all four hooks engage the side windows.':'Fit the light, align the rear cable channel and slide the split collar around the shade flange. Fit four M3 inserts in the collar. '+(deskStand(s)?'Nest the seat inside the stand lip. Fit four M3 × 12 mm screws through the stand and LED seat from below.':'Without a stand, fit four M3 × 8 mm screws from below.')
}
function jointControls(){
 return fixingType(s)?'<h3 class="spaced">How it fits</h3><div class="segments"><button data-joint="rear">'+(fixingType(s)==='panel'?'Rear joints':'Bottom')+'</button><button data-joint="open">Exploded</button><button data-joint="close">Assembled</button></div><p class="sub">'+joinNotes()+'</p>':''
}
// The same worker and mating geometry serve the assembled view and the downloads.
// Do not rebuild a lamp because a photo, brightness or finish has changed.
function fittingKey(s){
 const {photos,photoLayout,zoom,picture,repeats,offset,vertical,contrast,tone,gamma,invert,rotation,mirror,glow,colour,brightness,look,ink,cyan,magenta,yellow,blend,strongDots,cluster,pitch,nozzle,finish,baseFinish,matchBase,...shape}=s;
 return JSON.stringify(shape)
}
function previewParts(args,meshes){
 const flat=!!args.panel;
 const parts=meshes.map(({name,mono:{v,t},screws=[],top})=>{
   const foot=name==='Stand',points=[],tris=[];
   const box=foot&&isArt(s)?artSize(s):null;
   const shift=foot?box? -box.H/2-box.foot:-s.h/2-5-top:-s.h/2;
   const place=(x,y,z)=>flat?[x,y,z-args.panel.s.depth]:[x,z+shift,(box?.mid||0)-y];
   let floor=Infinity;
   for(let i=0;i<v.length;i+=3){
     points.push(place(v[i],v[i+1],v[i+2]));
     floor=Math.min(floor,v[i+2])
   }
   const marked=foot||name==='LED seat'||name==='Rear plate';
   const level=floor+(foot?.38:.46);
   for(let i=0;i<t.length;i+=3){
     const recess=marked&&[0,1,2].every(j=>Math.abs(v[t[i+j]*3+2]-level)<.002);
     tris.push([points[t[i]],points[t[i+1]],points[t[i+2]],recess?2:0])
   }
   // Display purchased Phillips heads at the actual drilled centres. These
   // visual references are never part of the printable mesh.
   for(const [x,y,z] of screws){
    const point=(r,a,h)=>place(x+r*Math.cos(a),y+r*Math.sin(a),z-h);
    const center=point(0,0,1.94);
    for(let i=0;i<32;i++){
     const a=i*Math.PI/16,b=(i+1)*Math.PI/16;
     const A=point(2.85,a,.08),B=point(2.85,b,.08),C=point(2.5,a,1.94),D=point(2.5,b,1.94);
     tris.push([A,C,B,3],[B,C,D,3],[C,center,D,3])
    }
    for(const [u,w] of [[1.82,.38],[.38,1.82]]){
     const [a,b,c,d]=[[-u,-w],[u,-w],[u,w],[-u,w]].map(([i,j])=>place(x+i,y+j,z-1.98));
     tris.push([a,b,c,4],[a,c,d,4])
    }
   }
   return {name,tris,screwCount:screws.length}
 });
 return {parts,flat}
}
function previewFittings(){
 const kind=fixingType(s),standOnly=!kind&&isArt(s)&&!!s.stand;
 const needed=(kind||standOnly)&&!fitIssue(s);
 const key=needed?fittingKey(s):'';
 if(cam.inspection&&(!needed||cam.kind!==kind))cam.inspection=null;
 cam.kind=kind;
 press($('live'),!section&&!cam.inspection);
 if(!section)$('hint').textContent=cam.inspection==='open'?(kind==='panel'?'Snap bezel · housing · stepped LED back':'Split collar · LED seat · base'):cam.inspection==='rear'&&kind?(kind==='panel'?'REVO · 4 × M3 × 7 mm':deskStand(s)?'REVO · 4 × M3 × 12 mm':'REVO · 4 × M3 × 8 mm'):'Drag to rotate · Pinch to zoom';
 $('jointView').hidden=section||!needed;
 $('jointView').textContent=kind==='panel'?'Rear':'Bottom';
 $('jointOpen').hidden=section||!kind||!needed;
 press($('jointOpen'),cam.inspection==='open');
 press($('jointView'),cam.inspection==='rear');
 if(cam.fitKey===key)return;
 cam.fitKey=key;delete cam.joint;
 clearTimeout(cam.fitTimer);cam.fitController?.abort();
 if(!needed)return;
 const controller=cam.fitController=new AbortController();
 cam.fitTimer=setTimeout(async()=>{
   try{
    const args=mountInput(s,true),meshes=await getFittings(args,controller.signal);
    if(cam.fitKey!==key||controller.signal.aborted)return;
    cam.joint=previewParts(args,meshes);
    draw()
   }catch(error){
    if(controller.signal.aborted)return;
    notify(error.message);$('hint').textContent=error.message
   }
 },120)
}
function inspectJoints(mode){
 section=false;compare=false;
 cam.inspection=mode;
 if(mode==='close'){reset();view(true);return}
 const flat=fixingType(s)==='panel',rear=mode==='rear';
 cam.zoom=rear?(flat?1.12:1.04):flat?.80:.78;
 cam.yaw=rear?Math.PI:flat?-1.06:-.66;
 cam.tilt=rear?(flat?.08:-Math.PI/2):flat?.16:-.26;
 view(true)
}
