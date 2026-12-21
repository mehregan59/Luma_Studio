// Load the larger print engine only on first use. Both workspaces retain their edits.
function simpleSource(){
 const payload=document.getElementById('diy-source');
 if(!payload)return '';
 return new TextDecoder().decode(Uint8Array.from(atob(payload.textContent.trim()),c=>c.charCodeAt(0)))
}
(()=>{
 const pane=document.createElement('iframe');
 pane.id='simpleWorkspace';
 pane.title='Simple DIY · Printable frames and lithophanes';
 pane.hidden=true;
 document.body.append(pane);
 const shell=document.querySelectorAll('body > header,body > main,body > footer');
 let first=true,origin;
 function setSimple(show){
   shell.forEach(el=>{el.inert=show});
   document.documentElement.classList.toggle('simple',show);
   pane.hidden=!show;
   if(show){
    if(first){
     const payload=document.getElementById('diy-source');
     if(payload){
      pane.srcdoc=simpleSource()
     }else pane.src='../app/Luma_Studio.html';
     first=false
    }
    pane.focus();
   }else{
    origin?.focus({preventScroll:true});
    requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))
   }
 }
 document.addEventListener('click',event=>{
  const target=event.target.closest('[data-diy]');
  if(target){origin=target;setSimple(true)}
 });
 window.addEventListener('message',e=>{
   if(e.source===pane.contentWindow&&e.data==='luma-gallery')setSimple(false)
 })
 if(location.hash==='#simple-diy')setSimple(true);
})();
