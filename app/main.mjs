import {orderUI} from './order-ui.mjs';
import {looks} from './colour.mjs';
import {mounts,gestures,controls,power,estimateRows,quality,stripNames,concerns,safety,caveat,csv,bill} from './electrical.mjs';
import {pcbSvg,info,steps,manual} from './manual.mjs';
import assets from './embedded.json' with {type:'json'};
let part=0,layer=0,checks=Array(10).fill(false),step=-1,hw=0;
const smallBtn=(id,label)=>'<button class="secondary" id="'+id+'">'+label+'</button>';
const action=(id,label)=>'<button class="primary full" id="'+id+'">'+label+'</button>';
function qualityPanel(){
 const q=quality(p),n=q.optimum.toFixed(2),u=p.pitch===q.optimum;
 const sizes=q.mb>=1000?(q.mb/1000).toFixed(2)+' GB':q.mb.toFixed(1)+' MB';
 return '<div id="advice" class="box '+(q.heavy?'warn':'')+'"><div class="between"><b>'+q.level+'</b>'+(u?'<b>Recommended</b>':'<button class="link" id="recommend">Use '+n+' mm</button>')+'</div>'+
 '<p>'+n+' mm is suggested for this nozzle and picture type. '+(q.ratio>1.01?q.ratio.toFixed(1)+'× as many samples selected. ':'')+(q.heavy?'Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.':'Adjust spacing without changing layer height.')+'</p>'+
 '<details><summary>Size and memory estimate</summary>'+row('Dense surface STL',sizes)+row('Working memory scale',q.mem>=1000?(q.mem/1000).toFixed(2)+' GB':q.mem+' MB')+note('Planning estimates for the picture only. Assumes two triangles per grid cell and 80–115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.')+'</details></div>'
}
function boardStage(){
 const board=$('boardStage');
 board.hidden=mode!==10;
 if(mode!==10)return;
 board.innerHTML='<div class="mapbar between"><div><div class="overline">LUMA &nbsp; / &nbsp; PCB 01</div><h2>Controller map</h2></div><button id="leaveBoard" class="secondary">← Inside</button></div>'+
 '<div class="traces">'+['Both layers','Front','Back'].map((t,i)=>'<button data-layer="'+i+'"'+active(layer===i)+'>'+t+'</button>').join('')+'</div>'+
 '<div id="map">'+pcbSvg(part,layer)+'</div><div class="legend"><span>Front</span><span>Back</span><span>Selected nets</span><span>Pad 1</span></div>'+
 '<small>Component side · USB edge at top · Select a footprint</small>';
}
function mountsPanel(){
 return heading('Board mount','See tray ↗','inside')+select('mount',[0,1,2],'Holder',x=>mounts[x])+
 note(p.mount===0?'Four 3 mm posts follow the KiCad holes. The tray and port gain 3 mm of depth. Check solder clearance and screw engagement.':p.mount===2?'Previous 51 mm tray. The supplied 50 mm PCB may move inside this mount.':'Flush seat. Check under-board solder joints before choosing clips.')+
 '<div class="two">'+num('port','USB centre offset')+'<div style="align-self:end">'+smallBtn('portReset','Reset offset')+'</div></div>'+
 note((p.mount===2?'Legacy USB wall on the right. ':'The KiCad tray places USB and touch on the left when viewed from the opening. ')+ 'From the lower end along the 70 mm edge. Default 13.965 mm. Print the PCB and USB coupon to verify your module.')+down('test','Fit test · 4 samples')
}
const safetyPanel=()=>'<div class="box warn"><b>PCB &amp; battery responsibility</b><p>'+safety+'</p></div>';
function energy(){
 const a=power(p);
 return '<div class="box '+(a.overload||a.v!==5?'danger':'warn')+'" id="powerResults"><b>'+a.headline+'</b>'+estimateRows(p).map(x=>row(...x)).join('')+a.alerts.map(note).join('')+'</div>'
}
function powerPanel(){
 return heading('Power calculator','See runs ↗','strips')+select('strip',[0,1],'LED preset',i=>stripNames[i])+
 (p.strip?num('voltage','Strip voltage','V'):note('PAUTIX B08S3TM81M · 2 m · 640 COB LEDs · 4000 K. Check the actual width, cut interval and height. The preset sets voltage only.'))+
 pair(num('watts','Full-power draw','W/m'),num('converter','Boost limit','A'))+pair(num('cellLimit','Battery limit','A'),num('capacity','One pack','mAh'))+
 pair(num('eff','Efficiency','%'),num('loss','Other loads','W'))+num('ceiling','Target runtime','h')+
 note('Zero means unknown for ratings, omitted for other loads, and off for target runtime. Use continuous limits and measured full-power draw. Efficiency starts at an assumed 85%.')+energy()+note(caveat)
}
function boardPanel(){
 return heading('Electronics','Open map ↗','seeBoard')+
 '<div class="segment">'+['Components','Power','Mount'].map((t,i)=>'<button data-hw="'+i+'"'+active(i===hw)+'>'+t+'</button>').join('')+'</div>'+
 (hw===1?powerPanel()+'<details><summary>Strip dimensions and cuts</summary>'+ledControls()+'</details>':hw===2?mountsPanel():
 '<p class="note">The designer reports a working prototype. Module placement and the strip load need verification for this build.</p>'+
 select('boardItem',controls.map((_,j)=>j),'Component',i=>controls[i][0]+' · '+controls[i][1])+
 '<div id="component" class="box">'+info(part)+'</div>'+
 '<details><summary>Two assembly checks</summary>'+note(concerns)+'</details>'+
 '<details><summary>Touch instructions</summary>'+gestures.map(note).join('')+'</details>')+
 '<hr>'+heading('Board files')+note('You are responsible for the PCB and battery. Review connector polarity, capacitor placement and load before ordering. The ZIP includes KiCad files, original firmware, instructions, checks and review plots.')+
 action('getKit','Controller kit · ZIP ↓')+pair(smallBtn('getIno','Firmware ↓'),smallBtn('getParts','Parts CSV ↓'))+
 '<button id="readBench" class="secondary full">Read board guide</button>'+safetyPanel()
}
function buildPanel(){
 const list=steps(p),n=checks.filter(Boolean).length;
 return heading('Assembly checklist','Exploded ↗','explode')+note('Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.')+
 '<div class="meter"><div style="width:'+n*10+'%"></div></div>'+row('Completed',n+' / 10')+
 '<div class="buildlist">'+list.map(([name,m,t],j)=>'<div class="step '+(step===j?'chosen':'')+'"><div class="row"><input type="checkbox" data-check="'+j+'" aria-label="Complete '+name+'" '+(checks[j]?'checked':'')+'><button data-step="'+j+'"><span>'+String(j+1).padStart(2,'0')+'</span> '+name+'</button></div>'+(step===j?'<p>'+t+'</p>':'')+'</div>').join('')+'</div>'+
 action('getManual','Illustrated build guide ↓')+
 pair(smallBtn('getParts','Parts CSV ↓'),smallBtn('notes2','Text notes ↓'))+
 '<details><summary>Bill of materials</summary>'+bill(p).map(([,n,t,k])=>'<p><b>'+n+' × '+t+'</b><br>'+k+'</p>').join('')+'</details>'+
 '<details><summary>LED cut plan · '+d.total+' mm</summary>'+d.segments.map((r,j)=>row('Run '+(j+1)+' · '+rnd(d.tube?r.a:r.x)+(d.tube?'°':' mm'),r.len+' mm')).join('')+'</details>'+safetyPanel()
}
function hwSelect(i){
 part=i;hw=0;tab=4;
 if(mode!==10){go(10);screen(true)}
 else {toolbar();if($('component')){$('component').innerHTML=info(part);$('boardItem').value=part}else screen(true)}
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
  let file;const binary=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  switch(k){
   case 'getKit':file=['Luma_Controller.zip',binary(assets.kit),'application/zip'];break;
   case 'getIno':file=['led_simple.ino',binary(assets.ino),'application/octet-stream'];break;
   case 'getParts':file=[name+'_Parts.csv',csv(p),'text/csv;charset=utf-8'];break;
   case 'getManual':file=[name+'_Build_Guide.html',manual(p,guide(p),assets.bench,checks),'text/html;charset=utf-8'];break;
   case 'notes2':file=[name+'_Assembly.txt',guide(p),'text/plain;charset=utf-8'];break;
  }
  task('Preparing '+file[0],85);await tick();if(dlTask!==id)return;
  stop();notifyDone(file[0],new Blob([file[1]],{type:file[2]}))
 }catch(e){stop();msg(e.message)}
}
import {patchSize,grid as pigmentGrid} from './pigments.mjs';
import {grid} from './pigments.mjs';
import {defaults,families,feet,styles,plinths,grains,materials,palette,layout,bedInfo,pi,rnd} from './spec.mjs';
import {viewer} from './display.mjs';
import {resolution} from './relief.mjs';
import {guide} from './print.mjs';
import {artwork} from './art.js';
const $=s=>document.getElementById(s),panel=$('panel'),clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),selected=v=>v?' selected':'',active=v=>v?' class="active" aria-pressed="true"':' aria-pressed="false"';
const copy=o=>JSON.parse(JSON.stringify(o)),settings=()=>copy(defaults);
let waitingForPhoto=false;
let p=settings(),tab=0,mode=0,lit=true,data=null,d,display,source,custom='',demo={},err='',loading=false,previewTask,dlTask,stamp,notice,wait=0;
try{display=viewer()}catch(e){$('alert').textContent='3D preview needs WebGL 2. Open in Chrome or Edge with graphics acceleration enabled. File exports still work.';$('alert').hidden=false;console.warn(e)}
const bounds={cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],port:[11,21,.001],voltage:[1,48,.1],watts:[0,100,.01],converter:[0,50,.01],eff:[1,100,1],cellLimit:[0,100,.01],capacity:[1,100000,1],loss:[0,100,.01],ceiling:[0,500,.1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[1,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02],ledH:[1,2.5,.1]};
const choices={look:[0,1,2],mount:[0,1,2],strip:[0,1],shape:[0,1,2],stand:[0,1,2,3,4,5,6,7],grain:[0,1,2],colour:[0,1],quantity:[1,2,3,4],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],tape:[8,10],cut:[10,25,50]};
const photoKeys=['brightness','contrast','gamma','invert','mirror','rotation','dx','dy','zoom'];
const presets=[['Jade','#14343a','#e8b974','#448c82','#fbf7eb'],['Clay','#583d40','#f5b889','#be6751','#fffaf1'],['Linen','#e1d6c1','#203b45','#b56b38','#ffffff'],['Night','#1c2036','#80dbc7','#465190','#fafaff'],['Plum','#392337','#edbc86','#985173','#fff7f2'],['Ink','#242728','#a9b5b8','#585d5e','#f8f6ec']];
function msg(text,busy=false){
 $('toast').hidden=!text;$('toast').firstElementChild.textContent=text;$('cancel').hidden=!busy;
 if(!busy)setTimeout(()=>$('toast').hidden=true,4700)
}
function download(name,blob){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),90000)
}
const refreshEstimate=orderUI(()=>({p,d,housing:bodySize(),busy:!!dlTask,problem:!loading&&!!(err||data?.issues?.length)}),download);
function update(){
 if(p.manualCut)p.cut=rnd(p.customCut);
 if(!p.compact)p.cluster=false;
 if(p.shape===2)p.band=Math.max(5,p.band);
 if(p.colour&&p.shape===2){p.colour=0;p.vertical=true;p.brace=true;p.pitch=p.nozzle===.2?.12:.2;msg('Luna prints upright. The photo is preserved in monochrome.')}
 if(p.colour){p.vertical=false;p.brace=false}
 p.pitch=Math.max(.06,p.pitch);
 if(p.colour){p.lo=Math.max(p.lo,p.shape===2?1.5:1);p.edge=Math.max(p.edge,p.lo);p.hi=Math.max(p.lo+.4,p.hi)}
 p.hi=Math.max(p.hi,p.lo+.25);
 d=layout(p);
 p.quantity=Math.max(1,p.quantity);if(p.quantity>d.batteries.length){p.quantity=d.batteries.length;msg('Reduced to '+p.quantity+' battery bays to fit the new housing.')}
}
function sample(preview){const parts=sampleTiles(preview);let t;do{t=parts.next()}while(!t.done);return t.value}
function* sampleTiles(preview){
 const {m,n}=p.colour?grid(p,preview):resolution(p,preview),w=m+1,h=n+1;
 let rgb=p.colour?new Uint8Array(3*w*h):null;
 if(!custom){
  let key=String(p.shape);if(!demo[key])demo[key]=artwork(...[[109,153],[165,165],[545,156]][p.shape],null).image;
  source=demo[key]
 }
 let tmp=document.createElement('canvas'),v=new Uint8Array(w*h),show=preview&&tab===1&&$('thumb'),buf;
 // Tile the largest exports. The wrap of a 350 mm cylinder can be wider
 // than a single accelerated canvas. Keep one global sample grid.
 const tw=preview?w:Math.min(w,4096),th=preview?h:Math.min(h,1024);
 for(let y0=0;y0<h;y0+=th)for(let x0=0;x0<w;x0+=tw){
 const cw=tmp.width=Math.min(w-x0,tw),ch=tmp.height=Math.min(h-y0,th);
 let g=tmp.getContext('2d',{willReadFrequently:true});g.fillStyle='white';g.fillRect(0,0,w,h);
 let sw=source.width,sh=source.height,rot=p.rotation%180!==0,sx=rot?sh:sw,sy=rot?sw:sh,scale=Math.max(w/sx,h/sy)*p.zoom;
 g.translate(w/2-x0+p.dx*(sx*scale-w)/2,h/2-y0+p.dy*(sy*scale-h)/2);
 if(p.mirror)g.scale(-1,1);g.rotate(p.rotation*Math.PI/180);g.scale(scale,scale);
 g.imageSmoothingQuality='high';g.drawImage(source,-sw/2,-sh/2);
 buf=g.getImageData(0,0,cw,ch);let a=buf.data;
 for(let i=0,row=0;row<ch;row++)for(let col=0,k=(y0+row)*w+x0;col<cw;col++,i+=4,k++){
  let b=(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/255;
  b=clamp(.5+(b-.5)*p.contrast+p.brightness,0,1)**(1/p.gamma);if(p.invert)b=1-b;
  v[k]=Math.round(255*b);
  if(rgb){
   const sky=k/(w*h)<.47,clr=sky?[.53,.81,1]:[.24,.7,.69],mix=clamp(1.7*b-.45,0,1);
   for(let j=0;j<3;j++){
    let u=custom?a[i+j]/255:b*(clr[j]+(1-clr[j])*mix);
    if(!custom&&b>.69){
     const mix=clamp((b-.69)/.12,0,1);u=u*(1-mix)+mix*(b*[1,.88,.67][j]+(b-.69)*[0,.25,.49][j])
    }
    if(custom){u=clamp(.5+(u-.5)*p.contrast+p.brightness,0,1)**(1/p.gamma);if(p.invert)u=1-u}
    rgb[3*k+j]=Math.round(clamp(u,0,1)*255);a[i+j]=rgb[3*k+j]
   }
  }else if(show)a[i]=a[i+1]=a[i+2]=v[k]
 }
 if(!preview)yield (y0*w+ch*(x0+cw))/(h*w);
 }
 if(show){
  show.width=w;show.height=h;
  let c=show.getContext('2d');c.putImageData(buf,0,0);
  if(d.circle){c.globalCompositeOperation='destination-in';c.beginPath();c.arc(w/2,h/2,w/2,0,2*pi);c.fill()}
  let inset=p.colour?1:p.band*w/d.lightWidth;c.globalCompositeOperation='source-over';c.strokeStyle='#e6be78';c.lineWidth=1.6;
  if(d.circle){c.beginPath();c.arc(w/2,h/2,w/2-inset,0,2*pi);c.stroke()}
  else c.strokeRect(d.tube?-4:inset,inset,d.tube?w+8:w-2*inset,h-2*inset);
 }
 return {w,h,p:v,rgb}
}
const workerURL=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'}));
function draw(refit=false){
 if(mode===10)return;
 if(!data||loading||err){if(tab===1)sample(true);return}
 let img=sample(true);
 try{display?.show(p,data,mode,lit,img,refit)}catch(e){console.error(e);msg('Preview failed. '+e.message)}
}
function status(){
 refreshEstimate();
 $('save').disabled=!!dlTask;$('panel').inert=!!dlTask;$('tabs').inert=!!dlTask;for(const k of ['reset','load','printFiles','guide','check'])$(k).disabled=!!dlTask;
 let problems=err||data?.issues?.join(' · '),cut=d.cutError;
 $('status').className='status '+(loading?'wait':problems||cut?'error':'');
 $('status').querySelector('span').textContent=loading?'Checking part fit…':problems?'Check the layout before printing':cut?'LED interval too long · adjust strip settings':data.checks+' fit checks · No overlaps found';
 for(let b of document.querySelectorAll('[data-dl]'))b.disabled=!!dlTask||(waitingForPhoto&&['stl','3mf','picture','photo3mf','proof'].includes(b.dataset.dl))||(!!cut&&['3mf','frame','stl'].includes(b.dataset.dl))||((loading||!!problems)&&!['test','picture'].includes(b.dataset.dl));
 if($('checks'))$('checks').textContent=loading?'Rebuilding geometry…':problems||cut||data.parts.length+1+' printable parts. '+data.checks+' pair checks passed. Includes board outline, battery bays, touch, plug, LED runs and picture envelope. Actual component positions, cable bends and snap forces need a physical test.'
}
function build(){
 clearTimeout(wait);previewTask?.terminate();loading=true;err='';status();
 wait=setTimeout(()=>{
  let w=previewTask=new Worker(workerURL);
  function finish(r){
   if(previewTask!==w)return;
   w.terminate();previewTask=null;loading=false;err=r.error||'';data=r.data||null;
   if(err)msg(err);else draw(true);status()
  }
  w.onmessage=e=>finish(e.data);w.onerror=e=>finish({error:e.message||'Geometry worker stopped. Open the saved file in a desktop browser.'});w.postMessage({kind:'show',p})
 },95)
}
function stop(){dlTask?.terminate();dlTask=null;$('task').hidden=true;status()}
async function run(kind){
 if(dlTask)return;
 const w=dlTask=new Worker(workerURL);status();
 task(kind==='save'?'Collecting settings':'Preparing export',2);
 w.onmessage=({data:r})=>{
  if(dlTask!==w)return;
  if(r.status){task(r.status,r.progress);return}
  stop();if(r.error)msg(r.error);else notifyDone(r.name,r.file)
 };
 w.onerror=e=>{if(dlTask===w){stop();msg(e.message||'Export failed. Try a coarser image spacing.')}};
 try{
  await tick();if(dlTask!==w)return;
  if(kind==='save'){w.postMessage({kind,p,photo:custom,checks,waitingForPhoto});return}
  let img=null;
  if(!['test','frame','standmf','stand'].includes(kind)&&!(kind==='3mf'&&p.colour)){
   const tiles=sampleTiles(false);
   for(;;){
    let t=tiles.next();if(t.done){img=t.value;break}
    task('Sampling image',Math.round(3+9*t.value));await tick();if(dlTask!==w)return
   }
  }
  w.postMessage({p,img,kind},img?[img.p.buffer,...(img.rgb?[img.rgb.buffer]:[])]:[])
 }catch(e){if(dlTask===w){stop();msg(e.message)}}
}
const views=['Lamp','Front','Back','Inside','LED strips','USB side','Exploded','Relief','Print view'],tabs=['Lamp','Photo','Finish','Print','Board','Build'];
function toolbar(){
 boardStage();
 $('return').hidden=mode===0;
 $('light').hidden=![0,1,5,6,7].includes(mode);
 let modeNames=d.tube?['Lamp','Front','Base','Inside','LED strips','USB side','Exploded','Relief','Print view']:views;
 modeNames=[...modeNames,'Stand','PCB'];
 $('views').innerHTML=modeNames.map((s,i)=>'<button data-mode="'+i+'"'+active(mode===i)+'>'+s+'</button>').join('');
 $('tabs').innerHTML=[0,1,2,4,5,3].map(i=>'<button data-tab="'+i+'"'+active(tab===i)+'>'+tabs[i]+'</button>').join('');
 $('eyebrow').textContent='0'+(p.shape+1)+'   /   '+['RECTANGLE','CIRCLE','CYLINDER'][p.shape];
 $('family').textContent=families[p.shape]+'  ·  '+styles[p.style];
 $('light').setAttribute('aria-pressed',String(lit));$('light').lastElementChild.textContent=lit?'Lamp on':'Lamp off';
 const size=bodySize();
 let text=[
  ['Assembled lamp',d.tube?'The wraparound picture slides over a separate opal sleeve. A snap cap closes the top. The rechargeable kit sits in the base.':'Lift the lamp out of its stand and release the snap bezel to change your picture. The electronics stay in the rear housing.'],
  ['The display side',d.tube?'The picture wraps once around the tower. Its seam faces the back.':'A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit.'],
  ['Five recessed M3 screws',d.tube?'Lift the lamp from its stand to access the screws underneath. The electronics tray separates from the light tower.':'The screws engage heat-set inserts in the lighting housing. Two slots per battery take a flexible strap.'],
  ['Electronics tray',p.quantity+(p.quantity===1?' battery bay':' battery bays')+', 70 × '+d.pcbWidth+' mm controller and side sensor. The transparent extension shows USB plug space. Blue and coral samples mark lead clips at the board and battery bays.'],
  ['Strip placement',d.cutError||d.pairs+' pairs of edge hooks · '+d.segments.length+' straight sections totalling '+(d.total/1000).toFixed(2)+' m. '+(d.tube?'Mount them facing outward on the tower.':'Mount them facing the diffuser on the flat floor.')+' The blue and coral samples mark wire guides.'],
  ['Touch and charge',d.tube?'The power mark and USB-C port share a flat section of the base. The sensor is offset along the side so the base stays shallow.':'The power mark identifies the touch area above the USB-C opening. The sensor slides into two upright rails through the open housing.'],
  ['Assembly order',d.tube?'Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.':'From left to right, the screw-fastened back, light well, opal plate, picture and snap bezel. The stand lifts off independently.'],
  ['Picture relief',lit?'Simulated backlight through the relief and '+(p.colour?'CMY layers. ':'white filament. ')+'LED placement and scattering affect brightness. Switch off to inspect the surface.':'Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief.'],
  ['Picture on the bed',d.tube?'The sleeve stands on its full circular edge. Check a brim in your slicer.':p.colour?'Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.':p.vertical?p.brace?'Gold marks the removable print aids. They print in the same filament as the picture.':'Upright without braces. Add your own support in the slicer.':'The smooth side rests on the bed. The image relief faces up.'],
  [(d.tube?plinths:feet)[p.stand]+(d.tube?' base':' stand'),standNote()+' Drag to rotate. Select Lamp to return.'],
  [controls[part][1],controls[part][3]]
 ][mode];
 $('viewTitle').textContent=text[0];$('caption').textContent=text[1];$('metric').textContent=mode===10?'70 × 50 mm':mode===9?'Fits '+size+' mm':(mode>=7?picSize():size)+' mm'
}
function bodySize(){return (d.round?'Ø ':'')+[2*d.A,...(d.round?[]:[2*d.B]),d.tube?d.zt+3.75:d.F].map(rnd).join(' × ')}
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
 return (d.tube?['A low ring seats the electronics base.','Three splayed legs under one ring.','Eight open arches run around the base.','A continuous hourglass profile.','Diagonal struts form an open lattice.','Twelve swept vanes link two rings. Check bridges below the upper ring.','A ripple of vertical fins around a flared foot.','Two tilted rings cross over a recessed drum. Use local supports under the rings.']:['A continuous shallow groove runs along the rounded base.','Two separate angled feet. Fit one under each side.','The arch supports the lamp in a saddle across its crown.','A flared pedestal cups the lower edge.','The crossed beams terminate in slotted tips.','The lamp drops directly into the oval. Check support under the upper curve.','The grooved fins support the lamp directly.','Slide the edge into the crescent with its long arm opposite the USB port.'])[p.stand]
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
 return '<div class="stands">'+paths.map((path,i)=>button('stand',i,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+path+'"/></svg>'+(d.tube?plinths:feet)[i])).join('')+'</div>'
}
function colours(){
 return heading('Backlit colour','Reset','resetColour')+
 seg('look',[0,1,2],k=>looks[k])+
 note(['Original colour separation. For an exact older design, also switch off wider patches.','Moderate colour boost for natural skin tones.','Stronger colour for pale prints. Check a small sample under your lamp.'][p.look])+
 range('ink','Colour dose')+
 '<details><summary>Filament balance</summary>'+range('cyan','Cyan')+range('magenta','Magenta')+range('yellow','Yellow')+
 note('Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.')+
 checkbox('strongDots','Use wider colour patches')+note('Wider patches span at least two nozzle diameters to help retain pigment when slicing. Switch off for finer colour boundaries.')+'</details>'+
 '<div class="box"><b>Try all three on one strip</b>'+note('Centre a colourful detail. A small 3MF repeats the centre crop at print scale. Left to right, Classic · Balanced · Rich. All three use your current dose, channel balance and patch width.')+
 down('proof','Colour test strip · 3MF')+'</div>'+
 note('Two white base layers, colour in layers 3–9, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.')
}
function method(){
 return heading('Choose picture type','Reference settings','preset')+
 '<div class="segment">'+button('colour',0,'Monochrome')+(d.tube?'<button disabled title="Colour needs a flat print">Full colour</button>':button('colour',1,'Full colour'))+'</div>'+
 (p.colour?colours():note(d.tube?'Luna prints upright in monochrome. Choose Halo or Orbit for flat colour printing.':'Print upright with removable braces or choose flat below.'))
}
function illumination(){
 return '<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div>'+
 '<details><summary>Backlight simulation</summary>'+range('exposure','Intensity')+range('scatter','Scattering')+note('Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.')+'</details>'
}
function prep(){
 return heading('Picture setup','Print view ↗','bed')+
 (d.tube?note('Upright on the bottom ring. Check brim and seam placement.'):p.colour?note('Flat · 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer.'):seg('vertical',[true,false],x=>x?'Vertical':'Flat')+(p.vertical?checkbox('brace','Include four removable braces')+note('0.12 mm layers · full infill. Remove the braces after printing.'):''))
}
function meshControls(){
 return heading('File size')+seg('compact',[true,false],x=>x?'Compact':'Original')+
 note(p.compact?'Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.':'Uses the Studio 6 triangulation. Large files can take longer to open and slice.')+
 (p.colour&&p.compact?checkbox('cluster','Group colour dots for smaller files')+
 note(p.cluster?'Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.':'Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time.'):'')
}
function picButton(){return down('photo3mf',p.colour?'CMY + white picture 3MF':'Monochrome picture 3MF',true)}
function screen(reset=false){
 const scroll=reset?0:panel.scrollTop,expand=reset?[]:[...panel.querySelectorAll('details[open] summary')].map(t=>t.textContent);toolbar();
 let res=resolution(p,false),max=d.batteries.length,c=palette(p);
 let text='';
 if(tab===0){
 let svg=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>'];
 text=heading('Lamp shape')+'<div class="cards">'+families.map((name,i)=>button('shape',i,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+svg[i]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+name+'<small>'+['Rectangle','Circle','Cylinder'][i]+'</small>')).join('')+'</div><hr>'+
 heading('Lithophane size',!d.round?(p.lock?'Unlock ratio':'Lock ratio'):'', 'lock')+
 (d.tube?pair(num('diam','Edge diameter'),num('tall','Height')):d.circle?'<div class="two">'+num('d','Diameter')+'<div>'+note('The image crops to a circle.')+'</div></div>':pair(num('w','Width'),num('h','Height')))+
 (d.cutError?'<div class="box warn">'+d.cutError+' <button id="cutEdit" class="link">Edit LED interval ↘</button></div>':'')+note('80–350 mm per picture dimension. '+(d.round?d.A>d.R+(d.tube?9:13)?'The electronics need a 190 mm '+(d.tube?'base.':'housing.'):'':d.w<106||d.h<110?'The board and battery need a housing at least 132 × 136 mm.':''))+
 '<div class="box">'+row('Housing, no stand',bodySize()+' mm')+row('Picture edge',p.edge+' mm')+(d.tube?row('Wrap length',rnd(d.lightWidth)+' mm'):'')+'</div>'+
 bedWarning()+heading('Battery bays','See inside ↗','inside')+seg('quantity',[1,2,3,4].filter(i=>i<=max),i=>i+' ×')+
 note(max+' of 4 bays fit this size. Each holds one 67 × 36 × 10.4 mm pack. '+(max===4?'':'Enlarge the lamp for more space.'))+
 (p.quantity>1?'<div class="box warn">Extra bays are for fit only. The reference circuit uses one protected pack. Do not join separate packs.</div>':'')+
 '<div class="between"><small>'+mounts[p.mount]+'</small><button class="link" id="mountTab">Board options ↗</button></div>'+
 '<hr>'+heading('Removable stand',mode===9?'Show lamp ↗':'Inspect stand ↗','isolate')+standPicker()+note(standNote())+
 heading('Your lithophane','Edit photo ↗','edit')+'<button class="upload full" id="pick">'+(custom?'Replace photo':'Add your own photo')+'</button>'+
 '<details><summary>LED strip and wire guides</summary>'+ledControls()+'</details>'
 }else if(tab===1){
 text=heading('Lithophane maker',custom||waitingForPhoto?'Use sample':'Reset edits','sample')+
 '<button class="upload full" id="pick">'+(waitingForPhoto?'Choose original photo':custom?'Change photo':'Upload a photo')+'</button>'+
 '<canvas id="thumb" aria-label="Cropped image"></canvas>'+method()+illumination()+
 note((d.tube?'Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ':'')+(p.colour?'The crop shows the image inside the border.':'The fine line marks the border. Dark pixels print thicker.'))+precision(res)+'<hr>'+
 heading('Crop','Reset crop','resetCrop')+range('zoom','Zoom')+range('dx','Horizontal')+range('dy','Vertical')+seg('rotation',choices.rotation,i=>i+'°')+
 '<div class="two">'+['mirror','invert'].map((k,i)=>'<button data-key="'+k+'" data-val="'+(!p[k])+'"'+active(p[k])+'>'+['Mirror','Invert tones'][i]+'</button>').join('')+'</div>'+
 heading('Image tones')+(p.colour?range('blend','Colour dither')+note('Increase to soften colour bands. Reduce for smoother solid areas and smaller files.'):'')+range('brightness','Brightness')+range('contrast','Contrast')+range('gamma','Gamma')+
 '<hr>'+heading('Thickness and border')+pair(num('lo','Lightest'),num('hi','Darkest'))+pair(num('edge','Edge thickness'),num('band','Flat border'))+
 note('The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.')+'<hr>'+prep();
 text+='<button id="review" class="primary full">Review print files →</button>'
 }else if(tab===2){
 const n=p.style===1?p.pin:p.style===2?p.tide:1,k=['','','','wood','metal','marble'][p.style];
 const cards=[p.cols[0],'linear-gradient(0deg,'+p.cols[0]+' 40%,'+p.cols[1]+' 40% 53%,'+p.cols[0]+' 53%)','radial-gradient(130% 85% at 20% 5%,'+p.cols[0]+' 42%,'+p.cols[1]+' 44% 64%,'+(p.tide>2?p.cols[2]:p.cols[0])+' 66% 80%,'+p.cols[0]+' 82%)','repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)','linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)','linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)'];
 const chips=arr=>'<div class="grid">'+arr.map(i=>button('style',i,'<i style="background:'+cards[i]+'"></i>'+styles[i])).join('')+'</div>';
 text=heading('Colour patterns')+chips([0,1,2])+heading('Material finishes')+chips([3,4,5])+'<hr>';
 if(n>1)text+=heading('Frame colours')+seg(p.style===1?'pin':'tide',[2,3,4],i=>i+' colours')+note(n===4?'The fourth accent uses the same filament as the picture and diffuser.':'The picture and diffuser share the light parts swatch below.');
 if(k)text+=heading(styles[p.style]+' texture')+seg('grain',[0,1,2],i=>grains[p.style-3][i])+select('texture',[.65,1,1.35],'Cut depth',i=>['Fine · up to 0.40 mm','Standard · up to 0.61 mm','Bold · up to 0.82 mm'][[.65,1,1.35].indexOf(i)])+note('Printed texture wraps around the rim, housing, back and stand. Seats, controls and mating surfaces stay smooth. Depth is reduced on thin walls.')+
 '<hr>'+heading(styles[p.style]+' finish')+seg(k,[0,1,2],i=>materials[p.style-3][i][0])+checkbox('monoView','Use a single custom filament colour')+note('Custom colour turns off the simulated material and keeps the printed relief.');
 if(!k)text+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+presets.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label>';
 text+='<div class="colors">'+[0,1,2,3].filter(i=>i===3||(!k||p.monoView)&&i<n).map(i=>'<label><input id="col'+i+'" type="color" value="'+p.cols[i]+'">'+['Body','Accent','Outer band',n===4?'Light + stripe':'Light parts'][i]+'</label>').join('')+'</div>'+
 note('Use translucent white for the picture and diffuser. Single-colour frames have a recessed power mark. Multicolour versions use a flush accent.')+
 '<div class="box">'+row('Distinct filaments',new Set(c).size+' of 4')+row('Frame finish',styles[p.style])+'</div>'
 }else if(tab===4){text=boardPanel()}else if(tab===5){text=buildPanel()}else{
 text='<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order · <span data-action-text>View estimate</span><span data-price></span> →</button>'+heading('Free DIY print files','Assembly ↗','showGuide')+'<div id="checks" class="box"></div>'+
 qualityPanel()+heading(p.colour?'Full colour · flat':'Monochrome','Edit photo ↗','edit')+prep()+meshControls()+bedWarning()+picButton()+down('3mf',bedInfo(p).large?'Individual 3MFs · ZIP':p.colour?'Frame, stand and diffuser 3MF':'Lamp + picture 3MF')+(p.colour?'':down('frame',bedInfo(p).large?'Frame only · 3MFs in ZIP':'Frame only · 3MF'))+down('stl','Complete STL kit + guide')+
 pair('<button class="secondary" data-dl="picture">Picture STL ↓</button>','<button class="secondary" data-dl="test">Fit test ↓</button>')+
 heading('Stand only')+pair('<button class="secondary" data-dl="standmf">Stand 3MF ↓</button>','<button class="secondary" data-dl="stand">Stand STL ↓</button>')+
 note('Check sliced layers for gaps or floating areas. The starting profile uses 256 × 256 mm plates.'+(bedInfo(p).large?' Switch to a suitable printer before slicing. Keep the scale at 100%.':'')+' Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in Bambu Studio. No G-code.')+
 (p.colour?note('Selected colour profile · '+looks[p.look]+'. The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate → Preview → Filament. Check white at 0.10–0.20 mm, then colour where needed at 0.30–0.90 mm, then white relief. The frame downloads separately.'):'')+
 '<div class="box warn">Fit test includes a PCB tray, USB port and a holder for '+d.fitLen+' mm of tape, wire guides, snap and insert sample. '+(d.fitLen+20>256?'The test holder is '+rnd(d.fitLen+20)+' mm long. Check your bed.':'Print these first.')+' Check the actual PCB, sensor, cable, stand stability and strip temperature before use.</div>'+
 precision(res)+'<hr>'+ledControls()+'<hr>'+heading('Assembly notes')+note('Five M3 × 12 rear screws, five inserts and one strap per battery. The front snaps closed. Fit the tape under the hooks and secure it with adhesive. Extra bays describe space only. Verify that your power system supports your chosen packs and strip.')+
 '<button id="notes2" class="link">Save the build notes ↓</button>'
 }
 if(waitingForPhoto&&[0,1,3].includes(tab)){
   const reminder='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(tab===1?'':'<button id="original" class="link">Choose original photo ↗</button>')+'</div>';
   text=reminder+text;
 }
 panel.innerHTML=text;
 for(const t of panel.querySelectorAll('details'))if(expand.includes(t.querySelector('summary')?.textContent))t.open=true;panel.scrollTop=scroll;showSource();if(tab===1)sample(true);if(data||loading||err)status()
}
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
function intervals(){
 const map=new Map();
 for(const q of d.segments)map.set(q.len,(map.get(q.len)||0)+1);
 return '<label class="field">Cut interval<select id="cut">'+choices.cut.map(i=>'<option value="'+i+'"'+selected(!p.manualCut&&p.cut===i)+'>'+i+' mm</option>').join('')+'<option value="custom"'+selected(p.manualCut)+'>Custom</option></select></label>'+
 (p.manualCut?num('customCut','Distance between cut marks')+note('Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The longest available run is '+d.maxRun+' mm.'):'')+
 (d.cutError?'<div class="box warn">'+d.cutError+'</div>':
 (p.manualCut?'<div class="box">'+[...map.entries()].sort((a,b)=>b[0]-a[0]).map(([len,k])=>row(k+' × '+len+' mm',Math.round(len/p.cut)+' intervals each')).join('')+'</div>':''))
}
function ledControls(){return heading('Lighting and fit','Show strips ↗','strips')+pair(num('ledH','Tape height'),num('fit','Fit per side'))+
 select('tape',choices.tape,'Strip width',i=>i+' mm')+intervals()+select('gap',choices.gap,'LED to diffuser',i=>i+' mm')+
 '<div class="box">'+row('Straight lengths',d.segments.length+' · '+rnd(d.total/1000)+' m')+row('Hook pairs',d.pairs)+row('Twin-wire guides',d.wireCount)+row('Gap under hook',rnd(p.ledH+.25)+' mm')+
 '<svg viewBox="0 0 260 65" width="100%" role="img" aria-label="Cross section through the two strip hooks"><rect x="27" y="52" width="206" height="9" rx="2" fill="#284c50"/><path fill="#284c50" d="M37 53V12H71V24H52V53ZM223 53V12H189V24H208V53Z"/><rect x="57" y="32" width="146" height="19" rx="3" fill="#dfa154"/><rect x="112" y="16" width="36" height="17" rx="3" fill="#ffdb83"/></svg></div>'+
 note('Allow 0.65 mm of clear tape along each edge. Include backing and LEDs in the tape height. Thread a test length under the hooks before sticking it down. Low corner stops restrain both ends. See the guide for the cut list.')+
 heading('Wire routing','Inside ↗','inside')+
 note('Clips at both ends of each strip guide the jumpers. '+(d.tube?'Take the lower leads through the slot at the base.':'Use the centre guides to return to the lower opening.')+' Each battery outlet has a clip. Seat the board first, then use the raised guides around its edge to clear the springs. Blue and coral marks show how the wires pass through.')+
 note('For two insulated wires up to 1.8 mm across each. Thread loose ends through the 4 × 2.05 mm channel before adding connectors. The test strip includes both cable guides.')}
