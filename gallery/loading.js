// Waiting states shared by the gallery: the opening screen, a progress panel for long exports and a note on the stage.
(()=>{
 const el=id=>document.getElementById(id);
 globalThis.LumaBusy={
  // percent is optional; without it the bar shows activity without a figure.
  show(text,percent){
   const bar=el('busyBar'),known=Number.isFinite(percent);
   el('busyText').textContent=text;el('busyPct').textContent=known?Math.round(percent)+'%':'';
   if(known)bar.value=Math.max(0,Math.min(100,percent));else bar.removeAttribute('value');
   el('busy').hidden=false
  },
  hide(){el('busy').hidden=true},
  button(b,on){if(on)b.setAttribute('aria-busy','true');else b.removeAttribute('aria-busy')},
  stage(text){const w=el('stageWait');if(text)w.lastElementChild.textContent=text;w.hidden=!text}
 };
 // The opening screen leaves once every script on the page has run.
 // The brand leads back to the landing page on the website; the offline file has none.
 const ready=()=>{
  document.documentElement.classList.add('ready');
  if(location.protocol==='file:'||!/\/studio\/(index\.html)?$/.test(location.pathname)){el('home')?.removeAttribute('href');el('home')?.removeAttribute('title');return}
  // On the website the studio can be installed and reopened without a connection.
  const link=document.createElement('link');link.rel='manifest';link.href='../manifest.webmanifest';document.head.append(link);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{})
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
