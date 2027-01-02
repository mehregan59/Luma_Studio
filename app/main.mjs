import '../gallery/photo.js';
import {designFile} from './quotes.mjs';
import {orderUI} from './order-ui.mjs';
import {settingTabs,previewViews,validPreview} from './diy-ui.mjs';
import {looks} from './colour.mjs';
import {galleryColourSample} from './gallery-colour.mjs';
import {quality,safety,bill,csv,product} from './electrical.mjs';
import {steps,manual} from './manual.mjs';
import {patchSize,grid as pigmentGrid} from './pigments.mjs';
import {grid} from './pigments.mjs';
import {defaults,families,feet,styles,plinths,grains,materials,palette,layout,ledFrameSettings,bedInfo,pi,rnd,teaWarning,tubeShape} from './spec.mjs';
import {fanTips,fanLimits,fanNotes,fanIssues} from './fan.mjs';
import {viewer} from './display.mjs';
import {resolution,topSettings} from './relief.mjs';
import {guide,standSupports,towerSupports} from './print.mjs';
import {artwork} from './art.js';

function mount(root,sync){
let checks=Array(10).fill(false),step=-1,printAssembly=false;
const smallBtn=(id,label)=>'<button class="secondary" id="'+id+'">'+label+'</button>';
const action=(id,label)=>'<button class="primary full" id="'+id+'">'+label+'</button>';
function qualityPanel(){
 const q=quality(p),n=q.optimum.toFixed(2),u=p.pitch===q.optimum;
 const sizes=q.mb>=1000?(q.mb/1000).toFixed(2)+' GB':q.mb.toFixed(1)+' MB';
 return '<div id="advice" class="box '+(q.heavy?'warn':'')+'"><div class="between"><b>'+q.level+'</b>'+(u?'<b>Recommended</b>':'<button class="link" id="recommend">Use '+n+' mm</button>')+'</div>'+
 '<p>'+n+' mm is suggested for this nozzle and picture type. '+(q.ratio>1.01?q.ratio.toFixed(1)+'× as many samples selected. ':'')+(q.heavy?'Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.':'Adjust spacing without changing layer height.')+'</p>'+
 '<details><summary>Size and memory estimate</summary>'+row('Dense surface STL',sizes)+row('Working memory scale',q.mem>=1000?(q.mem/1000).toFixed(2)+' GB':q.mem+' MB')+note('Planning estimates for the picture only. Assumes two triangles per grid cell and 80–115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.')+'</details></div>'
}
const safetyPanel=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(d.tea?teaWarning:safety)+'</p></div>';
function buildPanel(){
 const list=steps(p),n=checks.filter(Boolean).length;
 return heading('Assembly checklist','Exploded ↗','explode')+note('Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.')+
 '<div class="meter"><div style="width:'+n*10+'%"></div></div>'+row('Completed',n+' / 10')+
 '<div class="buildlist">'+list.map(([name,m,t],j)=>'<div class="step '+(step===j?'chosen':'')+'"><div class="row"><input type="checkbox" data-check="'+j+'" aria-label="Complete '+name+'" '+(checks[j]?'checked':'')+'><button data-step="'+j+'"><span>'+String(j+1).padStart(2,'0')+'</span> '+name+'</button></div>'+(step===j?'<p>'+t+'</p>':'')+'</div>').join('')+'</div>'+
 action('getManual','Illustrated build guide ↓')+
 pair(smallBtn('getParts','Parts CSV ↓'),smallBtn('notes2','Text notes ↓'))+
 '<details><summary>Bill of materials</summary>'+bill(p).map(([,n,t,k])=>'<p><b>'+n+' × '+t+'</b><br>'+k+'</p>').join('')+'</details>'+
 row('Lighting',globalThis.Wind.label(d.route))+safetyPanel()
}
function task(message,k,cancel=true){
 clearTimeout(notice);
 const box=$('task');box.hidden=false;$('job').textContent=message;
 $('bar').value=k;$('percentage').textContent=k+'%';$('cancel').hidden=!cancel;
 if(k===100)notice=setTimeout(()=>box.hidden=true,2500)
}
function notifyDone(name,file){
 download(name,file);
 task('Download ready · '+(file.size>999999?(file.size/1e6).toFixed(2)+' MB':Math.ceil(file.size/1000)+' KB'),100,false)
}
const tick=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
async function extra(k){
 if(dlTask)return;
 const id=dlTask={terminate(){}};status();task('Preparing download',10);
 try{
  await tick();if(dlTask!==id)return;
  const name=families[p.shape];
  let file;
  const i18n=globalThis.I18n?.lang&&globalThis.I18n.lang!=='en'?globalThis.I18n:null;
  switch(k){
   case 'getParts':file=[name+'_Parts.csv',i18n?i18n.table(csv(p)):csv(p),'text/csv;charset=utf-8'];break;
   case 'getManual':file=[name+'_Build_Guide.html',i18n?i18n.page(manual(p,guide(p),checks)):manual(p,guide(p),checks),'text/html;charset=utf-8'];break;
   case 'notes2':file=[name+'_Assembly.txt',i18n?i18n.doc(guide(p)):guide(p),'text/plain;charset=utf-8'];break;
  }
  task('Preparing '+file[0],85);await tick();if(dlTask!==id)return;
  stop();notifyDone(file[0],new Blob([file[1]],{type:file[2]}))
 }catch(e){stop();msg(e.message)}
}
const $=s=>root.getElementById(s),panel=$('panel'),clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),selected=v=>v?' selected':'',active=v=>v?' class="active" aria-pressed="true"':' aria-pressed="false"';
const copy=o=>JSON.parse(JSON.stringify(o)),settings=()=>copy(defaults);
let waitingForPhoto=false;const photoSession=LumaPhoto.session;let photos=photoSession.photos,activePhoto=photoSession.active;
function keepPhotoEdit(){
 if(p.photoEdits?.[activePhoto]){
  for(const k of photoKeys)p.photoEdits[activePhoto][k]=p[k];
  photoSession.edits[activePhoto]=LumaPhoto.fromDIY(p.photoEdits[activePhoto]);
 }
 photoSession.active=activePhoto;photoSession.layout=p.photoLayout;
}
function restorePhotoEdit(){if(p.photoEdits?.[activePhoto])Object.assign(p,p.photoEdits[activePhoto])}
function syncSharedPhotos(){
 photos=photoSession.photos;activePhoto=Math.min(photoSession.active,Math.max(0,photos.length-1));p.photoLayout=photoSession.layout;p.photoEdits=photoSession.edits.map(LumaPhoto.toDIY);
 if(photos.length){source=photos[activePhoto].img;custom=photos[activePhoto].src;waitingForPhoto=false;restorePhotoEdit()}
}
function applyPhotoDefaults(){
 if(!photos.length||!d)return;
 LumaPhoto.adapt(d.lightWidth,d.lightHeight);p.photoLayout=photoSession.layout;p.photoEdits=photoSession.edits.map(LumaPhoto.toDIY);activePhoto=Math.min(photoSession.active,photos.length-1);source=photos[activePhoto].img;custom=photos[activePhoto].src;restorePhotoEdit();
}
function photoChoices(){return LumaPhoto.layoutControls(photos.length,p.photoLayout,activePhoto)}
function photoAction(action){
 if(!photos.length)return;
 if(action==='clear'){LumaPhoto.clearSession();photos=photoSession.photos;activePhoto=0;p.photoEdits=[];waitingForPhoto=false;custom='';resetImg();screen();draw();return}
 keepPhotoEdit();
 if(action==='remove'){photos.splice(activePhoto,1);photoSession.edits.splice(activePhoto,1);activePhoto=Math.min(activePhoto,photos.length-1)}
 else{const next=activePhoto+(action==='earlier'?-1:1);if(next<0||next>=photos.length)return;[photos[next],photos[activePhoto]]=[photos[activePhoto],photos[next]];[photoSession.edits[next],photoSession.edits[activePhoto]]=[photoSession.edits[activePhoto],photoSession.edits[next]];activePhoto=next}
 photoSession.active=activePhoto;
 if(!photos.length){LumaPhoto.clearSession();activePhoto=0;custom='';resetImg()}else{p.photoEdits=photoSession.edits.map(LumaPhoto.toDIY);source=photos[activePhoto].img;custom=photos[activePhoto].src;restorePhotoEdit()}
 screen();draw();
}