function change(k,v){
 if((k==='w'||k==='h')&&p.lock){
  let a=k==='w'?'h':'w',ratio=p[a]/p[k],u=clamp(v*ratio,bounds[a][0],bounds[a][1]);
  p[a]=Math.round(10*u)/10;v=Math.round(u/ratio*10)/10
 }
 p[k]=v;
 if(k==='nozzle'&&p.pitch!==.06)p.pitch=p.colour?(v===.2?.10:.20):(v===.2?.12:.2);
 if(k==='colour'){p.nozzle=.2;p.x1=true;p.hi=v?2.5:3.2;p.lo=1;p.edge=p.hi;p.pitch=Math.min(p.pitch,v?.10:.12);p.vertical=!v;p.brace=!v;if(mode!==7)mode=0;lit=true}
 if(k==='style')p.grain=0;
 if(k==='shape'&&v!==2&&p.band===5)p.band=2;
 if(k==='shape'&&p.colour)p.lo=1;
 if(k==='wood'||k==='metal'||k==='marble')p.monoView=false;
 if(k==='shape'||k==='stand'||k==='style')mode=mode===9?9:0;
 if(k==='shape'||k==='style')lit=true;
 if(k==='quantity'||k==='mount'||k==='port')mode=3;
 if(k==='strip'&&!v)p.voltage=5;
 if(['watts','loss','ceiling','cellLimit','capacity','eff','voltage','converter'].includes(k)){
  if($('powerResults'))$('powerResults').outerHTML=energy();
  if($(k))$(k).value=p[k];refreshEstimate();return
 }
 if(k==='strip'){p.watts=0;screen();return}
 if(![...photoKeys,'pitch','nozzle','lock','x1'].includes(k)){checks.fill(false);step=-1}
 update();screen();
 if([...photoKeys,'look','strongDots','compact','cluster','nozzle','pitch','wood','metal','marble','monoView','x1','lock'].includes(k))draw();else build()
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
 mode=m;toolbar();draw(true)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&mode!==0)go(0)})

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
   let src=await read(file),el=await image(src);source=el;custom=src;checks.fill(false);step=-1;if(!waitingForPhoto)resetImg();waitingForPhoto=false;tab=1;mode=0;lit=true;screen(true);draw(true)
  }else{
   const a=JSON.parse(await file.text());if(a.luma!==1||!a.settings)throw Error('Choose a Luma design JSON file.');
   let v=settings();if(!Object.hasOwn(a.settings,'mount'))v.mount=2;
   
   for(let [k,u] of Object.entries(a.settings)){
    if(Object.hasOwn(bounds,k)&&Number.isFinite(u))v[k]=clamp(u,bounds[k][0],bounds[k][1]);
    if(Object.hasOwn(choices,k)&&choices[k].includes(u))v[k]=u;
    if(k==='pitch'&&typeof u==='number'&&u<.06)v[k]=.06;
    if(typeof defaults[k]==='boolean'&&typeof u==='boolean')v[k]=u;
    if(k==='cols'&&Array.isArray(u)&&u.length===4&&u.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x)))v.cols=u
   }
   if(a.maker)throw Error('This older design has an embedded print file. Upload the original photo to make a new picture.');
   const quote=a.purpose==='quote';
   if(original&&!quote)throw Error('Choose a Luma settings JSON and the original photo, or open a saved project on its own.');
   const picture=quote?(original?await read(original):''):(a.photo||'');
   if(picture)source=await image(picture);
   waitingForPhoto=quote&&!picture;
   checks=Array.from({length:10},(_,i)=>!quote&&a.checks?.[i]===true);step=-1;custom=picture;p=v;tab=quote?1:0;mode=0;lit=true;update();screen(true);build()
  }
 }catch(e){msg(e.message)}
}
$('photo').onchange=e=>{load(e.target.files[0],true);e.target.value=''};
$('project').onchange=e=>{
 const files=Array.from(e.target.files);e.target.value='';
 const designs=files.filter(f=>/\.json$/i.test(f.name)||f.type==='application/json');
 if(designs.length!==1||files.length>2){msg('Select one design JSON and optionally its original photo.');return}
 load(designs[0],false,files.find(f=>f!==designs[0]))
};
let raf=0;
panel.addEventListener('input',e=>{
 let t=e.target,k=t.id;
 if(t.type==='range'){p[k]=+t.value;$('o'+k).textContent=t.value;if(k==='zoom')showSource()}
 else if(t.type==='color')p.cols[+k[3]]=t.value;
 else return;
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>draw())
});
panel.addEventListener('change',e=>{
 let t=e.target,k=t.id;
 if(k==='boardItem'){hwSelect(+t.value);return}
 if(t.dataset.check!==undefined){checks[+t.dataset.check]=t.checked;screen();return}
 if(t.type==='checkbox'){change(k,t.checked);return}
 if(t.type==='number'){
  let [lo,hi]=bounds[k],u=t.valueAsNumber;
  if(!Number.isFinite(u)){t.value=p[k];return}
  if(k==='customCut'&&(u<lo||u>hi)){t.value=p[k];msg('Enter a cut interval from 0.01 to 350 mm.');return}
  let v=clamp(k==='port'?Math.round(u*1000)/1000:rnd(u),lo,hi);if(k==='customCut'&&u!==v)msg('Cut interval rounded to '+v+' mm.');else if(v!==u)msg('Allowed range is '+lo+'–'+hi+' mm.');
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
document.addEventListener('click',e=>{
 let t=e.target.closest('button');if(!t||t.disabled)return;
 let b=t.dataset;
 if(b.key==='colour'&&+b.val===p.colour)return;
 if(b.key)return change(b.key,b.val==='true'?true:b.val==='false'?false:+b.val);
 if(b.tab!==undefined){
  tab=+b.tab;
  if(tab===4)go([10,4,3][hw]);else if(tab===5)go(step<0?6:steps(p)[step][1]);else if(mode===10||tab===2||tab===1&&mode!==7)go(0);
  screen(true);return
 }
 if(b.layer!==undefined){layer=+b.layer;boardStage();return}
 if(b.hw!==undefined){hw=+b.hw;go([10,4,3][hw]);screen(true);return}
 if(b.step!==undefined){step=step===+b.step?-1:+b.step;go(step<0?6:steps(p)[step][1]);screen();return}
 if(['getKit','getParts','getIno','getManual'].includes(t.id))return extra(t.id);
 if(b.mode!==undefined){if(+b.mode===10&&mode!==10){hwSelect(part);return}go(+b.mode===mode?0:+b.mode);if($('isolate'))$('isolate').textContent=mode===9?'Show lamp ↗':'Inspect stand ↗';return}
 if(b.dl)return run(b.dl);
 switch(t.id){
  case 'seeBoard':hwSelect(part);break;
  case 'leaveBoard':go(3);break;
  case 'mountTab':hw=2;tab=4;go(3);screen(true);break;
  case 'resetColour':Object.assign(p,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:false,cluster:false});screen();draw();break;
  case 'portReset':change('port',13.965);break;
  case 'explode':go(6);break;
  case 'recommend':change('pitch',quality(p).optimum);break;
  case 'readBench':$('manual').querySelector('h2').textContent='Controller guide';$('manual').querySelector('pre').textContent=assets.bench;$('notes').hidden=true;$('manual').showModal();break;
  case 'isolate':go(mode===9?0:9);screen();break;
  case 'cutEdit':panel.querySelector('details').open=true;$('cut').scrollIntoView({block:'center'});$('cut').focus();break;
  case 'reset':waitingForPhoto=false;checks.fill(false);step=-1;hw=0;p=settings();custom='';mode=0;lit=true;tab=0;update();screen(true);build();break;
  case 'inspectBtn':inspect();break;
  case 'closeImage':inspector.close();break;
  case 'fitImage':scaleDetail(0);break;
  case 'actualSize':scaleDetail(1);break;
  case 'twiceSize':scaleDetail(2);break;
  case 'load':$('project').click();break;
  case 'save':run('save');break;
  case 'sample':waitingForPhoto=false;if(custom)custom='';resetImg();screen();draw();break;
  case 'resetCrop':for(let k of ['zoom','rotation','dx','dy','mirror'])p[k]=defaults[k];screen();draw();break;
  case 'edit':tab=1;screen(true);go(0);break;
  case 'review':case 'printFiles':case 'check':tab=3;if(mode===10)go(0);screen(true);$('tabs').scrollIntoView({block:'nearest'});break;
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
  case 'guide':case 'showGuide':tab=5;step=-1;go(6);screen(true);break;
  case 'close':$('manual').close();break;
  case 'notes':case 'notes2':extra('notes2');break;
  case 'cancel':stop();msg('Cancelled');break
 }
});
for(let b of document.querySelectorAll('header .action'))b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');
update();screen();build();

for(const event of ['click','keydown'])$('boardStage').addEventListener(event,e=>{
 const t=e.target.closest('[data-part]');
 if(t&&(event==='click'||e.key==='Enter'||e.key===' ')){
  e.preventDefault();hwSelect(+t.dataset.part);
  if(event==='keydown')document.querySelector('[data-part="'+part+'"]')?.focus()
 }
});
