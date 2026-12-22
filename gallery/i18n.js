// Show the studio in English, French or German. English stays the source text:
// gallery/lang.js holds one "English|French|German" line per phrase, {} marking a changing part.
(()=>{
  const codes=['en','fr','de'],names=['English','Français','Deutsch'];
  const exact=new Map(),patterns=[];
  for(const line of globalThis.LUMA_LANG.trim().split('\n')){
    const [en,fr,de]=line.split('|');
    if(en.includes('{}'))patterns.push([new RegExp('^'+en.split('{}').map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$'),[fr,de]]);
    else exact.set(en,[fr,de]);
  }
  let lang='en';
  try{lang=localStorage.getItem('lumaLang')||navigator.language.slice(0,2)}catch{}
  if(!codes.includes(lang))lang='en';
  function t(text){
    const key=text.replace(/\s+/g,' ').trim(),n=codes.indexOf(lang)-1;
    if(n<0||!key)return text;
    let out=exact.get(key)?.[n];
    if(out===undefined)for(const [re,to] of patterns){
      const m=re.exec(key);
      if(m){let i=1;out=to[n].replace(/\{\}/g,()=>t(m[i++]));break}
    }
    // Composed lines such as "Name · detail" are translated part by part.
    if(out===undefined){
      const parts=key.split(/( · | – )/);
      if(parts.length>1)out=parts.map((p,i)=>i%2?p:t(p)).join('');
    }
    return out===undefined?text:text.replace(text.trim(),()=>out);
  }
  const done=new WeakMap(),attributes=['title','aria-label','placeholder','alt'],roots=new Set();
  function apply(owner,key,read,write){
    let store=done.get(owner);if(!store)done.set(owner,store={});
    const now=read(),seen=store[key],source=seen&&seen.shown===now?seen.source:now,shown=t(source);
    store[key]={source,shown};if(shown!==now)write(shown);
  }
  function walk(node){
    if((node.nodeType===3?node.parentElement:node)?.closest?.('#quoteText,#language'))return;
    if(node.nodeType===3){apply(node,'text',()=>node.data,v=>node.data=v);return}
    if(node.nodeType===1){
      if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.tagName))return;
      for(const a of attributes)if(node.hasAttribute(a))apply(node,a,()=>node.getAttribute(a),v=>node.setAttribute(a,v));
      if(node.shadowRoot)watch(node.shadowRoot);
    }
    for(const child of node.childNodes)walk(child);
  }
  function watch(root){
    if(!roots.has(root)){
      roots.add(root);
      new MutationObserver(changes=>{for(const c of changes){
        if(c.type==='childList')c.addedNodes.forEach(walk);else walk(c.target);
      }}).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
    }
    walk(root);
  }
  // The order email is written in the customer's language with an English copy below.
  const mail=body=>lang==='en'?body:body.split('\n').map(line=>t(line)).join('\n')+'\n\n--- English ---\n\n'+body;
  globalThis.I18n={t,mail,get lang(){return lang}};
  const select=document.createElement('select');select.id='language';select.setAttribute('aria-label','Language');
  select.style.cssText='font:inherit;padding:6px;border-radius:8px;border:1px solid #cbd8d2;background:#fff';
  codes.forEach((c,i)=>select.add(new Option(names[i],c)));select.value=lang;
  select.onchange=()=>{lang=select.value;try{localStorage.setItem('lumaLang',lang)}catch{}document.documentElement.lang=lang;for(const r of roots)walk(r)};
  (document.querySelector('header')||document.body).append(select);
  document.documentElement.lang=lang;watch(document.body);
  // The DIY builder mounts its shadow tree later.
  new MutationObserver(()=>{for(const e of document.querySelectorAll('*'))if(e.shadowRoot&&!roots.has(e.shadowRoot))watch(e.shadowRoot)}).observe(document.body,{subtree:true,childList:true,attributes:true});
})();