let p=settings(),tab=0,mode=0,lit=true,data=null,d,display,source,custom='',demo={},err='',loading=false,previewTask,dlTask,stamp,notice,wait=0;
try{display=viewer($)}catch(e){$('alert').textContent='The 3D preview could not start in this browser. File exports still work.';$('alert').hidden=false;console.warn(e)}
const bounds={globeBase:[35,80,1],...fanLimits,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,v])=>v.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[10,100,.5],length:[50,10000,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]};
const choices={lunaTop:[0,1],lunaPhoto:[0,1,2,3],glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]};
const photoKeys=['brightness','contrast','gamma','invert','mirror','rotation','dx','dy','zoom'];
const presets=[['Graphite','#293446','#f7f6f2','#8391a7','#ffffff'],['Porcelain','#f7f6f2','#293446','#8391a7','#ffffff'],['Jade','#14343a','#e8b974','#448c82','#fbf7eb'],['Clay','#583d40','#f5b889','#be6751','#fffaf1'],['Linen','#e1d6c1','#203b45','#b56b38','#ffffff'],['Night','#1c2036','#80dbc7','#465190','#fafaff'],['Plum','#392337','#edbc86','#985173','#fff7f2'],['Ink','#242728','#a9b5b8','#585d5e','#f8f6ec']];
function msg(text,busy=false){
 $('toast').hidden=!text;$('toast').firstElementChild.textContent=text;$('cancel').hidden=!busy;
 if(!busy)setTimeout(()=>$('toast').hidden=true,4700)
}
function download(name,blob){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),90000)
}
// Outer size of the assembled parts, including the stand. Null while the model is being built.
function assembledSize(){
 if(loading||!data?.parts?.length)return null;
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(const part of data.parts)for(const {v,t} of part.pieces){
  let n=0;for(const i of t)if(i>=n)n=i+1;
  const step=v.length/n;
  for(let i=0;i<n;i++)for(let k=0;k<3;k++){const x=v[i*step+k];if(x<lo[k])lo[k]=x;if(x>hi[k])hi[k]=x}
 }
 if(d.globe){
  for(const i of [0,1]){lo[i]=Math.min(lo[i],-d.w/2);hi[i]=Math.max(hi[i],d.w/2)}
  hi[2]=Math.max(hi[2],d.zt)
 }
 return hi.map((x,k)=>x-lo[k]);
}
const state=()=>({p,d,size:d.fan?[d.fan.width,d.fan.height,d.fan.thick]:assembledSize(),housing:bodySize(),busy:!!dlTask,problem:!loading&&!!(err||data?.issues?.length)});
const refreshEstimate=sync?()=>sync(state()):orderUI(state,download);
function update(){
 p=ledFrameSettings(p);
 if(photos.length>1&&p.lunaPhoto>=photos.length)p.lunaPhoto=0;
 if(p.manualCut)p.cut=rnd(p.customCut);
 if(!p.compact)p.cluster=false;
 if(tubeShape(p))p.band=Math.max(5,p.band);
 if(tubeShape(p))p.vertical=true;
 // The folding fan prints flat in one colour, blade by blade.
 if(p.shape===4){p.colour=0;p.vertical=false;p.brace=false;p.fanBlades=Math.round(p.fanBlades);p.fanAngle=Math.round(p.fanAngle);p.fanR=Math.round(p.fanR)}
 if(p.colour)p.brace=false;
 p.pitch=Math.max(.06,p.pitch);
 if(p.colour){p.lo=Math.max(p.lo,tubeShape(p)?1.5:1);p.edge=Math.max(p.edge,p.lo);p.hi=Math.max(p.lo+.4,p.hi)}
 p.hi=Math.max(p.hi,p.lo+.25);
 d=layout(p);
 mode=validPreview(mode,!!d.tea,d.tube,!!d.fan);
}
function sample(preview){applyPhotoDefaults();const parts=sampleTiles(preview);let t;do{t=parts.next()}while(!t.done);return t.value}
// Select a distinct photographic sample for each aspect ratio.
const samplePhoto=new Image();
samplePhoto.onload=()=>{
 const W=samplePhoto.naturalWidth/3,H=samplePhoto.naturalHeight/3;
 for(const [key,x,y,n] of [[0,2,2,1],[1,0,1,1],[2,0,0,3]]){
  const c=document.createElement('canvas');c.width=Math.round(n*W)-10;c.height=Math.round(H)-10;
  c.getContext('2d').drawImage(samplePhoto,5+x*W,5+y*H,c.width,c.height,0,0,c.width,c.height);demo[key]=c
 }
 if(!custom&&data)draw()
};
samplePhoto.src='data:image/webp;base64,LUMA_ART_WEBP';
function hasTop(){return p.shape===2&&!!p.lunaTop&&!d.tea}
function sampleTop(preview){
 const w=resolution(topSettings(p),preview).m+1,c=document.createElement('canvas');
 c.width=c.height=w;
 const g=c.getContext('2d'),i=Math.min(p.lunaPhoto,photos.length-1);
 const e=photos.length>1?p.photoEdits[i]:p;
 g.imageSmoothingQuality='high';g.fillStyle='white';g.fillRect(0,0,w,w);
 LumaPhoto.draw(g,photos[i]?.img||source,w,w,{zoom:e.zoom,x:e.dx,y:e.dy,rotation:e.rotation,mirror:e.mirror});
 const a=g.getImageData(0,0,w,w).data,v=new Uint8Array(w*w);
 for(let j=0,k=0;j<a.length;j+=4,k++){
  const l=(.2126*a[j]+.7152*a[j+1]+.0722*a[j+2])/255;
  v[k]=Math.round(255*LumaPhoto.exposure(l,e))
 }
 return {w,h:w,p:v}
}
function* sampleTiles(preview){
 const side=photos.map((_,i)=>i).filter(i=>!hasTop()||photos.length===1||i!==p.lunaPhoto);
 const edits=side.map(i=>p.photoEdits?.[i]||p);
 const {m,n}=p.colour?grid(p,preview):resolution(p,preview),w=m+1,h=n+1;
 let rgb=p.colour?new Uint8Array(3*w*h):null;
 if(!custom){
  let key=String(p.shape);if(!demo[key])demo[key]=artwork(...[[109,153],[165,165],[545,156],[545,156],[320,152]][p.shape],null).image;
  source=demo[key]
 }
 let tmp=document.createElement('canvas'),v=new Uint8Array(w*h),show=preview&&tab===1&&$('thumb'),buf;
 // Tile the largest exports. The wrap of a 350 mm cylinder can be wider
 // than a single accelerated canvas. Keep one global sample grid.
 const tw=preview?w:Math.min(w,4096),th=preview?h:Math.min(h,1024);
 for(let y0=0;y0<h;y0+=th)for(let x0=0;x0<w;x0+=tw){
 const cw=tmp.width=Math.min(w-x0,tw),ch=tmp.height=Math.min(h-y0,th);
 let g=tmp.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality=preview?'medium':'high';g.fillStyle='white';g.fillRect(0,0,w,h);
 const multi=side.length>1;
 if(multi)LumaPhoto.compose(g,side.map(i=>photos[i].img),edits,w,h,p.photoLayout,false,x0,y0);
 else{const e=photos.length>1?edits[0]:p;g.save();g.translate(-x0,-y0);LumaPhoto.draw(g,photos[side[0]]?.img||source,w,h,{zoom:e.zoom,x:e.dx,y:e.dy,rotation:e.rotation,mirror:e.mirror});g.restore()}

 buf=g.getImageData(0,0,cw,ch);let a=buf.data;
 for(let i=0,row=0;row<ch;row++)for(let col=0,k=(y0+row)*w+x0;col<cw;col++,i+=4,k++){
  const edit=multi?edits[LumaPhoto.slotAt(side.length,p.photoLayout,(x0+col)/w,(y0+row)/h)]:photos.length>1?edits[0]:p;let b=(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/255;
  b=LumaPhoto.exposure(b,edit);
  v[k]=Math.round(255*b);
  if(rgb){
   const sky=k/(w*h)<.47,clr=sky?[.53,.81,1]:[.24,.7,.69],mix=clamp(1.7*b-.45,0,1);
   for(let j=0;j<3;j++){
    let u=custom?a[i+j]/255:b*(clr[j]+(1-clr[j])*mix);
    if(!custom&&b>.69){
     const mix=clamp((b-.69)/.12,0,1);u=u*(1-mix)+mix*(b*[1,.88,.67][j]+(b-.69)*[0,.25,.49][j])
    }
    if(custom)u=LumaPhoto.exposure(u,edit);
    rgb[3*k+j]=Math.round(clamp(u,0,1)*255);a[i+j]=rgb[3*k+j]
   }
  }else if(show)a[i]=a[i+1]=a[i+2]=v[k]
 }
 if(!preview)yield (y0*w+ch*(x0+cw))/(h*w);
 }
 if(show){
  const selectedTop=hasTop()&&photos.length>1&&activePhoto===p.lunaPhoto;
  const count=side.length||1,q=LumaPhoto.slots(count,p.photoLayout)[side.indexOf(activePhoto)]||LumaPhoto.slots(1)[0];show.width=Math.round(w*q.w);show.height=Math.round(h*q.h);
  let c=show.getContext('2d');c.putImageData(buf,-Math.round(q.x*w),-Math.round(q.y*h));
  const overview=panel.querySelector('[data-photo-overview]');if(overview){overview.width=w;overview.height=h;overview.style.cssText='width:100%;max-height:260px;object-fit:contain';const g=overview.getContext('2d');g.putImageData(buf,0,0);if(d.circle){g.globalCompositeOperation='destination-in';g.beginPath();g.arc(w/2,h/2,w/2,0,2*pi);g.fill();g.globalCompositeOperation='source-over'}if(!selectedTop)LumaPhoto.outlineSelection(g,w,h,count,p.photoLayout,side.indexOf(activePhoto))}
  if(selectedTop){
   const t=sampleTop(true);show.width=show.height=t.w;
   const pixels=c.createImageData(t.w,t.h);
   for(let j=0;j<t.p.length;j++)pixels.data.set([t.p[j],t.p[j],t.p[j],255],4*j);
   c.putImageData(pixels,0,0);c.globalCompositeOperation='destination-in';
   c.beginPath();c.arc(t.w/2,t.w/2,t.w/2,0,2*pi);c.fill();c.globalCompositeOperation='source-over'
  }
  if(d.circle&&count===1){c.globalCompositeOperation='destination-in';c.beginPath();c.arc(w/2,h/2,w/2,0,2*pi);c.fill()}
  let inset=p.colour?1:p.band*w/d.lightWidth;c.globalCompositeOperation='source-over';c.strokeStyle='#e6be78';c.lineWidth=1.6;
  if(selectedTop){
   const t=sampleTop(true);show.width=show.height=t.w;
   const pixels=c.createImageData(t.w,t.h);
   for(let j=0;j<t.p.length;j++)pixels.data.set([t.p[j],t.p[j],t.p[j],255],4*j);
   c.putImageData(pixels,0,0);c.globalCompositeOperation='destination-in';
   c.beginPath();c.arc(t.w/2,t.w/2,t.w/2,0,2*pi);c.fill();c.globalCompositeOperation='source-over'
  }
  if(d.circle&&count===1){c.beginPath();c.arc(w/2,h/2,w/2-inset,0,2*pi);c.stroke()}
  else if(count===1&&!d.fan&&!selectedTop)c.strokeRect(d.tube?-4:inset,inset,d.tube?show.width+8:w-2*inset,h-2*inset);
  // Show the open fan over the crop: everything outside the blades is not printed.
  if(d.fan){const f=d.fan,k=w/f.W,cx=w/2,cy=h*(1+f.yb/f.H),half=Math.min(f.A/2+.6/f.r0,pi/2);for(const g of [c,overview?.getContext('2d')].filter(Boolean)){g.save();g.beginPath();g.rect(0,0,w,h);g.arc(cx,cy,f.R*k,-pi/2-half,-pi/2+half);g.arc(cx,cy,f.r0*k,-pi/2+half,-pi/2-half,true);g.closePath();g.fillStyle='rgba(20,28,38,.62)';g.fill('evenodd');g.restore()}}
 }
 return {w,h,p:v,rgb,top:hasTop()?sampleTop(preview):null}
}
const workerURL=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'}));
function draw(refit=false){

 if(!data||loading||err){if(tab===1)sample(true);return}
 let img=sample(true);
 try{display?.show(p,data,mode,lit,img,refit)}catch(e){console.error(e);msg('Preview failed. '+e.message)}
}
function status(){
 refreshEstimate();
 $('save').disabled=!!dlTask;$('panel').inert=!!dlTask;$('tabs').inert=!!dlTask;for(const k of ['reset','load','printFiles','guide','check'])$(k).disabled=!!dlTask;
 let problems=err||data?.issues?.join(' · '),cut=d.cutError;
 $('status').className='status '+(loading?'wait':problems||cut?'error':'');$('sceneWait').hidden=!loading;
 $('status').querySelector('span').textContent=loading?'Checking part fit…':problems?'Check the layout before printing':cut?'Review the light fit':d.fan?'Fan parts ready · print the fit test first':data.checks+' fit checks · No overlaps found';
 for(let b of root.querySelectorAll('[data-dl]'))b.disabled=!!dlTask||(waitingForPhoto&&['stl','3mf','picture','photo3mf','proof'].includes(b.dataset.dl))||(!!cut&&['3mf','frame','stl'].includes(b.dataset.dl))||((loading||!!problems)&&!['test','picture'].includes(b.dataset.dl));
 if($('checks'))$('checks').textContent=loading?'Rebuilding geometry…':problems||cut||(d.fan?d.fan.n+' blades, one pin, one cap and one clip'+(d.fan.stand?', plus the stand. ':'. ')+'Print the fit test first: the blades must turn freely and the cap must snap on.':'')||data.parts.length+1+' printable parts. '+data.checks+' pair checks passed. '+(d.tea?'Includes the stand, lights and picture envelope. Test the slot and stability on a print.':'Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print.')
}
function build(){
 clearTimeout(wait);previewTask?.terminate();
 // The fan is built in the page itself: it has no housing to fit-check in the geometry engine.
 if(d.fan){previewTask=null;loading=false;err=fanIssues(p).join(' ');data={fan:true,parts:[],refs:[],ribs:[],issues:[],checks:0};if(err)msg(err);else draw(true);status();refreshEstimate();return}
 loading=true;err='';status();
 wait=setTimeout(()=>{
  let w=previewTask=new Worker(workerURL);
  function finish(r){
   if(previewTask!==w)return;
   w.terminate();previewTask=null;loading=false;err=r.error||'';data=r.data||null;
   if(err)msg(err);else draw(true);status();refreshEstimate()
  }
  w.onmessage=e=>finish(e.data);w.onerror=e=>finish({error:e.message||'Geometry worker stopped. Open the saved file in a desktop browser.'});w.postMessage({kind:'show',p})
 },95)
}
function stop(){dlTask?.terminate();dlTask=null;$('task').hidden=true;status()}
// One worker job. Resolves with the finished file, rejects with the reason, stays pending when cancelled.
function work(kind,extra){
 return new Promise(async(ok,no)=>{
 const w=dlTask=new Worker(workerURL);status();
 w.onmessage=({data:r})=>{
  if(dlTask!==w)return;
  if(r.status){task(r.status,r.progress);return}
  w.terminate();if(r.error)no(Error(r.error));else ok(r)
 };
 w.onerror=e=>{if(dlTask===w){w.terminate();no(Error(e.message||'Export failed. Try a coarser image spacing.'))}};
 try{
  await tick();if(dlTask!==w)return;
  if(kind==='save'){keepPhotoEdit();w.postMessage({kind,p,photo:custom,photos:photos.map(q=>q.src),checks,waitingForPhoto});return}
  if(kind==='bundle'){w.postMessage({kind,p:extra,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},extra.files.map(f=>f.data));return}
  let img=null;
  if(!['test','frame','standmf','stand','fantest'].includes(kind)&&!(kind==='3mf'&&p.colour)){
   const tiles=sampleTiles(false);
   for(;;){
    let t=tiles.next();if(t.done){img=t.value;break}
    task('Sampling image',Math.round(3+9*t.value));await tick();if(dlTask!==w)return
   }
  }
  if(!img&&hasTop()&&['frame','3mf'].includes(kind))img={top:sampleTop(false),p:new Uint8Array()};
  w.postMessage({p,img,kind,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},img?[img.p.buffer,...(img.rgb?[img.rgb.buffer]:[])]:[])
 }catch(e){if(dlTask===w)no(e)}
 })
}
async function run(kind){
 if(dlTask)return;
 task(kind==='save'?'Collecting settings':'Preparing export',2);
 try{const r=await work(kind);stop();notifyDone(r.name,r.file)}catch(e){stop();msg(e.message)}
}
// Print files for the chosen slicer, the design file with every setting and photo, and the photos, in one ZIP.
async function everything(){
 if(dlTask)return;
 if(waitingForPhoto){msg('Choose the original photo first.');return}
 if(loading||err||data?.issues?.length||d.cutError){msg('Check the layout before downloading everything.');return}
 task('Preparing export',2);
 try{
  const stl=globalThis.LumaSettings.slicer==='stl',kinds=d.fan?['fan']:[stl?'stl':'3mf',...(p.colour?['photo3mf']:[])],files=[];
  for(const kind of kinds){const r=await work(kind);files.push({name:'Print files/'+r.name,data:await r.file.arrayBuffer()})}
  const design=await work('save');files.push({name:'Design/Luma_'+design.name,data:await design.file.arrayBuffer()});
  const title=families[p.shape],r=await work('bundle',{files,photos:photos.map(q=>q.src),title,readme:globalThis.LumaSettings.everythingNotes(title+' · Simple DIY',true,photos.length)});
  stop();notifyDone(r.name,r.file)
 }catch(e){stop();msg(e.message)}
}
function lowResText(){
 if(!photos.length)return '';
 const edits=(p.photoEdits||[]).map((e,i)=>i===activePhoto?{zoom:p.zoom,rotation:p.rotation}:e);
 return LumaPhoto.softNote(photos.map(q=>q.img),edits,d.lightWidth,d.lightHeight,p.photoLayout,'box warn')
}
const lowRes=()=>'<div id="lowRes">'+lowResText()+'</div>';
const everythingButton=()=>globalThis.LumaSettings.everything();
function diyFiles(){
 const stl=globalThis.LumaSettings.slicer==='stl',rows=[['Picture',p.colour?'Separate colour file':'Included'],[d.tea?(p.frame?'Frame':'No frame'):d.globe?'Base and diffuser':'Housing, diffuser and rim',d.tea?'':(data?.parts?.length||'')+' parts'],['Stand',d.tea?'LED tea-light':(d.tube?plinths:feet)[p.stand]]];
 if(hasTop())rows.push(['Top photo','White disc · included']);
 return globalThis.LumaSettings.fileList(rows,stl?'ZIP with one STL per part and the build guide':bedInfo(p).large?'ZIP with one 3MF per part':'One ready 3MF project, one plate per part')
}
function toolbar(){
 $('return').hidden=mode===0;
 $('light').hidden=![0,1,4,6,7].includes(mode);
 $('views').innerHTML=previewViews(!!d.tea,d.tube,!!d.fan).map(([i,name])=>'<button data-mode="'+i+'"'+active(mode===i)+'>'+name+'</button>').join('');
 $('tabs').innerHTML=settingTabs.map(([i,name])=>'<button data-tab="'+i+'" aria-pressed="'+(tab===i)+'"'+active(tab===i)+'>'+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[settingTabs.findIndex(([id])=>id===i)][0])+'<span>'+name+'</span></button>').join('');
 $('eyebrow').textContent='0'+(p.shape+1)+'   /   '+['RECTANGLE','CIRCLE','CYLINDER','SPHERE','FOLDING FAN'][p.shape];
 $('family').textContent=families[p.shape]+'  ·  '+(d.fan?fanTips[d.fan.tip]:styles[p.style]);
 $('light').setAttribute('aria-pressed',String(lit));$('light').lastElementChild.textContent=lit?'Lamp on':'Lamp off';
 const size=bodySize();
 let text=[
  ['Assembled lamp',d.globe?'One continuous shell rests in the bottom seat. Lift the globe straight up to access the light.':hasTop()?'The photo disc rests in the top ring. Lift it out before moving the lamp.':d.tube?'The wraparound picture slides over a separate opal sleeve under the cap.':'Lift the lamp out of its stand and release the snap bezel to change your picture.'],
  ['The display side',d.tube?'The picture wraps once around the tower. Its seam faces the back.':'A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit.'],
  !p.fastener?['Snap-in cover',d.latches.length+' release windows. Unplug the lamp and gently press each tab inwards while lifting the edge.']:['Five recessed M3 screws',d.tube?'Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.':'The screws engage heat-set inserts in the lighting housing.'],
  ['Inside · USB lighting',globalThis.Wind.label(d.route)+' · '+globalThis.Wind.details(d.route)+' The teal cable leaves through the bottom of the cover and runs back through the stand.'],
  ['Light placement',globalThis.Wind.label(d.route)+(p.kit?' · Check the plug and cable bend before fixing the disc.':d.tube?' · Start with the USB end at the foot and wrap upwards.':' · Follow the layout in Light. '+globalThis.Wind.details(d.route))],
  ['Bottom exit','Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside.'],
  ['Assembly order',d.globe?'Seat the diffuser over the light, then lower the globe onto its base.':hasTop()?'Seat the diffuser and cylinder. Fit the top ring and place the disc relief up.':d.tube?'Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.':'From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently.'],
  ['Picture relief',lit?'Simulated backlight through the relief and '+(p.colour?'CMY layers. ':'white filament. ')+'LED placement and scattering affect brightness. Switch off to inspect the surface.':'Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief.'],
  ['Picture on the bed',d.globe?'Print opening down. Check supports inside the crown and under the lower curve before slicing.':d.tube?'The sleeve stands on its full circular edge. Check a brim in your slicer.':p.colour&&!p.vertical?'Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.':p.vertical?p.brace?'Gold marks the removable print aids. They print in the same filament as the picture.':'Upright without braces. Add your own support in the slicer.':'The smooth side rests on the bed. The image relief faces up.'],
  [(d.tube?plinths:feet)[p.stand]+(d.tube?' base':' stand'),standNote()+' Drag to rotate. Select Lamp to return.'],
 ][mode];
 if(d.tea&&mode!==7&&mode!==8)text=[mode===9?'LED tea-light '+(d.tube?'base':'stand'):(p.frame?'Open-frame picture':'Frameless picture'),(p.frame?'The open frame sits in its matching tea-light stand.':d.tube?'The sleeve sits in a ring seat around the lights.':'The picture stands in a 9 mm slot in front of the lights.')+' '+d.route.name+'. '+teaWarning];
 if(d.fan)text={0:['Folding fan',d.fan.n+' separate blades turn on one pin. No frame. Drag to rotate.'],1:['The picture side','Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line.'],6:['Fan parts','Blades, pin, snap-on cap, open-angle clip'+(d.fan.stand?' and stand':'')+', laid out beside each other.'],7:['Picture relief',lit?'Simulated light from behind the blades. Switch off to inspect the surface.':'Dark areas print thicker. Switch on the light to see the picture.']}[mode]||['Folding fan',''];
 $('viewTitle').textContent=text[0];$('caption').textContent=text[1];$('metric').textContent=d.fan?'R '+d.fan.R+' mm · '+d.fan.n+' blades':d.tea?picSize()+' mm':mode===9?'Fits '+size+' mm':(mode>=7?picSize():size)+' mm'
}
function bodySize(){if(d.globe)return "Ø "+rnd(Math.max(d.w,2*d.A))+" × "+rnd(d.zt);if(d.fan)return [d.fan.width,d.fan.height,d.fan.thick].map(rnd).join(' × ');return (d.round?'Ø ':'')+[2*d.A,...(d.round?[]:[2*d.B]),d.tube?d.zt+3.75:d.F].map(rnd).join(' × ')}
function picSize(){return (d.round?'Ø ':'')+d.w+(d.circle?'':' × '+d.h)}
const button=(k,v,t)=>'<button data-key="'+k+'" data-val="'+v+'"'+active(p[k]===v)+'>'+t+'</button>';
const seg=(k,options,fn=x=>x)=>'<div class="segment">'+options.map(x=>button(k,x,fn(x))).join('')+'</div>';
function num(k,t,unit='mm'){
 let [a,b,c]=bounds[k];if(k==='band'&&d.tube)a=5;
 return '<label>'+t+'<div class="num"><input type="number" id="'+k+'" min="'+a+'" max="'+b+'" step="'+c+'" value="'+p[k]+'"><span>'+unit+'</span></div></label>'
}
const pair=(...a)=>'<div class="two">'+a.join('')+'</div>';
const range=(k,n)=>'<label class="field"><span>'+n+'</span><input type="range" id="'+k+'" min="'+bounds[k][0]+'" max="'+bounds[k][1]+'" step="'+bounds[k][2]+'" value="'+p[k]+'"><output id="o'+k+'">'+p[k]+'</output></label>';
const select=(k,opts,text,fn=x=>x)=>'<label class="field">'+text+'<select id="'+k+'">'+opts.map(i=>'<option value="'+i+'"'+selected(p[k]===i)+'>'+fn(i)+'</option>').join('')+'</select></label>';
const row=(a,b)=>'<div class="result"><span>'+a+'</span><b>'+b+'</b></div>';
const heading=(name,link,id)=>'<div class="between"><h3>'+name+'</h3>'+(link?'<button class="link" id="'+id+'">'+link+'</button>':'')+'</div>';
const note=t=>'<p class="note">'+t+'</p>';
const down=(id,t,primary=false)=>'<button class="full '+(primary?'primary':'secondary')+'" data-dl="'+id+'">'+t+' ↓</button>';
const checkbox=(k,t)=>'<label class="checkline"><input type="checkbox" id="'+k+'" '+(p[k]?'checked':'')+'>'+t+'</label>';
function bedWarning(){
 const b=bedInfo(p);
 if(b.large)return '<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>';
 if(b.near)return '<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>';
 return ''
}
function standNote(){
 if(p.stand===11)return d.tube?'Low rounded ring with a rear cable exit. Test balance with the actual lamp.':'Minimal · '+rnd(d.circle?1.3*d.A:1.97*d.A)+' mm wide × '+rnd(Math.max(d.F+10,(d.h+26)*.272))+' mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.';
 if(p.stand>=8)return ['A slim plinth and recessed foot create a fine shadow line.','The trunk divides into branches beneath the seat. Adjust their spread and lean.','A sculpted stem rises into the cradle. Adjust the height, thickness and lean.'][p.stand-8]+' Check balance at the chosen dimensions.'

 return (d.tube?['A low ring seats the cable base.','Three splayed legs under one ring.','Eight open arches run around the base.','A continuous hourglass profile.','Diagonal struts form an open lattice.','Twelve swept vanes link two rings. Check bridges below the upper ring.','A ripple of vertical fins around a flared foot.','Two tilted rings cross over a recessed drum. Use local supports under the rings.']:['A continuous shallow groove runs along the rounded base.','Two separate angled feet. Fit one under each side.','The arch supports the lamp in a saddle across its crown.','A flared pedestal cups the lower edge.','The crossed beams terminate in slotted tips.','The lamp drops directly into the oval. Check support under the upper curve.','The grooved fins support the lamp directly.','Slide the edge into the crescent with its long arm opposite the cable exit.'])[p.stand]
}
function standPicker(){
 const paths=d.tube?['M4 23H56V29H4Z','M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14','M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z','M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z','M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z']:['M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z','M14 11H22L15 29H4ZM46 11H38L45 29H56Z','M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z','M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z','M5 6H16L55 29H44ZM55 6H44L5 29H16Z'];
 paths.push(...(d.tube?[
 'M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z',
 'M4 5H56V9H4ZM4 26H56V30H4Z'+Array.from({length:8},(_,j)=>'M'+(7+j*6)+' 9q'+(j<4?5:-5)+' 9 0 17h3q'+(j<4?5:-5)+' -8 0 -17Z').join(''),
 'M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z'
 ]:[
 'M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z',
 'M4 27H56V30H4Z'+[9,15,22,17,11,8,12,22,19,12].map((n,j)=>'M'+(5+5*j)+' 27v-'+n+'h3v'+n+'Z').join(''),
 'M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z'
 ]));
 paths.push('M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z',
  'M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z',
  'M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z');
 paths.push('M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z');
 return '<div class="stands">'+paths.map((path,i)=>button('stand',i,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+path+'"/></svg>'+(d.tube?plinths:feet)[i])).join('')+'</div>'
}
function colours(){
 return globalThis.LumaSettings.colourControls(p,{
  heading:t=>heading(t,'Reset','resetColour'),segments:(k,options)=>seg(k,options.map(([,v])=>v),v=>options.find(([,n])=>n===v)[0]),
  range:(k,t)=>k==='pitch'?select(k,choices.pitch,t,i=>i.toFixed(2)+' mm'):range(k,t),checkbox,note,proof:'<div class="box"><b>Try all three on one strip</b>'+down('proof','Colour test strip · 3MF')+'</div>'
 })
}
function method(){
 return heading('Choose picture type','Reference settings','preset')+
 '<div class="segment">'+button('colour',0,'Monochrome')+button('colour',1,'Full colour')+'</div>'+
 (p.colour&&(d.tube||p.vertical)?'<div class="box warn">'+LumaPhoto.warning+'</div>':'')+(p.colour?colours():note(d.tube?'Luna prints upright. Choose monochrome for lower colour-change waste.':'Print upright with removable braces or choose flat below.'))
}
function illumination(){
 return '<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div>'+
 '<details><summary>Backlight simulation</summary>'+range('exposure','Intensity')+range('scatter','Scattering')+note('Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.')+'</details>'
}
function prep(){
 return heading('Picture setup','Print view ↗','bed')+
 (d.tube?note('Upright on the bottom ring. Check brim and seam placement.')+(p.colour?'<div class="box warn">'+LumaPhoto.warning+'</div>':''):p.colour&&!p.vertical?note('Flat · 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer.'):seg('vertical',[true,false],x=>x?'Vertical':'Flat')+(p.vertical?checkbox('brace','Include four removable braces')+note('0.12 mm layers · full infill. Remove the braces after printing.'):''))
}
function meshControls(){
 return heading('File size')+seg('compact',[true,false],x=>x?'Compact':'Original')+
 note(p.compact?'Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.':'Uses the Studio 6 triangulation. Large files can take longer to open and slice.')+
 (p.colour&&p.compact?checkbox('cluster','Group colour dots for smaller files')+
 note(p.cluster?'Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.':'Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time.'):'')
}
function picButton(){return globalThis.LumaSettings.slicer==='stl'&&!p.colour?'':down('photo3mf',p.colour?(globalThis.LumaSettings.slicer==='stl'?'Colour picture set (ZIP)':'CMY + white picture 3MF'):'Monochrome picture 3MF',true)}
function printSections(){return '<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!printAssembly+'">Print files</button><button id="printAssembly" aria-pressed="'+printAssembly+'">Assembly</button></div>'}
// Settings for the folding fan. It has no housing, frame or built-in light, so it gets its own plain panels.
function shapeCards(fanIcon){
 const svg=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',fanIcon];
 return heading('Lamp shape')+'<div class="cards">'+families.map((name,i)=>button('shape',i,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+svg[i]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+name+'<small>'+['Rectangle','Circle','Cylinder','Sphere','Folding fan'][i]+'</small>')).join('')+'</div><hr>'
}
function fanFiles(){
 const f=d.fan,stl=globalThis.LumaSettings.slicer==='stl';
 return globalThis.LumaSettings.fileList([['Blades',f.n+' · numbered'],['Pin, cap and clip','One plate'],['Stand',f.stand?'Fan stand':'No stand']],stl?'ZIP with one STL per plate and the build notes':'One ready 3MF project, one plate per group')
}
function lightPreview(){
 return heading('Light preview')+'<div class="segment" role="group" aria-label="Light preview">'+[['Daylight',0],['Warm white',1],['Off',2]].map(([name,v])=>'<button data-glow="'+v+'"'+active(v===2?!lit:lit&&p.glow===v)+'>'+name+'</button>').join('')+'</div>'+note('The preview colour is an estimate. Your lamp or bulb decides the real colour.')
}
function fanScreen(){
 const f=d.fan,slicer=globalThis.LumaSettings.slicer;
 if(tab===0)return heading('Fan size')+pair(num('fanR','Fan radius'),num('fanBlades','Blades',''))+pair(num('fanAngle','Opening','°'),'<div>'+note('10–15 blades · 120–160°.')+'</div>')+
  heading('Blade tip')+seg('fanTip',[0,1,2,3],i=>fanTips[i])+
  '<div class="box">'+row('Open fan',rnd(f.W)+' × '+rnd(f.H)+' mm')+row('One blade',rnd(f.bladeW)+' × '+rnd(f.bladeL)+' mm')+row('Stack on the pin',rnd(f.S)+' mm')+row('Frame','None · frameless')+'</div>'+
  note('The blades are the picture. They fold together on one pin and open again in the same order.')+bedWarning()+
  heading('Stand','Edit stand ↗','standSettings')+note(f.stand?'Two-arm fan stand':'No stand')+'<hr>'+
  heading('Your lithophane','Edit photo ↗','edit')+'<button class="upload full" id="pick">'+(custom?'Add photos':'Add your own photo')+'</button>';
 if(tab===2)return heading('Frame')+note('The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.')+'<hr>'+heading('Colours')+
  '<div class="colors"><label><input id="col3" type="color" value="'+p.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+p.cols[0]+'">Pin, clip and stand</label></div>'+note('Use translucent white for the blades.');
 if(tab===6)return heading('Stand')+seg('fanStand',[true,false],v=>v?'Fan stand':'No stand')+
  note(f.stand?'A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base '+rnd(2*(f.ra+30))+' × '+rnd(f.depth)+' mm. Check that it stands firmly.':'No stand: lean the open fan safely or hold it against the light.');
 if(tab===4)return lightPreview()+heading('Lighting')+note('The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.')+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+range('dimmer','Preview brightness');
 if(printAssembly)return printSections()+heading('Fan assembly')+
  ['Print the fit test first: two plain blades, the pin and the cap.','Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.','Press the cap onto the split end of the pin until it snaps.','Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.',...(f.stand?['Lower the open fan into the stand: the two outer blades sit in the two arms.']:[])].map((t,i)=>'<p><b>'+(i+1)+'.</b> '+t+'</p>').join('')+
  '<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes ↓</button>';
 return printSections()+globalThis.LumaSettings.exportCentre('project')+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order · <span data-action-text>View estimate</span><span data-price></span> →</button>'+
  heading('Free DIY print files','Assembly ↗','showGuide')+'<div id="checks" class="box"></div>'+fanFiles()+bedWarning()+
  down('fan',slicer==='stl'?'Fan STL kit + notes (ZIP)':'Fan kit 3MF',true)+down('fantest',slicer==='stl'?'Fit test STLs (ZIP)':'Fit test 3MF')+everythingButton()+
  note('Monochrome · blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.')+
  note('These parts have not been test printed for your printer. Print the fit test first.')+'<button id="fanNotes" class="link">Save the build notes ↓</button>'
}
function fanPicture(res){
 return heading('Picture',custom||waitingForPhoto?'Clear photos':'Reset edits','sample')+
 '<button class="upload full" id="pick">'+(waitingForPhoto?'Choose original photo':custom?'Add photos':'Upload a photo')+'</button>'+
 photoChoices()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+
 note('The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.')+lowRes()+'<hr>'+
 heading('Crop','Reset crop','resetCrop')+range('zoom','Zoom')+range('dx','Horizontal')+range('dy','Vertical')+seg('rotation',choices.rotation,i=>i+'°')+
 '<div class="two">'+['mirror','invert'].map((k,i)=>'<button data-key="'+k+'" data-val="'+(!p[k])+'"'+active(p[k])+'>'+['Mirror','Invert tones'][i]+'</button>').join('')+'</div>'+
 heading('Image tones','Reset this photo','resetPhoto')+range('brightness','Brightness')+range('contrast','Contrast')+range('gamma','Gamma')+
 '<hr>'+heading('Thickness')+pair(num('lo','Lightest'),num('hi','Darkest'))+note('Thinner blades keep the stack on the pin short. Dark pixels print thicker.')+
 '<button id="review" class="primary full">Review print files →</button>'
}
function screen(reset=false){
 applyPhotoDefaults();
 const scroll=reset?0:panel.scrollTop,expand=reset?[]:[...panel.querySelectorAll('details[open] summary')].map(t=>t.textContent);toolbar();
 let res=resolution(p,false),c=palette(p);
 let text='';
 const fanIcon='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';
 if(d.fan&&tab!==1){text=(tab===0&&!sync?shapeCards(fanIcon):'')+fanScreen()}
 else if(d.fan){text=fanPicture(res)}
 else if(tab===0){
 let svg=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',fanIcon];
 text=(sync?'':heading('Lamp shape')+'<div class="cards">'+families.map((name,i)=>button('shape',i,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+svg[i]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+name+'<small>'+['Rectangle','Circle','Cylinder','Sphere','Folding fan'][i]+'</small>')).join('')+'</div><hr>')+
 heading('Lithophane size',!d.round?(p.lock?'Unlock ratio':'Lock ratio'):'', 'lock')+
 (d.globe?num('diam','Globe diameter')+globeControls():d.tube?pair(num('diam','Edge diameter'),num('tall','Height')):d.circle?'<div class="two">'+num('d','Diameter')+'<div>'+note('The image crops to a circle.')+'</div></div>':pair(num('w','Width'),num('h','Height')))+
 (p.shape===2&&!d.tea?lunaControls():'')+
 (d.cutError?'<div class="box warn">'+d.cutError+' <button id="cutEdit" class="link">Edit light ↘</button></div>':'')+note('80–350 mm per picture dimension.'+(d.tea?'':' The bottom cable exit stays the same size.'))+
 '<div class="box">'+(d.tea?row('Frame',p.frame?'Open · M3 screws':'None · frameless'):row('Housing, no stand',bodySize()+' mm'))+row('Picture edge',p.edge+' mm')+(d.tube?row('Wrap length',rnd(d.lightWidth)+' mm'):'')+'</div>'+
 bedWarning()+(d.tea?'':fastening())+
 heading('Lighting','Change lighting ↗','cutEdit')+note(globalThis.Wind.label(d.route))+
 heading('Stand','Edit stand ↗','standSettings')+note(d.tea?(d.tube?'LED tea-light ring base':'LED tea-light stand'):(d.tube?plinths:feet)[p.stand])+
 '<hr>'+
 heading('Your lithophane','Edit photo ↗','edit')+'<button class="upload full" id="pick">'+(custom?'Add photos':'Add your own photo')+'</button>'+
 (d.tea?'':'<details><summary>Light and cable fit</summary>'+ledControls()+'</details>')
 }else if(tab===1){
 text=heading('Picture',custom||waitingForPhoto?'Clear photos':'Reset edits','sample')+
 '<button class="upload full" id="pick">'+(waitingForPhoto?'Choose original photo':custom?'Add photos':'Upload a photo')+'</button>'+
 photoChoices()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+lowRes()+method()+illumination()+
 note((d.globe?'Keep faces near the equator. The photo narrows towards the crown. ':d.tube?'Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ':'')+(p.colour?'The crop shows the image inside the border.':'The fine line marks the border. Dark pixels print thicker.'))+precision(res)+'<hr>'+
 heading('Crop','Reset crop','resetCrop')+range('zoom','Zoom')+range('dx','Horizontal')+range('dy','Vertical')+seg('rotation',choices.rotation,i=>i+'°')+
 '<div class="two">'+['mirror','invert'].map((k,i)=>'<button data-key="'+k+'" data-val="'+(!p[k])+'"'+active(p[k])+'>'+['Mirror','Invert tones'][i]+'</button>').join('')+'</div>'+
 heading('Image tones','Reset this photo','resetPhoto')+(p.colour?range('blend','Colour dither')+note('Increase to soften colour bands. Reduce for smoother solid areas and smaller files.'):'')+range('brightness','Brightness')+range('contrast','Contrast')+range('gamma','Gamma')+
 '<hr>'+heading('Thickness and border')+pair(num('lo','Lightest'),num('hi','Darkest'))+pair(num('edge','Edge thickness'),num('band','Flat border'))+
 note(d.tea&&p.frame?'The open frame and stand follow the picture size. Reprint matching parts after changing the edge.':d.tea?'The stand seat follows the picture edge thickness. Reprint the stand after changing it.':'The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.')+'<hr>'+prep();
 text+='<button id="review" class="primary full">Review print files →</button>'
 }else if(tab===6){
 text=heading('Stand',mode===9?'Show lamp ↗':'Inspect stand ↗','isolate')+
 (d.tea?'<div class="box"><b>'+(d.tube?'LED tea-light ring base':'LED tea-light stand')+'</b><p>'+(p.frame?'The stand seat follows the selected open frame.':d.tube?'The ring seat follows the picture diameter.':'The slot follows the picture width and edge thickness.')+'</p></div>'+note('The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.')+'<button class="secondary full" id="cutEdit">Change lighting ↗</button>':standPicker()+baseControls()+note(standNote()))+
 '<button class="secondary full" id="standFinish">Edit stand finish ↗</button>';
 }else if(tab===2&&d.tea){
 const ink=p.matchBase?0:p.standInk;
 text=heading(p.frame?'Frame and stand colour':'Stand colour')+'<div class="colors">'+[...new Set([...(p.frame?[0]:[]),ink,3])].map(i=>'<label><input id="col'+i+'" type="color" value="'+p.cols[i]+'">'+(i===3?'Picture':i===0&&p.frame?(ink===0?'Frame + stand':'Frame'):'Stand')+'</label>').join('')+'</div>'+
 note('The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.')+
 note('Use translucent white for the picture.');
 }else if(tab===2){
 const n=p.style===1?p.pin:p.style===2?p.tide:1,k=['','','','wood','metal','marble'][p.style];
 const cards=[p.cols[0],'linear-gradient(0deg,'+p.cols[0]+' 40%,'+p.cols[1]+' 40% 53%,'+p.cols[0]+' 53%)','radial-gradient(130% 85% at 20% 5%,'+p.cols[0]+' 42%,'+p.cols[1]+' 44% 64%,'+(p.tide>2?p.cols[2]:p.cols[0])+' 66% 80%,'+p.cols[0]+' 82%)','repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)','linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)','linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)'];
 const chips=arr=>'<div class="grid">'+arr.map(i=>button('style',i,'<i style="background:'+cards[i]+'"></i>'+styles[i])).join('')+'</div>';
 text=heading('Colour patterns')+chips([0,1,2])+heading('Material finishes')+chips([3,4,5])+'<hr>';
 if(n>1)text+=heading('Frame colours')+seg(p.style===1?'pin':'tide',[2,3,4],i=>i+' colours')+note(n===4?'The fourth accent uses the same filament as the picture and diffuser.':'The picture and diffuser share the light parts swatch below.');
 if(k)text+=heading(styles[p.style]+' texture')+seg('grain',[0,1,2],i=>grains[p.style-3][i])+select('texture',[.65,1,1.35],'Cut depth',i=>['Fine · up to 0.40 mm','Standard · up to 0.61 mm','Bold · up to 0.82 mm'][[.65,1,1.35].indexOf(i)])+checkbox('smoothBack','Smooth rear face · faster slicing')+
 (p.shape===2?checkbox('smoothCap','Smooth cap face · faster slicing'):'')+
 note(p.shape===2?'Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.':p.smoothBack?'Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.':'The 3MF uses a 45° bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.')+
 '<hr>'+heading(styles[p.style]+' finish')+seg(k,[0,1,2],i=>materials[p.style-3][i][0])+checkbox('monoView','Use a single custom filament colour')+note('Custom colour turns off the simulated material and keeps the printed relief.');
 if(!k)text+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+presets.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label>';
 text+='<div class="colors">'+[0,1,2,3].filter(i=>i===3||(!k||p.monoView)&&i<n).map(i=>'<label><input id="col'+i+'" type="color" value="'+p.cols[i]+'">'+['Body','Accent','Outer band',n===4?'Light + stripe':'Light parts'][i]+'</label>').join('')+'</div>'+
 note('Use translucent white for the picture and diffuser.')+
 checkbox('matchBase','Match stand to frame')+
 (!p.matchBase?select('standInk',[1,2,3],'Stand filament',i=>'Slot '+(i+1)+' · '+p.cols[i])+
 (p.standInk>=n&&p.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+p.standInk+'" value="'+p.cols[p.standInk]+'"></label>':'')+note('Stand uses the selected slot. Shared accents use the same filament.'):'')+
 '<div class="box">'+row('Distinct filaments',new Set(c).size+' of 4')+row('Frame finish',styles[p.style])+'</div>'
 }else if(tab===4){text=lightPreview()+ledControls()}else if(tab===3&&printAssembly){text=printSections()+buildPanel()}else{
 text=printSections()+globalThis.LumaSettings.exportCentre('project')+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order · <span data-action-text>View estimate</span><span data-price></span> →</button>'+heading('Free DIY print files','Assembly ↗','showGuide')+'<div id="checks" class="box"></div>'+
 lowResText()+qualityPanel()+((d.tube||p.vertical)&&p.colour?'<div class="box warn">'+LumaPhoto.warning+'</div>':'')+heading(p.colour?(d.tube||p.vertical?'Full colour · vertical':'Full colour · flat'):'Monochrome','Edit photo ↗','edit')+prep()+meshControls()+bedWarning()+diyFiles()+(globalThis.LumaSettings.slicer==='stl'?down('stl','Complete STL kit + guide',true):down('3mf',bedInfo(p).large?'Individual 3MFs · ZIP':d.tea?(p.frame?'Frame + stand'+(p.colour?'':' + picture')+' 3MF':p.colour?'Stand 3MF':'Stand + picture 3MF'):p.colour?'Frame, stand and diffuser 3MF':'Lamp + picture 3MF',true))+everythingButton()+
 heading('Single parts and tests')+picButton()+(globalThis.LumaSettings.slicer==='stl'?'<button class="secondary full" data-dl="picture">Picture STL ↓</button>':p.colour||d.tea?'':down('frame',bedInfo(p).large?'Frame only · 3MFs in ZIP':'Frame only · 3MF'))+(d.tea?'':down('test',globalThis.LumaSettings.slicer==='stl'?'Fit test STLs (ZIP)':'Fit test 3MF'))+
 (!d.tea&&p.style>=3?note(p.shape===2?'If slicing is slow, use Finish to smooth the cap or rear face.':p.smoothBack?'Smooth rear face enabled.':'Textured cover and rim or cap · 45° bridge angle in 3MF. For faster slicing, choose Finish → Smooth rear face.'):'')+
 (towerSupports(p)?note('The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip.'):'')+
 (standSupports(p)?note('The Simple stand uses automatic '+(d.tube?'normal':'tree')+' supports in 3MF. Enable supports on the stand when using STL.'):'')+
 heading('Stand only')+(globalThis.LumaSettings.slicer==='stl'?'<button class="secondary full" data-dl="stand">Stand STL ↓</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF ↓</button>')+
 note('Check sliced layers for gaps or floating areas. The starting profile uses 256 × 256 mm plates.'+(bedInfo(p).large?' Switch to a suitable printer before slicing. Keep the scale at 100%.':'')+' Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.')+
 (p.colour?note('Selected colour profile · '+looks[p.look]+'. The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate → Preview → Filament. '+(d.tube||p.vertical?'For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.':'Check white at 0.10–0.20 mm, then colour where needed at 0.30–0.90 mm, then white relief.')+' The frame downloads separately.'):'')+
 note(d.tea&&p.frame?'Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.':d.tea?'Print the stand and try the picture in its slot. Check stability before use.':'Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.')+
 precision(res)+'<hr>'+ledControls()+'<hr>'+heading('Assembly notes')+(d.tea?'':note('Print the 3.6 mm back in opaque filament with solid infill. Align the overlapping edge and keep the cable in the exit.'))+note(d.tea?(p.frame?'Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ':'Lower the picture into the stand and seat each light in its recess. ')+teaWarning:!p.fastener?'Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.':'Five M3 × 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.')+
 '<button id="notes2" class="link">Save the build notes ↓</button>'
 }
 if(waitingForPhoto&&[0,1,3].includes(tab)){
   const reminder='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(tab===1?'':'<button id="original" class="link">Choose original photo ↗</button>')+'</div>';
   text=reminder+text;
 }
 if(tab===6&&d.globe)text=heading('Globe seat')+globeControls()+text;
 if(tab===2&&d.globe)text=heading('Frameless globe')+note('The shell closes at the crown and lifts out of its base.')+text;
 if(tab===2&&!d.fan&&!d.globe)text=heading('Frame')+seg('frame',[true,false],v=>v?'Frame':'Frameless')+note(p.frame===false?'Frameless uses LED tea lights. USB lights require a frame.':'The selected frame stays in place when you change lighting.')+'<hr>'+text;
 panel.innerHTML=text+globalThis.LumaSettings.stepNav(settingTabs,tab);
 for(const t of panel.querySelectorAll('details'))if(expand.includes(t.querySelector('summary')?.textContent))t.open=true;panel.scrollTop=scroll;showSource();if(tab===1){sample(true);bindPhotoCrop()}if(data||loading||err)status()
}
function bindPhotoCrop(){const c=$('thumb');if(!c)return;LumaPhoto.bind(c,()=>({zoom:p.zoom,xOffset:p.dx,yOffset:p.dy}),q=>{if(p.photoEdits?.[activePhoto])p.photoEdits[activePhoto].auto=false;if(q.x!==undefined)p.dx=clamp(q.x,-1,1);if(q.y!==undefined)p.dy=clamp(q.y,-1,1);if(q.zoom!==undefined)p.zoom=clamp(q.zoom,.05,5);keepPhotoEdit();for(const k of ['zoom','dx','dy']){if($(k))$(k).value=p[k];if($('o'+k))$('o'+k).textContent=p[k].toFixed(2)}draw()})}
function showSource(){
 const t=$('sourceNote');if(!t)return;
 const r=resolution(p);
 if(!custom){t.textContent='Sample landscape. Upload your original photo to use all available detail.';return}
 const a=p.rotation%180!==0?source.height:source.width,b=p.rotation%180!==0?source.width:source.height;
 const s=Math.max(r.m/a,r.n/b)*p.zoom;
 t.classList.toggle('short',s>1.003);
 t.textContent='Photo after crop · '+Math.round(r.m/s)+' × '+Math.round(r.n/s)+' px. '+(s>1.003?'The export enlarges the crop. A larger original or less zoom can reveal more detail.':'Your photo covers the export grid.')
}
function precision(res){
 const list=choices.pitch;
 const label=i=>i.toFixed(2)+' mm'+(i===.06?' · Finest':i===.08?' · Very fine':i===.10?' · Fine':p.colour&&i===.22?' · Reference':'');
 const size=res.m*res.n;
 const g=p.colour?pigmentGrid(p):null,cell=g?patchSize(p,g)[0]*g.u/g.m:0;
 return heading('Image resolution')+seg('nozzle',[.4,.2],i=>i.toFixed(1)+' mm nozzle')+
 select('pitch',list,'Sample spacing',label)+
 '<div class="box hdBox"><div class="result"><span>'+(p.colour?'Colour grid':'Export grid')+'</span><span id="exportGrid" class="gridValue">'+res.m+' × '+res.n+'</span></div>'+
 row('Image samples',(size/1e6).toFixed(2)+' million')+(g?row('Colour patch','≈ '+cell.toFixed(2)+' mm'):'')+row('Effective spacing','≈ '+res.step.toFixed(3)+' mm')+'<p id="sourceNote"></p>'+(p.colour?'<button class="link" id="inspectBtn">Inspect at full resolution ↗</button>':'')+'</div>'+
 (tab===1?qualityPanel():'')+note('0.06 mm is the finest image spacing. Layer height is separate.'+(p.colour?' The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.':'')+(size>3500000?' Large files can take several minutes to build and slice.':''))+
 (p.nozzle===.2?checkbox('x1','X1 Carbon · PLA Basic reference profile'):'')+((p.nozzle!==.2||!p.x1)?note('X1 Carbon · Generic PLA. Select your printer and filament before slicing.'):'')
}
function globeControls(){
 return range('globeBase','Base opening · % of globe')+note('Seat Ø '+rnd(2*d.R)+' mm · base Ø '+rnd(2*(d.tea?d.R+5:d.A))+' mm. The light sets the minimum opening. A wider base improves stability. Use removable supports under the sphere and inside the crown. Check access through the opening.')
}
function lunaControls(){
 return heading('Cylinder top')+seg('lunaTop',[0,1],v=>v?'Photo disc':'Solid cap')+(p.lunaTop?
 (photos.length>1?seg('lunaPhoto',photos.map((_,i)=>i),i=>'Photo '+(i+1)):'')+
 note('The round top prints separately in white. '+(photos.length>1?'The selected photo goes on top. The others wrap the side.':'Add a second photo for a different top.')):'')
}
function kitPicker(){return '<div class="segment">'+[0,1,2].map(i=>!d.globe&&p.frame===false&&i<2?'<button disabled title="USB lights require a frame">'+['USB strip','USB puck'][i]+'</button>':button('kit',i,['USB strip','USB puck','LED tea light'][i])).join('')+'</div>'}
// Frameless: only the picture and its tea-light stand are printed.
function teaControls(){return heading('Lighting')+kitPicker()+
 '<div class="box warn"><b>'+(p.frame?'Open frame · LED tea light':'Frameless · LED tea light')+'</b><p>'+teaWarning+'</p></div>'+
 note(p.frame?'The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.':'No frame, cover or cable. The picture stands directly in '+(d.tube?'a ring seat':'a 9 mm slot')+' in front of the lights. Add a frame under Shape to use USB lighting.')+
 heading('LED tea lights')+seg('teaCount',[0,1,2,3,4],i=>i?i:'Auto')+
 note(d.cutError||(d.tea.count+' LED tea light'+(d.tea.count===1?'':'s')+' · '+d.tea.max+(d.tea.max===1?' fits':' fit')+' by width.'+(d.tea.clipped?' Reduced to fit this width.':'')+' Auto plans one light per 100 mm, up to four.'))+
 (d.tube?num('teaD','LED diameter'):pair(num('teaD','LED diameter'),num('teaGap','Rear spacing')))+
 note('Measure the body of your light. Expect a soft glow that is brighter near the base'+(Math.max(d.w,d.h)>160?' and dim at the far edges of a picture this large':'')+'. Test that the picture stands firmly.')+
 range('dimmer','Preview brightness')}
function intervals(){
 const map=new Map();

 return '<label class="field">Cut interval<select id="cut">'+choices.cut.map(i=>'<option value="'+i+'"'+selected(!p.manualCut&&p.cut===i)+'>'+i+' mm</option>').join('')+'<option value="custom"'+selected(p.manualCut)+'>Custom</option></select></label>'+
 (p.manualCut?num('customCut','Distance between cut marks')+note('Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is '+d.route.capacity+' mm.'):'')+
 (d.cutError?'<div class="box warn">'+d.cutError+'</div>':'')
}
function reelAlert(){return d.route.sparse||!p.kit&&!d.tube&&Math.max(d.w,d.h)>2.8*d.route.outer?note('The edges may look dim. Check illumination before printing the final picture.'):''}
function baseControls(){
 if(p.stand<8||p.stand===11)return '';
 return '<div class="box">'+(d.tube?range('baseWidth','Foot spread · %'):range('baseWidth','Width · %')+range('baseDepth','Foot depth · mm'))+
 (p.stand===8?'':range('baseRise','Stand height · mm')+range('stem','Stem thickness · mm')+range('lean','Lean · %')+(p.stand===9?range('branch','Branch spread · %'):''))+'</div>'
}
function fastening(){
 return heading('Back attachment')+note('M3 screws · required for LED-lit frames')+
 note('Five rear screws and inserts. Reprint both mating parts after changing the attachment.')
}
function layoutControls(){
 if(d.tube)return '';
 const W=globalThis.Wind,q=d.route;
 return heading('LED layout')+select('routing',choices.routing,'Route',i=>W.layouts[i])+
 note('Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.')+
 (p.routing===0||p.routing>=3?select('axis',choices.axis,'Direction',i=>['Auto','Vertical','Horizontal'][i])+num('spacing','Target row spacing')+(p.routing===3?W.stripButtons(true,true):''):'')+
 num('margin','Top / bottom clearance')+num('sideMargin','Left / right clearance')+
 (p.routing===4?heading('Electrical connection')+seg('join',[0,1],i=>i?'Solderless':'Solder wires')+
 note('Unplug and check polarity. '+W.alt)+
 (p.join?pair(num('plugW','Connector width'),num('plugL','Connector length'))+num('plugH','Connector height'):'')+
 select('wireHold',choices.wireHold,'Wire retention',i=>W.wireNames[i])+num('wireD','One insulated wire Ø'):'')+
 ((p.routing===4||p.mounts)?num('slack','Print clearance'):'')+
 (q.error?note(q.error):'<div class="box"><b>'+W.label(q)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-d.A,-d.B,2*d.A,2*d.B].join(' ')+'" style="max-height:220px;width:100%;margin-top:10px">'+W.diagram(q,d.tape)+'<path d="M0 '+(-q.lead.at(-1)[1])+'V'+d.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+W.details(q)+'</div>')
}
function mounting(){
 return heading('Strip mounting')+select('mounts',d.tube?[1,0]:[1,2,3,0],'Retention',i=>globalThis.Wind.mountNames[i])+
 (p.mounts?range('clipStep','Clip spacing · mm')+range('clipLift','Height above strip · mm')+range('grip','Edge grip · mm')+
 note('Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample.'):
 note('Leaves a smooth surface for the adhesive. Check the bond before closing.'))
}
function turnControls(){
 if(!d.tube&&p.routing===4)return '';
 return heading('Turn count')+seg('turnCount',[0,p.turnCount||(!d.tube&&p.routing===3?Math.max(1,d.route.turns||1):3)],i=>i?'Choose count':'Auto count')+
 (p.turnCount?num('turnCount','Selected turns',''):'')+
 note(!d.tube&&p.routing===3?'Choose a bend count or leave it on Auto for the most turns. The strip radius and clip clearance set the minimum spacing.':'Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.');
}
function ledControls(){return d.tea?teaControls():heading('USB lighting','See inside ↗','inside')+kitPicker()+
 note('8.5 mm rear cover · Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.')+
 (p.kit?'<div class="box"><b>USB LED · Ø60 × 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de ↗</a></div>'+range('dimmer','Preview brightness')+num('fit','Fit per side')+select('gap',choices.gap,'Light gap',i=>i+' mm'):
 '<div class="box"><b>'+product(d.tube)+'</b>'+globalThis.Wind.supplies(d.tube).map(([url,title,info])=>'<p><a class="link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a><br>'+info+'</p>').join('')+'</div>'+
 range('dimmer','Preview level · 1–10')+note('The slider simulates the light. Use the inline dimmer on the actual strip.')+
 reelAlert()+(d.tube?'':globalThis.Wind.stripButtons(true))+pair(num(d.tube?'tape':'flatW','Strip width'),num(d.tube?'ledH':'flatH','Mounted height'))+num('fit','Fit per side')+
 intervals()+select('gap',choices.gap,'Minimum light gap',i=>i+' mm')+
 pair(num('length','Available strip'),num('bend','Min. bend radius'))+layoutControls()+turnControls()+mounting()+down('test','Print a small fit test')+
 '<div class="box">'+row(d.route.joins?.length?'Total cut length':'One continuous piece',d.cutError?'Check fit':d.total+' mm')+row('Full intervals',Math.round(d.total/p.cut))+row('Mounts',d.route.clips.length)+row('Turns',d.route.turns)+row('Pitch',d.route.pitch+' mm')+row('Unused',rnd(p.length-d.total)+' mm')+(d.tube?'':row('Actual clearance to diffuser',rnd(d.dz-2.1-d.thick)+' mm'))+'</div>'+
 note(globalThis.Wind.caution+' '+globalThis.Wind.note)+
 note(d.tube?'Feed the loose tape end through the base slot first. Wind upwards from the USB end.':globalThis.Wind.fitting(p,d.route)))}
