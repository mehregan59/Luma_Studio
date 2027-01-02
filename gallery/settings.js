'use strict';
// One vocabulary and control renderer for the gallery and isolated Simple DIY UI.
(()=>{
 const sections=[['shape','Shape'],['photo','Picture'],['frame','Frame'],['stand','Stand'],['bulb','Lighting'],['download','Print']];
 const paths={shape:'M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5',photo:'M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',frame:'M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4',stand:'M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16',bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4',download:'M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5'};
 const icon=name=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
 const colourDefaults={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:false,cluster:false,pitch:.2,nozzle:.2};
 const colourBounds={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]};
 const supportsColour=s=>Number.isInteger(s.i)&&s.i>=0&&s.i<=32;
 const flatColour=s=>s.i===5||(s.i>=8&&s.i<=14&&s.i!==9)||(s.i>=26&&s.i<=31);
 function readColour(a,v){
  for(const [k,[min,max,step]] of Object.entries(colourBounds)){
   const x=Object.hasOwn(a,k)?a[k]:colourDefaults[k];
   if(!Number.isFinite(x)||x<min||x>max||k==='look'&&!Number.isInteger(x)||k==='nozzle'&&![.2,.4].includes(x))throw Error('Invalid colour settings.');
   v[k]=x;
  }
  for(const k of ['strongDots','cluster']){if(Object.hasOwn(a,k)&&typeof a[k]!=='boolean')throw Error('Invalid colour settings.');v[k]=a[k]??false}
  v.colour=supportsColour(v)&&a.colour===true;
 }
 function colourControls(s,{heading,segments,range,checkbox,note,proof,spacing}){
  return heading('Bambu CMYK lithophane')+
   note('Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.')+
   note('Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.')+
   segments('look',[['Classic',0],['Balanced',1],['Rich',2]])+
   note(['Original colour separation.','Moderate colour boost for natural skin tones.','Stronger colour for pale prints. Check a small sample under your lamp.'][s.look])+range('ink','Colour dose')+
   '<details><summary>Filament balance</summary>'+range('cyan','Cyan')+range('magenta','Magenta')+range('yellow','Yellow')+
   note('Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.')+checkbox('strongDots','Use wider colour patches')+'</details>'+
   range('blend','Colour dither')+segments('nozzle',[['0.2 mm nozzle',.2],['0.4 mm nozzle',.4]])+(spacing||range('pitch','Image spacing'))+
   (proof||'')+note('Two white base layers, colour in layers 3–9, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.');
 }
 const adjustedRgb=(rgb,contrast)=>rgb.map(v=>Math.round(Math.max(0,Math.min(1,(v/255-.5)*contrast+.5))*255));
 // Previous and next section, in the order the tabs are shown. order: [[tabId,label],…]
 function stepNav(order,current){
  const i=order.findIndex(([id])=>id===current);if(i<0)return '';
  const link=(j,word,cls)=>order[j]?'<button class="'+cls+'" data-tab="'+order[j][0]+'">'+word+': '+order[j][1]+'</button>':'<span></span>';
  return '<nav class="stepNav" aria-label="Steps">'+link(i-1,'Previous','stepBack')+'<small>Step '+(i+1)+' of '+order.length+'</small>'+link(i+1,'Next','stepNext')+'</nav>';
 }
 // Export centre: one slicer choice for every workspace, remembered on this device.
 const slicers=[['bambu','Bambu Studio'],['orca','OrcaSlicer'],['stl','Other slicer']];
 let slicer='bambu';
 try{const kept=localStorage.getItem('lumaSlicer');if(slicers.some(([k])=>k===kept))slicer=kept}catch{}
 const exportSteps={
  project:{
   bambu:['Download the complete 3MF project. It is prepared for Bambu Studio: open it with File → Open Project. Every part download is a 3MF too.','Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.','Slice the plate and check the preview layer by layer before printing.'],
   orca:['Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File → Open Project. Every part download is a 3MF too.','The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.','Slice the plate and check the preview layer by layer before printing.'],
   stl:['Download the STL parts and import them at 100% scale in millimetres.','Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.','Print the fit test first, then the remaining parts.']},
  parts:{
   bambu:['Download the complete 3MF project. It is prepared for Bambu Studio: open it with File → Open Project. Every part download is a 3MF too.','Print the picture with 100% infill and fine layers. Keep the scale at 100%.','Slice the plate and check the preview layer by layer before printing.'],
   orca:['Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File → Open Project. Every part download is a 3MF too.','Select your own printer and filament. Print the picture with 100% infill and fine layers.','Slice the plate and check the preview layer by layer before printing.'],
   stl:['Download the STL parts and import them at 100% scale in millimetres.','Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.','Print the fit test first, then the remaining parts.']}
 };
 // One export flow for every workspace and shape: the slicer choice decides every file, the steps are the same everywhere.
 exportSteps.parts=exportSteps.project;
 const testPanel=`<details class="referencePrint"><summary>Print a calibration strip</summary>
 <p>60 × 30 mm · Print flat with the smooth side down, 100% infill and 0.10 mm layers. Use your lamp’s light and diffuser.</p>
 <div class="stepsChart" aria-hidden="true"></div>
 <p>White steps from left to right in mm</p>
 <div class="stepsValues"><span>1.0</span><span>1.4</span><span>1.8</span><span>2.2</span><span>2.6</span><span>3.0</span></div>
 <p>Find the brightest step with detail and the darkest step that still transmits light. Use these as your minimum and maximum thickness.</p>
 <button type="button" data-calibrate="mono">White steps · STL ↓</button>
 <p>The colour test adds cyan, magenta, yellow, brown, green and blue above the steps. Use white, cyan, magenta and yellow in slots 1–4. Compare under the same light after changing your colour settings.</p>
 <button type="button" data-calibrate="colour">Colour + white · 3MF ↓</button>
 <p role="status"></p></details>`;
 function exportCentre(kind){
  return '<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+
   slicers.map(([k,name])=>'<button data-slicer="'+k+'" aria-pressed="'+(k===slicer)+'">'+name+'</button>').join('')+'</div><ol class="slicerSteps">'+
   exportSteps[kind][slicer].map(t=>'<li>'+t+'</li>').join('')+'</ol>'+(slicer==='orca'?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':'')+testPanel+'</section>';
 }
 // items: [[ok,text],…] shown before the downloads.
 const checklist=items=>'<ul class="readyList" aria-label="Before you download">'+items.map(([ok,text])=>'<li class="'+(ok?'ok':'todo')+'"><span aria-hidden="true">'+(ok?'✓':'!')+'</span>'+text+'</li>').join('')+'</ul>';
 // What the main download holds, shown before it is saved. rows: [[part, detail],…].
 const fileList=(rows,file)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+rows.map(([a,b])=>'<li><b>'+a+'</b><span>'+(b||'')+'</span></li>').join('')+'</ul><p class="sub">'+file+'</p></section>';
 // One ZIP with the print files, every setting and the photos, the same button in every workspace.
 const everything=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>';
 const everythingNotes=(title,hasPrint,photos)=>'LUMA    /    COMPLETE DOWNLOAD\n\nDesign – '+title+'\n\nThis ZIP holds everything needed to see and print exactly this design.\n\n'+(hasPrint?'Print files: the files for your slicer.\n':'Print files: this design has no printable file yet.\n')+'Design: the Luma design file with every setting and your photos.\n'+(photos?'Photos: your original photos.\n':'Photos: no own photo was added, so the design uses a sample picture.\n')+'\nTo see exactly the same result, open Luma Studio, choose Open and select the design file from the Design folder.\n\nLuma Studio © Mehregan Ebrahimi. All rights reserved. Personal, non-commercial use only. Copying, redistribution and commercial use are not permitted.\n';
 globalThis.LumaSettings={fileList,everything,everythingNotes,exportCentre,checklist,get slicer(){return slicer},setSlicer(v){if(slicers.some(([k])=>k===v)){slicer=v;try{localStorage.setItem('lumaSlicer',v)}catch{}}},stepNav,adjustedRgb,sections,icon,colourDefaults,colourBounds,supportsColour,flatColour,readColour,colourControls};
})();
