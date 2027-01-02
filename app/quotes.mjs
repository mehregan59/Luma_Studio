// Public, non-binding EUR estimates. Never read a photo, address or contact from a project.
import {families,feet,plinths,styles,palette,grains,materials,defaults} from './spec.mjs';
import {looks} from './colour.mjs';

const amount = n => Number.isFinite(n) && n>=0 && n<=100000 &&
  Math.abs(Math.round(n*100)-n*100)<1e-6;
const cents = n => Math.round(n*100);
export const euros = n => (n<0?'−':'')+'€'+(Math.abs(n)/100).toFixed(2);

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
  for(const key of ['puckAtCost','cordAtCost','teaAtCost','wireLinkAtCost','connectorAtCost']){
    config[key]=value[key]??null;
    if(config[key]!==null&&!amount(config[key]))return null;
  }
  for(const key of ['extraPhoto','photoDisc','extraFinish','joinLabour']){
    config[key]=value[key]===undefined?0:value[key];
    if(config[key]!==null&&!amount(config[key]))return null;
  }
  const {framePercent=30,standPercent=15}=value;
  if(!amount(framePercent)||!amount(standPercent)||framePercent+standPercent>100)return null;
  Object.assign(config,{framePercent,standPercent});
  const {discountPercent=0,minimumPrice=0,roundTo90=false,maxOrderMm=230}=value;
  if(!amount(maxOrderMm)||!maxOrderMm)return null;
  if(!amount(discountPercent)||discountPercent>100||!amount(minimumPrice)||typeof roundTo90!=='boolean')return null;
  Object.assign(config,{discountPercent,minimumPrice,roundTo90,maxOrderMm});
  if(typeof leadTime==='string')config.leadTime=leadTime.trim().slice(0,100);
  if(mode==='quote'){
    if(contactEmail!==''&&!emailOK(contactEmail))return null;
    config.contactEmail=contactEmail;
    // Optional online form: an https address, or a local one for tests. Anything else switches the form off.
    config.orderEndpoint='';
    if(typeof value.orderEndpoint==='string'&&value.orderEndpoint){
      try{
        const url=new URL(value.orderEndpoint);
        if((url.protocol==='https:'||url.protocol==='http:'&&url.hostname==='localhost')&&!url.username&&!url.password)config.orderEndpoint=url.href;
      }catch{}
    }
  }else{
    try{
      const url=new URL(shopUrl);
      if(url.protocol!=='https:'||url.username||url.password)return null;
      config.shopUrl=url.href;
    }catch{return null}
  }
  return config;
}