function change(k,v){
 if(k==='turnCount')v=Math.round(v);
 if((k==='w'||k==='h')&&p.lock){
  let a=k==='w'?'h':'w',ratio=p[a]/p[k],u=clamp(v*ratio,bounds[a][0],bounds[a][1]);
  p[a]=Math.round(10*u)/10;v=Math.round(u/ratio*10)/10
 }
 if(k==='kit'&&v<2&&!d.globe&&p.frame===false)return;
 const was=p[k];p[k]=v;if(photoKeys.includes(k)){if(p.photoEdits?.[activePhoto])p.photoEdits[activePhoto].auto=false;keepPhotoEdit()}
 if(k==='frame'&&v===false)p.kit=2;
 if(k==='nozzle'&&p.pitch!==.06)p.pitch=p.colour?(v===.2?.10:.20):(v===.2?.12:.2);
 if(k==='colour'){p.nozzle=.2;p.x1=true;p.hi=v?2.5:3.2;p.lo=1;p.edge=p.hi;p.pitch=Math.min(p.pitch,v?.10:.12);p.vertical=tubeShape(p)||!v;p.brace=!v;if(mode!==7)mode=0;lit=true}
 if(k==='style')p.grain=0;
 if(k==='shape'){if(was===3)p.frame=true;keepPhotoEdit();photoSession.active=activePhoto;
  // Fan blades stack on one pin, so they use a thinner relief than a lit lamp picture.
  if(v===4)Object.assign(p,{colour:0,lo:.6,hi:2.2});else if(was===4)Object.assign(p,{lo:1,hi:3.2,edge:3.2,vertical:true,brace:true})}
 if(k==='shape'&&(v===2||v===3)&&p.mounts>1)p.mounts=1;
 if(k==='routing')mode=3;
 if(k==='shape'&&v<2&&p.band===5)p.band=2;
 if(k==='shape'&&p.colour)p.lo=1;
 if(k==='wood'||k==='metal'||k==='marble')p.monoView=false;
 if(k==='shape'||k==='stand'||k==='style')mode=mode===9?9:0;
 if(k==='shape'||k==='style')lit=true;
 if(k==='dimmer'){p.dimmer=Math.round(v);lit=true;toolbar();draw();return}
 if(![...photoKeys,'pitch','nozzle','lock','x1','glow'].includes(k)){checks.fill(false);step=-1}
 update();screen();
 if([...photoKeys,'look','strongDots','compact','cluster','nozzle','pitch','wood','metal','marble','monoView','x1','lock','glow'].includes(k))draw();else build()
}
let detailTask=null,magnification=1,detailData=null,layerPixels=null;
const layerColours=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];
function drawLayer(layers){
 if(!detailData)return;
 const {m,n,rgba,doses,round}=detailData;
 const j=+$('layer').value,slot=j-3;
 for(const id of ['layer','layerNumber','layerLegend'])$(id).hidden=!layers;
 for(const [id,active] of [['whole',!layers],['layerMode',layers]]){
  $(id).setAttribute('aria-pressed',String(active));$(id).classList.toggle('active',active)
 }
 $('inspectTitle').textContent=(layers?'Material map':'Backlit detail')+' · '+m+' × '+n;
 $('layerNumber').textContent='Layer '+j+' · top Z '+(j*.1).toFixed(2)+' mm';
 $('inspectNote').textContent=layers?'Image area before slicing. The first two layers are white. Layers 3–9 may contain colour. Compare with Bambu Studio’s Filament preview. Small details can change when sliced.':'Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.';
 const ctx=detailCanvas.getContext('2d');
 if(!layers){ctx.putImageData(new ImageData(rgba,m,n),0,0);return}
 if(!layerPixels)layerPixels=ctx.createImageData(m,n);
 const px=layerPixels.data,cells=[0,0,0,0];
 for(let y=0;y<n;y++){
  const dy=round?((Math.abs(y+.5-n/2)+.5)*2/n)**2:0;
  for(let x=0;x<m;x++){
   const k=3*(y*m+x),i=4*((n-y-1)*m+x);
   if(!rgba[i+3])continue;
   let id=0;
   if(slot>=0&&slot<7&&(!round||((Math.abs(x+.5-m/2)+.5)*2/m)**2+dy<=1)){
    const c=doses[k],cm=c+doses[k+1];
    id=slot<c?1:slot<cm?2:slot<cm+doses[k+2]?3:0
   }
   cells[id]++;const col=layerColours[id];px[i]=col[0];px[i+1]=col[1];px[i+2]=col[2];px[i+3]=255
  }
 }
 const area=cells.reduce((a,b)=>a+b,0);
 $('inspectNote').textContent='Before slicing · '+cells.map((c,i)=>['White','Cyan','Magenta','Yellow'][i]+' '+(100*c/area).toFixed(1)+'%').join(' · ')+'. '+(j<=2?'White foundation.':j<10?'Compare this layer with the Filament view in your slicer.':'The upper white relief controls transmitted light.');
 ctx.putImageData(layerPixels,0,0)
}
$('layer').oninput=()=>drawLayer(true);
$('whole').onclick=()=>drawLayer(false);
$('layerMode').onclick=()=>drawLayer(true);
const detailArea=$('detailArea'),detailCanvas=$('detailCanvas'),inspector=$('inspect');
function scaleDetail(size,initial=false){
 const a=detailArea,c=detailCanvas;
 const x=initial?.5:(a.scrollLeft+a.clientWidth/2)/Math.max(a.clientWidth,c.offsetWidth),y=initial?.5:(a.scrollTop+a.clientHeight/2)/Math.max(a.clientHeight,c.offsetHeight);
 magnification=size;
 const z=size||Math.min((a.clientWidth-16)/c.width,(a.clientHeight-16)/c.height,1);
 c.style.width=(c.width*z)+'px';c.style.height=(c.height*z)+'px';
 c.style.imageRendering=size===2?'pixelated':'auto';
 a.scrollLeft=x*c.offsetWidth-a.clientWidth/2;a.scrollTop=y*c.offsetHeight-a.clientHeight/2;
 ['fitImage','actualSize','twiceSize'].forEach((id,i)=>{$(id).classList.toggle('active',size===i);$(id).setAttribute('aria-pressed',String(size===i))})
}
function inspect(){
 if(!p.colour)return;
 const w=detailTask=new Worker(workerURL);
 detailCanvas.style.display='none';$('detailStatus').hidden=false;
 $('detailStatus').textContent='Building full-resolution preview…';
 $('inspectTitle').textContent='Backlit detail';detailArea.setAttribute('aria-busy','true');
 $('layer').value='3';$('whole').disabled=$('layerMode').disabled=true;
 for(const id of ['layer','layerNumber','layerLegend'])$(id).hidden=true;
 inspector.showModal();magnification=1;
 function finish(o){
  if(w!==detailTask)return;
  w.terminate();detailTask=null;detailArea.setAttribute('aria-busy','false');
  if(o.error){$('detailStatus').textContent=o.error;return}
  $('detailStatus').hidden=true;detailCanvas.style.display='block';
  const {m,n,rgba}=o;detailCanvas.width=m;detailCanvas.height=n;
  detailData={...o,round:d.circle};$('whole').disabled=$('layerMode').disabled=false;
  drawLayer(false);
  scaleDetail(magnification,true)
 }
 w.onmessage=e=>finish(e.data);w.onerror=e=>finish({error:e.message||'Preview failed. Try a wider sample spacing.'});
 requestAnimationFrame(()=>setTimeout(async()=>{
  if(detailTask!==w)return;
  try{
   const tiles=sampleTiles(false);
   for(;;){
    const t=tiles.next();
    if(t.done){
     const img=t.value;
     $('detailStatus').textContent='Simulating the backlight…';
     w.postMessage({kind:'inspect',p,img},[img.p.buffer,img.rgb.buffer]);break
    }
    $('detailStatus').textContent='Sampling picture · '+Math.round(100*t.value)+'%';
    await tick();if(detailTask!==w)return
   }
  }catch(e){finish({error:e.message})}
 },0))
}
inspector.addEventListener('close',()=>{detailTask?.terminate();detailTask=null;detailData=layerPixels=null;detailCanvas.width=detailCanvas.height=1});
let drag=null;
detailCanvas.onpointerdown=e=>{if(e.pointerType==='touch')return;detailCanvas.setPointerCapture(e.pointerId);drag=[e.clientX+detailArea.scrollLeft,e.clientY+detailArea.scrollTop]};
detailCanvas.onpointermove=e=>{if(drag){detailArea.scrollLeft=drag[0]-e.clientX;detailArea.scrollTop=drag[1]-e.clientY}};
detailCanvas.onlostpointercapture=()=>drag=null;
let before=true;
function go(m,power){
 if(mode===0&&m!==0)before=lit;
 if(m===7)lit=power===true;
 if(m===0&&mode!==0)lit=before;
 mode=validPreview(m,!!d.tea,d.tube,!!d.fan);toolbar();draw(true)
}
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!root.querySelector('dialog[open]')&&mode!==0)go(0)})

