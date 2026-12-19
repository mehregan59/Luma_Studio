import {colourPlan} from './colour.mjs';
import {review,csv,safety,mounting} from './electrical.mjs';
import {grid} from './pigments.mjs';
import {Zip, ZipDeflate, strToU8} from 'fflate';
import {palette,layout,bedInfo,families,styles,feet,plinths,rnd} from './spec.mjs';
import {resolution} from './relief.mjs';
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
 l.segments.forEach(j=>map.set(j.len,1+(map.get(j.len)||0)));
 if(p.calibration)return 'LUMA / fit test\nFit clearance '+p.fit+' mm per side. Print the four test parts with the same material, orientation and settings as your lamp. Check the board coupon at 100% scale. '+mounting(p)+' The port centre is '+p.port+' mm from the lower PCB end. '+safety+'\n\nTest the snap, its release through the side window and the spare insert hole (4 mm diameter × 5.6 mm deep). Adjust clearance before the full print. Check your insert manufacturer’s recommended hole dimensions. The insert test hole is fixed.\n\nFor the LED test use a '+l.fitLen+' mm sample or offcut ('+Math.round(l.fitLen/p.cut)+' × '+p.cut+' mm). The holder is '+rnd(l.fitLen+20)+' mm long. Use tape '+p.tape+' mm wide, up to '+p.ledH+' mm high including adhesive and emitters. Keep at least 0.65 mm clear on each long edge. Hook clearance is '+rnd(p.ledH+.25)+' mm above the bed. Gently tuck a loose sample beneath the hooks. Check that the corner stops capture the ends and the hooks miss emitters and solder pads. For real installation also use strip adhesive. The hooks help hold the strip if adhesion weakens.\n\nTest your insulated wire pair in the two transverse clips beyond the corner stops. Each channel has 4 mm internal width and 2.05 mm clear height before the lips. Target up to 1.8 mm outside diameter per wire. Feed unconnected ends through the channel. Do not force a connector or press on insulation with a tool.\n';
 return `LUMA    /    ${families[p.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${l.round?'Ø':''}${l.w}${l.circle?'':' × '+l.h} | ${p.lo}–${p.hi} relief | ${p.edge} edge | ${p.band} border
${p.colour?'CMY grid':'Sampling'}  ${res.m} × ${res.n} intervals, approx. ${res.step.toFixed(3)} mm | nozzle selection ${p.nozzle} mm
Mesh      ${p.compact?'Compact, 0.010 mm threshold along sampled lines':'Original Studio 6 mesh'}${p.colour?(p.cluster?' | clustered colour dither':' | standard colour dither'):''}
${p.colour?'Colour    '+colourPlan(p)+'\nWhite base 0–0.20 mm | CMY in layers 3–9 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.\n':''}Housing   ${l.tube?'Ø'+rnd(l.A*2)+' × '+rnd(l.zt+3.75):rnd(l.A*2)+' × '+rnd(l.B*2)+' × '+rnd(l.F)} without stand
Pattern   ${styles[p.style]} | ${(l.tube?plinths:feet)[p.stand]} ${l.tube?'base':'stand'} | clearance ${p.fit} per side
Strip     ${p.tape} wide × ${p.ledH} high with adhesive | cut interval ${p.cut} | nominal light gap ${p.gap}
Lengths   ${l.cutError||[...map.entries()].sort((a,b)=>a[0]-b[0]).map(([a,b])=>b+' × '+a+' mm ('+Math.round(a/p.cut)+' intervals per strip)').join(', ')} | ${l.total} mm total
Positions ${l.tube?'degrees counterclockwise from the USB side, viewed from above':'X offset from centre, left to right with the lamp facing you'}
${l.segments.map(j=>'  '+rnd(l.tube?j.a:j.x)+(l.tube?'°':' mm')+'   →   '+j.len+' mm').join('\n')}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${bedInfo(p).large?'LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.':'The layout assumes 256 × 256 mm plates.'} ${p.x1&&p.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Inspect the USB bridge, strap channels, spring fingers, latch windows and stand for local support. Keep the vertical touch guides clear. ${l.tube?'Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.':p.colour?'Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.':p.vertical?'Print upright along the bed Y axis. '+(p.brace?'Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.':'Add slicer supports for the upright plate.'):'Print flat with the relief up.'} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before fitting electronics.

2    Install the lighting
Fit five M3 heat-set inserts, nominal 4.0 bore, 5.6 deep, from underneath the lighting part. Confirm actual insert fit and depth before installation. ${l.tube?'Centre each straight length vertically between the bottom shelf and the cap, leaving 10 mm free below the top. Place strips around the outside of the tower.':'Centre the straight lengths vertically on the flat floor of the light well.'} Face emitters toward the opal part. The housing includes ${l.pairs} pairs of retaining hooks and corner stops at both ends of each run. Allow 0.65 mm free along each edge, and check emitters and solder joints against all hooks. Hook clearance above the adhesive landing is ${rnd(p.ledH+.25)} mm. Dry-fit a sample first. Feed a free end under the short paired lips, easing the flexible backing over the low end stops. Check alignment between stops before pressing down the adhesive. Do not bend the strip at components, force the hooks or cover LEDs. Leave room for wire exits and verify access before soldering or applying adhesive. Route insulated leads through the lower pass-through. Check the actual cut marks, solder space, wire routing, LED current, heat dissipation and uniformity for your chosen tape. Interconnects and heat spreaders are not included.

WIRE MANAGEMENT    /    ${l.wireCount} paired-wire clips
Thread the unconnected ends of the leads through the clips before fitting connectors. Allow slack at the solder pads, at each turn and at the board. Channels are 4 mm across and 2.05 mm high below the sloped lips. Aim for two insulated wires of 1.8 mm outside diameter or less. The top opening is 1.16 mm. Check retention with the fit sample. Never force wires past a tight lip.
Each LED run has two crosswise guides beyond the end stops, one at the top and one at the bottom. Route short links across adjacent strips. ${l.tube?'Follow the circumference and use the lower pass-through beside the tower.':'The central aisle has '+l.spine.length+' additional return guides. Take the leads down the centre to the rectangular pass-through.'}
Each battery exits through its own guide in the interrupted cradle wall. Keep leads clear of the securing strap. After seating the board, guide battery leads around its outside edge. Two optional higher guides beside the spring edge provide a turn above the low obstructions. Use the higher comb at the board for battery leads and the low guide for the lighting feed. Use the intermediate clips where available. Positions below locate guides, not straight lines to stretch wires across. Never route a wire across the top of a tall component or under a battery. Leave slack for opening the housing and check for pinched wires before tightening. The coloured samples in the app mark channel directions only. They are excluded from the print. Consult the PCB map for pad positions. Confirm mating plug clearance and the actual lead path.
Rear guide positions in mm from housing centre, viewed from the open side. Positive horizontal distances run toward the USB wall on the ${p.mount===2?'right':'left'} and positive vertical distances run toward the sensor end.
Optional high turns at (${rnd(l.xl-3.18)}, ${rnd(l.by-26.65)}) and (${rnd(l.xl-3.18)}, ${rnd(l.by+26.65)}).
${l.leads.map(q=>(q.pack?'Battery '+q.pack:'LED feed')+'   '+[q.start,...q.floor,q.target].map(([x,y])=>'('+rnd(x)+', '+rnd(y)+')').join(' → ')).join('\n')}

3    Assemble the electronics
Fit the 14.62 × 10.9 × 1.4 touch sensor from the open face down the side rails, sensing face against the thin wall behind the power mark. Leave the wires at the open edge. Test sensitivity through the wall. The two retaining rails print vertically. Keep the entry open. Feed flexible straps up to 10 mm wide and 0.7 mm thick through the 12 × 2 slots before securing the battery. This layout has ${p.quantity} ${p.quantity===1?'tray':'trays'} for 67 × 36 × 10.4 packs. These are mechanical spaces only. Check actual pack dimensions, protective requirements and controller compatibility with your supplier. No battery interconnection is specified.
${mounting(p)} Verify the port reach and cable clearance. Check insulation, lead clearance and the actual component heights before closing. Rejoin using five M3 × 12 round-head screws from the rear, nominal 4 mm thread engagement. Check head diameter against the 6.5 recess, thread depth and cable routing. Keep all wiring clear of seats and fasteners.

4    Fit the picture
${l.tube?'Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the snap cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves. Align the stand cutaway with the controls.':'Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window.'}
Lower the assembled housing straight into the stand. ${l.tube?'Align the opening with the flat USB side.':p.stand===1?'Fit one blade on each side.':p.stand===6?'The centre fins support the lamp. Check that the lower edge is fully seated in all the cutouts.':p.stand===7?'Place the crescent along the edge opposite the USB connection.':'Rest the lower edge in the integrated groove.'} Check balance on a level surface. No housing glue is required. Do not lift the lamp by the stand or snap rim.

${review(p)}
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
export function kit(parts,p,tell){
 const zip=archive();if(!p.standOnly)zip.add('Assembly.txt',guide(p));if(!p.calibration&&!p.standOnly)zip.add('Parts.csv',csv(p));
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
  line_width:width,inner_wall_line_width:width,outer_wall_line_width:width,
  initial_layer_infill_line_width:first,initial_layer_line_width:first,top_surface_line_width:width,
  internal_solid_infill_line_width:width,sparse_infill_line_width:width,skin_infill_line_width:width,
  skeleton_infill_line_width:width,support_line_width:width,
  ...(fil.length>1?{enable_prime_tower:'1',prime_tower_width:'35',flush_into_infill:'0'}:{}),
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
export function project(parts,p,tell){
 let z=archive(),cols=p.separations?['#FFFFFF','#0086D6','#EC008C','#F4EE2A']:palette(p);
 let ranges='',pic=parts.find(q=>q.zone==='picture');
 let used=[...new Set(parts.flatMap(q=>q.pieces.map(a=>a.idx)))].sort(),fil=p.separations?cols:[...new Set(used.map(i=>cols[i].toUpperCase()))],no=i=>fil.indexOf(cols[i].toUpperCase())+1;
 z.add('[Content_Types].xml',xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="application/octet-stream"/></Types>');
 z.add('_rels/.rels',xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>');
 z.add('Metadata/project_settings.config',JSON.stringify({name:'Luma '+families[p.shape],printable_area:['0x0','256x0','256x256','0x256'],printable_height:'256',...materialsForProject(p,fil),...(pic&&parts.length===1?{initial_layer_print_height:'0.1',layer_height:'0.1',wall_loops:'4',enable_support:'0',sparse_infill_density:'100%',sparse_infill_pattern:'zig-zag',line_width:p.nozzle===.2?'0.22':'0.42'}:{}),...profile(p,fil)},null,2));
 const send=z.start('3D/3dmodel.model');
 send(xml+'<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021"><metadata name="Application">BambuStudio-02.03.00.70</metadata><metadata name="BambuStudio:3mfVersion">1</metadata><metadata name="Title">Luma '+families[p.shape]+'</metadata><metadata name="Designer">Luma offline studio</metadata><resources><basematerials id="1">'+fil.map((c,i)=>'<base name="Colour '+(i+1)+'" displaycolor="'+c+'"/>').join('')+'</basematerials>\n');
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
  if(q.zone==='picture'){
   const tall=p.shape===2||q.orient==='up';
   options=md('layer_height',tall?'0.12':'0.1')+md('sparse_infill_density','100%')+md('sparse_infill_pattern','zig-zag')+md('seam_position',p.separations&&p.shape!==2?'aligned':'back')+md('enable_support','0');
   if(q.orient==='up'&&p.brace)options+=md('brim_type','no_brim');
   if(p.separations&&p.shape!==2&&p.nozzle===.2){
    ranges+='<object id="'+(i+1)+'"><range min_z="1" max_z="'+Math.max(p.hi,p.edge)+'"><option opt_key="extruder">1</option><option opt_key="layer_height">0.04</option></range></object>'
   }
  }
  objects+='<object id="'+id+'">'+md('name',q.name)+md('extruder',no(q.idx))+options+comp+'</object>\n';
  let [x,y,a]=origin(coords(q.mono,q.orient)),tx=128+x+i%N*307.2,ty=128+y-Math.floor(i/N)*307.2;
  build+='<item objectid="'+id+'" transform="1 0 0 0 1 0 0 0 1 '+[tx,ty,a].map(number).join(' ')+'"/>\n';
  plates+='<plate>'+md('plater_id',i+1)+md('plater_name',q.name)+md('locked','false')+md('filament_map_mode','Auto For Flush')+'<model_instance>'+md('object_id',id)+md('instance_id',0)+md('identify_id',i+21)+'</model_instance></plate>\n';id++
 }
 send('</resources><build>'+build+'</build></model>',true);
 if(ranges)z.add('Metadata/layer_config_ranges.xml',xml+'<objects>'+ranges+'</objects>');
 z.add('Metadata/model_settings.config',xml+'<config>'+objects+plates+'</config>');
 return z.finish()
}

// Separate oversized parts so a large model cannot cross into another virtual plate.
export async function projects(parts,p,tell){
 const zip=archive();if(!p.standOnly)zip.add('Assembly.txt',guide(p));if(!p.calibration&&!p.standOnly)zip.add('Parts.csv',csv(p));
 for(const [i,q] of parts.entries()){
  tell('Packing '+q.name,i/parts.length);
  const bytes=new Uint8Array(await project([q],{...p,separations:false},(msg,k=0)=>tell(msg,(i+k)/parts.length)).arrayBuffer());
  zip.add(slug(q.name)+'.3mf',bytes)
 }
 return zip.finish()
}
