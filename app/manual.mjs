import {layout,families,teaWarning} from './spec.mjs';
import {bill,product,safety} from './electrical.mjs';
export function steps(p){
 const d=layout(p);
 if(d.tea)return [['Measure the light',4,'Measure the body diameter of your flameless LED tea light and enter it under Lighting.'],
 ['Print the picture',8,'Keep the edges clean. Inspect your sliced picture and check bed size before printing.'],
 ['Print the stand',9,d.tube?'Print the base flat with the ring seat facing up.':'Print the stand flat with the slot facing up.'],
 ['Check the slot',9,p.frame?'The open frame should slide into the matching stand without force.':d.tube?'The sleeve should slide into the ring seat without force.':'The picture should slide into the 9 mm slot without force and stand upright.'],
 ['Place the lights',4,d.route.name+'. Seat each light in its 4 mm recess.'],
 ['Fit the picture',0,p.frame?'Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.':d.tube?'Lower the sleeve into the ring seat with the relief outside.':'Lower the picture into the slot with the relief facing the display side.'],
 ['Check stability',0,'Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets.'],
 ['Flameless only',4,teaWarning],
 ['Check the glow',0,'Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room.'],
 ['Check the assembled lamp',0,'Recheck stability whenever you change the lights or the picture.']];
 return [['Measure the light',4,p.kit?'Verify the Ø60 × 8 mm puck and lead.':'Confirm the strip, marked interval, cut permission and bend radius.'],
 ['Test the fit',5,'Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples.'],
 ['Print the parts',8,'Keep mating faces clean. Inspect your sliced picture and check bed size before printing.'],
 !p.fastener?['Try the rear latches',2,'Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking.']:['Fit five inserts',2,'Check the insert sample first. Install from the rear of the lighting part.'],
 ['Prepare the light',4,globalThis.Wind.label(d.route)+(p.kit?'':d.route.joins?.length?' · '+globalThis.Wind.details(d.route):' · Unplug the reel. Trim at one approved mark, keeping the USB end.')],
 ['Mount the light',4,p.kit?'Seat the puck with the cable at the bottom. Check adhesive and fit.':d.tube?'Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.':globalThis.Wind.fitting(p,d.route)],
 ['Route the lead',3,'Lay the cord in the open lower notch. Align the stand groove and leave slack.'],
 ['Close the cover',5,!p.fastener?'Align the cable opening. Press the edges in sequence and verify all '+d.latches.length+' tabs click into their windows. To open, press the tabs inwards one at a time.':'Use five M3 × 10 screws. Check engagement. Keep the plug and any inline control outside.'],
 ['Fit the picture',6,d.globe?'Seat the opal sleeve. Lower the globe over it into the outer groove.':p.shape===2&&p.lunaTop?'Fit both sleeves. Seat the ring, then lower the top photo in relief up.':d.tube?'Fit both sleeves and seat the top cap.':'Seat the diffuser, align the image and snap on the rim.'],
 ['Check the assembled lamp',0,'Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat.']]
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function manual(p,guide,checks){
 const d=layout(p),route=d.route,span=Math.max(34,route.outer||0,route.tower?0:d.B,route.tower?0:d.A)+10;
 return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma · ${families[p.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio · ${families[p.shape]}</h1>${d.tea?'<p>'+teaWarning+'</p><aside>'+route.name+' · Ø'+p.teaD+' mm · '+(d.tube?'lights inside the ring':p.teaGap+' mm behind the picture')+'</aside><!--':''}<a href="${p.kit?'https://www.amazon.de/dp/B0FKBWM7K1':globalThis.Wind.supplies(d.tube)[0][0]}">${p.kit?route.name:product(d.tube)} ↗</a><p>${safety}</p>
 <aside>${globalThis.Wind.label(route)} · 8.5 mm rear cover · bottom cable groove</aside>
 <h2>${p.kit?'Puck and cable':d.tube?'Tower wrap':'Strip path'}</h2>
 ${route.runs?.length?'<svg width="340" viewBox="'+[-span,-span,2*span,2*span].join(' ')+'">'+globalThis.Wind.diagram(route,d.tape)+'<path d="M0 '+(-route.lead.at(-1)[1])+'V'+d.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-span} ${-span} ${2*span} ${2*span}">${p.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(d.tube?2.4:d.tape)+'" fill="none" points="'+route.points.map(([x,y,z])=>x.toFixed(2)+','+(d.tube?(span*.8-z*1.6*span/route.rise+.11*y):-y).toFixed(2)).join(' ')+'"/>'}${(d.tube?[]:route.clips||[]).map(([x,y,a])=>`<g fill="#295656" transform="translate(${x} ${-y}) rotate(${-a*180/Math.PI})"><rect x="${d.tape/2-p.grip}" y="-1.6" width="${1.73+p.grip}" height="3.2"/><rect x="${-d.tape/2-1.73}" y="-1.6" width="${1.73+p.grip}" height="3.2"/></g>`).join('')}<path d="M0 ${p.kit?30:d.tube?.8*span:route.outer}V${span}" stroke="#148881" stroke-width="3"/></svg>`}
 ${d.tea?'-->':''}<h2>Assembly checklist</h2><ol>${steps(p).map(([name,,t],i)=>`<li><label><input type="checkbox" ${checks[i]?'checked':''}> <b>${esc(name)}</b> · ${esc(t)}</label></li>`).join('')}</ol>
 <h2>Parts</h2><table>${bill(p).map(([,n,t,k])=>`<tr><td>${n?n+" ×":""} ${esc(t)}</td><td>${esc(k)}</td></tr>`).join('')}</table>
 <h2>Print and assembly details</h2><pre>${esc(guide)}</pre></html>`;
}
