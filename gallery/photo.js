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
 const warning='Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.';
 function readEdits(list,gallery=false){
  if(list===undefined)return [];if(!Array.isArray(list)||list.length>6)throw Error('Invalid photo crops.');
  return list.map(q=>{const out={};for(const [k,a,b,fallback] of gallery?[['zoom',.05,5,1],['offset',-100,100,0],['vertical',-100,100,0],['contrast',.5,1.7,1]]:[['zoom',.05,5,1],['dx',-1,1,0],['dy',-1,1,0],['brightness',-.5,.5,0],['contrast',.2,2.4,1],['gamma',.4,2.6,1]]){const v=q[k]??fallback;if(!Number.isFinite(v)||v<a||v>b)throw Error('Invalid photo crops.');out[k]=v}out.rotation=[0,90,180,270].includes(q.rotation)?q.rotation:0;out.mirror=q.mirror===true;out.invert=q.invert===true;return out});
 }
 globalThis.LumaPhoto={placement,draw,fit,bind,warning,readEdits,wrapWidth:s=>globalThis.LumaGallerySurface.wrapWidth(s),outline:s=>globalThis.LumaGallerySurface.outline(s)};
})();
