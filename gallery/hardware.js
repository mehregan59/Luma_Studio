'use strict';
const kit=[
 ['','USB strip · 5 V','Select for the correct bending direction'],
 ['B0FKBWM7K1','USB light · 001 compatible','Table light · listed as Ø60 × 8 mm'],
 ['B00JW3RGHG','ChiliTec · E14','White · 3.4 m · plug and switch · 28 mm'],
 ['B0FD3KPK1Y','Behogan · E27','Black · 1 m adjustable · pack of five'],
 ['','Find a 42 → 28 mm reducer','Amazon.de search · verify both openings']
];
function buy(i){
 if(i===0)return globalThis.Wind.supplies(!panel(s)).map(([url,title,info])=>`<a class="store" href="${url}" target="_blank" rel="noopener noreferrer"><span>${title}<small>${info}</small></span><b>↗</b></a>`).join('');
 const [id,name,detail]=kit[i],url='https://www.amazon.de/'+(id?'dp/'+id:'s?k=Lampenschirm+Reduzierring+E27+42+mm+auf+E14+28+mm');
 return `<a class="store" href="${url}" target="_blank" rel="noopener noreferrer"><span>${name}<small>${detail}</small></span><b>↗</b></a>`
}
const ringSource='<a class="store" href="https://www.radiokoelsch.de/Textilkabel-kupfer-metallic-mit-E27-Fassung-Metall-Kupfer-und-2-Schraubringe" target="_blank" rel="noopener noreferrer"><span>Radio Kölsch · E27 reference<small>Alternative holder specifying a 42 mm opening</small></span><b>↗</b></a>';
const powers=[['USB strip','5 V · dimmable · trim at marks','strip'],['USB puck','Table light · fixed Ø60 × 8 mm','puck'],['Hanging lamp','E14 or E27 · common shade opening','pendant'],['Daylight','No powered backlight','sun'],['LED tea light','Flameless only · includes matching stand','bulb']];
function powerRow(i,jump=false){
 const [a,b,c]=powers[i],blocked=jump?'':choiceIssue(s,i);
 const next=withLight(s,i);
 const action=isArt(s)&&i<2&&s.frame===1&&next.depth!==s.depth?' · Adds '+next.depth+' mm rear space':'';
 return `<button class="choice ${blocked?'incompatible':''}" ${jump?'data-switch="2"':'data-choice="power" data-val="'+i+'"'} ${blocked?'disabled':''} aria-pressed="${s.power===i}">${icon(c)}<span>${a}${blocked?' · unavailable':''}<small>${jump?hardware(s).name+' · Change':blocked||b+action}</small></span></button>`
}
function diagram(){
 const cable='<path fill="none" stroke="#1b443d" stroke-width="4" d="M37 39H248"/><rect x="11" y="29" width="38" height="20" rx="4"/><path d="M13 33H3V45H13" fill="#758f88"/><rect x="79" y="24" width="70" height="31" rx="14"/><g fill="#f3f6ef"><circle cx="94" cy="39" r="6"/><circle cx="114" cy="39" r="6"/><circle cx="134" cy="39" r="6"/></g><rect x="177" y="29" width="99" height="20" fill="#fffdf3" stroke="#a68b57"/><rect x="177" y="36" width="99" height="6" fill="#f9c668"/><g text-anchor="middle" font-size="12"><text x="34" y="73">USB 5 V</text><text x="114" y="73">Dimmer</text><text x="225" y="73">LED strip</text></g>';
 const puck='<circle cx="87" cy="40" r="32" fill="#355552"/><circle cx="87" cy="40" r="28" fill="#fff1ce"/><circle cx="87" cy="40" r="21" fill="#ffdb8d"/><path d="M118 40h29q10 0 10 10t10 10h59" stroke="#24433c" stroke-width="4" fill="none"/><text x="146" y="28">Ø60 × 8 mm</text>';
 const ring=`<circle cx="66" cy="40" r="34" fill="#18554b"/><circle cx="66" cy="40" r="28.56" fill="${s.holder===14?'#dfb069':'#fff'}"/><circle cx="66" cy="40" r="19.04" fill="white"/><text x="122" y="33">Ø42 mm shade</text><text x="122" y="54" font-size="12">${s.holder===14?'Ø28 mm with reducer':'E27 · verify ring fit'}</text>`;
 return '<svg class="fig" viewBox="0 0 280 80" fill="#164a41" font-size="15" aria-label="Hardware concept" role="img">'+[cable,puck,ring][s.power]+'</svg>'
}
const safetyNote='Unpowered prototype only. Have a qualified professional check the suspension, socket, bulb clearance, heat and electrical safety before use. The printed shell must never support the fixture.';
function turnControls(){
 if(panel(s)&&s.routing===4)return '';
 return '<h3 class="spaced">Turn count</h3>'+segments('turnCount',[['Auto count',0],['Choose count',s.turnCount||(panel(s)&&s.routing===3?Math.max(1,routeFor(s).turns||1):3)]])+
 (s.turnCount?range('turnCount','Selected turns',1,30,'',1):'')+
 (panel(s)&&s.routing===3?'<p class="sub">Choose a bend count or leave it on Auto for the most turns. The strip radius and clip clearance set the minimum spacing.</p>':'<p class="sub">Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.</p>');
}
function routeControls(){
 const modes=Wind.layouts.map((n,i)=>[n,i]);
 const size=(k,title)=>range(k,title,...Wind.limits[k].slice(0,2),' mm',Wind.limits[k][2]);
 return '<h3 class="spaced">LED layout</h3><div class="routeChoices">'+segments('routing',modes)+'</div>'+
 '<p class="sub">Auto tries continuous routes first. Cut &amp; Join is optional and requires a reconnectable strip.</p>'+
 (s.routing!==1&&s.routing!==2?segments('axis',[['Auto direction',0],['Vertical',1],['Horizontal',2]])+size('spacing','Target row spacing')+(s.routing===3?Wind.stripButtons(false,true):''):'')+size('margin','Top / bottom clearance')+size('sideMargin','Left / right clearance')+
 (s.routing===4?'<h3 class="spaced">Electrical connection</h3>'+segments('join',[['Solder wires',0],['Solderless',1]])+
 '<p class="note warn">Unplug first. Use only a strip approved for reconnection. Cut on marks and match polarity. '+Wind.alt+'</p>'+
 (s.join?size('plugW','Connector width')+size('plugL','Connector length')+size('plugH','Connector height'):'')+
 '<h3>Wire retention</h3>'+segments('wireHold',Wind.wireNames.map((x,i)=>[x,i]))+size('wireD','One insulated wire Ø'):'')
}
function stripRange(k,title){
 const [min,max,step]=Wind.stripLimits[k];
 return range(k,title,min,max,' mm',step)
}
function lightPreview(){
 const on=typeof lit==='undefined'||lit,cmp=typeof compare!=='undefined'&&compare;
 return '<h3 class="spaced">Light preview</h3><div class="segments" role="group" aria-label="Light preview">'+[['Daylight',0],['Warm white',1],['Off',2]].map(([name,v])=>'<button data-glow="'+v+'" aria-pressed="'+(v===2?!on:on&&(s.glow||0)===v)+'">'+name+'</button>').join('')+'</div>'+
 '<div class="segments"><button id="compareLight" aria-pressed="'+cmp+'" style="flex:1 1 100%">Compare lit and unlit</button></div>'+
 '<p class="sub">'+(cmp?'Left half: light off. Right half: light on.':'The preview colour is an estimate. Your lamp or bulb decides the real colour.')+'</p>'
}
function lightControls(){return lightPreview()+lightSettings()}
function lightSettings(){
 const hw=hardware(s);
 const frameLink=isArt(s)&&s.frame===1&&s.power<2?'<button class="custom wide spaced" data-switch="3">Screw frame + LED back ↗</button><p class="sub">Four M3 screws connect the matching frame and LED back plate. Download both together in Frame.</p>':'';
 const heading=frameLink+title(s.i===6?'Choose a light':s.power===2?'Hanging lamp':'Lighting')+
 (allowed(s.i).length>1?allowed(s.i).map(i=>powerRow(i)).join(''):'')+
 (isArt(s)&&!s.frame?'<p class="note">Frameless picture · choose daylight or LED tea lights.</p><button class="link" data-choice="frame" data-val="1">Add a frame for USB lights ↗</button>':'')+
 (deskLamp(s)?'<h3 class="spaced">Stand</h3>'+'<div class="baseList">'+segments('pedestal',[8,7,0,1,2,3,4,5,6].map(i=>[lampBases[i][0],i]))+'</div>'+(deskStand(s)?'<h3 class="spaced">Trim colour</h3>'+palette('finish')+colourLink()+treeControls(true)+'<p class="sub">A 7.2 mm channel carries the lead from the bottom to the rear. Check balance and light attachment separately.</p><button id="lampBase" class="link">Stand fit test · STL ↓</button>':'<p class="note">No stand: the shade rests on its own rim. Give the light and its lead their own safe support, and check that the shade stands firmly.</p>'):'');
 if(s.power===4)return heading+'<p class="note warn">'+teaWarning+'</p><p>'+(s.frame?'Use an open frame.':'The frameless picture sits in the stand slot.')+' Each proposed seat is Ø'+hw.opening+' mm, 4 mm deep.</p>'+teaSelector()+'<button id="teaStand" class="custom wide spaced">Design LED stand ↗</button><div id="fitAlert" hidden></div>';
 if(s.power===3)return heading+'<p class="note">'+(isArt(s)&&!s.frame?'Use daylight behind the bare picture.':'Use daylight through an open back. Select an available light to see its layout. A new printed frame can deepen automatically. A measured frame stays fixed.')+'</p><button class="link" data-switch="3">Edit frame ↗</button>'+(isArt(s)?'<button class="link" data-switch="4">Design stand ↗</button>':'');
 if(s.power===2)return heading+segments('holder',[['E14 · white',14],['E27 · black',27]])+diagram()+
 '<h3>One shade opening</h3><p>Kite, Twist, Dune and hanging custom shades share a fixed 42 mm top opening.</p>'+
 (s.holder===14?'<p>The switched ChiliTec cord takes a 28 mm opening. A separate compatible 42 to 28 mm reducer is required. Check that the reducer seats securely with this holder.</p>':'<p>The Behogan ring must be measured before purchase or printing. The listing’s 100 mm dimension does not confirm the shade opening.</p>')+
 '<h3 class="spaced">Amazon.de</h3>'+buy(s.holder===14?2:3)+(s.holder===14?buy(4):'<h3 class="spaced">Size reference</h3>'+ringSource)+
 '<p class="note warn">Fit unverified. '+safetyNote+'</p><button class="link" data-parts>All parts &amp; links ↗</button>';
 if(s.power===1)return heading+diagram()+'<h3>Fixed USB light</h3><p>001-compatible LED puck, Ø60 × 8 mm. Check the actual light and cable exit against the listing before making a base.</p>'+
 (panel(s)?'<p>Allow for a rear holder and a centred light. One puck can leave dark edges on a wide image.</p>':'<p>The shade starts with a Ø60.6 mm opening. That leaves a proposed 0.3 mm gap on each side. The retaining base and cable exit are separate parts.</p>')+
 (isArt(s)?'<p class="note">Rear space · '+roundMM(artSize(s).depth)+' mm. The puck and proposed optical gap require '+minTray(s)+' mm.</p>':'')+'<div id="fitAlert" hidden></div><h3 class="spaced">Amazon.de</h3>'+buy(1)+'<button class="link" data-parts>All parts &amp; links ↗</button>';
 return heading+'<h3 class="spaced">'+(panel(s)?'Side-bending strip':'Tower wrap')+' · wired USB</h3>'+diagram()+
 '<p>5 V · Keep the lead and inline dimmer outside the lamp. '+globalThis.Wind.caution+'</p>'+
 range('brightness','Brightness',10,100,'%',10)+
 '<button id="fullPower" class="link">Full brightness</button><p class="sub">The view simulates ten levels. Use the inline dimmer on the strip to set the actual brightness.</p>'+
 '<h3 class="spaced">Strip references</h3>'+buy(0)+'<h3 class="spaced">Strip dimensions</h3><p class="sub">Set these to the markings on your strip.</p>'+(panel(s)?Wind.stripButtons(false):'')+stripRange('tape','Strip width')+stripRange('tapeH','Mounted height')+'<label class="num">Marked interval (mm)<input type="number" step=".01" min=".01" max="350" inputmode="decimal" aria-label="Marked cut interval" value="'+s.cut+'" data-size="cut"></label>'+range('length','Available strip',50,10000,' mm',5)+range('bend','Min. bend radius',10,100,' mm',.5)+
 (panel(s)?routeControls():'')+turnControls()+
 '<h3 class="spaced">Strip mounting</h3><div class="routeChoices">'+segments('mounts',panel(s)?[1,2,3,0].map(i=>[Wind.mountNames[i],i]):[['Clips + adhesive',1],['Adhesive only',0]])+'</div>'+
 (panel(s)&&(s.mounts||s.routing===4)?range('slack','Print clearance',.2,.6,' mm',.01):'')+
 (s.mounts?range('clipStep','Clip spacing',24,90,' mm')+range('clipLift','Height above strip',.15,1.2,' mm',.01)+range('grip','Edge grip',.1,.65,' mm',.01)+'<p class="sub">Reduce spacing for more clips. Height adds clearance above the measured strip. Grip is the overlap on each edge.</p>':'<p class="sub">Leaves the mounting surface clear. Test adhesion before use.</p>')+
 '<div class="note" id="stripPlan" ></div><div id="fitAlert" hidden></div>'+
 (panel(s)?'<button id="coupon" class="custom wide">Small clip test · ZIP ↓</button><button id="plateTest" class="custom wide spaced">LED plate test · ZIP ↓</button><p class="sub">Print the sample before the full plate. Caps are supplied flat side down. Powered Photo art designs include the mounting features in the frame + back ZIP.</p>':'')+
 '<p>Measure your reel before printing. Verify bend radius and cut interval. Unplug before fitting and trim the tail at an approved mark. Keep the USB end. Never kink the strip or overlap turns. Check light spread and heat.</p><button class="link" data-parts>All parts &amp; links ↗</button>';
}
// One-tap repair for the most common fit warnings in Photo art.
function fitFix(){
 if(!isArt(s)||!fitIssue(s))return null;
 if(!s.frame&&s.power<2)return ['Add a frame',()=>setFrame(1)];
 if((s.power===4)!==(s.stand===3))return s.power===4?['Use the LED tea-light stand',()=>{s.stand=3}]:['Use the Minimal stand',()=>{s.stand=7}];
 if(s.frame===1&&s.power<2&&artSize(s).depth+1e-6<minTray(s))return ['Deepen the frame to '+Math.ceil(minTray(s))+' mm',()=>{s.depth=Math.ceil(minTray(s))}];
 if(s.power===4&&teaSizing(s).maxCount>=1&&!frameIssue(s))return ['Use a taller LED',()=>{s.teaH=60}];
 if(s.power<2&&!frameIssue(s))return ['Switch to daylight',()=>Object.assign(s,withLight(s,3))];
 return null
}
function updateHardware(){
 const stage=$('stage'),wire=lit&&live&&s.power===0&&!fitIssue(s);
 stage.style.setProperty('--brightness',wire?.25+.0075*s.brightness:1);
 if($('stripPlan')){
  const route=routeFor(s);
  $('stripPlan').textContent=fitIssue(s)||globalThis.Wind.label(route)+' · '+Math.round(route.total/s.cut)+' intervals · '+roundMM(s.length-route.total)+' mm left. '+(panel(s)?globalThis.Wind.fitting(s,route):'Wind upwards from the USB end at the foot.')+(route.sparse?' Check for dim areas.':'');
  $('stripPlan').classList.toggle('warn',!!route.sparse||!!fitIssue(s));
 }
 for(const option of document.querySelectorAll('button[data-choice="power"]')){
  const i=+option.dataset.val,reason=choiceIssue(s,i);
  if(!!reason!==option.disabled||reason&&option.querySelector('small').textContent!==reason)option.outerHTML=powerRow(i)
 }
 const f=$('fitAlert');
 if(f){
  const fix=fitFix();
  f.textContent=fitIssue(s);f.className='note warn';f.hidden=!f.textContent;
  if(fix&&!f.hidden)f.insertAdjacentHTML('beforeend',' <button class="link" id="fitFix">'+fix[0]+' ↗</button>')
 }
}


