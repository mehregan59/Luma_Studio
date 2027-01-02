import {layout,feet,plinths,families,rnd,styles} from './spec.mjs';
import {resolution} from './relief.mjs';
export function quality(p){
 const res=resolution(p),n=res.m*res.n;
 const optimum=p.nozzle===.2?(p.colour?.10:.12):.20;
 const base=resolution({...p,pitch:optimum});
 const full=n*(p.shape===1?Math.PI/4:1)*2;
 const ratio=n/(base.m*base.n);
 const mem=Math.ceil((n*(p.colour?115:80)+48e6)/1e6);
 const heavy=n>3500000||ratio>2||p.pitch===.06;
 return {n,heavy,mem,ratio,optimum,mb:full*50/1e6,level:n>13000000?'Very large export':heavy?'Slow slicing likely':'Standard export'}
}
export const label=p=>p.shape===4?'Fan · folding, frameless':[families[p.shape],(p.shape===2||p.shape===3?plinths:feet)[p.stand],styles[p.style]].join(' · ');
export function csv(p){
 return '\ufeff'+[['Group','Quantity','Part','Specification'],...bill(p)].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'
}

export const safety='Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.';
export const product=tower=>tower?'5 V USB wrap tape · inline dimmer':'5 V USB side-bending strip · inline dimmer';
export function bill(p){
 const d=layout(p);
 if(d.tea)return [['Printed',1,'Lithophane',d.globe?'Closed globe · opening down':p.colour?'CMY + white, '+(d.tube?'upright':'flat'):d.tube?'Upright sleeve':p.vertical?'Upright':'Flat'],['Printed',1,d.tube?'LED tea-light base':'LED tea-light stand',(p.frame?'Open M3 frame seat':'Frameless · '+(d.tube?'ring seat':'9 mm slot'))],...(p.frame?[[ 'Printed',1,'Open M3 frame','Open back; no cable cover'],['Printed',1,d.tube?'M3 retaining ring':'M3 retaining frame','Remove to change the picture'],['Hardware',d.tube?3:4,'M3 screws','Choose length to suit the retaining part and insert; test before assembly'],['Hardware',d.tube?3:4,'M3 heat-set inserts','4 mm bore, 5.6 mm deep; check actual insert fit']]:[]),['Lighting',d.tea.count,'Flameless LED tea light','Ø'+p.teaD+' mm body · measure before printing · never an open flame']];
 return [['Printed',1,'USB cable cover','7.2 × 6.5 mm bottom exit'],['Printed',1,d.tube?'Light tower':'Light well',d.route.name],['Printed',1,d.tube?'Opal sleeve':'Opal plate','Translucent white'],...(d.globe?[]:p.shape===2&&p.lunaTop?[['Printed',1,'Photo top ring',styles[p.style]],['Printed',1,'Top photo','White · relief up']]:[['Printed',1,d.tube?'Top cap':'Snap bezel',styles[p.style]]]),['Printed',1,'Lithophane',d.globe?'Closed globe · opening down':p.colour?'CMY + white, '+(d.tube?'upright':'flat'):d.tube?'Upright sleeve':p.vertical?'Upright':'Flat'],['Printed',!d.tube&&p.stand===1?2:1,'Stand pieces',(d.tube?plinths:feet)[p.stand]],
 ...(p.fastener?[[ 'Hardware',5,'M3 × 10 mm round head screws','Check head in 6.5 mm recess'],['Hardware',5,'M3 heat-set inserts','4 mm printed bore, 5.6 mm deep. Check insert spec.']]:[['Printed feature',d.latches.length,'Rear snap tabs','Integral to cover, with side release windows']]),
 ...(!p.kit?[[ 'Mounting',d.route.clips.length,globalThis.Wind.mountNames[p.mounts],p.mounts?p.clipStep+' mm target spacing, '+p.clipLift+' mm headroom, '+p.grip+' mm grip per edge':'Use the strip adhesive on a clean plate']]:[]),
 ...(d.route.joins?.length?[
  ['Lighting',d.route.runs.length,'Numbered cuts',globalThis.Wind.details(d.route)],
  ['Hardware',d.route.joins.length,'Two-wire links',p.wireD+' mm insulated diameter per wire'],
  ...(p.join?[['Hardware',d.route.joins.length*2,'Compatible connector ends',[p.plugW,p.plugL,p.plugH].join(' × ')+' mm, verify fit']]:[])]:[]),
 ...(!p.kit&&!d.tube&&(p.mounts===2||d.route.joins?.length&&p.wireHold===2)?[['Printed',(p.mounts===2?d.route.clips.length:0)+(p.wireHold===2?d.route.joins.length:0),'Lock caps','Print flat side down']]:[]),
 ...(p.kit?[[ 'Lighting',1,d.route.name,'Verify actual dimensions · https://www.amazon.de/dp/B0FKBWM7K1']]:[['Lighting',1,product(d.tube),globalThis.Wind.label(d.route)+' · '+d.tape+' × '+d.thick+' mm · verify '+p.cut+' mm cut pitch.'],...globalThis.Wind.supplies(d.tube).map(([url,title,note])=>['Reference','',title,note+' '+url])]),
 ['Lighting',1,'5 V USB supply','Match the rating of your light.']];
}
