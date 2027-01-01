// Keeps the design in progress on this device and offers it again on the next visit.
// Settings go to localStorage; an uploaded photo goes to IndexedDB. Nothing is sent anywhere.
(()=>{
 const KEY='lumaDraft',banner=$('resume');
 let timer=0,lastPhoto=null,lastFile=null,offering=false,untouchedDIY=null;
 // Each uploaded picture remembers its file, so the kept photo is always the one on the design being shown.
 const sources=new WeakMap();
 const untouched=galleryJSON();
 const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return d&&d.v===1&&typeof d.json==='string'&&typeof d.title==='string'?d:null}catch{return null}};
 const db=()=>new Promise((ok,no)=>{
  const r=indexedDB.open('luma',1);r.onupgradeneeded=()=>r.result.createObjectStore('draft');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
 });
 async function store(method,...args){
  try{
   const d=await db();
   return await new Promise((ok,no)=>{const q=d.transaction('draft',method==='get'?'readonly':'readwrite').objectStore('draft')[method](...args);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})
  }catch{return undefined}
 }
 const simple=()=>document.documentElement.classList.contains('simple');
 function snapshot(){
  if(simple()){
   const diy=globalThis.lumaDIY?.();if(!diy)return null;
   const {p,busy}=diy.state();if(busy)return null;
   const photo=diy.photo(),saved=diy.saved();
   if(saved!==lastPhoto){lastPhoto=saved;if(photo)store('put',new Blob([saved],{type:'application/json'}),'diy');else store('delete','diy')}
   return {v:1,kind:'diy',title:['Halo','Orbit','Luna','Globe','Fan'][p.shape]+' · Simple DIY',photo:!!photo,json:lumaTools.designFile(p)}
  }
  const file=s.picture===7&&personal?sources.get(personal)||null:null,set=galleryPhotos();
  const signature=set.map(q=>q.src).join();if(file&&(file!==lastFile||signature!==lastPhoto)){lastFile=file;lastPhoto=signature;store('put',set.length>1?set.map(q=>q.file):file,'gallery')}
  return {v:1,kind:'gallery',title:gallery[s.i][0]+' · '+s.w+' × '+s.h+' mm',photo:!!file,json:galleryJSON()}
 }
 function save(){
  if(offering)return;
  try{
   const d=snapshot();if(!d)return;
   // An unchanged starting design is not worth offering again.
   if(d.json===(d.kind==='diy'?untouchedDIY:untouched)&&!d.photo)localStorage.removeItem(KEY);
   else localStorage.setItem(KEY,JSON.stringify({...d,at:Date.now()}))
  }catch{}
 }
 const touch=e=>{
  if(banner.contains(e.target))return;
  // Listeners run before the app reacts, so the first Simple DIY event still sees its starting design.
  if(untouchedDIY===null&&simple()){const diy=globalThis.lumaDIY?.();if(diy)untouchedDIY=lumaTools.designFile(diy.state().p)}
  clearTimeout(timer);timer=setTimeout(save,900)
 };
 for(const type of ['click','input','pointerup','keyup'])document.addEventListener(type,touch,true);
 const flush=()=>{clearTimeout(timer);save()};
 addEventListener('pagehide',flush);addEventListener('beforeunload',flush);
 function forget(){lastFile=null;try{localStorage.removeItem(KEY)}catch{}store('delete','gallery');store('delete','diy')}
 function close(){offering=false;banner.hidden=true}
 async function resume(){
  const d=read();close();if(!d)return;
  const files=[new File([d.json],'Luma_draft.json',{type:'application/json'})];
  if(d.photo){const blob=await store('get',d.kind);if(Array.isArray(blob))files.push(...blob);else if(blob?.type==='application/json')files[0]=new File([blob],'Luma_draft.json',{type:'application/json'});else if(blob)files.push(new File([blob],'photo',{type:blob.type}))}
  if(d.kind==='diy')lastPhoto=null;
  $('project').onchange({target:{files,value:''}})
 }
 $('resumeYes').onclick=resume;
 $('resumeNo').onclick=()=>{close();forget()};
 // The photo on the design being shown, for an order request the customer chooses to send.
 async function currentPhoto(){
  if(simple()){const url=globalThis.lumaDIY?.()?.photo();return url?await fetch(url).then(r=>r.blob()):null}
  if(s.picture===7&&galleryPhotos().length>1){texture();return await new Promise(ok=>tex.toBlob(ok,'image/png'))}return s.picture===7&&personal?sources.get(personal)||null:null
 }
 globalThis.LumaDraft={snapshot,currentPhoto,photo:(f,img)=>{sources.set(img,f);clearTimeout(timer);timer=setTimeout(save,900)},read,forget};
 const draft=read();
 if(draft){offering=true;$('resumeTitle').textContent=draft.title;banner.hidden=false}
})();
