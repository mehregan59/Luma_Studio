'use strict';
// Shared, aspect-preserving photo placement. All distances are in target pixels.
(()=>{
 const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
 function placement(sw,sh,w,h,{zoom=1,x=0,y=0,rotation=0}={}){
  const swap=rotation%180!==0,sx=swap?sh:sw,sy=swap?sw:sh;
  const scale=Math.max(w/sx,h/sy)*Math.max(.05,zoom);
  return {scale,cx:w*(.5+x),cy:h*(.5+y),width:sw*scale,height:sh*scale};
 }
 function draw(ctx,src,w,h,edit={},sourceRect=null){
  const sw=sourceRect?.w||src.naturalWidth||src.width,sh=sourceRect?.h||src.naturalHeight||src.height;
  const q=placement(sw,sh,w,h,edit);
  ctx.save();ctx.translate(q.cx,q.cy);ctx.rotate((edit.rotation||0)*Math.PI/180);ctx.scale(edit.mirror?-q.scale:q.scale,q.scale);
  if(sourceRect)ctx.drawImage(src,sourceRect.x,sourceRect.y,sw,sh,-sw/2,-sh/2,sw,sh);
  else ctx.drawImage(src,-sw/2,-sh/2);
  ctx.restore();return q;
 }
 function fit(src,w,h,rotation=0){
  const swap=rotation%180!==0,sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,sx=swap?sh:sw,sy=swap?sw:sh;
  return clamp(Math.min(w/sx,h/sy)/Math.max(w/sx,h/sy),.05,5);
 }
 function bind(canvas,get,set){
  if(canvas.__lumaCropBound)return;canvas.__lumaCropBound=true;
  canvas.style.touchAction='none';canvas.tabIndex=0;
  let start;
  // object-fit:contain can letterbox the canvas; measure the actual painted area.
  const size=()=>{const r=canvas.getBoundingClientRect(),k=Math.min(r.width/canvas.width,r.height/canvas.height);return {w:canvas.width*k,h:canvas.height*k}};
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY,...get()}};
  canvas.onpointermove=e=>{if(!start)return;const r=size();set({x:clamp(start.xOffset+(e.clientX-start.x)/r.w,-1,1),y:clamp(start.yOffset+(e.clientY-start.y)/r.h,-1,1)})};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>start=null;
  canvas.onwheel=e=>{e.preventDefault();set({zoom:clamp(get().zoom*Math.exp(-e.deltaY*.0015),.05,5)})};
  canvas.onkeydown=e=>{const q=get(),v={ArrowLeft:{x:q.xOffset-.02},ArrowRight:{x:q.xOffset+.02},ArrowUp:{y:q.yOffset-.02},ArrowDown:{y:q.yOffset+.02},'+':{zoom:q.zoom+.05},'-':{zoom:q.zoom-.05}}[e.key];if(v){e.preventDefault();set(v)}};
 }

 // All workspaces use the same slots in developed surface coordinates.
 function checkCount(count){if(!Number.isInteger(count)||count<1||count>4)throw Error('Choose up to four photos.');return count}
 function readLayout(value){return [0,1,2].includes(value)?value:0}
 function slots(count,layout=0){
  checkCount(count);layout=readLayout(layout);
  return Array.from({length:count},(_,i)=>{
   if(layout===1)return {x:0,y:i/count,w:1,h:1/count};
   if(layout===2&&count>2)return {x:i===2&&count===3?0:(i%2)/2,y:Math.floor(i/2)/2,w:i===2&&count===3?1:.5,h:.5};
   return {x:i/count,y:0,w:1/count,h:1};
  });
 }
 function slotAt(count,layout,x,y){x=clamp(x,0,1-Number.EPSILON);y=clamp(y,0,1-Number.EPSILON);const list=slots(count,layout);return Math.max(0,list.findIndex(q=>x>=q.x&&x<q.x+q.w&&y>=q.y&&y<q.y+q.h))}
 function compose(ctx,images,edits,w,h,layout=0,gallery=false,x0=0,y0=0){
  const list=slots(images.length,layout);
  list.forEach((q,i)=>{const e=edits[i]||{},x=q.x*w-x0,y=q.y*h-y0,pw=q.w*w,ph=q.h*h;
   ctx.save();ctx.beginPath();ctx.rect(x,y,pw,ph);ctx.clip();ctx.translate(x,y);
   draw(ctx,images[i],pw,ph,{zoom:e.zoom,x:gallery?(e.offset||0)/100:e.dx,y:gallery?(e.vertical||0)/100:e.dy,rotation:e.rotation,mirror:e.mirror});ctx.restore();
  });return list;
 }
 function layoutControls(count,layout,active,group='segment'){
  if(!count)return '<p>Combine up to four different photos on one shape.</p>';
  return '<p>'+(count>1?'Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.':'Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.')+'</p>'+
   '<div class="'+group+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:count},(_,i)=>'<button style="min-width:0;white-space:normal" class="'+(i===active?'active':'')+'" data-photo-index="'+i+'" aria-pressed="'+(i===active)+'">Photo '+(i+1)+'</button>').join('')+'</div>'+
   '<div class="'+group+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+
   (count>1?'<h3>Photo layout</h3><div class="'+group+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+['Side by side','Top to bottom','Grid'].map((t,i)=>'<button style="min-width:0;white-space:normal" class="'+(i===readLayout(layout)?'active':'')+'" data-photo-layout="'+i+'" aria-pressed="'+(i===readLayout(layout))+'">'+t+'</button>').join('')+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':'');
 }
 function outlineSelection(ctx,w,h,count,layout,active){const q=slots(count,layout)[active];ctx.save();ctx.strokeStyle='#c78024';ctx.lineWidth=Math.max(2,w/180);ctx.strokeRect(q.x*w+1,q.y*h+1,q.w*w-2,q.h*h-2);ctx.restore()}
 const warning='Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.';
 function readEdits(list,gallery=false){
  if(list===undefined)return [];if(!Array.isArray(list)||list.length>4)throw Error('Invalid photo crops.');
  return list.map(q=>{const out={};for(const [k,a,b,fallback] of gallery?[['zoom',.05,5,1],['offset',-100,100,0],['vertical',-100,100,0],['contrast',.5,1.7,1],['tone',-.5,.5,0],['gamma',.4,2.6,1]]:[['zoom',.05,5,1],['dx',-1,1,0],['dy',-1,1,0],['brightness',-.5,.5,0],['contrast',.2,2.4,1],['gamma',.4,2.6,1]]){const v=q[k]??fallback;if(!Number.isFinite(v)||v<a||v>b)throw Error('Invalid photo crops.');out[k]=v}out.rotation=[0,90,180,270].includes(q.rotation)?q.rotation:0;out.mirror=q.mirror===true;out.invert=q.invert===true;out.auto=q.auto===true;return out});
 }
 // The gallery and the bundled DIY engine each contain this module. Keep one
 // session on globalThis so bundling cannot split the user's photo library.
 const session=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:true});
 const freshEdit=()=>({zoom:1,x:0,y:0,rotation:0,mirror:false,contrast:1,brightness:0,gamma:1,invert:false,auto:true});
 function fromGallery(q={}){return {...freshEdit(),zoom:q.zoom??1,x:(q.offset??0)/100,y:(q.vertical??0)/100,rotation:q.rotation??0,mirror:q.mirror===true,contrast:q.contrast??1,brightness:q.tone??0,gamma:q.gamma??1,invert:q.invert===true,auto:q.auto===true}}
 function fromDIY(q={}){return {...freshEdit(),zoom:q.zoom??1,x:q.dx??0,y:q.dy??0,rotation:q.rotation??0,mirror:q.mirror===true,brightness:q.brightness??0,contrast:q.contrast??1,gamma:q.gamma??1,invert:q.invert===true,auto:q.auto===true}}
 function toGallery(q){return {zoom:q.zoom,offset:q.x*100,vertical:q.y*100,contrast:q.contrast,tone:q.brightness??0,gamma:q.gamma??1,invert:q.invert===true,rotation:q.rotation,mirror:q.mirror,auto:q.auto===true}}
 function toDIY(q){return {zoom:q.zoom,dx:q.x,dy:q.y,brightness:q.brightness,contrast:q.contrast,gamma:q.gamma,invert:q.invert,rotation:q.rotation,mirror:q.mirror,auto:q.auto===true}}
 function clearSession(){session.photos.splice(0);session.edits=[];session.layout=0;session.active=0;session.layoutAuto=true}
 function autoLayout(images,w,h){if(images.length<2)return 0;if(images.length===2)return w>=h?0:1;return 2}
 // Recalculate only automatic crops. A crop the user touched is never reset
 // when they try another frame, shape or workspace.
 function adapt(w,h){
  const set=session.photos;if(!set.length)return;
  if(session.layoutAuto)session.layout=autoLayout(set.map(q=>q.img),w,h);
  const list=slots(set.length,session.layout);
  session.edits=Array.from({length:set.length},(_,i)=>{
   const q=session.edits[i]||freshEdit();
   if(q.auto){q.zoom=fit(set[i].img,w*list[i].w,h*list[i].h,q.rotation);q.x=q.y=0}
   return q;
  });
 }
 // Brightness, gamma and inverted tones, applied to the drawn pixels. `pick` returns the edit for a pixel.
 const plain=e=>!e||!(e.tone||e.invert||(e.gamma??1)!==1);
 function tones(ctx,w,h,pick){
  const one=typeof pick==='function'?null:pick;if(one&&plain(one))return;
  const pixels=ctx.getImageData(0,0,w,h),a=pixels.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const e=one||pick(x/w,y/h);if(plain(e))continue;
   const i=4*(y*w+x),g=1/(e.gamma??1);
   for(let k=0;k<3;k++){let u=clamp(a[i+k]/255+(e.tone||0),0,1)**g;if(e.invert)u=1-u;a[i+k]=Math.round(255*u)}
  }
  ctx.putImageData(pixels,0,0);
 }
 // Source pixels per printed millimetre for each photo. Below about three, fine detail prints soft.
 const sharpEnough=3;
 function density(images,edits,w,h,layout=0){
  if(!images.length)return [];
  const list=slots(images.length,layout);
  return images.map((img,i)=>{const e=edits[i]||{},sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height;return 1/placement(sw,sh,w*list[i].w,h*list[i].h,{zoom:e.zoom,rotation:e.rotation}).scale});
 }
 function softPhotos(images,edits,w,h,layout=0){return density(images,edits,w,h,layout).map((d,i)=>d<sharpEnough?i+1:0).filter(Boolean)}
 function softNote(images,edits,w,h,layout=0,cls='note warn'){
  const low=softPhotos(images,edits,w,h,layout);if(!low.length)return '';
  return '<p class="'+cls+'" data-low-resolution>'+(images.length>1?'Photo '+low.join(', ')+' has too few pixels for this size and may print soft.':'This photo has too few pixels for this size and may print soft.')+' Use a larger original, zoom out or make the design smaller.</p>';
 }
 // Shared exposure curve for prepared print pixels, in all three editors.
 function exposure(level,e){
  let value=clamp(.5+(level-.5)*(e.contrast??1)+(e.tone??e.brightness??0),0,1)**(1/(e.gamma??1));
  return e.invert?1-value:value
 }
 globalThis.LumaPhoto={exposure,tones,density,softPhotos,softNote,sharpEnough,placement,draw,fit,bind,warning,readEdits,checkCount,readLayout,slots,slotAt,compose,layoutControls,outlineSelection,session,fromGallery,fromDIY,toGallery,toDIY,clearSession,adapt,autoLayout,wrapWidth:s=>globalThis.LumaGallerySurface.wrapWidth(s),outline:s=>globalThis.LumaGallerySurface.outline(s)};
})();
