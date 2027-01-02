import {orderOriginals,originalsZip} from './originals.mjs';
import bundled from '../docs/settings.json' with {type:'json'};
import {readSettings,estimate,priceParts,euros,describe,summary,draftLink,designFile} from './quotes.mjs';

const $=id=>document.getElementById(id);
const local=new URL(document.baseURI).protocol==='file:';
// The version of the privacy policy and order terms shown to the customer; the service records it.
const POLICY_VERSION='2026-12-28',MAX_PROJECT=25*1024*1024;
const legalBase=local?'https://mehregan59.github.io/Luma_Studio/':'../';
async function liveSettings(){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
  try{
    const path=new URL(document.baseURI).pathname;
    const resource=/\/Luma_Studio[^/]*\.html$/i.test(path)?'./docs/settings.json':/\/studio\/(index\.html)?$/.test(path)?'../settings.json':'./settings.json';
    const result=await fetch(resource,{cache:'no-store',credentials:'same-origin',mode:'same-origin',redirect:'error',
      referrerPolicy:'no-referrer',signal:controller.signal});
    if(!result.ok)throw Error('Settings unavailable');
    const settings=readSettings(await result.json());
    // The local development copy uses its own order service; the GitHub site and
    // standalone offline file keep their original configuration.
    if(settings&&path.startsWith('/development/studio/')&&settings.orderEndpoint)
      settings.orderEndpoint=new URL('/api/public/order-requests',location.origin).href;
    return settings;
  }catch{return null}
  finally{clearTimeout(timer)}
}

