// Light and dark appearance. The system setting applies until the visitor chooses one here.
(()=>{
 const key='lumaTheme',root=document.documentElement,system=matchMedia('(prefers-color-scheme:dark)');
 let saved=null;try{saved=localStorage.getItem(key)}catch{}
 if(saved!=='dark'&&saved!=='light')saved=null;
 const current=()=>saved||(system.matches?'dark':'light');
 const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
 const moon='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>';
 function paint(){
  const dark=current()==='dark';root.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#101816':'#153d39');
  const b=document.getElementById('themeToggle');
  if(b){
   const label=dark?'Light mode':'Dark mode';
   b.setAttribute('aria-label',label);b.title=label;b.setAttribute('aria-pressed',String(dark));
   b.innerHTML='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(dark?sun:moon)+'</svg>';
  }
  dispatchEvent(new CustomEvent('lumatheme',{detail:{dark}}));
 }
 function choose(theme){saved=theme;try{localStorage.setItem(key,theme)}catch{}paint()}
 paint();
 system.addEventListener('change',()=>{if(!saved)paint()});
 document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('themeToggle')?.addEventListener('click',()=>choose(current()==='dark'?'light':'dark'));paint()
 });
 globalThis.LumaTheme={current,choose};
})();