// Orthographic section through the two side meridians. The photo wall uses
// the midpoint tone so the dimensions stay legible in this planning view.
function drawSection(){
 const hw=hardware(s),scale=Math.min(315/s.w,238/s.h);
 const mid=200,top=200-scale*s.h/2,bot=top+scale*s.h;
 const y=hw.top?top:bot,leg=hw.top?-1:1,offset=y+leg*20;
 const R=hw.opening*.5*scale;
 const opening=(fitIssue(s)?'REQUIRED':hw.top?'TOP':'BASE')+'  ·  Ø'+hw.opening+' mm';
 const label=fitIssue(s)?'NO FIT   /   revise profile':hw.top?s.holder===14?'E14   /   reducer to Ø28 mm':'E27   /   ring fit unverified':s.power===1?'USB   /   Ø60 × 8 mm':'LED   /   '+s.tape+' mm strip';
 const side=sign=>{
  let outer=[],inner=[];
  for(let i=0;i<=180;i++){
   const t=i/180,a=radius(s,sign*Math.PI*.5,t),y=bot-(bot-top)*t;
   outer.push([mid+sign*a*scale,y]);inner.unshift([mid+sign*(a-wall(s,t,.5))*scale,y])
  }
  return '<polygon points="'+outer.concat(inner).join(' ')+'" fill="#ffdd9e" stroke="#ffe8be" stroke-width=".7"/>'
 };
 const rect=(width,from,height,fill)=>`<rect x="${mid-width*scale/2}" y="${from}" width="${width*scale}" height="${height*scale}" rx="1" fill="${fill}"/>`;
 let detail=hw.top?`<path d="M200 25V${top+2}" stroke="#c5c6be" stroke-width="3"/>`+rect(s.holder+4,top+2,20,'#82bfb4')+`<ellipse cx="200" cy="${top+36*scale}" rx="${16*scale}" ry="${21*scale}" fill="#f3c67d" opacity=".8"/>`:'';
 if(hw.adapter){
   const width=(hw.opening-hw.adapter)/2*scale;
   for(let x of [mid-R,mid+R-width])detail+=`<rect x="${x}" y="${top}" height="${3*scale}" width="${width}" fill="#78c7be"/>`
 }
 const left=mid-R,right=mid+R;
 $('sectionView').innerHTML=`<svg viewBox="0 0 400 400" role="img" aria-label="Centre section with ${opening} and reference dimensions">
 <g fill="none" stroke="#98cbbb" stroke-width="1">
 <path d="M200 ${top-8}V${bot+8}" stroke-dasharray="4 4" opacity=".55"/>
 <path d="M${left} ${y}V${offset+leg*4}M${right} ${y}V${offset+leg*4}M${left} ${offset}H${right}"/>
 <path d="M${left+4} ${offset-4}l-4 4 4 4M${right-4} ${offset-4}l4 4-4 4"/>
 </g>${detail}${side(-1)}${side(1)}
 <g font-size="12" font-weight="600" text-anchor="middle" fill="#bcebdd" letter-spacing="1">
 <text x="200" y="${offset+leg*13+4}">${opening}</text>
 <text x="200" y="${(hw.top?bot+28:top-23)}" fill="#ffdfae">${label}</text>
 </g></svg>`
}