// Schematic lamp silhouettes, drawn without reading the uploaded photo or the 3D canvas.
const shapes=[
  '<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>',
  '<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>',
  '<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>',
  '<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>',
  '<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'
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
  const priceOf=({p,d,problem,spec,size})=>spec?priceParts(config,spec):estimate(config,p,d,problem,size);
  function paint({p,d,housing,design=describe(p,d,housing),print},price){
    $('backPrint').hidden=!print&&!$('printFiles');
    const plain=summary(design,price,$('offer').value),body=globalThis.I18n?globalThis.I18n.mail(plain):plain;
    $('quoteText').textContent=body;
    $('lampIcon').hidden=!p;
    if(p)$('lampIcon').innerHTML=icon(p.shape);
    $('lampIcon').style.color=design.colours[0];
    $('orderTitle').textContent=design.title;
    $('orderPicture').textContent=design.picture+(design.stand?' · '+design.stand+' stand':'');
    $('orderFinish').textContent=design.finish;
    $('inkChips').replaceChildren(...design.colours.map(c=>{
      const chip=document.createElement('i');chip.style.backgroundColor=c;chip.title=c;return chip
    }));
    $('breakdown').hidden=!!price.reason;
    $('byRequest').hidden=!price.reason;
    $('quoteWhy').textContent=price.reason;
    $('byRequest').querySelector('h3').textContent=price.blocked||'Individual quote';
    for(const node of dialog.querySelectorAll('#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms'))node.hidden=!!price.blocked;
    if(!price.reason){
      const rows=price.items.map(({label,value,note})=>{
        const row=document.createElement('div'),text=document.createElement('div'),amount=document.createElement('b');
        row.className='costRow';text.textContent=label;
        if(note){const sub=document.createElement('small');sub.textContent=note;text.append(sub)}
        amount.textContent=value===null?'On request':euros(value);
        row.append(text,amount);return row
      });
      $('breakdown').replaceChildren(...rows,$('grandTotal').parentElement);
      $('estimateTitle').textContent=price.incomplete?'Known subtotal':'Rough estimate';
      $('grandTotal').textContent=euros(price.total);
    }
    $('quoteTime').hidden=!config.leadTime;
    $('quoteTime').textContent=config.leadTime;
    const link=$('makeContact'),shop=config.mode==='shop';
    // The online form needs the website; the offline file keeps the email draft.
    const online=!local&&!shop&&!!config.orderEndpoint&&!price.blocked;
    $('orderForm').hidden=!online||sent;$('orderDone').hidden=!online||!sent;
    dialog.querySelector('.attachments').hidden=online||!!price.blocked;
    link.classList.toggle('quiet',online);
    if(!dialog.open)preparePhotos(online,shop||price.blocked);
    const href=shop?config.shopUrl:draftLink(config,design,body);
    link.hidden=!href;
    // Sending is possible only after the customer accepted the privacy policy and the order terms.
    const needs=!shop&&!price.blocked&&(online||!!href),ok=!needs||agreed();
    const box=$('consentBox');box.hidden=!needs;
    if(needs){const before=online?$('orderSend'):link;if(box.nextElementSibling!==before)before.before(box)}
    $('consentHint').hidden=ok;
    $('orderSend').disabled=sending||!ok||mailOnly;
    link.setAttribute('aria-disabled',String(!ok));
    if(href&&ok)link.href=href;else link.removeAttribute('href');
    if(shop)link.target='_blank';else link.removeAttribute('target');
    $('attachmentTitle').textContent=shop||!href?'Two files for your custom lamp':'Attach the settings and original photos';
    link.textContent=shop?'Visit external shop ↗':online?'Or use an email draft ↗':'Request a quote by email ↗';
    $('howTo').textContent=shop?
      'The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.':
      online?'The email draft opens in your mail program. Add your files yourself.':
      href?'Opens an email draft to '+config.contactEmail+'. Add your files yourself. Nothing is attached or sent automatically.':
      'Email requests are paused. Keep a copy of the details for later. Your photo stays on this device.';
  }
  // Online order request: the design travels with the form; the photo only when the customer ticks the box.
  let sent=false,sending=false,projectFile=null;
  const agreed=()=>$('agreePrivacy').checked&&$('agreeTerms').checked;
  for(const a of dialog.querySelectorAll('[data-legal]'))a.href=legalBase+a.dataset.legal;
  function showProject(){
    $('orderProjectMark').textContent=projectFile?'✓':'+';
    $('orderProjectNote').hidden=!!projectFile;$('orderProjectName').hidden=!projectFile;
    $('orderProjectName').textContent=projectFile?projectFile.name+' · '+(projectFile.size/1048576).toFixed(1)+' MB':'';
    $('orderProjectAdd').hidden=!!projectFile;$('orderProjectRemove').hidden=!projectFile;
  }
  $('orderProject').addEventListener('change',e=>{
    const file=e.target.files[0];e.target.value='';
    if(!file)return;
    const status=$('orderStatus');
    if(!/\.3mf$/i.test(file.name)){status.textContent='Please choose a .3mf project file.';return}
    if(file.size>MAX_PROJECT){status.textContent='This file is larger than 25 MB. Please send it by email instead.';return}
    status.textContent='';projectFile=file;showProject();$('orderProjectRemove').focus();
  });
  $('orderProjectRemove').addEventListener('click',()=>{projectFile=null;showProject();$('orderProject').focus()});
  const MAX_PHOTO=8*1024*1024;
  let photos=[],selected=[],mailOnly=false,onlineForm=false;
  function choices(){
    selected=photos.filter((_,i)=>$('photoList').children[i].querySelector('input').checked);
    mailOnly=selected.length>1||selected.some(p=>p.size>MAX_PHOTO);
    $('photoZip').disabled=!selected.length;
    $('photoInstructions').textContent=!onlineForm||mailOnly?
      'Download the ZIP and attach it to the email draft. The online form accepts one photo up to 8 MB.':
      selected.length?'The selected original will be sent with your request, including any embedded metadata.':
      'No photos selected. Choose one to send online or several for an email ZIP.';
    $('orderPhotoRow').textContent=mailOnly?'Use the email draft below for the selected files. Add any 3MF separately.':
      selected.length?'✓ '+selected[0].name:'';
    $('orderPhotoRow').hidden=!selected.length;
    $('orderSend').disabled=mailOnly||sending||!agreed();
  }
  function preparePhotos(online,hidden){
    onlineForm=online;
    photos=hidden?[]:orderOriginals(globalThis.LumaDraft?.originals?.()||[]);
    $('originals').hidden=!photos.length;
    if(online)$('orderPhotoRow').before($('originals'));else $('orderForm').before($('originals'));
    $('photoList').replaceChildren(...photos.map((p,i)=>{
      const label=document.createElement('label'),box=document.createElement('input');
      box.type='checkbox';box.id=i?'orderPhoto'+(i+1):'orderPhoto';box.onchange=choices;box.disabled=!p.size;
      const title=document.createElement('span');title.textContent=p.role;
      label.append(box,title,' '+(i+1)+' · '+p.label+' · '+(p.size?(p.size/1048576).toFixed(2)+' MB':'Unavailable'));
      return label
    }));
    choices()
  }
  $('photoZip').onclick=async()=>{
    const s=state(),button=$('photoZip');button.disabled=true;
    try{
      const data=await originalsZip(s.spec?s.json():designFile(s.p),photos,selected);
      download('Luma_Originals.zip',data);
      $('photoInstructions').textContent='Attach Luma_Originals.zip to your email. Only selected photos are included.';
    }catch{$('photoInstructions').textContent='Could not pack originals. Attach your files manually.'}
    finally{button.disabled=!selected.length}
  };
  async function sendRequest(e){
    e.preventDefault();
    if(sending||mailOnly||!config?.orderEndpoint||!agreed())return;
    const status=$('orderStatus'),name=$('orderName').value.trim(),email=$('orderEmail').value.trim();
    if(!name){status.textContent='Please enter your name.';$('orderName').focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)){status.textContent='Please enter a valid email address.';$('orderEmail').focus();return}
    const s=state(),price=priceOf(s),design=s.design||describe(s.p,s.d,s.housing);
    const body=new FormData();
    body.set('name',name);body.set('email',email);body.set('message',$('orderMessage').value.trim());
    body.set('offer',$('offer').value.trim());body.set('language',globalThis.I18n?.lang||'en');
    body.set('designTitle',design.title);body.set('summary',summary(design,price,$('offer').value));
    if(price.blocked)return;
    body.set('estimateTotal',price.reason||price.incomplete?'':(price.total/100).toFixed(2));
    body.set('design',s.spec?s.json():designFile(s.p));body.set('sourceUrl',location.origin+location.pathname);
    body.set('trap',$('orderTrap').value);
    body.set('privacy','yes');body.set('terms','yes');body.set('policyVersion',POLICY_VERSION);
    if(selected.length)body.set('photo',selected[0].blob(),selected[0].name);
    if(projectFile)body.set('project',projectFile,projectFile.name);
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),projectFile?180000:45000),button=$('orderSend');
    sending=true;button.disabled=true;button.setAttribute('aria-busy','true');status.textContent='';
    try{
      const result=await fetch(config.orderEndpoint,{method:'POST',body,mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      const answer=await result.json().catch(()=>null);
      if(!result.ok||!answer?.ok||typeof answer.reference!=='string')throw Error('failed');
      sent=true;$('orderRef').textContent=answer.reference;
      $('orderForm').hidden=true;$('orderDone').hidden=false;$('orderDone').focus();
    }catch{
      status.textContent='We could not send the request. Please try again, or use the email draft below.';
    }finally{
      clearTimeout(timer);sending=false;button.disabled=mailOnly||!agreed();button.removeAttribute('aria-busy');
    }
  }
  $('orderForm').addEventListener('submit',sendRequest);
  for(const id of ['agreePrivacy','agreeTerms'])$(id).addEventListener('change',()=>refresh());
  function refresh(){
    if($('maker'))$('maker').hidden=!config||folded;
    if($('miniMaker'))$('miniMaker').hidden=!config||!folded;
    if($('priceButton'))$('priceButton').hidden=!config;
    if($('printChoice'))$('printChoice').hidden=!config;
    if(!config)return;
    const s=state(),price=priceOf(s);
    const value=price.blocked?price.blocked:price.reason?'Quote':(price.incomplete?'From ':'')+euros(price.total);
    for(const node of document.querySelectorAll('[data-price]'))if(node.textContent!==value)node.textContent=value;
    // The visible text (Estimate and the amount) is the button's name.
    $('priceButton')?.removeAttribute('aria-label');
    for(const node of document.querySelectorAll('[data-action-text]'))node.textContent=price.blocked?'See size limit':price.reason?'Individual quote':'View estimate';
    for(const b of document.querySelectorAll('[data-estimate],#freeFiles'))b.disabled=s.busy;
    if(dialog.open)paint(s,price);
  }
  function open(){
    if(!config||state().busy)return;
    if(sending)return;
    projectFile=null;sent=false;for(const id of ['agreePrivacy','agreeTerms'])$(id).checked=false;$('orderStatus').textContent='';showProject();
    const s=state();paint(s,priceOf(s));
    $('fileStatus').textContent='';$('requestDetails').open=false;$('quoteStatus').textContent='';
    dialog.showModal();dialog.scrollTop=0;
  }
  function files(){
    if(dialog.open)dialog.close();
    if(state().print)state().print();else $('printFiles').click();
  }
  if($('foldMaker'))$('foldMaker').onclick=()=>{folded=true;refresh();$('miniMaker').focus()};
  if($('freeFiles'))$('freeFiles').onclick=files;
  $('backPrint').onclick=files;
  $('offer').oninput=refresh;
  $('backEdit').onclick=$('exitQuote').onclick=()=>dialog.close();
  document.addEventListener('click',e=>{if(e.target.closest('[data-estimate]'))open()});
  $('exportSettings').onclick=()=>{
    const {p,d,housing,spec,json}=state();
    const name=spec?'Luma_Design.json':'Luma_'+describe(p,d,housing).title.split(' ')[0]+'_'+d.w+'x'+d.h+'_Settings.json';
    download(name,new Blob([spec?json():designFile(p)],{type:'application/json'}));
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