function resetImg(){for(let k of photoKeys)p[k]=defaults[k]}
function read(file){return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file)})}
function image(url){
 return new Promise((ok,no)=>{
  if(!/^data:image\/(png|jpeg|webp);base64,/i.test(url)){no(Error('Please use PNG, JPG or WebP.'));return}
  let img=new Image();img.onload=()=>ok(img);img.onerror=()=>no(Error('Could not decode the picture.'));img.src=url
 })
}
async function load(file,photo,original){
 if(!file)return;
 try{
  if(photo){
   const files=Array.isArray(file)?file:[file],existing=waitingForPhoto?[]:photos,existingCount=existing.length;LumaPhoto.checkCount(existingCount+files.length);keepPhotoEdit();
   const set=[];for(const f of files){const src=await read(f),img=await image(src);set.push({src,img,file:f})}
   const restore=waitingForPhoto,saved=restore&&p.photoEdits?.length?p.photoEdits.map(LumaPhoto.fromDIY):photoSession.edits.slice(0,existing.length);
   photos.splice(0,photos.length,...existing,...set);photoSession.photos=photos;activePhoto=existingCount;photoSession.active=activePhoto;source=photos[activePhoto].img;custom=photos[activePhoto].src;
   const fresh=()=>LumaPhoto.fromDIY({auto:true});
   photoSession.edits=restore&&saved.length===photos.length?saved:[...saved.slice(0,existingCount),...set.map(fresh)];p.photoEdits=photoSession.edits.map(LumaPhoto.toDIY);p.photoLayout=photoSession.layout;restorePhotoEdit();
   checks.fill(false);step=-1;waitingForPhoto=false;tab=1;mode=0;lit=true;screen(true);draw(true)
  }else{
   const a=JSON.parse(await file.text());if(a.luma!==1||!a.settings)throw Error('Choose a Luma design JSON file.');
   let v=settings();
   
   for(let [k,u] of Object.entries(a.settings)){
    if(k==="margin"&&!Object.hasOwn(a.settings,"sideMargin")&&Number.isFinite(u)&&u>=2&&u<=30)v.sideMargin=u;
    if(Object.hasOwn(bounds,k)&&Number.isFinite(u))v[k]=clamp(k==='dimmer'||k==='turnCount'?Math.round(u):u,bounds[k][0],bounds[k][1]);
    if(Object.hasOwn(choices,k)&&choices[k].includes(u))v[k]=u;
    if(k==='pitch'&&typeof u==='number'&&u<.06)v[k]=.06;
    if(typeof defaults[k]==='boolean'&&typeof u==='boolean')v[k]=u;
    if(k==='cols'&&Array.isArray(u)&&u.length===4&&u.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x)))v.cols=u
   }
   if(!Object.hasOwn(a.settings,'routing'))v.routing=1;
   if(tubeShape(v)&&v.mounts>1)v.mounts=1;
   if(!Object.hasOwn(a.settings,'frame'))v.frame=v.kit!==2;
   if(!Object.hasOwn(a.settings,"fastener"))v.fastener=1;
   if(a.maker)throw Error('This older design has an embedded print file. Upload the original photo to make a new picture.');
   const quote=a.purpose==='quote';
   if(original&&!quote)throw Error('Choose a Luma settings JSON and the original photo, or open a saved project on its own.');
   v.photoEdits=LumaPhoto.readEdits(a.settings.photoEdits);
   const originals=original?[original].flat():[];
   if(originals.length&&v.photoEdits.length>1&&originals.length!==v.photoEdits.length)throw Error('Choose all original photos with the design JSON.');
   const files=quote?await Promise.all(originals.map(read)):a.photos?.length?a.photos:a.photo?[a.photo]:[];
   const picture=files[0]||'';
   LumaPhoto.clearSession();photos=photoSession.photos;activePhoto=0;if(files.length){LumaPhoto.checkCount(files.length);for(const src of files)photos.push({src,img:await image(src),file:originals[photos.length]});source=photos[0].img}
   photoSession.photos=photos;photoSession.layout=v.photoLayout??0;photoSession.layoutAuto=false;photoSession.edits=photos.length?(v.photoEdits.length===photos.length?v.photoEdits.map(LumaPhoto.fromDIY):photos.map(()=>LumaPhoto.fromDIY({auto:true}))):[];
   if(photos.length&&v.photoEdits.length!==photos.length)v.photoEdits=photos.map(()=>Object.fromEntries(photoKeys.map(k=>[k,v[k]])));
   waitingForPhoto=quote&&!picture;
   checks=Array.from({length:10},(_,i)=>!quote&&a.version>=13&&a.checks?.[i]===true);step=-1;custom=photos[0]?.src||picture;p=v;p.photoEdits=photoSession.edits.map(LumaPhoto.toDIY);p.photoLayout=photoSession.layout;restorePhotoEdit();tab=quote?1:0;mode=0;lit=true;update();screen(true);build()
  }
 }catch(e){msg(e.message)}
}
$('photo').onchange=e=>{load(Array.from(e.target.files),true);e.target.value=''};
$('project').onchange=e=>{
 const files=Array.from(e.target.files);e.target.value='';
 const designs=files.filter(f=>/\.json$/i.test(f.name)||f.type==='application/json');
 if(designs.length!==1||files.length>2){msg('Select one design JSON and optionally its original photo.');return}
 load(designs[0],false,files.find(f=>f!==designs[0]))
};
let raf=0;
panel.addEventListener('input',e=>{
 let t=e.target,k=t.id;
 if(t.type==='range'){p[k]=+t.value;if(k==='zoom'&&$('lowRes'))$('lowRes').innerHTML=lowResText();if(photoKeys.includes(k)){if(p.photoEdits?.[activePhoto])p.photoEdits[activePhoto].auto=false;keepPhotoEdit()}$('o'+k).textContent=t.value;if(k==='zoom')showSource();if(k==='dimmer'){lit=true;if(![0,1,7].includes(mode))go(1);else toolbar()}}
 else if(t.type==='color')p.cols[+k[3]]=t.value;
 else return;
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>draw())
});
panel.addEventListener('change',e=>{
 let t=e.target,k=t.id;
 if(t.type==='range'&&['globeBase','grip','clipStep','clipLift','baseWidth','baseDepth','baseRise','stem','branch','lean'].includes(k)){
   const open=t.closest('details')?.open;
   change(k,+t.value);
   if(open&&$(k)?.closest('details'))$(k).closest('details').open=true;
   return
 }
 if(t.dataset.check!==undefined){checks[+t.dataset.check]=t.checked;screen();return}
 if(t.type==='checkbox'){change(k,t.checked);return}
 if(t.type==='number'){
  let [lo,hi]=bounds[k],u=t.valueAsNumber;
  if(!Number.isFinite(u)){t.value=p[k];return}
  if(k==='customCut'&&(u<lo||u>hi)){t.value=p[k];msg('Enter a cut interval from 0.01 to 350 mm.');return}
  let v=clamp(rnd(u),lo,hi);if(k==='customCut'&&u!==v)msg('Cut interval rounded to '+v+' mm.');else if(v!==u)msg('Allowed range is '+lo+'–'+hi+' mm.');
  change(k,v)
 }else if(t.type==='select-one'){
  if(k==='cut'){
   p.manualCut=t.value==='custom';
   change('cut',p.manualCut?p.customCut:+t.value);
   if(p.manualCut){$('customCut').focus();$('customCut').select()}
   return
  }
  if(k==='palette'){if(+t.value>=0){p.cols=presets[+t.value].slice(1);screen();draw()}}
  else change(k,+t.value)
 }else if(t.type==='color')screen()
});
root.addEventListener('click',e=>{
 let t=e.target.closest('button');if(!t||t.disabled)return;
 let b=t.dataset;
 if(b.diyStrip&&!d.tube&&p.kit===0){
  Object.assign(p,globalThis.Wind.stripPreset(p,b.diyStrip,true));
  change('routing',p.routing);return
 }
 if(b.glow!==undefined){const v=+b.glow;if(v===2)lit=false;else{p.glow=v;lit=true}if(![0,1,7].includes(mode))go(mode===6?6:0);screen();toolbar();draw();return}
 if(b.photoLayout!==undefined){p.photoLayout=+b.photoLayout;photoSession.layout=p.photoLayout;photoSession.layoutAuto=false;screen();draw();return}
 if(b.photoAction){photoAction(b.photoAction);return}
 if(b.photoIndex!==undefined){keepPhotoEdit();activePhoto=+b.photoIndex;photoSession.active=activePhoto;source=photos[activePhoto].img;custom=photos[activePhoto].src;restorePhotoEdit();screen();draw();return}
 if(b.key==='colour'&&+b.val===p.colour)return;
 if(b.key)return change(b.key,b.val==='true'?true:b.val==='false'?false:+b.val);
 if(b.tab!==undefined){
  tab=+b.tab;
  if(tab===6)go(9);else if(tab===4)go(4);else if(tab===3&&printAssembly)go(step<0?6:steps(p)[step][1]);else if(tab===2||tab===1&&mode!==7)go(0);
  screen(true);return
 }
 if(b.step!==undefined){step=step===+b.step?-1:+b.step;go(step<0?6:steps(p)[step][1]);screen();return}
 if(['getParts','getManual'].includes(t.id))return extra(t.id);
 if(b.mode!==undefined){go(+b.mode===mode?0:+b.mode);if($('isolate'))$('isolate').textContent=mode===9?'Show lamp ↗':'Inspect stand ↗';return}
 if(b.slicer){globalThis.LumaSettings.setSlicer(b.slicer);screen(true);return}
 if(b.dl)return run(b.dl);
 if(b.everything!==undefined)return everything();
 switch(t.id){
  case 'printDownloads':printAssembly=false;screen(true);break;
  case 'printAssembly':printAssembly=true;screen(true);break;
  case 'resetColour':Object.assign(p,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:false,cluster:false});screen();draw();break;
  case 'explode':go(6);break;
  case 'recommend':change('pitch',quality(p).optimum);break;
  case 'isolate':go(mode===9?0:9);screen();break;
  case 'cutEdit':tab=4;go(4);screen(true);break;
  case 'standSettings':tab=6;go(9);screen(true);break;
  case 'standFinish':tab=2;go(9);screen(true);break;
  // Reset puts every setting back but keeps the photos; Clear photos is the separate way to drop them.
  case 'reset':{const shape=p.shape;waitingForPhoto=false;checks.fill(false);step=-1;p=settings();p.shape=shape;if(shape===4)Object.assign(p,{lo:.6,hi:2.2});for(const q of photoSession.edits)Object.assign(q,LumaPhoto.fromDIY({auto:true}));photoSession.layoutAuto=true;mode=0;lit=true;tab=0;update();applyPhotoDefaults();screen(true);build();msg(photos.length?'Settings reset. Your photos are kept.':'Settings reset.');break}
  case 'resetPhoto':resetImg();if(photoSession.edits[activePhoto])Object.assign(photoSession.edits[activePhoto],LumaPhoto.fromDIY({auto:true}));applyPhotoDefaults();screen();draw();msg(photos.length>1?'Photo '+(activePhoto+1)+' reset. Your other photos are unchanged.':'Photo edits reset.');break;
  case 'fitWholePhoto':case 'fillShapePhoto':const q=LumaPhoto.slots(photos.length||1,p.photoLayout)[activePhoto]||LumaPhoto.slots(1)[0];if(p.photoEdits?.[activePhoto])p.photoEdits[activePhoto].auto=false;p.zoom=t.id==='fillShapePhoto'?1:LumaPhoto.fit(source,d.lightWidth*q.w,d.lightHeight*q.h,p.rotation);p.dx=p.dy=0;keepPhotoEdit();screen();draw();break;
  case 'inspectBtn':inspect();break;
  case 'closeImage':inspector.close();break;
  case 'fitImage':scaleDetail(0);break;
  case 'actualSize':scaleDetail(1);break;
  case 'twiceSize':scaleDetail(2);break;
  case 'load':$('project').click();break;
  case 'save':run('save');break;
  case 'sample':LumaPhoto.clearSession();photos=photoSession.photos;activePhoto=0;p.photoEdits=[];waitingForPhoto=false;if(custom)custom='';resetImg();screen();draw();break;
  case 'resetCrop':if(p.photoEdits?.[activePhoto])p.photoEdits[activePhoto].auto=false;for(let k of ['zoom','rotation','dx','dy','mirror'])p[k]=defaults[k];keepPhotoEdit();screen();draw();break;
  case 'edit':tab=1;screen(true);go(0);break;
  case 'review':case 'printFiles':case 'check':tab=3;printAssembly=false;screen(true);$('tabs').scrollIntoView({block:'nearest'});break;
  case 'original':case 'pick':$('photo').click();break;
  case 'lock':change('lock',!p.lock);break;
  case 'inside':go(3);break;
  case 'strips':go(4);break;
  case 'seeRelief':go(7);break;
  case 'bed':go(8);break;
  case 'return':go(0);break;
  case 'litPhoto':go(7,true);break;
  case 'preset':if(!p.shape){p.w=108;p.h=144}p.band=d.tube?5:2;Object.assign(p,{look:0,cyan:1,magenta:1,yellow:1,strongDots:false});p.ink=1;p.blend=.78;p.nozzle=.2;p.x1=true;p.lo=1;p.hi=p.edge=p.colour?2.5:3.2;p.pitch=p.colour?.22:.12;p.vertical=p.brace=!p.colour;update();screen();build();break;
  case 'light':lit=!lit;toolbar();draw();break;
  case 'guide':case 'showGuide':tab=3;printAssembly=true;step=-1;go(6);screen(true);break;
  case 'close':$('manual').close();break;
  case 'notes':case 'notes2':extra('notes2');break;
  case 'fanNotes':{const i18n=globalThis.I18n?.lang&&globalThis.I18n.lang!=='en'?globalThis.I18n:null,text=fanNotes(p);download('Fan_Build_Notes.txt',new Blob([i18n?i18n.doc(text):text],{type:'text/plain;charset=utf-8'}));break}
  case 'cancel':stop();msg('Cancelled');break
 }
});
for(let b of root.querySelectorAll('header .action'))b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');
update();screen();build();


 return {load,syncPhotos:()=>{syncSharedPhotos();update();screen(true);draw(true)},photos:()=>photos.map(q=>q.src),saved:()=>JSON.stringify({luma:1,version:14,settings:p,photos:photos.map(q=>q.src),photo:custom,checks}),action:id=>$(id).click(),family:i=>change('shape',i),state,photo:()=>custom||'',originals:()=>photos.map(({src,file},i)=>({src,file,role:!hasTop()?'Picture':photos.length===1?'Side + top':i===p.lunaPhoto?'Top':'Side'}))};


}
if(document.getElementById('diy-source'))globalThis.lumaTools={mount,orderUI,designFile,colourSample:galleryColourSample};
else mount(document);
