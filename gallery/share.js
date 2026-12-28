// Share a design as a link and keep a short list of designs on this device. Photos are never included.
(()=>{
 const KEY='lumaDesigns',MAX=12,dialog=$('shareDialog'),list=$('myDesigns');
 const b64=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const unb64=text=>Uint8Array.from(atob(text.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const pipe=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
 // "z" marks a compressed design, "p" a plain one for browsers without CompressionStream.
 async function encode(json){
  const bytes=new TextEncoder().encode(json);
  if(globalThis.CompressionStream)return 'z'+b64(await pipe(bytes,new CompressionStream('deflate-raw')));
  return 'p'+b64(bytes)
 }
 async function decode(code){
  const bytes=unb64(code.slice(1));
  if(code[0]==='z')return new TextDecoder().decode(await pipe(bytes,new DecompressionStream('deflate-raw')));
  if(code[0]==='p')return new TextDecoder().decode(bytes);
  throw Error('Unknown link')
 }
 const open=json=>$('project').onchange({target:{files:[new File([json],'Luma_design.json',{type:'application/json'})],value:''}});
 const current=()=>{const d=globalThis.LumaDraft.snapshot();if(!d)notify('Wait for the preview to finish, then try again.');return d};
 const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v.filter(d=>d&&typeof d.name==='string'&&typeof d.json==='string'):[]}catch{return []}};
 const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch{return false}};
 function paint(){
  const designs=read();
  list.replaceChildren(...designs.map((d,i)=>{
   const row=document.createElement('li'),text=document.createElement('div'),name=document.createElement('b'),when=document.createElement('small');
   name.textContent=d.name;when.textContent=new Date(d.at).toLocaleDateString(document.documentElement.lang||'en');text.append(name,when);
   const use=document.createElement('button'),drop=document.createElement('button');
   use.className='custom';use.textContent='Open';
   use.onclick=()=>{dialog.close();open(d.json)};
   drop.className='link';drop.textContent='Delete';
   drop.onclick=()=>{write(read().filter((_,j)=>j!==i));paint()};
   row.append(text,use,drop);return row
  }));
  $('noDesigns').hidden=designs.length>0
 }
 $('shareBtn').onclick=()=>{paint();$('shareStatus').textContent='';dialog.showModal()};
 $('copyLink').onclick=async()=>{
  const d=current();if(!d)return;
  const link=location.origin+location.pathname+'#d='+await encode(d.json);
  $('shareLink').value=link;$('shareLink').hidden=false;
  try{await navigator.clipboard.writeText(link);$('shareStatus').textContent='Link copied. Your photo is not included.'}
  catch{$('shareLink').select();$('shareStatus').textContent='Copy the link above. Your photo is not included.'}
 };
 $('keepDesign').onclick=()=>{
  const d=current();if(!d)return;
  const designs=[{name:d.title,json:d.json,at:Date.now()},...read().filter(x=>x.json!==d.json)].slice(0,MAX);
  $('shareStatus').textContent=write(designs)?'Kept on this device.':'This browser could not keep the design.';paint()
 };
 // A shared link opens its design once, then leaves the address clean.
 async function arrive(){
  if(!location.hash.startsWith('#d='))return;
  try{
   const json=await decode(location.hash.slice(3));JSON.parse(json);
   history.replaceState(null,'',location.pathname+location.search);
   await open(json);notify('Shared design opened. Add your own photo under Picture.')
  }catch{notify('This shared link could not be opened.')}
 }
 arrive();addEventListener('hashchange',arrive);
})();
