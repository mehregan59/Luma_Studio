'use strict';
const frameProfiles=[[.12,.34,.25,.95,.8,.36,.15],[.1,.14,.22,.35,.55,.81,1],[.22,.84,.3,.76,.26,.88,.18]];
const feetProfiles=[[1,.94,.66,.48,.51,.75,.81],[1,.86,.61,.41,.42,.49,.5],[.94,.7,.87,.99,.86,.66,.84]];
const frameKeys={frame:[0,2],bezel:[6,32],depth:[5,65],gap:[.1,1],lip:[1,4],finish:[0,7],stand:[0,7],teaCount:[0,4],teaStyle:[0,3],teaD:[30,48],teaH:[22,60],teaBase:[8,22],setback:[8,44],lift:[12,95],spread:[38,88],reach:[38,120],baseFinish:[0,7],recessW:[80,352],recessH:[80,352],sightW:[30,350],sightH:[30,350],stockDepth:[1,80],stockW:[81,450],stockH:[81,450],stockT:[2,100],origin:[0,gallery.length-1]};
function readFurniture(v,a,version){
 if(version<3){
  if(isArt(v)){v.frame=0;v.stand=0;v.power=3}
  // Old custom files did not store their source preset.
  if(v.i===6&&v.r.every((x,i)=>x===profiles[4][i]))v.origin=4;
  return
 }
 for(const [k,[min,max]] of Object.entries(frameKeys)){
  if(!Number.isFinite(a[k])||a[k]<min||a[k]>max)throw Error();
  v[k]=a[k]
 }
 for(const k of ['frame','stand','finish','baseFinish','origin','teaStyle','teaCount'])if(!Number.isInteger(v[k]))throw Error();
 for(const k of ['mould','foot','plan']){
  if(!Array.isArray(a[k])||a[k].length!==7||a[k].some(x=>!Number.isFinite(x)||x<(k==='foot'?.32:.05)||x>1))throw Error();
  v[k]=a[k].slice()
 }
 if((v.power===4)!==(v.stand===3))throw Error();
 if((v.i!==6&&v.origin!==v.i)||(v.i===6&&(isArt({i:v.origin})||v.origin>=gallery.length))||(measured(v)&&v.i!==8))throw Error();
 if(isArt(v)&&!v.frame&&v.power<3)throw Error();
 syncInsert(v)
}
const artIssue='<div id="fitAlert" hidden></div>';
const numberField=(k,title)=>`<label class="num">${title}<input type="number" step="${k==='gap'?.05:.1}" inputmode="decimal" min="${frameKeys[k][0]}" max="${frameKeys[k][1]}" aria-label="${title}" value="${s[k]}" data-size="${k}"></label>`;
const palette=k=>'<div class="palette">'+materials.map(([name,r,g,b],i)=>`<button data-choice="${k}" data-val="${i}" style="--colour:rgb(${r},${g},${b})" aria-label="${name}" title="${name}" aria-pressed="${s[k]===i}"></button>`).join('')+'</div>';
function artShape(){
 return title(gallery[s.i][2],'Reset')+'<p>'+gallery[s.i][10]+'</p>'+
 '<button class="choice" id="frameSummary" data-switch="3"></button>'+artIssue+
 (s.i===14?'<div id="profile"></div><div class="row"><small id="diamHint">Bottom to top</small><button class="link" id="straight">Straighten</button></div>':'')+
 (measured(s)?'<p>Tile dimensions follow your measured recess.</p><button class="link" data-switch="3">Edit frame measurements ↗</button>':sizes()+
 '<div class="row slim"><button class="link" id="matchImage">Match photo ratio</button><button class="link" id="existing">Fit my frame ↗</button></div>')+
 (s.i===9?range('arc','Curve angle',20,135,'°'):s.i===32?range('arc','Fold angle',20,120,'°'):'')+
 '<h3 class="spaced">Relief thickness</h3>'+range('low','Highlights',.8,1.5,' mm',.1)+range('high','Shadows',1.8,3.8,' mm',.1)+
 '<button class="custom wide" data-switch="1">'+icon('photo')+'Choose picture</button><button class="primary wide spaced" id="export">'+icon('cube')+'Export insert STL</button>'
}
function profilePanel(key,labels){
 return `<div class="presets">${labels.map((l,i)=>`<button data-curve="${key}" data-val="${i}">${l}</button>`).join('')}</div>
 <div id="drawCurve" data-key="${key}"></div><div class="row slim"><small>${key==='foot'?'Base → cradle':'Inside → outside'}</small><small id="controlValue">Drag the dots</small></div>`
}
function frameControls(){
 if(s.i===32)return title('Folded picture')+'<p>Book stands on its fold or in a matching daylight stand. Change the fold angle under Size to adjust both together.</p><div id="frameReadout" class="note"></div>'+artIssue;
 const head=title('Photo frame')+segments('frame',[['Bare',0],['Design',1],['Fit my frame',2]]);
 if(!s.frame)return head+'<p>No frame. The picture can sit directly in a stand, in daylight or in front of LED tea lights. USB lights need a frame.</p><div id="frameReadout" class="note"></div>'+artIssue+
 '<button class="custom wide spaced" data-switch="4">Design stand ↗</button><button class="custom wide spaced" data-switch="2">Choose light ↗</button><button class="custom wide spaced" data-choice="frame" data-val="1">Create a frame</button>';
 if(measured(s))return head+'<p>For a rectangular frame you own, measure the back recess where the photo sits. Use millimetres.</p>'+
 '<div id="frameReadout" class="note"></div>'+artIssue+
 '<h3>Back recess</h3><div class="numgrid">'+numberField('recessW','Recess width')+numberField('recessH','Recess height')+numberField('stockDepth','Usable depth')+numberField('gap','Gap per side')+'</div>'+
 '<h3>Visible window</h3><div class="numgrid">'+numberField('sightW','Window width')+numberField('sightH','Window height')+'</div>'+
 '<h3>Outside measurements</h3><div class="numgrid">'+numberField('stockW','Outer width')+numberField('stockH','Outer height')+numberField('stockT','Thickness')+'</div>'+
 '<p class="sub">The insert is centred with a gap on each side. The existing frame is a visual reference. The stand uses the outside measurements.</p>'+
 '<button class="custom wide spaced" data-switch="1">Position picture</button><button class="primary wide spaced" id="export">Export insert STL</button>';
 return head+(s.power===3?'<p class="note">Daylight keeps the back open. Choose a USB puck or strip for a screw-mounted REVO back.</p><button class="custom wide" data-switch="2">Choose light ↗</button>':'')+'<div class="row slim"><h3>Draw the rim</h3><button data-curve="mould" data-val="0" class="link">Reset</button></div>'+
 '<p class="sub">Shape the raised edge from the picture out to the frame.</p>'+profilePanel('mould',['Crown','Slope','Ripple'])+
 '<div class="row spaced"><h3>Frame finish</h3><small>'+materials[s.finish][0]+'</small></div>'+palette('finish')+
 '<div id="frameReadout" class="note"></div>'+artIssue+
 range('bezel','Border width',6,32,' mm',.5)+range('depth','Depth behind insert',5,65,' mm',.5)+range('lip','Picture overlap',1,4,' mm',.1)+range('gap','Gap per edge',.1,1,' mm',.05)+
 (s.power<2?jointControls()+'<h3 class="spaced">Back attachment</h3>'+'<p class="note">M3 screw connection · frame and LED back plate</p>'+
 '<p class="sub">'+'Four insert seats · M3 × 7 mm screws'+'. Use a wider border on sloped sides. Try 22 mm on Heart.</p>'+
 '<button class="primary wide spaced" id="rearKit">Download screw frame + LED back ZIP</button><p class="sub">Matching test parts for the selected light. Print the picture and stand separately. Check clearances before installation.</p>':'')+
 '<button class="custom wide" data-switch="4">Design stand ↗</button>'+
 (s.power<2?'<p class="sub">Use the matching screw frame and LED back plate together. The picture and stand are separate downloads.</p>':'<button class="primary wide spaced" data-part="frame">'+icon('cube')+'Export open frame STL</button><p class="sub">Standalone bezel and insert ledge without a rear plate or fastener sockets.</p>')
}
function treeControls(lamp=false){
 if(!treeShape(s))return '';
 return (lamp?range('treeRise','Base height',40,95,' mm'):'')+range('treeStem','Stem thickness',10,24,' mm')+range('treeLean','Lean',-24,24,'%')+
 (treeShape(s)===1?range('bough','Crown spread',30,95,'%'):'')
}
function baseLabel(s){return ['None','Pedestal','Arch','LED tea light','Grove','Trunk','Line','Minimal'][s.stand]}
function colourLink(){
 return s.frame?'<label class="match"><input id="matchBase" type="checkbox" '+(s.matchBase?'checked':'')+'> Match stand to frame</label>'+
 (!s.matchBase?palette('baseFinish'):''):palette('baseFinish')
}
const bareStand='No frame · the picture sits directly in a 9 mm deep slot. Test that it stands firmly before use.';
const fittedStand='The stand follows this shape: ';
function standFit(){
 const g=artSize(s);
 return g.bow?'<p class="note">'+fittedStand+'the slot curves with the picture.</p>':curvedBase(s)?'<p class="note">'+fittedStand+'the cradle rises under its lower outline and the foot stays flat and wide.</p>':''
}
function standControls(){
 const head=title('Design a stand')+segments('stand',[['None',0],['Pedestal',1],['Arch',2]])+
 '<button id="teaStand" aria-pressed="'+(s.stand===3)+'" class="choice">'+icon('bulb')+'<span>LED tea-light stand<small>Four designs · draw your own base</small></span></button>'+(s.stand?standFit():'');
 if(s.stand===3)return head+teaPanel();
 if(s.stand===7)return head+standShelf()+'<h3 class="spaced">Minimal · automatic fit</h3><p>A low rounded plinth follows the frame. Taller frames get more depth. Test balance with the actual light and cable.</p>'+colourLink()+
 (s.frame?'':'<p class="note">'+bareStand+'</p>')+'<div id="frameReadout" class="note"></div>'+artIssue+'<button class="primary wide" data-part="stand">Export stand STL ↓</button>';
 if(!s.stand)return head+'<p>Choose a pedestal or an arched base. Then draw the side profile, set its proportions and pick a finish.</p>'+(!s.frame?'<p class="note">'+bareStand+'</p>':'')+standShelf();
 return head+standShelf()+(s.frame?'':'<p class="note">'+bareStand+'</p>')+treeControls()+'<p class="sub">Drag the dots to change the width at each height. The cradle follows the frame thickness.</p>'+
 profilePanel('foot',['Flare','Taper','Wave'])+
 '<div class="row spaced"><h3>Stand finish</h3><small>'+materials[s.baseFinish][0]+'</small></div>'+colourLink()+
 '<div id="frameReadout" class="note"></div>'+artIssue+
 range('lift',s.frame?'Height below frame':'Height below picture',treeShape(s)?40:12,95,' mm')+range('spread',s.stand===2?'Combined width limit':'Width limit',38,88,'%')+range('reach','Extra foot depth',38,120,' mm')+
 '<button class="primary wide" data-part="stand">'+icon('cube')+'Export stand STL</button><p class="sub">The cradle leaves 0.4 mm per side. USB designs include a bottom-to-back groove. Check balance, strength and fit with a physical test.</p>'
}
function initCurve(){
 const div=$('drawCurve'),key=div.dataset.key,values=s[key],foot=key==='foot',min=foot?.32:.05;
 const xy=(u,value)=>foot?[140+value*112,144-u*124]:[20+240*u,129-value*100];
 div.innerHTML=`<svg viewBox="0 0 280 164" aria-label="${foot?'Stand outline':'Rim section'} editor"><path fill="#30796029" stroke="#286653" stroke-width="2"/><path stroke="#92b3a5" stroke-dasharray="3 4" d="${foot?'M140 10V154':'M20 129H260'}"/>${values.map((_,i)=>`<circle tabindex="0" role="slider" aria-label="${foot?'Stand width':'Rim height'} point ${i+1}" aria-valuemin="${min*100}" aria-valuemax="100" data-n="${i}" r="6.8" stroke="#125747" stroke-width="2.5" fill="#fff"/>`).join('')}</svg>`;
 const svg=div.firstElementChild;
 function update(){
  const right=Array.from({length:97},(_,i)=>xy(i/96,furnitureProfile(values,i/96)));
  const other=foot?right.slice().reverse().map(([x,y])=>[280-x,y]):[[260,145],[20,145]];
  svg.firstChild.setAttribute('d','M'+right.concat(other).join('L')+'Z');
  svg.querySelectorAll('circle').forEach((el,i)=>{
   const [x,y]=xy(i/6,values[i]);el.setAttribute('cx',x);el.setAttribute('cy',y);el.setAttribute('aria-valuenow',Math.round(values[i]*100))
  })
 }
 let handle=-1;
 function move(i,x){
  values[i]=clamp(Math.round(x*100)/100,min,1);
  $('controlValue').textContent=roundMM(values[i]*(foot?artSize(s).width:4))+' mm';
  update();dimensionsUI();toggleLive()
 }
 function pointer(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  if(handle<0)handle=clamp(Math.round(6*(foot?(144-pt.y)/124:(pt.x-20)/240)),0,6);
  move(handle,foot?Math.abs(pt.x-140)/112:(129-pt.y)/100)
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);pointer(e)};
 svg.onpointermove=e=>{if(handle>=0)pointer(e)};
 svg.onpointerup=svg.onlostpointercapture=svg.onpointercancel=()=>{handle=-1;draw()};
 svg.onkeydown=e=>{
  const i=+e.target.dataset.n;if(!Number.isInteger(i)||!e.key.startsWith('Arrow'))return;
  move(i,values[i]+(['ArrowRight','ArrowUp'].includes(e.key)?.02:-.02));e.preventDefault()
 };update()
}
function updateArtUI(){
 if(!isArt(s))return;
 const box=artSize(s),f=$('frameReadout');
 if($('frameSummary'))$('frameSummary').textContent=(measured(s)?'My frame':s.frame?'Custom frame':'Bare insert')+' · '+(s.power===3?'Daylight':s.power===0?'USB strip':s.power===4?'LED tea light':'USB')+' ↗';
 if(s.power===4){
  const c=teaSizing(s),tip=$('lightAdvice');
  if(tip){
   tip.className='note'+(c.dim||c.clipped?' warn':'');
   tip.textContent=c.maxCount?c.count+' LED tea light'+(c.count===1?'':'s')+' · '+c.maxCount+(c.maxCount===1?' fits':' fit')+' by width. '+c.tip:'No light fits. Use a smaller LED or widen the window.'
  }
  for(const btn of document.querySelectorAll('[data-choice="teaCount"]')){
   btn.disabled=+btn.dataset.val>c.maxCount;
   press(btn,+btn.dataset.val===(c.clipped?c.count:s.teaCount))
  }
 }
 if($('planEditor')?.redraw&&box.tea)$('planEditor').redraw();
 if(f){
  f.textContent=tab===4&&box.tea?'Base '+roundMM(box.width)+' × '+roundMM(box.reach)+' mm · Ø'+roundMM(s.teaD+.8)+' mm × '+box.tea.count+(box.tea.count>1?' recesses · '+roundMM(box.tea.guide.spacing)+' mm centre spacing · ':' recess · ')+roundMM(box.slot)+' mm frame slot.':tab===4?baseLabel(s)+' · '+roundMM(box.width*Math.max(...s.foot))+' mm wide · '+roundMM(box.reach)+' mm deep · '+roundMM(box.slot)+' mm slot.':
  !s.frame?'Insert '+s.w+' × '+s.h+' mm · '+(box.stand?roundMM(box.slot)+' mm stand slot.':'no stand.'):
  measured(s)?'Insert '+s.w+' × '+s.h+' mm · '+roundMM(box.depth)+' mm behind relief.':
  'Outside '+roundMM(box.W)+' × '+roundMM(box.H)+' × '+roundMM(box.seat)+' mm · '+(s.power===3?'daylight':s.power===4?'open back for LED':roundMM(minTray(s))+' mm minimum rear depth.')
 }
}
function setFrame(n){
 if(n===2&&s.i!==8){
  const v={...start(8)};
  for(let k of ['picture','zoom','vertical','offset','contrast','high','low','finish','baseFinish','matchBase',...Object.keys(Wind.options),'mounts','clipStep','clipLift','grip','tape','tapeH','cut','bend','length','stand','foot','lift','reach','spread'])v[k]=structuredClone(s[k]);
  if(personal)selectedPictures.set(8,personal);else selectedPictures.delete(8);
  if(s.power===4){
   v.power=4;for(const k of ['teaD','teaH','teaBase','teaStyle','teaCount','setback','plan'])v[k]=structuredClone(s[k])
  }
  for(const k of ['recessW','recessH','stockDepth','stockW','stockH','stockT','sightW','sightH'])v[k]=defaults[8][k];
  defaults[8]=s=v;lastArt=8;menu();reset();notify('Fit my frame uses a rectangular Tile. Your original shape is still in the gallery.')
 }
 s.frame=n;
 // Every stand can hold the bare insert. USB lights need the frame, so fall back to daylight.
 if(!n&&s.power<2)s.power=3;
 if(n===2){syncInsert(s);if(fitIssue(s)&&s.power!==4)s.power=3}
 if(n===1){s.depth=Math.max(s.depth,Math.ceil(minTray(s)));s.w=clamp(Math.round(s.w),80,350);s.h=clamp(Math.round(s.h),80,350)}
 section=false;if(s.power!==4)tab=3;controls();view(true)
}
function matchRatio(){
 const source=s.picture===7?personal:null;
 if(needsPhoto){handleTab(1);return}
 const a=source?source.naturalWidth/source.naturalHeight:s.picture===6?3:1;
 if(a<80/350||a>350/80){notify('This photo needs cropping to stay within 80–350 mm.');return}
 let width=clamp(s.w,Math.max(80,a*80),Math.min(350,350*a));
 s.w=Math.round(width);s.h=Math.round(width/a);
 s.zoom=1;s.offset=s.vertical=0;controls(false);view(true);notify('Insert proportions matched to the picture. The outline may crop its edges.')
}
function furnitureAction(b){
 const d=b.dataset;
 if(d.base!==undefined){
  const [,stand,lift,spread,reach,foot]=standPresets[+d.base];
  if(s.power===4)s.power=3;
  Object.assign(s,{stand,lift,spread,reach,foot:foot.slice()});controls(false);view(true);return true
 }
 if(b.id==='teaStand'){
  Object.assign(s,withLight(s,4));lit=true;tab=4;controls();rearView();return true
 }
 if(b.id==='rearCam'){rearView();return true}
 if(b.id==='fitFix'){const fix=fitFix();if(fix){fix[1]();controls();view(true)}return true}
 if(d.tea!==undefined||b.id==='resetTea'){
  if(d.tea!==undefined)s.teaStyle=+d.tea;
  s.plan=teaDesigns[s.teaStyle][1].slice();controls(false);view(true);return true
 }
 if(d.choice==='stand'&&s.power===4){s.power=3;reset()}
 if(d.curve){s[d.curve]=(d.curve==='foot'?feetProfiles:frameProfiles)[+d.val].slice();controls(false);view(true);return true}
 if(d.choice==='frame'||b.id==='existing'){setFrame(b.id==='existing'?2:+d.val);return true}
 if(b.id==='matchImage'){matchRatio();return true}
 if(d.part==='frame'&&s.power<2){downloadRear(b);return true}
 if(d.part&&b.id!=='build'){
  const box=artSize(s),foot=d.part==='stand';
  if(fitIssue(s)){notify('Resolve the fit warning first.');return true}
  $('fileTitle').textContent=foot&&box.tea?teaDesigns[s.teaStyle][0]+' · LED only':foot?'Stand · test print':'Frame · test print';
  $('fileInfo').textContent=foot&&box.tea?roundMM(box.width)+' × '+roundMM(box.reach)+' × '+(s.teaBase+7)+' mm. '+box.tea.count+' × Ø'+roundMM(s.teaD+.8)+' mm, 4 mm deep.':foot?roundMM(box.width*Math.max(...s.foot))+' × '+roundMM(box.reach)+' × '+(s.lift+5)+' mm. '+baseLabel(s)+' · one piece.':roundMM(box.W)+' × '+roundMM(box.H)+' × '+roundMM(box.seat)+' mm · frame only.';
  $('fileNotes').textContent=foot&&box.tea?teaWarning+' '+box.tea.guide.tip:foot?'Check the cradle, tipping resistance and strength before use.':'Open rear with a front ledge. The insert needs separate rear retention. Back plate and clips are separate.'+(s.power<2?' The open cable notch is 7.2 mm wide and 6.5 mm deep. Check your cord before printing.':'');
  $('report').textContent='For unpowered fit tests. Check supports and bed size before printing.';
  $('build').disabled=false;$('build').dataset.part=d.part;$('exportDialog').showModal();return true
 }
 if(b.id==='build'&&d.part){
  try{
   if(d.part==='stand')saveStand('Luma_'+gallery[s.i][0]+'_Stand_Test.stl');
   else saveFile('Luma_'+gallery[s.i][0]+'_'+(d.part==='stand'&&s.stand===3?'LED_ONLY_'+teaSizing(s).count+'x_'+teaDesigns[s.teaStyle][0]:d.part==='stand'&&s.stand===2?'arch_stand':d.part)+'_Test.stl',framePartSTL(s,d.part),'model/stl');
   $('exportDialog').close();if(!wantsProject())notify('Check the test STL in your slicer.')
  }catch(err){$('report').textContent=err.message}
  return true
 }
 return false
}


