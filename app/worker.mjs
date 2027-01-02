import {galleryColourArchive} from './gallery-colour.mjs';
import '../gallery/lang.js';
import '../gallery/i18n.js';
import {fittings} from './gallery-kit.mjs';
import {artArchive,sampleArchive} from './artback.mjs';
import {calibrationFile} from './calibration.mjs';
import {proof} from './proof.mjs';
import {fullPreview} from './inspect.mjs';
import M from 'manifold-3d';
import {construct} from './geometry.mjs';
import {makeRelief,topRelief} from './relief.mjs';
import {scaffold,attach} from './scaffold.mjs';
import {stl,kit,project,projects,colourSet,partsProject} from './print.mjs';
import {unzipSync,zipSync,strToU8} from 'fflate';
import {fanPlates,fanNotes} from './fan.mjs';
import {families,bedInfo,layout,feet,plinths} from './spec.mjs';
const wasm=()=> 'WASMSTRING';
onmessage=async({data:{p,img,kind,photo,photos,checks,waitingForPhoto,lang,slicer}})=>{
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
  if(kind==='reference'){
   const file=calibrationFile(p,photo,()=>{});
   postMessage({file,name:named('Luma_Calibration_'+(photo?'CMYW.3mf':'White.stl'))});return
  }
  if(kind==='galleryProject'){
   stage('Preparing 3MF project',20);
   const file=partsProject(p.parts,p.name,(status,k)=>stage(status,k==null?last:30+68*k));
   postMessage({file,name:named('Luma_'+p.file+'.3mf')});return
  }
  if(kind==='bundle'){
   // Download everything: print files, design file and the original photos, stored as they are.
   stage('Packing everything',40);
   const out={};
   for(const f of p.files)out[f.name]=[new Uint8Array(f.data),{level:0}];
   (p.photos||[]).forEach((src,i)=>{const m=/^data:image\/(png|jpeg|webp);base64,(.*)$/i.exec(src);if(m)out['Photos/Photo_'+(i+1)+'.'+(m[1].toLowerCase()==='jpeg'?'jpg':m[1].toLowerCase())]=[Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0)),{level:0}]});
   out['Read_me.txt']=strToU8(globalThis.I18n.doc(p.readme));
   stage('Finalizing download',90);
   postMessage({file:new Blob([zipSync(out)],{type:'application/zip'}),name:'Luma_'+p.title.replaceAll(' ','_')+'_Everything.zip'});return
  }
  if(kind==='fan'||kind==='fantest'){
   // The folding fan uses the same project writer as every other design: one plate per group of parts.
   const test=kind==='fantest';
   stage('Building fan blades',14);
   const plates=fanPlates(p,img,{test,tell:(status,k)=>stage(status,14+30*k)});
   const base=plates.find(q=>q.name==='Fan stand');
   if(base){
    const engine=await M({locateFile:()=> 'inline.wasm',wasmBinary:Uint8Array.from(atob(wasm()),c=>c.charCodeAt(0))});engine.setup();
    base.data=new Uint8Array(fittings(engine,{stand:base.data,fan:true})[0].data)
   }
   if(asProject){postMessage({file:partsProject(plates,test?'fan fit test':'fan',(status,k)=>stage(status,k==null?last:48+49*k)),name:named(test?'Fan_Fit_Test.3mf':'Fan_Kit.3mf')});return}
   stage('Preparing print files',70);
   const out={};for(const q of plates)out[q.name.replaceAll(',','').replaceAll(' ','_')+'.stl']=[q.data,{level:1}];
   out['Build_notes.txt']=strToU8(globalThis.I18n.doc(fanNotes(p)));
   postMessage({file:new Blob([zipSync(out)],{type:'application/zip'}),name:test?'Fan_Fit_Test_STLs.zip':'Fan_STLs.zip'});return
  }
  if(kind==='save'){
   stage('Serializing settings and photo',28);
   const payload=JSON.stringify({luma:1,version:14,settings:p,photo,photos,checks,...(waitingForPhoto?{purpose:'quote'}:{})});
   stage('Preparing design file',83);
   postMessage({file:new Blob([payload],{type:'application/json'}),name:families[p.shape]+'_Design.json'});return
  }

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
  const mod=await M({locateFile:()=> 'inline.wasm',wasmBinary:Uint8Array.from(atob(wasm()),c=>c.charCodeAt(0))});mod.setup();
  if(kind==='fittings'){postMessage({items:fittings(mod,p)});return}
  if(kind==='galleryColour'){
   stage('Separating gallery colour layers',31);
   const file=await galleryColourArchive(mod,p.s,p.outline,img,tell,p.parts);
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
  if(!one&&!stand&&!fit&&p.shape===2&&p.lunaTop&&p.kit!==2)parts.push(topRelief(p,img.top));
  stage('Preparing print files',48);
  const file=set?await colourSet(parts,p,tell):big?await projects(parts,p,tell):single?new Blob([stl(parts[0],k=>tell('Writing picture STL',k))]):standmf||frame||kind==='3mf'||pic?project(parts,{...p,separations:pic&&p.colour},tell):kit(parts,{...p,standOnly:stand,calibration:fit,lite:kind==='show'},tell);
  const name=families[p.shape]+(stand?'_'+(p.kit===2?'LED_Tea_Light':(p.shape>=2?plinths:feet)[p.stand]):fit?'':frame?'_Frame':p.compact?(p.cluster&&p.colour?'_Fast':'_Compact'):'')+(big?'_Full_Size_3MFs.zip':frame||standmf?'.3mf':stand?'_Stand_STLs.zip':single?'_Lithophane.stl':fit?'_Fit_Test.zip':pic?(set?'_Colour_Set.zip':p.colour?'_CMYW.3mf':'_Mono.3mf'):kind==='3mf'?(p.colour?'_Frame.3mf':'_Lamp.3mf'):'_STLs.zip');
  // With Bambu Studio or OrcaSlicer chosen the fit test is a ready project too, like every other file.
  if(fit&&asProject){postMessage({file:fromZip(new Uint8Array(await file.arrayBuffer()),families[p.shape]+' fit test'),name:named(families[p.shape]+'_Fit_Test.3mf')});return}
  stage('Finalizing download',99);postMessage({file,name:named(name)})
 }catch(e){postMessage({error:e.message||String(e)})}
}
