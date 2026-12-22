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
  // The most specific pattern wins, so "{} edge" cannot swallow a longer phrase that ends the same way.
  patterns.sort((a,b)=>b[0].source.length-a[0].source.length);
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
    if(out===undefined){
      const sentences=key.split(/(?<=[.!?…])(?<!approx\.) +/);
      if(sentences.length>1)out=sentences.map(t).join(' ');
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
  // Downloadable guides: translate sentence by sentence and keep the layout.
  const doc=text=>text.split('\n').map(line=>line.split(/( {3,}| \| | · | – |(?<=[.!?])(?<!approx\.) +)/).map((part,i)=>i%2?part:t(part)).join('')).join('\n');
  const table=text=>text.replace(/"((?:[^"]|"")*)"/g,(all,cell)=>'"'+doc(cell.replaceAll('""','"')).replaceAll('"','""')+'"');
  function page(html){
    const parsed=new DOMParser().parseFromString(html,'text/html'),walker=parsed.createTreeWalker(parsed.body,NodeFilter.SHOW_TEXT);
    for(let node;(node=walker.nextNode());){const [,dot='',rest]=/^(\s*·\s*)?([\s\S]*)$/.exec(node.data);node.data=dot+doc(rest)}
    parsed.documentElement.lang=lang;parsed.title=t(parsed.title);
    return '<!doctype html>'+parsed.documentElement.outerHTML;
  }
  // The order email is written in the customer's language with an English copy below.
  const mail=body=>lang==='en'?body:body.split('\n').map(line=>t(line)).join('\n')+'\n\n--- English ---\n\n'+body;
  globalThis.I18n={t,mail,doc,table,page,get lang(){return lang},set lang(v){lang=v}};
  if(!globalThis.document)return;
  const select=document.createElement('select');select.id='language';select.setAttribute('aria-label','Language');
  select.style.cssText='font:inherit;padding:6px;border-radius:8px;border:1px solid #cbd8d2;background:#fff';
  codes.forEach((c,i)=>select.add(new Option(names[i],c)));select.value=lang;
  select.onchange=()=>{lang=select.value;try{localStorage.setItem('lumaLang',lang)}catch{}document.documentElement.lang=lang;for(const r of roots)walk(r)};
  (document.querySelector('header')||document.body).append(select);
  // Longer French and German labels need a second header row on phones.
  const narrow=document.createElement('style');
  narrow.textContent='@media(max-width:700px){header{flex-wrap:wrap;height:auto!important;min-height:64px;row-gap:6px;padding-block:8px}header nav{flex-wrap:wrap;justify-content:flex-end;margin-left:auto}#language{margin-left:auto}}';
  document.head.append(narrow);
  document.documentElement.lang=lang;watch(document.body);
  // The DIY builder mounts its shadow tree later.
  new MutationObserver(()=>{for(const e of document.querySelectorAll('*'))if(e.shadowRoot&&!roots.has(e.shadowRoot))watch(e.shadowRoot)}).observe(document.body,{subtree:true,childList:true,attributes:true});
})();