const standPresets=[
 ['Minimal',7,12,88,38,[1,1,1,1,1,1,1]],
 ['Simple',1,14,74,55,[1,1,1,1,.99,.97,.94]],
 ['Blade',2,27,73,71,[1,.87,.8,.71,.67,.67,.71]],
 ['Arch',2,50,78,66,[1,.99,.96,.93,.87,.78,.72]],
 ['Tulip',1,49,66,71,[1,.74,.43,.33,.41,.62,.86]],
 ['Wave',1,38,64,69,[1,.78,.92,.72,.56,.81,.74]],
 ['Easel',2,40,78,80,[.82,.8,.76,.73,.75,.86,1]],
 ['Line',6,12,88,52,[.94,.94,1,1,1,.99,.97]],
 ['Grove',4,64,78,76,[1,.95,.8,.69,.78,.96,1]],
 ['Trunk',5,52,74,68,[1,.98,.85,.77,.94,1,1]]
];
function standShelf(){
 return '<h3 class="spaced">Start with a stand</h3><div class="footShelf">'+standPresets.map(([label,style,lift,spread,reach,foot],i)=>{
  if(style>=4){
   const path=style===7?'M7 32Q7 30 10 30H74Q77 30 77 32V39H7Z':style===6?'M5 33H79V40H5ZM9 41H75V43H9ZM9 30H75V32H9Z':style===4?'M11 40H74V44H11ZM32 40L40 21 15 8H23L41 17 42 7H46L47 18 62 8H71L47 23 51 40ZM9 4H75V8H9Z':'M10 39H74V43H10ZM9 5H75V9C33 10 54 34 68 38H17C50 26 41 12 9 9Z';
   return `<button data-base="${i}" aria-pressed="${style===s.stand}"><svg viewBox="0 0 84 46" aria-hidden="true"><path d="${path}" fill="currentColor"/></svg>${label}</button>`
  }
  const left=[],right=[],h=Math.min(35,lift*.76);
  for(let j=0;j<=36;j++){
   const w=furnitureProfile(foot,j/36)*32,y=41-j*h/36;
   left.push([42-w,y]);right.unshift([42+w,y])
  }
  const exact=style===s.stand&&lift===s.lift&&spread===s.spread&&reach===s.reach&&foot.every((v,k)=>v===s.foot[k]);
  return `<button data-base="${i}" aria-pressed="${exact}"><svg viewBox="0 0 84 46" aria-hidden="true"><path d="M${left.concat(right).join('L')}${style===2?'H62 Q42 '+(41-h*.97)+' 22 41':''}Z" fill="currentColor"/><path d="M14 ${38-h}H70" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>${label}</button>`
 }).join('')+'</div>'
}
// Rear lighting diagrams are dimensioned from the same winding and boundary
// functions used by the controls. Gold is the emitting tape, teal the cable.
function drawInside(){
 const lamp=hardware(s),bad=fitIssue(s),art=isArt(s),flat=panel(s);
 if(s.power===4){$('sectionView').innerHTML='<svg viewBox="0 0 400 400" role="img" aria-label="LED tea light stand top view">'+teaDrawing(s,false)+'</svg>';return}
 if(lamp.top)return drawSection();
 const g=art?artSize(s):deskStand(s)?lampBase(s):{W:s.w,H:s.h,foot:0,stand:false};
 const k=Math.min(306/g.W,251/(g.H+g.foot)),base=182+k*(g.H-g.foot)/2;
 const q=s.power===0?routeFor(s):null,powered=s.power<2;
 const line=(points,c,b,dash='')=>`<polyline points="${points.map(p=>p.slice(0,2).map(v=>v.toFixed(2)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`;
 const band=(points,c,b)=>`<polygon points="${points.join(' ')}" fill="${c}" stroke="${b}" stroke-width="${1.35/k}"/>`;
 const led='#ffca70',wire='#6ce2cf';
 let f='',ey=0,txt=bad?'Needs adjustment · see Light':q?q.total+' mm   /   '+(q.rows?q.rows+(q.horizontal?' rows':' columns'):q.turns+' turns'):s.power===1?'Ø60 × 8 mm':'Open rear';
 if(g.stand){
  let outline=[];
  if(treeShape(s)){
    const lines=Array.from({length:25},(_,j)=>{
     const w=Math.max(9,g.width*furnitureProfile(art?s.foot:g.curve,j/24)/2);
     return treeRow(s,g,j,w,[-w,-w*.7,-4.5,-3.6,0,3.6,4.5,w*.7,w]).map(x=>[x,-g.foot+(g.foot-8)*j/24])
    });
    const trace=(a,b,i,j)=>[...lines.slice(i,j).map(row=>row[a]),...lines.slice(i,j).reverse().map(row=>row[b])];
    f+=band(trace(0,8,0,25),'#45695f','#8aafa4');
    if(treeShape(s)===1)for(const c of [2,5])f+=band(trace(c,c+1,11,23),'#192c2c','#638776');
    f+=band([...lines[24].filter((_,i)=>!i||i===8),[lines[24][8][0],0],[lines[24][0][0],0]],'#45695f','#8aafa4')
  }else if(art){
   // Use a clean projection of the profile at all base stations.
   for(let j=0;j<=24;j++)outline.push([Math.max(9,g.width*furnitureProfile(s.foot,j/24)/2),-8-(s.lift-8)*(1-j/24)]);
   outline.unshift([outline[0][0],-g.foot]);outline.push([outline.at(-1)[0],0])
   }else {
   for(let j=0;j<=24;j++)outline.push([g.width*furnitureProfile(g.curve,j/24)/2,-8-(g.foot-8)*(1-j/24)]);
   outline.push([outline.at(-1)[0],0])
  }
  if(outline.length)f+=band([...outline,...outline.slice().reverse().map(([x,y])=>[-x,y])],'#45695f','#8aafa4');
  if((art&&s.stand===2)||(!art&&s.pedestal===3))f+=`<path d="M${-g.width*.35*(art?s.foot[0]:1)} ${-g.foot} Q0 ${-.2*g.foot} ${g.width*.35*(art?s.foot[0]:1)} ${-g.foot}" fill="#192c2c"/>`;
  if(powered)f+=line([[0,2],[0,-6.5]],'#162727',7.2)
 }
 f+=`<g transform="translate(0 ${g.H/2})">`;
 if(flat){
  let face=[],back=[];
  if(art){
   const edge=measured(s)?{...s,w:g.W,h:g.H}:s;
   face=boundaryOf(edge,!s.frame||measured(s)?0:s.gap+s.bezel);
   back=boundaryOf(s,0)
  }else{
   const a=[],b=[];
   for(let i=0;i<=120;i++){
    const u=i/120,x=(u-.5)*s.w,h=s.i===5?0:.061*s.h*Math.sin(2*Math.PI*u);
    a.push([x,-s.h/2+h]);b.unshift([x,s.h/2+h-(s.i===5?Math.min(s.w*.5,s.h*.59)*(1-Math.sqrt(1-(2*u-1)**2)):0)])
   }
   face=a.concat(b);back=face.map(([x,y])=>[.95*x,.95*y])
  }
  f+=band(face,'#45695f','#98c3b6')+band(back,'#213938','#6d988a');
  if(!bad&&q){
   ey=q.lead.at(-1)[1];
   f+='<g transform="scale(1 -1)">'+Wind.diagram(q,s.tape,k)+'</g>';
  }
 }else{
  const side=[];
  for(let j=0;j<=120;j++)side.push([radius(s,Math.PI*.5,j/120),s.h*(j/120-.5)]);
  f+=band([...side,...side.slice().reverse().map(([x,y])=>[-x,y])],'#223b3b','#8cb9a9');
  if(!bad&&q){
   ey=-s.h/2+10+s.tape*.5;
   f+=`<rect x="${-q.inner}" y="${ey-s.tape/2-9}" width="${q.inner*2}" height="${q.rise+s.tape+9}" rx="2" fill="#4a6761"/>`;
   for(const front of [false,true])for(let i=1;i<q.points.length;i++){
    const a=q.points[i-1],b=q.points[i];
    if((b[1]<0)===front)f+=line([[a[0],ey+a[2]],[b[0],ey+b[2]]],front?led:'#947753',s.tape*.82)
   }
   for(const [x,y,a,z] of q.clips)if(y<0)for(const e of [-1,1]){
    f+=line([[x,ey+z+e*(s.tape/2-s.grip)],[x,ey+z+e*(s.tape/2+1.73)]],'#e1f4eb',2)
   }
  }
 }
 if(!bad&&s.power===1){
  const y=flat?lightCircle(s)[1]:-s.h/2+4;ey=flat?y-30:y;
  f+=flat?`<circle cy="${y}" r="30" fill="#ffdf96" stroke="#88a99a" stroke-width="3"/><circle cy="${y}" r="25" fill="#fff1cd"/>`:`<rect x="-30" y="${y-4}" width="60" height="8" fill="#ffdfa1"/>`
 }
 if(!bad&&powered)f+=line([[0,ey],[0,-g.H/2-3.3],[7,-g.H/2-3.3]],wire,3);
 f+='</g>';
 const label=q?(q.error?'Needs adjustment':q.name):s.power===1?'USB puck':'Daylight';
 $('sectionView').innerHTML=`<svg viewBox="0 0 400 400" role="img" aria-label="${label} · inside view">
 <g fill="#e2ede7" font-size="12" text-anchor="middle" font-weight="600"><text x="200" y="25" letter-spacing="2">${label.toUpperCase()}</text><text x="200" y="43" fill="#ffda97">${txt}</text></g>
 <g transform="translate(200 ${base}) scale(${k} ${-k})">${f}</g>
 <g text-anchor="middle" font-size="12"><text x="200" y="337" fill="#87e0cb">${bad?'Lighting hidden until the light fits':powered?'Bottom exit  ·  '+(g.stand?'groove to rear':'lead down'):'Open to natural light'}</text>
 <text x="200" y="357" fill="#ffdfa7">${bad?'Check dimensions':q?(q.joins?.length?q.joins.length+' links':'One piece')+'  ·  '+Math.round(q.total/s.cut)+' marked intervals':g.W.toFixed(1)+' × '+g.H.toFixed(1)+' mm'}</text></g></svg>`
}

