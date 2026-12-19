import board from './board.json' with {type:'json'};
import {bill,controls,pinList,power,gestures,estimateRows,label,safety,concerns,caveat,mounts,mounting} from './electrical.mjs';
import {layout,feet,plinths,rnd} from './spec.mjs';
const areas=[[16,23.2,17,5],[17.63,46,6.6,7.2],[36.4,46,9.3,6],[4.3,36.3,7.8,6.5],[55.9,46,8.5,7.5],[52.9,24.5,4.4,14],[65.6,13.8,8,4],[38.85,13,10.6,20.8],[38.5,28.35,13.3,3.8],[58.57,8.15,8.8,4],[14.55,33.95,8.6,8.6],[15.99,1.76,16,3.1]];
const titles=['Ch1','BT1','Boost1','LED1','Touch1','ATtiny 2','ATtiny 1','IRLZ44N','R1','C1','C2','p2   ·   p1'];
const tags=[[16,22.2],[17.7,48.5],[36.3,45.1],[4.4,31.8],[55.9,48.6],[59,25],[65.4,17.4],[38.85,13],[38.5,28.8],[58.57,5.6],[21,35.6],[16,2.4]];
export function pcbSvg(i=-1,layer=0){
 const ref=controls[i]?.[0];
 const nets=board.pads.filter(q=>q.ref===ref&&q.net&&!q.net.startsWith('unconnected')).map(q=>q.net);
 const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const path=board.traces.map(([[x,y],[a,b],l,n,w])=>{
  const front=l==='F.Cu',on=nets.includes(n);
  return layer&&layer!==(front?1:2)?'':`<path d="M${x} ${y} L${a} ${b}" stroke="${on?'#ffe4a0':front?'#66c9ac':'#699cdc'}" stroke-width="${on?w+.14:w}" opacity="${on?1:.6}"/>`
 }).join('');
 const hit=areas.map(([x,y,w,h],j)=>{
  const attrs=i>=0?`data-part="${j}" role="button" tabindex="0" aria-label="${controls[j][1]}"`:'';
  return `<g ${attrs}><title>${controls[j][0]} · ${controls[j][1]}</title><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx=".65" fill="${i===j?'#ffd087':'#e6fff6'}" fill-opacity="${i===j?.19:.035}" stroke="${i===j?'#ffdc90':'#c3e3da'}" stroke-width="${i===j?.35:.10}"/><text x="${tags[j][0]}" y="${tags[j][1]}" stroke="#123234" stroke-width=".34" paint-order="stroke" fill="${i===j?'#ffde94':'#e8fff6'}">${titles[j]}</text></g>`
 }).join('');
 return `<svg viewBox="-1 -1 72 52" xmlns="http://www.w3.org/2000/svg" aria-label="Controller component side, USB edge at top" style="width:100%;display:block;font:600 1.42px monospace" text-anchor="middle"><defs><pattern id="dots" width="2.54" height="2.54" patternUnits="userSpaceOnUse"><circle cx=".2" cy=".2" r=".074" fill="#6ba299"/></pattern></defs><rect width="70" height="50" rx=".7" fill="#0b3436"/><rect width="70" height="50" fill="url(#dots)"/><g stroke-linecap="round">${path}</g>`+
 board.holes.map(([x,y])=>ring(x,y,1.56,'#668a84')+ring(x,y,1.05,'#eef5ef')).join('')+board.vias.map(([x,y])=>ring(x,y,.32,'#dfba7d')+ring(x,y,.15,'#11242c')).join('')+
 '<path d="M9 5V18H23V5M12 5H20M54 19H68V31H56" fill="none" stroke="#90c2b9" stroke-dasharray=".46 .47" stroke-width=".14"/><g fill="#98c9bc" font-size="1.25"><text x="16" y="12">USB-C</text><text x="16" y="14">TP4056</text><text x="35" y="38">LUMA  /  01</text></g>'+
 board.pads.map(q=>{const [x,y]=q.pos,r=q.width*.5;return(q.id==='1'?`<rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="#ffb562"/>`:ring(x,y,r,'#e6c77e'))+ring(x,y,q.drill*.5,q.id?'#09292b':'#eef5ef')}).join('')+hit+'</svg>'
}
export function info(i){
 const [ref,title,sub,desc]=controls[i];
 return `<div class="overline">${ref} &nbsp; / &nbsp; ${i+1} of ${controls.length}</div><h2>${title}</h2><strong>${sub}</strong><p>${desc}</p>`+pinList(ref).map(([k,v])=>`<div class="result"><span>${k}</span><b>${v}</b></div>`).join('')
}
export function steps(p){
 const d=layout(p);
 return [
 ['Check the print',8,'Print the four fit samples first. Check the USB plug, board, LED keeper, wire guides, snap, insert and release window. Keep all parts at 100% scale. '+(p.colour?'Print the CMY + white picture flat.':d.tube?'Stand the sleeve on its bottom ring.':p.vertical?'Print upright. Remove temporary supports once cool.':'Print with the relief facing up.')],
 ['Identify every pad',10,'Read the PCB guide and compare each module to its footprint. Resolve C2 placement, BT1 plug and module pin order. Keep the battery disconnected throughout soldering.'],
 ['Program and inspect',10,'Program the isolated Digispark before mounting it. Fit the low components first, then connectors, the transistor, capacitors and verified modules. Inspect both sides under magnification.'],
 ['Test the controller',10,'Check continuity, rail isolation and polarity with all sources removed. Have a qualified builder verify the regulated output with current limiting, then check the sensor and a small representative load. Verify temperature at the intended load before enclosing it.'],
 ['Fit the lighting',4,'Install five brass M3 inserts with the electronics removed. Check the cut list against the actual marks. '+(d.tube?'Place tape outward around the tower.':'Place tape on the lighting floor facing the diffuser.')+' Slide unpowered strips under the hooks before pressing the adhesive. Keep solder pads clear.'],
 ['Secure the leads',4,'Feed insulated pairs through the two end clips for each run. '+(d.tube?'Route lower leads through the opening at the tower base.':'Bring the supply down the centre clips to the lower opening.')+' Leave slack and check that no screw or snap can pinch a lead.'],
 ['Mount the controller',3,mounting(p)+' Feed straps through the tray. Check cell clearances and avoid pressure on the pouch. Keep the pack disconnected until electrical checks pass.'],
 ['Seat the side sensor',5,'Slide the TTP223 into its rails from the open tray. The sensing face points toward the power symbol. Check the USB plug reaches the socket with no force against the board. Test touch through the thin wall.'],
 ['Close the housing',6,'After the electrical checks, secure a single compatible protected pack. Inspect wire slack. Fit five M3 × 12 mm screws. '+(d.tube?'Slide in the opal sleeve, then the picture with relief outward. Engage all four cap snaps.':'Capture the opal diffuser under the tabs. Lay the picture in the bezel with the relief facing out and engage the light well evenly.')],
 ['Seat and test',9,'Fit the '+(d.tube?plinths:feet)[p.stand]+(d.tube?' base with its opening at the controls.':p.stand===1?' feet, one on each side.':' stand using its integrated seat.')+' Check balance, surface temperature and button response. Lift the lamp and base separately.']
 ]
}
export function tapeSvg(p){
 const d=layout(p),u=d.tube?d.n*(p.tape+3.45):d.w,v=d.h;
 const runs=d.segments.map((r,j)=>{
  let x=d.tube?(j+.5)*u/d.n:u/2+r.x,y=(v-r.len)/2;
  return `<rect x="${x-p.tape/2}" y="${y}" width="${p.tape}" height="${r.len}" rx="1" fill="#ffd47f"/>${r.clips.map(c=>`<path stroke="#e77846" stroke-width="1.85" d="M${x-p.tape/2-1} ${y+r.len/2+c}h2.25m${p.tape-2.5} 0h2.25"/>`).join('')}<text x="${x}" y="${y-2}" font-size="4" fill="white" text-anchor="middle">${j+1}</text>`
 }).join('');
 return `<svg viewBox="-1 -1 ${u+2} ${v+2}" xmlns="http://www.w3.org/2000/svg" aria-label="LED runs in cut-list order" style="width:100%;max-height:270px"><rect width="${u}" height="${v}" rx="${d.circle?u/2:4}" fill="#133b3c"/>${runs}</svg>`
}
const table=(cols,rows)=>'<table><thead><tr>'+cols.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
export function manual(p,notes,hardwareText,checks=[]){
 const d=layout(p),r=power(p);
 return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Luma • ${label(p)} • Build guide</title>
<style>body{background:#e8efeb;color:#153538;font:15px/1.53 system-ui,sans-serif;margin:0}main{max-width:860px;margin:18px auto;background:#fff;padding:5%;border-radius:16px}article{margin:2em 0;break-before:page}h1{font-size:36px;margin:8px 0;letter-spacing:-1px}h2{font-size:24px;line-height:1.2;margin:26px 0 16px}h3{margin:15px 0 4px}p{margin:4px 0 10px}small{font-weight:bold;letter-spacing:2px;color:#007869}aside{background:#fff3dc;color:#733a0c;padding:18px;border-left:4px solid #ecaf52;border-radius:4px}table{width:100%;border-collapse:collapse;font-size:13px;margin:18px 0}td,th{padding:7px;vertical-align:top;text-align:left;border-bottom:1px solid #d5e0dc}th{background:#e7f2ef}tr,section,svg,aside{break-inside:avoid}h2,h3{break-after:avoid}button{float:right;padding:10px 16px;border:0;border-radius:7px;background:#133b3c;color:white;cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 system-ui}svg{max-height:425px}a{color:#006358}@media print{body{background:white;font-size:10pt}main{margin:0;padding:0}button{display:none}pre,td,th{font-size:9pt}svg{max-height:95mm}*{print-color-adjust:exact}h1{font-size:24pt}}@page{margin:14mm} @media(max-width:550px){table{font-size:11px}td{padding:4px;overflow-wrap:anywhere}h1{font-size:24px}}</style>
<main><button onclick="window.print()">Print / PDF</button><small>LUMA STUDIO 8 &nbsp; / &nbsp; BUILD GUIDE</small><h1>${label(p)}</h1>
<p>${d.round?'Ø ':''}${d.w}${d.circle?'':' × '+d.h} mm · ${p.colour?'CMY + white':'Monochrome'} · ${mounts[p.mount]} · ${p.quantity} battery bay(s)</p>
<h2>Before connecting power</h2><aside>${safety}</aside><p>${concerns}</p>
<h2>${r.headline}</h2>${table(['Lighting and battery','Estimate'],estimateRows(p))}
<p>${r.alerts.join(' ')}</p><p>${caveat}</p>
<article><small>01 &nbsp; / &nbsp; MATERIALS</small><h2>Parts for this configuration</h2>${table(['Group','Qty','Item','Specification'],bill(p))}</article>
<article><small>02 &nbsp; / &nbsp; ASSEMBLY</small><h2>Build checklist</h2>${steps(p).map(([name,,t],j)=>'<section><h3><input type="checkbox" '+(checks[j]?'checked':'')+'> '+(j+1)+' · '+name+'</h3><p>'+t+'</p></section>').join('')}</article>
<article><small>03 &nbsp; / &nbsp; CONTROLLER</small><h2>Component side · USB edge at top</h2>${pcbSvg()}<p>Coral squares show pad 1. Green and blue lines correspond to front and back copper. Both are viewed through the component side. Footprint boxes are illustrative.</p>
${controls.map(([ref,name,sub,t])=>'<section><h3>'+ref+' · '+name+'</h3><p>'+sub+' · '+t+'</p><p>'+pinList(ref).map(r=>r.join(' → ')).join(' &nbsp; / &nbsp; ')+'</p></section>').join('')}</article>
<article><small>04 &nbsp; / &nbsp; LIGHTING</small><h2>${d.total} mm across ${d.segments.length} runs</h2>${tapeSvg(p)}<p>${d.tube?'Unwrapped strip order from the USB side, counterclockwise.':'Front view. Arrange the numbered strips left to right.'} Coral tips mark the retention hooks. Check each cut mark on the physical strip.</p>
${table(['Run',d.tube?'Angle':'Offset from centre','Cut length','Intervals'],d.segments.map((s,i)=>[i+1,d.tube?rnd(s.a)+'°':rnd(s.x)+' mm',s.len+' mm',Math.round(s.len/p.cut)]))}<h2>Touch controls</h2>${gestures.join('<br>')}</article>
<article><small>05 &nbsp; / &nbsp; PRINT AND FIT</small><pre>${notes.split('ELECTRONICS    /')[0]}</pre></article>
<article><small>06 &nbsp; / &nbsp; BENCH GUIDE</small><pre>${hardwareText.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/^#+ /gm,'')}</pre></article></main></html>`
}
