import {galleryColourArchive} from './gallery-colour.mjs';
import '../gallery/lang.js';
import '../gallery/i18n.js';
import {artArchive,sampleArchive} from './artback.mjs';
import {proof} from './proof.mjs';
import {fullPreview} from './inspect.mjs';
import M from 'manifold-3d';
import {construct} from './geometry.mjs';
import {makeRelief} from './relief.mjs';
import {scaffold,attach} from './scaffold.mjs';
import {stl,kit,project,projects,colourSet,partsProject} from './print.mjs';
import {unzipSync} from 'fflate';
import {families,bedInfo,layout,feet,plinths} from './spec.mjs';
onmessage=async({data:{p,img,kind,photo,checks,waitingForPhoto,lang,slicer}})=>{
 globalThis.I18n.lang=lang||'en';globalThis.LumaTarget=slicer;
 // Name the program a project was written for, so that files for two slicers are not confused.
 const named=name=>slicer==='orca'&&name.endsWith('.3mf')?name.slice(0,-4)+'_OrcaSlicer.3mf':name;
 try{
  let last=0,previous='';
  function stage(status,value=last){
   const progress=Math.max(last,Math.round(value));
   if(progress===last&&previous===status)return;
   last=progress;previous=status;postMessage({status,progress});
  }
  // Bambu Studio and OrcaSlicer receive a project instead of loose STL files.
  const asProject=slicer==='bambu'||slicer==='orca';
  const fromZip=(zip,title)=>partsProject(Object.entries(unzipSync(zip)).filter(([n])=>n.toLowerCase().endsWith('.stl')).map(([n,data])=>({name:n.slice(0,-4).replaceAll('_',' '),zone:'part',data})),title,(status,k)=>stage(status,k==null?last:48+49*k));
  if(kind==='galleryProject'){
   stage('Preparing 3MF project',20);
   const file=partsProject(p.parts,p.name,(status,k)=>stage(status,k==null?last:30+68*k));
   postMessage({file,name:named('Luma_'+p.file+'.3mf')});return
  }
  if(kind==='save'){
   stage('Serializing settings and photo',28);
   const payload=JSON.stringify({luma:1,version:14,settings:p,photo,checks,...(waitingForPhoto?{purpose:'quote'}:{})});
   stage('Preparing design file',83);
   postMessage({file:new Blob([payload],{type:'application/json'}),name:families[p.shape]+'_Design.json'});return
  }
  if(kind!=='galleryColour'&&p.colour&&(p.shape===2||p.vertical))throw Error('Use a flat plate for CMY + white.');
  if(kind==='inspect'){
   const detail=fullPreview(p,img);postMessage(detail,[detail.rgba.buffer,detail.doses.buffer]);return
  }
  const set=kind==='photo3mf'&&!!p.colour&&slicer==='stl';
  const tell=(status,k)=>stage(status,k==null?last:48+49*k),standmf=kind==='standmf',stand=kind==='stand'||standmf,frame=kind==='frame',big=(frame||kind==='3mf')&&bedInfo(p).large,single=kind==='picture',fit=kind==='test',pic=kind==='photo3mf',one=single||pic;
  if(kind==='proof'){
   stage('Comparing three colour separations',24);
   const {q,c}=proof(p,img);
   stage('Packing the comparison strip',48);
   const file=project([q],c,tell);
   postMessage({file,name:named('Luma_Colour_Proof.3mf')});return
  }
  if(kind!=='show')stage('Starting geometry engine',13);
  const mod=await M({locateFile:()=> 'inline.wasm',wasmBinary:Uint8Array.from(atob('WASMSTRING'),c=>c.charCodeAt(0))});mod.setup();
  if(kind==='galleryColour'){
   stage('Separating gallery colour layers',31);
   const file=await galleryColourArchive(mod,p.s,p.outline,img,tell);
   postMessage({file,name:slicer==='stl'?'Luma_'+p.name+'_Colour_Set.zip':named('Luma_'+p.name+'_CMYW.3mf')});return
  }
  if(['3mf','frame','stl'].includes(kind)&&layout(p).cutError)throw Error(layout(p).cutError);
  if(kind==='mountSample'){const zip=sampleArchive(mod,p),base=p.small?'Luma_Clip_Sample':'Luma_LED_Plate';postMessage(asProject?{file:fromZip(zip,p.small?'clip sample':'LED plate'),name:named(base+'.3mf')}:{file:new Blob([zip],{type:'application/zip'}),name:base+'.zip'});return}
  if(kind==='pairedArt'){
   stage('Checking frame and rear plate',40);
   const archive=artArchive(mod,p);
   const base='Luma_Photo_Art_'+(p.s.fastener?'M3':'Snap');
   postMessage(asProject?{file:fromZip(archive,'Photo art frame'),name:named(base+'.3mf')}:{file:new Blob([archive],{type:'application/zip'}),name:base+'.zip'});return
  }
  let data;
  if(!one){
   if(kind!=='show')stage('Building parts and checking fit',18);
   data=construct(mod,{...p,calibration:fit,lite:kind==='show'});
   if(kind==='show'){data.ribs=scaffold(mod,p);postMessage({data});return}
   if(data.issues.length)throw Error(data.issues.join(' · '));
  }
  const parts=stand?data.parts.filter(q=>q.zone==='foot'):data?.parts||[];
  if(!frame&&!stand&&!fit&&!(kind==='3mf'&&p.colour)){
   stage(p.colour?'Separating colour and building relief':'Building full resolution relief',31);
   const q=makeRelief({...p,lazy:pic&&!!p.colour},img,false,pic&&p.colour);parts.push(attach(q,p,mod))
  }
  stage('Preparing print files',48);
  const file=set?await colourSet(parts,p,tell):big?await projects(parts,p,tell):single?new Blob([stl(parts[0],k=>tell('Writing picture STL',k))]):standmf||frame||kind==='3mf'||pic?project(parts,{...p,separations:pic&&p.colour},tell):kit(parts,{...p,standOnly:stand,calibration:fit,lite:kind==='show'},tell);
  const name=families[p.shape]+(stand?'_'+(p.kit===2?'LED_Tea_Light':(p.shape===2?plinths:feet)[p.stand]):fit?'':frame?'_Frame':p.compact?(p.cluster&&p.colour?'_Fast':'_Compact'):'')+(big?'_Full_Size_3MFs.zip':frame||standmf?'.3mf':stand?'_Stand_STLs.zip':single?'_Lithophane.stl':fit?'_Fit_Test.zip':pic?(set?'_Colour_Set.zip':p.colour?'_CMYW.3mf':'_Mono.3mf'):kind==='3mf'?(p.colour?'_Frame.3mf':'_Lamp.3mf'):'_STLs.zip');
  stage('Finalizing download',99);postMessage({file,name:named(name)})
 }catch(e){postMessage({error:e.message||String(e)})}
}