const teaWarning='Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.';
function teaIcon(i){
 const plan=teaDesigns[i][1],q=teaPlan({...s,teaCount:1,teaStyle:i,plan},{W:162,slot:21}),poly=q.rows.map(({x,d})=>[36+x/q.max*32,3+42*(d-q.back)/q.depth]);
 const opposite=poly.map(([x,y])=>[72-x,y]).reverse();
 const y=3+42*(q.center-q.back)/q.depth;
 return `<svg viewBox="0 0 72 48" aria-hidden="true"><polygon points="${poly.concat(opposite).join(' ')}" fill="currentColor"/><circle cx="36" cy="${y}" r="6.3" fill="#ffdfaa"/><path stroke="white" stroke-width="2" d="M22 35h28"/></svg>`
}
function teaSelector(){
 return '<h3 class="spaced">LED tea lights</h3>'+segments('teaCount',[['Auto',0],['1',1],['2',2],['3',3],['4',4]])+
 '<p class="sub">Auto plans one light per 100 mm of image width, up to four. Above 105 mm of visible height, expect a dimmer top. These are estimates.</p>'
}
function teaPanel(){
 return '<p class="note warn teaNotice">'+teaWarning+'</p>'+segments('frame',[['With frame',1],['Stand only',0]])+
 (s.frame?'':'<p class="sub">The picture insert sits directly in the stand slot, without a frame. LED tea lights are the only artificial light for a frameless picture.'+([11,13,26,27,28,30].includes(s.i)?' This shape has a rounded or pointed base, so test that it stands firmly.':'')+'</p>')+teaSelector()+'<div class="teaPick">'+teaDesigns.map(([name],i)=>`<button data-tea="${i}" aria-pressed="${s.teaStyle===i}">${teaIcon(i)}${name}</button>`).join('')+'</div>'+
 '<div class="row"><h3>Draw the base</h3><button class="link" id="rearCam">See LED ↗</button></div><div class="sub">Drag any dot sideways. The recess stays fixed. The front slot follows the frame thickness.</div>'+
 '<div id="planEditor"></div><div class="row slim"><small>Top view · front at bottom</small><button class="link" id="resetTea">Reset outline</button></div>'+
 '<div class="row spaced"><h3>Base finish</h3><small>'+materials[s.baseFinish][0]+'</small></div>'+colourLink()+
 '<div id="frameReadout" class="note"></div>'+artIssue+
 '<h3>Measure your LED</h3><p class="sub">The default is an example. Check the diameter of the body and total height including the LED tip.</p>'+
 range('teaD','LED diameter',30,48,' mm',.1)+range('teaH','Total LED height',22,60,' mm',.5)+range('setback','Rear spacing',8,44,' mm')+
 range('teaBase','Base thickness',8,22,' mm')+range('spread','Base spread',38,88,'%')+
 '<button class="primary wide" data-part="stand">'+icon('cube')+'Export LED stand STL</button>'+
 '<p class="sub">4 mm recess · 0.4 mm clearance per side. The dim glow is illustrative. Use an open back. Check stability with an unpowered test.</p>'
}
function teaDrawing(s,editing){
 const g=artSize(s),p=g.tea;
 const sx=editing?111/p.max:Math.min(315/g.W,242/p.depth),sy=editing?194/p.depth:sx;
 const mid=editing?140:200,cy=(editing?116:199)-(p.front+p.back)*sy/2;
 const a=p.rows.map(({x,d})=>[mid+x*sx,cy+d*sy]),b=a.map(([x,y])=>[mid*2-x,y]).reverse();
 const [,R,G,B]=materials[s.baseFinish];
 const poly=`<polygon points="${a.concat(b).join(' ')}" fill="rgb(${R},${G},${B})" stroke="${editing?'#254f46':'#e6c387'}" stroke-width="1.5"/>`;
 const support=Math.min(p.half(1,0),p.half(2,0),p.half(1,.5));
 const tray=`<rect x="${mid-support*sx}" y="${cy-p.lip*sy}" width="${2*support*sx}" height="${p.lip*sy*2}" rx="2" fill="#bdcfc2" opacity=".8"/><rect x="${mid-g.W*sx/2}" y="${cy-p.slot*sy}" width="${g.W*sx}" height="${2*p.slot*sy}" rx="1" fill="#183532" stroke="#99bcae"/>`;
 const top=cy+p.center*sy;
 const cup=p.centres.map(x=>`<ellipse cx="${mid+x*sx}" cy="${top}" rx="${p.r*sx}" ry="${p.r*sy}" fill="#ffdd9c" stroke="#75522c" stroke-width="1.8"/><circle cx="${mid+x*sx}" cy="${top}" r="${Math.min(sx,sy)*5}" fill="#fffbed"/>`).join('');
 if(editing)return poly+tray+cup;
 const label=(y,text,fill='#d5eee3',size=12)=>`<text x="200" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-weight="600">${text}</text>`;
 return poly+tray+cup+label(46,teaDesigns[s.teaStyle][0]+'   /   '+p.count+' × Ø'+roundMM(2*p.r)+' mm','#ffdc9e',15)+label(cy+4,'Frame',undefined,10)+label(346,'Front · '+roundMM(p.maxWidth)+' × '+roundMM(p.depth)+' mm')+label(366,'Flameless LED only · no flame','#ffdc9e')
}
function initTea(){
 const root=$('planEditor');
 root.innerHTML=`<svg viewBox="0 0 280 232" aria-label="Custom LED base outline"><g></g>${s.plan.map((_,i)=>`<circle tabindex="0" role="slider" aria-label="Base width point ${i+1}" aria-valuemin="5" aria-valuemax="100" data-n="${i}" r="6.6" fill="white" stroke="#17584b" stroke-width="2.6"/>`).join('')}</svg>`;
 const svg=root.firstElementChild;
 let dragging=-1;
 root.redraw=()=>{
  const p=artSize(s).tea;
  svg.firstChild.innerHTML=teaDrawing(s,true);
  // Cup symbols are also circles. Only the seven handles index the profile.
  svg.querySelectorAll('circle[data-n]').forEach((el,i)=>{
   const w=i<6?p.half(i,0):p.half(5,1);
   el.setAttribute('cx',140+w*111/p.max);el.setAttribute('cy',19+194*(p.z[i]-p.back)/p.depth);el.setAttribute('aria-valuenow',Math.round(s.plan[i]*100))
  })
 };
 const change=(i,value)=>{s.plan[i]=clamp(Math.round(value*100)/100,.05,1);dimensionsUI();toggleLive()};
 function move(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const p=artSize(s).tea,i=dragging,min=p.limits[i];
  change(i,(Math.abs(pt.x-140)*p.max/111-min)/(p.max-min))
 }
 svg.onpointerdown=e=>{
  if(e.target.dataset.n===undefined)return;dragging=+e.target.dataset.n;svg.setPointerCapture(e.pointerId)
 };
 svg.onpointermove=e=>{if(dragging>=0)move(e)};
 svg.onpointerup=svg.onlostpointercapture=svg.onpointercancel=()=>{dragging=-1;draw()};
 svg.onkeydown=e=>{
  const i=+e.target.dataset.n;if(!Number.isInteger(i)||!e.key.startsWith('Arrow'))return;
  change(i,s.plan[i]+(['ArrowRight','ArrowUp'].includes(e.key)?.03:-.03));e.preventDefault()
 };root.redraw()
}
function rearView(){
 section=false;cam.yaw=-2.56;cam.tilt=.78;cam.zoom=1;view(true)
}