// Prices are stored as cents for the whole calculation. Preserve the full
// tier price when all components are included, even on odd-cent tiers.
export function priceParts(config,spec){
  const {w,h,stand,frame,shade,colour,power,holder,teaCount,total,problem}=spec;
  // Orders must fit the workshop printer. This never limits DIY downloads.
  const limit=config.maxOrderMm??230;
  if(spec.size===null)return {reason:'Checking the size of your design…',blocked:'Checking size',total:null,items:[]};
  if(spec.size&&Math.max(...spec.size)>limit+.05)return {total:null,items:[],blocked:'Too big to order',
    reason:'We print orders up to '+limit/10+' cm in any direction. This design is '+spec.size.map(v=>+(v/10).toFixed(1)).join(' × ')+' cm (width × height × depth). Make it smaller to order it. Your own DIY files have no size limit.'};
  const tier=config.tiers.find(t=>Math.max(w,h)<=t.upToMm);
  if(problem||!tier)return {reason:problem||'This size needs an individual quote.',total:null,items:[]};
  const items=[];
  function item(label,value,note=''){items.push({label,value,note})}
  const base=cents(tier.printAndAssembly);
  const standFee=Math.round(base*config.standPercent/100);
  const frameFee=shade?0:Math.round(base*config.framePercent/100);
  item(shade?'Shade & assembly':'Lithophane & assembly',base-standFee-frameFee,'Up to '+tier.upToMm+' mm');
  if(frame&&!shade)item('Printed frame',frameFee,frame);
  if(stand)item(stand+' stand',standFee);
  if(colour)item('Full-colour lithophane',cents(tier.colourExtra));
  const extra=(label,rate,n)=>{
    if(n>0&&config[rate]!==undefined&&config[rate]!==0)item(n+' × '+label,config[rate]===null?null:n*cents(config[rate]));
  };
  extra('Additional photo setup','extraPhoto',(spec.photoCount??1)-1);
  extra('Luna photo disc','photoDisc',spec.disc?1:0);
  extra('Additional finish colour','extraFinish',(spec.finishes??1)-1);
  if(power===0)extra('LED join assembly','joinLabour',spec.route?.joins?.length);
  const printing=items.reduce((sum,i)=>sum+(i.value??0),0);
  const hardware=(label,unit,count=1,note='')=>item(label,unit===null?null:count*cents(unit),note);
  if(power===0){
    const qty=Math.max(1,Math.ceil(total/2000));
    hardware(qty+' × USB strip kit',config.stripAtCost,qty,'2 m per kit with dimmer · '+Math.round(total)+' mm used');
    const n=spec.route?.joins?.length||0;
    if(n){
      hardware(n+' × two-wire link',config.wireLinkAtCost??null,n,'Cut & Join');
      if(spec.route.join)hardware(2*n+' × connector end',config.connectorAtCost??null,n*2,'Check compatibility')
    }
  }else if(power===1)hardware('USB LED puck',config.puckAtCost,1,'Ø60 × 8 mm');
  else if(power===2)hardware('E'+holder+' cord set',config.cordAtCost,1,'Bulb and installation excluded');
  else if(power===4)hardware(teaCount+' × LED tea light'+(teaCount===1?'':'s'),config.teaAtCost,teaCount,
    config.teaAtCost===null?'':euros(cents(config.teaAtCost))+' each · flameless');
  else if(power===3)item('Daylight',0,'No light kit needed');
  else throw Error('Unknown light option');
  const incomplete=items.some(i=>i.value===null);
  // The discount covers printing and assembly only. Light hardware is charged at cost.
  const discount=Math.round(printing*(config.discountPercent??0)/100);
  if(discount)item('Discount',-discount,config.discountPercent+'% off printing and assembly');
  const sum=()=>items.reduce((v,i)=>v+(i.value??0),0);
  if(!incomplete){
    const short=cents(config.minimumPrice??0)-sum();
    if(short>0)item('Minimum price adjustment',short);
    // Round up to the next price ending in .90.
    const up=config.roundTo90?(90-sum()%100+100)%100:0;
    if(up)item('Rounding',up);
  }
  return {printing,items,incomplete,total:sum(),reason:''};
}

export function estimate(config,p,d,fitIssue=false,size){
  const photoCount=p.photoEdits?.length||0;
  // Folding fan: blades, pin, cap and clip, no light kit; the stand is optional.
  if(d.fan)return priceParts(config,{size,photoCount,w:d.w,h:d.h,power:3,colour:0,stand:d.fan.stand?'Fan':'',frame:'Pin, cap and clip',problem:''});
  const inks=palette(p);
  const finishes=new Set([...(d.tea&&!p.frame?[]:inks.slice(0,p.style===1?p.pin:p.style===2?p.tide:1)),inks[p.matchBase?0:p.standInk]]).size;
  return priceParts(config,{
    photoCount,finishes,disc:p.shape===2&&!!p.lunaTop&&!d.tea,
    size,w:d.w,h:d.h,power:d.tea?4:p.kit?1:0,teaCount:d.tea?.count,total:d.total,route:d.route,colour:p.colour,
    stand:d.tea?'LED tea-light':(d.tube?plinths:feet)[p.stand],frame:d.tea?(p.frame?'Open M3 frame':''):'Diffuser and '+(p.fastener?'M3 hardware':'snap-in back'),
    problem:d.cutError||(fitIssue?'The fit or LED layout needs a check before pricing.':'')
  });
}

