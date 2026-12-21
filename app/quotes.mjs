// Public, non-binding EUR estimates. Never read a photo, address or contact from a project.
import {families,feet,plinths,styles,palette,grains,materials,defaults} from './spec.mjs';
import {looks} from './colour.mjs';

const amount = n => Number.isFinite(n) && n>=0 && n<=100000 &&
  Math.abs(Math.round(n*100)-n*100)<1e-6;
const cents = n => Math.round(n*100);
export const euros = n => '€'+(n/100).toFixed(2);

function emailOK(s){
  if(typeof s!=='string'||s.length>254||s.includes('..')||/[\s\x00-\x1f]/.test(s))return false;
  const [user,host,...extra]=s.split('@');
  return !extra.length && /^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(user) && !user.endsWith('.') &&
    !!host && host.includes('.') && host.split('.').every(t=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(t))
}
// Fail closed for live destinations. Old embedded settings must not override a pause.
export function readSettings(value){
  if(!value||value.mode==='off'||!['quote','shop'].includes(value.mode))return null;
  const {mode,tiers,stripAtCost,contactEmail='',leadTime='',shopUrl=''}=value;
  if((stripAtCost!==null&&!amount(stripAtCost))||!Array.isArray(tiers)||!tiers.length ||
    !tiers.every((t,i)=>t&&Number.isInteger(t.upToMm)&&t.upToMm>(i?tiers[i-1].upToMm:79)&&
      t.upToMm<=350&&amount(t.printAndAssembly)&&amount(t.colourExtra)))return null;
  const config={mode,tiers,stripAtCost,contactEmail:'',shopUrl:'',leadTime:''};
  if(typeof leadTime==='string')config.leadTime=leadTime.trim().slice(0,100);
  if(mode==='quote'){
    if(contactEmail!==''&&!emailOK(contactEmail))return null;
    config.contactEmail=contactEmail;
  }else{
    try{
      const url=new URL(shopUrl);
      if(url.protocol!=='https:'||url.username||url.password)return null;
      config.shopUrl=url.href;
    }catch{return null}
  }
  return config;
}

export function estimate(config,p,d,fitIssue=false){
  const longest=Math.max(d.w,d.h),tier=config.tiers.find(t=>longest<=t.upToMm);
  let reason='';
  if(fitIssue||d.cutError)reason='The fit or LED layout needs a check before pricing.';
  else if(p.shape!==0)reason=families[p.shape]+' uses a custom housing and lighting layout.';
  else if(!tier)reason='This picture exceeds the standard size range.';
  else if((p.shape===2?p.tape!==defaults.tape||p.ledH!==defaults.ledH:p.flatW!==defaults.flatW||p.flatH!==defaults.flatH)||p.cut!==defaults.cut)
    reason='The selected hardware differs from the standard kit.';
  if(reason)return {reason,total:null};
  const printing=cents(tier.printAndAssembly)+(p.colour?cents(tier.colourExtra):0);
  const strip=p.kit||config.stripAtCost===null?null:cents(config.stripAtCost);
  return {printing,strip,total:printing+(strip??0),reason:''};
}

export function describe(p,d,bodySize){
  const size=d.tube?'Ø '+d.w+' × '+d.h:d.circle?'Ø '+d.w:d.w+' × '+d.h;
  const title=families[p.shape]+' · '+size+' mm';
  const picture=p.colour?'Full colour · '+looks[p.look]:'Monochrome';
  const stand=(d.tube?plinths:feet)[p.stand];
  const colours=palette(p).slice(0,p.style===1?p.pin:p.style===2?p.tide:1);
  const finish=[styles[p.style]];
  if(p.style>=3){
    finish.push(grains[p.style-3][p.grain]);
    if(p.smoothBack)finish.push('Smooth rear face');
    if(!p.monoView)finish.push(materials[p.style-3][[p.wood,p.metal,p.marble][p.style-3]][0]);
  }
  const lines=[
    'Picture – '+title+', '+picture,
    'Housing without stand – '+bodySize+' mm',
    'Finish – '+finish.join(' · ')+' ('+colours.join(', ')+')',
    'Stand – '+stand+(p.stand>=8?' · spread '+p.baseWidth+'%'+(d.tube?'':' · depth '+p.baseDepth+' mm')+(p.stand>=9?' · rise '+p.baseRise+' mm · lean '+p.lean+'% · stem '+p.stem+' mm'+(p.stand===9?' · spread of branches '+p.branch+'%':''):''):''),
    'Back – '+(p.fastener?'M3 screws':'Snap-in'),
    ...(!p.kit?[p.mounts?'Strip clips – '+d.route.clips.length+' pairs, '+p.clipStep+' mm spacing, '+p.clipLift+' mm clearance, '+p.grip+' mm grip':'Strip – adhesive only']:[]),
    p.kit?'USB puck Ø60 × 8 mm':'5 V USB '+(d.tube?'wrap':'side-bending')+' strip with inline dimmer, '+d.tape+' × '+d.thick+' mm, '+p.cut+' mm cut interval, '+d.total+' mm total',
    'Relief – '+p.lo+'–'+p.hi+' mm, '+p.pitch+' mm sampling, '+p.nozzle+' mm nozzle'
  ];
  return {title,stand,colours,finish:finish.join(' · '),picture,lines};
}
export function summary(design,price){
  const cost=price.reason?['Individual quote requested. '+price.reason]:[
    'Printing and assembly (including stand) – '+euros(price.printing),
    price.strip===null?'USB lighting quoted separately':'USB lighting – '+euros(price.strip),
    (price.strip===null?'Print subtotal – ':'Estimated total – ')+euros(price.total)+' excluding shipping'
  ];
  return ['Hello,','Could you confirm the price, delivery cost and lead time for this Luma lamp?','',
    ...design.lines,'',...cost,'','For my custom lamp, please confirm you received both files (design JSON and original photo).'].join('\n');
}
export function draftLink(config,design,body){
  if(!config?.contactEmail||config.mode!=='quote'||!emailOK(config.contactEmail))return '';
  return 'mailto:'+config.contactEmail+'?subject='+encodeURIComponent('Luma quote request – '+design.title)+
    '&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'));
}

export function designFile(p){
  // Only copy public parameters supported by this version of the designer.
  const settings=Object.fromEntries(Object.keys(defaults).map(key=>[key,p[key]]));
  return JSON.stringify({luma:1,version:13,purpose:'quote',settings},null,2);
}
