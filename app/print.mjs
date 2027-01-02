import {colourPlan,bambuFilaments} from './colour.mjs';
import {csv,safety,product} from './electrical.mjs';
import {grid} from './pigments.mjs';
import {Zip, ZipDeflate, strToU8} from 'fflate';
import {palette,layout,bedInfo,families,styles,feet,plinths,rnd,teaWarning,defaults} from './spec.mjs';
import {resolution} from './relief.mjs';
// Apply supports only to the plates with projecting seats or texture islands.
export function standSupports(p){
 if(p.kit===2||p.stand!==0)return '';
 if(p.shape===1||(p.shape===0&&p.style===5&&p.grain===2))return 'tree(auto)';
 if(p.shape>=2&&p.style===5&&p.grain>0)return 'normal(auto)';
 return ''
}
export function towerSupports(p){
 return p.shape>=2&&!p.kit&&!!p.mounts&&!p.calibration
}
const number=x=>Math.round(x*1e6)/1e6;
const slug=s=>s.toLowerCase().replaceAll(' ','_');
function coords({v},o){
 if(o==='z')return v;
 let a=v.slice();
 for(let i=0;i<v.length;i+=3){
  if(o==='up'){a[i]=v[i+2];a[i+1]=v[i];a[i+2]=v[i+1];continue}
  a[i+1]=o==='flip'?-v[i+1]:-v[i+2];
  a[i+2]=o==='flip'?-v[i+2]:v[i+1];
 }
 return a
}
function origin(v){
 let x=Infinity,y=Infinity,z=Infinity,u=-Infinity,w=-Infinity;
 for(let i=0;i<v.length;i+=3){
  x=Math.min(v[i],x);u=Math.max(v[i],u);
  y=Math.min(v[i+1],y);w=Math.max(v[i+1],w);z=Math.min(v[i+2],z)
 }
 return [-(x+u)/2,-(w+y)/2,-z]
}
export function stl(q,report){
 const v=coords(q.mono,q.orient),t=q.mono.t,off=origin(v),a=new Uint8Array(84+50*t.length/3),b=new DataView(a.buffer);
 a.set(strToU8('LUMA / '+q.name+' / millimetres'));b.setUint32(80,t.length/3,true);
 let pos=84;
 function put(x){b.setFloat32(pos,x,true);pos+=4}
 for(let i=0;i<t.length;i+=3){
  if(report&&i%150000===0)report(i/t.length);
  let j=t[i]*3,k=t[i+1]*3,l=t[i+2]*3;
  let x=v[k]-v[j],y=v[k+1]-v[j+1],z=v[k+2]-v[j+2],u=v[l]-v[j],w=v[l+1]-v[j+1],r=v[l+2]-v[j+2];
  let f=y*r-z*w,g=z*u-x*r,h=x*w-y*u,L=Math.sqrt(f*f+g*g+h*h);
  if(!L)throw Error('Collapsed triangle on '+q.name+'. Try changing the fit by 0.02 mm.');
  put(f/L);put(g/L);put(h/L);
  for(let m=i;m<i+3;m++){
   let k=t[m]*3;put(v[k]+off[0]);put(v[k+1]+off[1]);put(v[k+2]+off[2])
  }
  pos+=2
 }
 return a
}
export function guide(p){
 const l=layout(p),res=resolution(p);let map=new Map();
 if(p.colour){const g=grid(p);res.m=g.m;res.n=g.n;res.step=g.u/g.m}
 if(l.tea)return `LUMA    /    ${families[p.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${l.round?'Ø':''}${l.w}${l.circle?'':' × '+l.h} | ${p.lo}–${p.hi} relief | ${p.edge} edge | ${p.band} border
Light     ${l.route.name} | Ø${p.teaD} body | ${l.tube?'lights inside the ring':p.teaGap+' behind the picture'}

1    Print
${p.frame?'Open-frame design with four printed parts: picture, open M3 frame, retaining '+(l.tube?'ring':'frame')+', and tea-light '+(l.tube?'base':'stand')+'.':'Frameless design with two printed parts, the picture and the '+(l.tube?'base':'stand')+'.'} Print the ${l.tube?'base':'stand'} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${p.frame?'Fit '+(l.tube?3:4)+' M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining '+(l.tube?'ring':'frame')+' with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.':l.tube?'Lower the sleeve into the ring seat with the relief outside.':'Lower the picture into the 9 mm slot with the relief facing the display side.'} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${teaWarning}
`;
 if(p.calibration)return 'Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 × 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.';
 return `LUMA    /    ${families[p.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${l.round?'Ø':''}${l.w}${l.circle?'':' × '+l.h} | ${p.lo}–${p.hi} relief | ${p.edge} edge | ${p.band} border
${p.colour?'CMY grid':'Sampling'}  ${res.m} × ${res.n} intervals, approx. ${res.step.toFixed(3)} mm | nozzle selection ${p.nozzle} mm
Mesh      ${p.compact?'Compact, 0.010 mm threshold along sampled lines':'Original Studio 6 mesh'}${p.colour?(p.cluster?' | clustered colour dither':' | standard colour dither'):''}
${p.colour?'Colour    '+colourPlan(p)+'\n'+(l.tube||p.vertical?'For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.':'White base 0–0.20 mm | CMY in layers 3–9 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.')+'\n':''}Housing   ${l.tube?'Ø'+rnd(l.A*2)+' × '+rnd(l.zt+3.75):rnd(l.A*2)+' × '+rnd(l.B*2)+' × '+rnd(l.F)} without stand
Pattern   ${styles[p.style]} | ${(l.tube?plinths:feet)[p.stand]} ${l.tube?'base':'stand'} | clearance ${p.fit} per side
Light     ${globalThis.Wind.label(l.route)}
${p.kit?'Check puck and cable fit.':l.tape+' mm strip, '+l.thick+' mm thick. Verify '+p.cut+' mm marks. '+Math.round(l.total/p.cut)+' intervals. '+rnd(p.length-l.total)+' mm unused. Bend limit '+p.bend+' mm.'}

1    Print and dry-fit
Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping edge fully before tightening.
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${bedInfo(p).large?'LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.':'The layout assumes 256 × 256 mm plates.'} ${p.x1&&p.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${p.style>=3?(p.smoothBack?'The outside rear face is smooth for faster slicing. ':'If slicing is slow, enable Smooth rear face in Finish. ')+(p.shape>=2&&p.smoothCap?'The outside cap face is smooth. ':'')+'The 3MF sets a 45° bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ':''}${standSupports(p)?'The Simple stand requests '+(p.shape>=2?'normal':'tree')+' supports in the 3MF. For STL, enable supports on this stand. ':''}${towerSupports(p)?'The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ':''}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${p.colour&&(l.tube||p.vertical)?globalThis.LumaPhoto?.warning||'Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.':''} ${l.globe?'Print opening down. Use removable supports for the underside and inner crown. Check that they fit through the neck.':l.tube?'Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.':p.colour&&p.vertical?'For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.':p.colour?'Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.':p.vertical?'Print upright along the bed Y axis. '+(p.brace?'Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.':'Add slicer supports for the upright plate.'):'Print flat with the relief up.'} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${p.fastener?'Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.':'Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release.'}
${p.kit?'Seat the puck with the lead aligned to the bottom.':globalThis.Wind.note+(l.tube?' Feed the free tip through the base. Wind from the USB end at the foot upwards.':' '+globalThis.Wind.fitting(p,l.route)+' '+globalThis.Wind.caution)}

3    Route the USB cable
${p.kit?'Ø60 × 8 mm USB disc · https://www.amazon.de/dp/B0FKBWM7K1':product(l.tube)+' · '+globalThis.Wind.supplies(l.tube).map(([url,title])=>title+' '+url).join('\n')}
${safety}
Seat the lead in the bottom notch of the 8.5 mm cover. ${p.fastener?'Check slack and close with five M3 × 10 round head screws. Verify engagement and clearance before tightening.':'Align the edges. Press gradually until all '+l.latches.length+' tabs engage. Release by pushing the tongues inward through the side windows, one at a time.'}

4    Fit the picture
${l.globe?'Seat the opal diffuser first. Lower the globe onto the outer seat. Lift the lamp by its base.':p.shape===2&&p.lunaTop?'Fit both sleeves and the lift-off ring. Lower the top photo into the recess with its relief facing up. Remove the loose disc before moving the lamp.':p.kit&&l.tube?'Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.':l.tube?'Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.':'Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window.'}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`
}
function archive(){
 let blocks=[],central=[],pos=0;
 function header(n){
  let a=new Uint8Array(n),v=new DataView(a.buffer);
  return {a,int:(k,val)=>v.setUint32(k,val,true),short:(k,val)=>v.setUint16(k,val,true)}
 }
 function start(name){
  const entry=new ZipDeflate(name,{level:name.endsWith('.3mf')?1:5}),chunks=[];let size=0;
  entry.ondata=(err,bytes,last)=>{
   if(err)throw err;if(entry.size>4100000000)throw Error('This mesh exceeds the ZIP entry size. Choose a wider sample spacing.');size+=bytes.length;chunks.push(bytes);if(!last)return;
   const file=strToU8(name);
   for(let dir of [false,true]){
    let k=dir?2:0,L=dir?46:30;
    const {a,int,short}=header(L+file.length);
    int(0,dir?0x02014b50:0x04034b50);short(4,20);short(4+k,20);short(8+k,8);
    short(12+k,((2026-1980)<<9)+(12<<5)+16);
    int(14+k,entry.crc);int(18+k,size);int(22+k,entry.size);short(26+k,file.length);a.set(file,L);
    if(dir){int(42,pos);central.push(a)}else blocks.push(a,...chunks)
   }
   pos+=30+file.length+size
  };
  return (a,done=false)=>entry.push(typeof a==='string'?strToU8(a):a,done)
 }
 const add=(name,body)=>start(name)(body,true);
 function finish(){
  const {a,int,short}=header(22);
  int(0,0x06054b50);short(8,central.length);short(10,central.length);
  int(12,central.reduce((x,v)=>x+v.length,0));int(16,pos);
  return new Blob([...blocks,...central,a],{type:'application/zip'})
 }
 return {start,add,finish}
}
function assemblyFiles(p){
 const zip=archive();
 if(p.standOnly)return zip;
 zip.add('Assembly.txt',guide(p));
 const i18n=globalThis.I18n?.lang&&globalThis.I18n.lang!=='en'?globalThis.I18n:null;
 if(i18n)zip.add('Assembly_'+i18n.lang+'.txt',i18n.doc(guide(p)));
 if(p.calibration)return zip;
 zip.add('Parts.csv',csv(p));
 if(i18n)zip.add('Parts_'+i18n.lang+'.csv',i18n.table(csv(p)));
 const {route,tape,A,B}=layout(p);
 if(route.runs?.length){
  const span=Math.max(A,B)+3;
  const exit='<path d="M0 '+(-route.lead.at(-1)[1])+'V'+B+'" stroke="#148881" stroke-width="3"/>';
  zip.add('Installation.svg','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="'+[-span,-span,2*span,2*span].join(' ')+'">'+globalThis.Wind.diagram(route,tape)+exit+'</svg>')
 }
 return zip
}
export function kit(parts,p,tell){
 const zip=assemblyFiles(p);
 const work=parts.reduce((s,q)=>s+q.mono.t.length,0);let done=0;
 for(let q of parts){
  const n=q.mono.t.length,task='STL · '+q.name;
  tell(task,done/work);
  const bytes=stl(q,k=>tell(task,(done+n*.45*k)/work));
  const push=zip.start(slug(q.name)+'.stl');
  for(let i=0;i<bytes.length;i+=2000000){
   const end=Math.min(bytes.length,i+2000000);
   push(bytes.subarray(i,end),end===bytes.length);
   tell('Compressing · '+q.name,(done+n*(.45+.55*end/bytes.length))/work)
  }
  done+=n
 }
 return zip.finish()
}
// Bambu's project reader needs a support flag and other per-slot arrays for
// every material. Image sampling is independent of printer line widths.
function materialsForProject(p,fil){
 const width=p.nozzle===.2?'0.22':'0.42',first=p.nozzle===.2?'0.25':'0.50';
 const repeat=value=>fil.map(()=>value);
 return {
  filament_colour:fil,filament_multi_colour:fil,filament_colour_type:repeat('1'),
  filament_type:repeat('PLA'),filament_diameter:repeat('1.75'),filament_is_support:repeat('0'),
  filament_soluble:repeat('0'),filament_map:repeat('1'),filament_extruder_compatibility:repeat('0'),
  filament_settings_id:repeat('Generic PLA'),filament_density:repeat(p.x1&&p.nozzle===.2?'1.26':'1.24'),
  nozzle_diameter:[String(p.nozzle)],extruder_nozzle_diameter:[String(p.nozzle)],
  single_extruder_multi_material:fil.length>1?'1':'0',printer_technology:'FFF',print_sequence:'by layer',
  // Mirror the selected process when the slicer lacks the named preset.
  layer_height:p.nozzle===.2?'0.1':'0.12',initial_layer_print_height:p.nozzle===.2?'0.1':'0.2',
  line_width:width,inner_wall_line_width:width,outer_wall_line_width:width,
  initial_layer_infill_line_width:first,initial_layer_line_width:first,top_surface_line_width:width,
  internal_solid_infill_line_width:width,sparse_infill_line_width:width,skin_infill_line_width:width,
  skeleton_infill_line_width:width,support_line_width:width,
  // Bambu Studio indexes this list by filament even on single-colour
  // plates. Reserve one empty slot per spool without adding commands.
  ...(fil.length>1?{filament_start_gcode:repeat(''),enable_prime_tower:'1',prime_tower_width:'35',flush_into_infill:'0'}:{}),
  // Reserve the upper left of a 256 mm bed for a CMY purge tower.
  // Leave the design and embedded parts at their original coordinates.
  ...(p.separations&&(p.shape===1||p.h<=144)?{wipe_tower_x:['8'],wipe_tower_y:['206']}:{})
 }
}
function profile(p,fil){
 if(p.nozzle!==.2||!p.x1){
  const small=p.nozzle===.2,nozzle=String(p.nozzle);
  return {printer_model:'Bambu Lab X1 Carbon',printer_variant:nozzle,printer_settings_id:'Bambu Lab X1 Carbon '+nozzle+' nozzle',
   print_settings_id:small?'0.10mm Standard @BBL X1C 0.2 nozzle':'0.12mm Fine @BBL X1C',
   filament_ids:fil.map(()=>'GFL99'),min_layer_height:[small?'0.04':'0.08'],max_layer_height:[small?'0.14':'0.28'],
   bed_exclude_area:['0x0','18x0','18x28','0x28'],resolution:'0.012'}
 }
 return {printer_model:'Bambu Lab X1 Carbon',printer_variant:'0.2',printer_settings_id:'Bambu Lab X1 Carbon 0.2 nozzle',
  filament_settings_id:fil.map(()=>'Bambu PLA Basic @BBL X1C 0.2 nozzle'),filament_ids:fil.map(()=>'GFA00'),
  print_settings_id:'0.10mm Standard @BBL X1C 0.2 nozzle',min_layer_height:['0.04'],max_layer_height:['0.14'],
  initial_layer_print_height:'0.1',layer_height:'0.1',outer_wall_line_width:'0.22',inner_wall_line_width:'0.22',line_width:'0.22',
  top_surface_line_width:'0.22',initial_layer_line_width:'0.25',top_shell_layers:'7',bottom_shell_layers:'5',wall_generator:'classic',
  bed_exclude_area:['0x0','18x0','18x28','0x28'],resolution:'0.012'}
}
const xml='<?xml version="1.0" encoding="UTF-8"?>\n',md=(k,v)=>'<metadata key="'+k+'" value="'+v+'"/>\n';
// The slicer the files are written for: 'bambu', 'orca' or 'stl' (any other slicer).
// Both programs read the same project layout; each file names the program it is written for.
export const slicerTarget=()=>['orca','stl'].includes(globalThis.LumaTarget)?globalThis.LumaTarget:'bambu';
const generator=()=>slicerTarget()==='orca'?'OrcaSlicer-2.3.0':'BambuStudio-02.03.00.70';
// p.standard writes a plain 3MF (core specification, named colours, no slicer settings) for any slicer.
// p.eachPiece(piece, vertices, name, slot) receives every mesh as it is written.
export function project(parts,p,tell){
 let z=archive(),cols=p.separations?bambuFilaments:palette(p);
 let ranges='',pic=parts.find(q=>q.zone==='picture');
 let used=[...new Set(parts.flatMap(q=>q.pieces.map(a=>a.idx)))].sort(),fil=p.separations?cols:[...new Set(used.map(i=>cols[i].toUpperCase()))],no=i=>fil.indexOf(cols[i].toUpperCase())+1;
 z.add('[Content_Types].xml',xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="application/octet-stream"/></Types>');
 z.add('_rels/.rels',xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>');
 if(!p.standard)z.add('Metadata/project_settings.config',JSON.stringify({name:p.title||'Luma '+families[p.shape],printable_area:['0x0','256x0','256x256','0x256'],printable_height:'256',...materialsForProject(p,fil),...(pic&&parts.length===1?{initial_layer_print_height:'0.1',layer_height:'0.1',wall_loops:'4',enable_support:'0',sparse_infill_density:'100%',sparse_infill_pattern:'zig-zag',line_width:p.nozzle===.2?'0.22':'0.42'}:{}),...profile(p,fil)},null,2));
 const send=z.start('3D/3dmodel.model');
 const inks=p.separations?['White','Cyan','Magenta','Yellow']:fil.map((c,i)=>'Colour '+(i+1));
 send(xml+'<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"'+(p.standard?'><metadata name="Application">Luma Studio</metadata>':' xmlns:BambuStudio="http://schemas.bambulab.com/package/2021"><metadata name="Application">'+generator()+'</metadata><metadata name="BambuStudio:3mfVersion">1</metadata>')+'<metadata name="Title">'+(p.title||'Luma '+families[p.shape])+'</metadata><metadata name="Designer">Luma offline studio</metadata><resources><basematerials id="1">'+fil.map((c,i)=>'<base name="'+inks[i]+'" displaycolor="'+c+'"/>').join('')+'</basematerials>\n');
 const weight=(r)=>r.make?Math.max(50000,pic?.mono.t.length*.33||1):r.t.length+r.v.length;
 const units=parts.reduce((n,q)=>n+q.pieces.reduce((k,r)=>k+weight(r),0),0);
 let written=0;
 let id=2,objects='',plates='',build='',N=Math.ceil(Math.sqrt(parts.length));
 for(let [i,q] of parts.entries()){
  tell('3MF · '+q.name+'  ('+(i+1)+'/'+parts.length+')');
  let group='',comp='';
  for(let item of q.pieces){
   const cost=weight(item);
   if(item.make)tell('Separating pigments',written/units);
   let r=item.make?item.make():item;
   if(!r){written+=cost;continue}
   if(p.separations)tell('3MF · '+r.name+' · '+Math.round(r.t.length/3).toLocaleString()+' triangles');
   let v=coords(r,q.orient),t=r.t,s='',name=r.name||q.name+' '+no(r.idx);
   const tick=j=>tell('Compressing · '+name,(written+cost*j/(v.length+t.length))/units);
   p.eachPiece?.(r,v,name,no(r.idx));
   tick(0);
   send('<object id="'+id+'" name="'+name+'" type="model" pid="1" pindex="'+(no(r.idx)-1)+'"><mesh><vertices>\n');
   for(let j=0;j<v.length;j+=3){
    if(j&&j%120000===0)tick(j);
    s+='<vertex x="'+number(v[j])+'" y="'+number(v[j+1])+'" z="'+number(v[j+2])+'"/>\n';
    if(s.length>256000){send(s);s=''}
   }
   send(s+'</vertices><triangles>\n');s='';
   for(let j=0;j<t.length;j+=3){
    if(j%120000===0)tick(v.length+j);
    s+='<triangle v1="'+t[j]+'" v2="'+t[j+1]+'" v3="'+t[j+2]+'"/>\n';
    if(s.length>256000){send(s);s=''}
   }
   send(s+'</triangles></mesh></object>\n');
   written+=cost;
   group+='<component objectid="'+id+'"/>';
   comp+='<part id="'+id+'" subtype="normal_part">'+md('name',name)+md('matrix','1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1')+md('extruder',no(r.idx))+'<mesh_stat face_count="'+t.length/3+'" edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/></part>\n';
   id++
  }
  send('<object id="'+id+'" type="model" name="'+q.name+'"><components>'+group+'</components></object>\n');
  let options='';
  // Per-object settings follow parts into stand-only and large-design
  // archives. Avoid bridge direction searches across tiny texture islands.
  if(p.style>=3&&!p.calibration&&((q.zone==='rim'&&!(p.shape>=2&&p.smoothCap))||(q.zone==='rear'&&!p.smoothBack)))
   options+=md('bridge_angle','45');
  if(q.zone==='rear')options+=md('sparse_infill_density','100%');
  if(q.zone==='foot'&&standSupports(p))
   options+=md('enable_support','1')+md('support_type',standSupports(p));
  // The retaining lips project from the upright Luna tower. Normal
  // supports stay under the clips and avoid a wide tree support footprint.
  if(q.zone==='light'&&towerSupports(p))
   options+=md('enable_support','1')+md('support_type','normal(auto)');
  if(q.zone==='picture'){
   const tall=p.shape>=2||q.orient==='up';
   options=md('layer_height',!p.separations&&p.nozzle===.2?'0.06':tall?'0.12':'0.1')+md('sparse_infill_density','100%')+md('sparse_infill_pattern','zig-zag')+md('seam_position',p.separations&&p.shape<2?'aligned':'back')+(p.shape===3?md('enable_support','1')+md('support_type','tree(auto)'):md('enable_support','0'));
   if(q.orient==='up'&&!p.brace)options+=md('brim_type','outer_only')+md('brim_width','6');
   if(q.orient==='up'&&p.brace)options+=md('brim_type','no_brim');
   if(p.separations&&p.shape<2&&q.orient!=='up'&&p.nozzle===.2){
    ranges+='<object id="'+(i+1)+'"><range min_z="1" max_z="'+Math.max(p.hi,p.edge)+'"><option opt_key="extruder">1</option><option opt_key="layer_height">0.04</option></range></object>'
   }
  }
  objects+='<object id="'+id+'">'+md('name',q.name)+md('extruder',no(q.idx))+options+comp+'</object>\n';
  let [x,y,a]=origin(coords(q.mono,q.orient)),tx=128+x+i%N*307.2,ty=128+y-Math.floor(i/N)*307.2;
  build+='<item objectid="'+id+'" transform="1 0 0 0 1 0 0 0 1 '+[tx,ty,a].map(number).join(' ')+'"/>\n';
  plates+='<plate>'+md('plater_id',i+1)+md('plater_name',q.name)+md('locked','false')+md('filament_map_mode','Auto For Flush')+'<model_instance>'+md('object_id',id)+md('instance_id',0)+md('identify_id',i+21)+'</model_instance></plate>\n';id++
 }
 send('</resources><build>'+build+'</build></model>',true);
 if(p.standard)return z.finish();
 if(ranges)z.add('Metadata/layer_config_ranges.xml',xml+'<objects>'+ranges+'</objects>');
 z.add('Metadata/model_settings.config',xml+'<config>'+objects+plates+'</config>');
 return z.finish()
}
// Lamps and Photo art build their parts as binary STL. Weld each one into an indexed mesh.
export function meshFromSTL(data){
 const a=data instanceof Uint8Array?data:new Uint8Array(data),d=new DataView(a.buffer,a.byteOffset,a.byteLength),n=a.length>=84?d.getUint32(80,true):0;
 if(!n||a.length<84+50*n)throw Error('Empty part.');
 const seen=new Map(),v=[],t=new Uint32Array(n*3);
 for(let i=0,pos=84;i<n;i++,pos+=50)for(let k=0;k<3;k++){
  const o=pos+12+k*12,x=d.getFloat32(o,true),y=d.getFloat32(o+4,true),z=d.getFloat32(o+8,true),key=x+','+y+','+z;
  let j=seen.get(key);
  if(j===undefined){j=v.length/3;seen.set(key,j);v.push(x,y,z)}
  t[i*3+k]=j
 }
 return {v:new Float32Array(v),t}
}
// One ready project for Bambu Studio or OrcaSlicer from finished parts: [{name, zone, data}], one plate each.
// Parts keep the orientation of their STL. Only the picture carries print settings (fine layers, solid).
export function partsProject(items,title,tell){
 const parts=items.map(({name,zone,data,upright,indexed})=>{
  const m=indexed?data:meshFromSTL(data);
  return {name,zone:zone==='picture'?'picture':'part',idx:0,orient:upright?'up':'z',mono:m,pieces:[{...m,idx:0}]}
 });
 return project(parts,{...defaults,nozzle:items.find(i=>i.zone==='picture')?.nozzle??defaults.nozzle,kit:0,style:0,matchBase:true,brace:false,title:'Luma '+title},tell)
}
// STL holds no colour. For slicers other than Bambu Studio and OrcaSlicer, a colour picture is a ZIP with
// a standard 3MF (named colours) and one STL per colour part, all in the same position.
const setNotes=`LUMA / colour picture set

STL files hold no colour. This set gives two ways to print the picture in colour in any multi-material slicer.

1. Luma_Colour_Picture.3mf
A standard 3MF with four named colours: White, Cyan, Magenta, Yellow. Open or import it, keep all parts together as one object and assign one filament to each colour.

2. One STL per colour part
Every STL uses the same position. Import all of them together as ONE object with several parts (PrusaSlicer: "multi-part object"; Cura: select all, then Merge models). Assign the filament named in each file name. Do not move a single part.

Printing
Print flat with the smooth side on the bed at 100% scale, in millimetres. 0.10 mm layers, 100% infill. Slot 1 white, 2 cyan, 3 magenta, 4 yellow. The first two layers are white, colour sits in layers 3 to 9, the white relief is above.
Check the sliced layers and the purge tower before printing. No print settings or G-code are included.
`;
export async function colourSet(parts,p,tell){
 const zip=archive(),seen={};
 const warning=globalThis.LumaPhoto?.warning||'Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.';
 const notes=p.shape>=2||p.vertical?setNotes.replace('Print flat with the smooth side on the bed at 100% scale, in millimetres. 0.10 mm layers, 100% infill. Slot 1 white, 2 cyan, 3 magenta, 4 yellow. The first two layers are white, colour sits in layers 3 to 9, the white relief is above.','Print vertically at 100% scale in millimetres, with 100% infill. Assign white, cyan, magenta and yellow. Inspect every material path; thin radial colour features may need calibration. '+warning):setNotes;
 zip.add('Read_me.txt',globalThis.I18n?globalThis.I18n.doc(notes):notes);
 const eachPiece=(r,v,name,slot)=>{
  const t=r.t,ink=['White','Cyan','Magenta','Yellow'][slot-1],base=slot+'_'+ink+(name===ink?'':'_'+slug(name));
  seen[base]=(seen[base]||0)+1;
  const a=new Uint8Array(84+50*t.length/3),b=new DataView(a.buffer);
  a.set(strToU8('LUMA / '+ink+' / millimetres'));b.setUint32(80,t.length/3,true);
  let pos=84;
  for(let i=0;i<t.length;i+=3){
   const j=t[i]*3,k=t[i+1]*3,l=t[i+2]*3;
   const x=v[k]-v[j],y=v[k+1]-v[j+1],z=v[k+2]-v[j+2],u=v[l]-v[j],w=v[l+1]-v[j+1],q=v[l+2]-v[j+2];
   const f=y*q-z*w,g=z*u-x*q,h=x*w-y*u,L=Math.sqrt(f*f+g*g+h*h)||1;
   for(const n of [f/L,g/L,h/L,v[j],v[j+1],v[j+2],v[k],v[k+1],v[k+2],v[l],v[l+1],v[l+2]]){b.setFloat32(pos,n,true);pos+=4}
   pos+=2
  }
  const push=zip.start(base+(seen[base]>1?'_'+seen[base]:'')+'.stl');
  for(let i=0;i<a.length;i+=2000000){const end=Math.min(a.length,i+2000000);push(a.subarray(i,end),end===a.length)}
 };
 const file=project(parts,{...p,separations:true,standard:true,eachPiece},tell);
 zip.add('Luma_Colour_Picture.3mf',new Uint8Array(await file.arrayBuffer()));
 return zip.finish()
}

// Separate oversized parts so a large model cannot cross into another virtual plate.
export async function projects(parts,p,tell){
 const zip=assemblyFiles(p);
 for(const [i,q] of parts.entries()){
  tell('Packing '+q.name,i/parts.length);
  const bytes=new Uint8Array(await project([q],{...p,separations:false},(msg,k=0)=>tell(msg,(i+k)/parts.length)).arrayBuffer());
  zip.add(slug(q.name)+'.3mf',bytes)
 }
 return zip.finish()
}