export function describe(p,d,bodySize){
  if(d.fan){
    const f=d.fan,title='Fan · '+Math.round(f.W)+' × '+Math.round(f.H)+' mm',stand=f.stand?'Fan stand':'';
    return {title,stand,colours:[palette(p)[0]],finish:'Frameless',picture:'Monochrome',lines:['Picture – '+title+', Monochrome',f.n+' separate blades, radius '+f.R+' mm, opening '+Math.round(f.A*180/Math.PI)+'°, '+['rounded','flat','lotus','pointed'][f.tip]+' blade tips.','No frame – pivot pin, snap-on cap and snap-on clip','Stand – '+(stand||'No stand'),'Relief – '+p.lo+'–'+p.hi+' mm, '+p.pitch+' mm sampling, '+p.nozzle+' mm nozzle']};
  }
  const size=d.tube?'Ø '+d.w+' × '+(+d.h.toFixed(1)):d.circle?'Ø '+d.w:d.w+' × '+d.h;
  const title=families[p.shape]+' · '+size+' mm';
  const picture=p.colour?'Full colour · '+looks[p.look]:'Monochrome';
  const stand=d.tea?'LED tea-light':(d.tube?plinths:feet)[p.stand];
  const colours=d.tea?[...new Set([...(p.frame?[palette(p)[0]]:[]),palette(p)[p.matchBase?0:p.standInk]])]:palette(p).slice(0,p.style===1?p.pin:p.style===2?p.tide:1);
  const finish=[styles[p.style]];
  if(p.style>=3){
    finish.push(grains[p.style-3][p.grain]);
    if(p.smoothBack)finish.push('Smooth rear face');
    if(p.shape===2&&p.smoothCap)finish.push('Smooth cap face');
    if(!p.monoView)finish.push(materials[p.style-3][[p.wood,p.metal,p.marble][p.style-3]][0]);
  }
  const lines=[
    'Picture – '+title+', '+picture,
    'Housing without stand – '+bodySize+' mm',
    'Finish – '+finish.join(' · ')+' ('+colours.join(', ')+')',
    'Stand – '+stand+(!p.matchBase?' · '+palette(p)[p.standInk]:'')+(p.stand>=8&&p.stand<=10?' · spread '+p.baseWidth+'%'+(d.tube?'':' · depth '+p.baseDepth+' mm')+(p.stand>=9?' · rise '+p.baseRise+' mm · lean '+p.lean+'% · stem '+p.stem+' mm'+(p.stand===9?' · spread of branches '+p.branch+'%':''):''):''),
    'Back – '+(p.fastener?'M3 screws':'Snap-in'),
    ...(!p.kit?[globalThis.Wind.label(d.route),globalThis.Wind.details(d.route),p.mounts?globalThis.Wind.mountNames[p.mounts]+' – '+d.route.clips.length+' mounts, '+p.clipStep+' mm spacing, '+p.clipLift+' mm clearance, '+p.grip+' mm grip':'Strip – adhesive only']:[]),
    p.kit?'USB puck Ø60 × 8 mm':'5 V USB '+(d.tube?'wrap':'side-bending')+' strip with inline dimmer, '+d.tape+' × '+d.thick+' mm, '+p.cut+' mm cut interval, '+d.total+' mm total',
    'Relief – '+p.lo+'–'+p.hi+' mm, '+p.pitch+' mm sampling, '+p.nozzle+' mm nozzle'
  ];
  if(d.tea)lines.splice(1,lines.length-2,p.frame?'Open M3 frame in an LED tea-light stand':'Frameless picture in an LED tea-light stand','Stand colour – '+palette(p)[p.matchBase?0:p.standInk],d.route.name+', Ø'+p.teaD+' mm, '+(d.tube?'lights inside the ring':p.teaGap+' mm behind the picture'));
  if(d.globe)lines.push('Frameless globe · seat Ø '+(2*d.R).toFixed(1)+' mm');
  if(p.shape===2&&!d.tea)lines.push(p.lunaTop?'Top – white photo disc':'Top – solid cap');
  return {title,stand,colours,finish:d.tea?(p.frame?'Open M3 frame':'Frameless'):finish.join(' · '),picture,lines};
}
export function summary(design,price,offer=''){
  const cost=price.reason?['Individual quote requested. '+price.reason]:[
    ...price.items.map(i=>i.label+' – '+(i.value===null?'Price on request':euros(i.value))+(i.note?' ('+i.note+')':'')),
    (price.incomplete?'Known subtotal – ':'Rough estimate – ')+euros(price.total)+' excluding shipping'
  ];
  return ['Hello,','Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?','',
    ...design.lines,'',...cost,'',
    ...(Number(offer)>0?['My suggested price – '+euros(cents(Number(offer)))+' excluding shipping','']:[]),'Please confirm which files you received (design JSON and any original photos).'].join('\n');
}
export function draftLink(config,design,body){
  if(!config?.contactEmail||config.mode!=='quote'||!emailOK(config.contactEmail))return '';
  return 'mailto:'+config.contactEmail+'?subject='+encodeURIComponent('Luma quote request – '+design.title)+
    '&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'));
}

export function designFile(p){
  // Only copy public parameters supported by this version of the designer.
  const settings=Object.fromEntries(Object.keys(defaults).map(key=>[key,p[key]]));
  if(p.photoEdits?.length)settings.photoEdits=p.photoEdits.map(e=>Object.fromEntries(
    ['zoom','dx','dy','brightness','contrast','gamma','invert','rotation','mirror','auto'].filter(k=>typeof e[k]==='boolean'||Number.isFinite(e[k])).map(k=>[k,e[k]])));
  return JSON.stringify({luma:1,version:14,purpose:'quote',settings},null,2);
}
