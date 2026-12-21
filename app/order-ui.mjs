import bundled from '../docs/settings.json' with {type:'json'};
import {readSettings,estimate,euros,describe,summary,draftLink,designFile} from './quotes.mjs';

const $=id=>document.getElementById(id);
const local=new URL(document.baseURI).protocol==='file:';
async function liveSettings(){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
  try{
    const resource=/\/Luma_Studio[^/]*\.html$/i.test(new URL(document.baseURI).pathname)?'./docs/settings.json':'./settings.json';
    const result=await fetch(resource,{cache:'no-store',credentials:'same-origin',mode:'same-origin',redirect:'error',
      referrerPolicy:'no-referrer',signal:controller.signal});
    if(!result.ok)throw Error('Settings unavailable');
    return readSettings(await result.json());
  }catch{return null}
  finally{clearTimeout(timer)}
}

// Schematic lamp silhouettes, drawn without reading the uploaded photo or the 3D canvas.
const shapes=[
  '<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>',
  '<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>',
  '<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>'
];
function icon(shape){
  return `<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${shapes[shape]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`;
}

export function orderUI(state,download){
  const dialog=$('quote');
  let config=local?readSettings(bundled):null,folded=false;
  const priceOf=({p,d,problem})=>estimate(config,p,d,problem);
  function paint({p,d,housing},price){
    const design=describe(p,d,housing);
    const body=summary(design,price);
    $('quoteText').textContent=body;
    $('lampIcon').innerHTML=icon(p.shape);
    $('lampIcon').style.color=design.colours[0];
    $('orderTitle').textContent=design.title;
    $('orderPicture').textContent=design.picture+' · '+design.stand+' stand';
    $('orderFinish').textContent=design.finish;
    $('inkChips').replaceChildren(...design.colours.map(c=>{
      const chip=document.createElement('i');chip.style.backgroundColor=c;chip.title=c;return chip
    }));
    $('breakdown').hidden=!!price.reason;
    $('byRequest').hidden=!price.reason;
    $('quoteWhy').textContent=price.reason;
    if(!price.reason){
      $('printingFee').textContent=euros(price.printing);
      $('partsFee').textContent=price.strip===null?'Separate quote':euros(price.strip);
      $('estimateTitle').textContent=price.strip===null?'Print subtotal':'Estimated total';
      $('grandTotal').textContent=euros(price.total);
    }
    $('quoteTime').hidden=!config.leadTime;
    $('quoteTime').textContent=config.leadTime;
    const link=$('makeContact'),shop=config.mode==='shop';
    const href=shop?config.shopUrl:draftLink(config,design,body);
    link.hidden=!href;
    if(href)link.href=href;else link.removeAttribute('href');
    if(shop)link.target='_blank';else link.removeAttribute('target');
    $('attachmentTitle').textContent=shop||!href?'Two files for your custom lamp':'Please attach two files to your email';
    link.textContent=shop?'Visit external shop ↗':'Request a quote by email ↗';
    $('howTo').textContent=shop?
      'The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.':
      href?'Opens an email draft to '+config.contactEmail+'. Add both files yourself. Nothing is attached or sent automatically.':
      'Email requests are paused. Keep a copy of the details for later. Your photo stays on this device.';
  }
  function refresh(){
    $('maker').hidden=!config||folded;$('miniMaker').hidden=!config||!folded;
    if($('printChoice'))$('printChoice').hidden=!config;
    if(!config)return;
    const s=state(),price=priceOf(s);
    for(const node of document.querySelectorAll('[data-price]'))node.textContent=price.reason?'':(price.strip===null?'Print ':'')+euros(price.total);
    for(const node of document.querySelectorAll('[data-action-text]'))node.textContent=price.reason?'Individual quote':'View estimate';
    for(const b of document.querySelectorAll('[data-estimate],#freeFiles'))b.disabled=s.busy;
    if(dialog.open)paint(s,price);
  }
  function open(){
    if(!config||state().busy)return;
    const s=state();paint(s,priceOf(s));
    $('fileStatus').textContent='';$('requestDetails').open=false;$('quoteStatus').textContent='';
    dialog.showModal();dialog.scrollTop=0;
  }
  function files(){
    if(dialog.open)dialog.close();
    $('printFiles').click();
  }
  $('foldMaker').onclick=()=>{folded=true;refresh();$('miniMaker').focus()};
  $('freeFiles').onclick=$('backPrint').onclick=files;
  $('backEdit').onclick=$('exitQuote').onclick=()=>dialog.close();
  document.addEventListener('click',e=>{if(e.target.closest('[data-estimate]'))open()});
  $('exportSettings').onclick=()=>{
    const {p,d,housing}=state();
    const name='Luma_'+describe(p,d,housing).title.split(' ')[0]+'_'+d.w+'x'+d.h+'_Settings.json';
    download(name,new Blob([designFile(p)],{type:'application/json'}));
    $('fileStatus').textContent='Downloaded '+name+'. The photo is separate.';
  };
  $('copyQuote').onclick=async()=>{
    try{
      await navigator.clipboard.writeText($('quoteText').textContent);
      $('quoteStatus').textContent='Request copied.';
    }catch{
      $('requestDetails').open=true;
      const t=$('quoteText'),selection=window.getSelection();
      t.focus();selection.selectAllChildren(t);
      $('quoteStatus').textContent='Text selected. Use Copy on your device or save the text file.';
    }
  };
  $('saveQuote').onclick=()=>{
    download('Luma_quote_request.txt',new Blob([$('quoteText').textContent],{type:'text/plain;charset=utf-8'}));
  };
  if(!local)liveSettings().then(value=>{
    config=value;
    if(!config&&value===null)console.info('Made-to-order estimates are off or unavailable. DIY files remain available.');
    refresh();
  });
  return refresh;
}
