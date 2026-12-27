// Keeps the design in progress on this device and offers it again on the next visit.
// Settings go to localStorage; an uploaded photo goes to IndexedDB. Nothing is sent anywhere.
(()=>{
 const KEY='lumaDraft',banner=$('resume');
 let timer=0,lastPhoto=null,offering=false,untouchedDIY=null;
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
   const photo=diy.photo();
   if(photo!==lastPhoto){lastPhoto=photo;if(photo)fetch(photo).then(r=>r.blob()).then(b=>store('put',b,'diy'));else store('delete','diy')}
   return {v:1,kind:'diy',title:['Halo','Orbit','Luna'][p.shape]+' · Simple DIY',photo:!!photo,json:lumaTools.designFile(p)}
  }
  return {v:1,kind:'gallery',title:gallery[s.i][0]+' · '+s.w+' × '+s.h+' mm',photo:s.picture===7,json:galleryJSON()}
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
 addEventListener('pagehide',()=>{if(timer){clearTimeout(timer);save()}});
 function forget(){try{localStorage.removeItem(KEY)}catch{}store('delete','gallery');store('delete','diy')}
 function close(){offering=false;banner.hidden=true}
 async function resume(){
  const d=read();close();if(!d)return;
  const files=[new File([d.json],'Luma_draft.json',{type:'application/json'})];
  if(d.photo){const blob=await store('get',d.kind);if(blob)files.push(new File([blob],'photo',{type:blob.type}))}
  if(d.kind==='diy')lastPhoto=null;
  $('project').onchange({target:{files,value:''}})
 }
 $('resumeYes').onclick=resume;
 $('resumeNo').onclick=()=>{close();forget()};
 globalThis.LumaDraft={photo:f=>{store('put',f,'gallery')},read,forget};
 const draft=read();
 if(draft){offering=true;$('resumeTitle').textContent=draft.title;banner.hidden=false}
})();
