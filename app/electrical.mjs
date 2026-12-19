import board from './board.json' with {type:'json'};
import {layout,feet,plinths,families,rnd,styles} from './spec.mjs';
import {resolution} from './relief.mjs';
export const mounts=['70 × 50 · M2 posts','70 × 50 · clips','70 × 51 · legacy clips'];
export const stripNames=['PAUTIX · 5 V COB','Custom strip'];
export const safety='You are responsible for selecting, assembling, testing, charging and operating the PCB and battery system. Check polarity, protection, current limits, insulation and heat before powering up. Lithium batteries can cause burns or fire. Stop using a damaged, hot or swollen cell. Never charge unattended. Extra bays are mechanical space only. Use one compatible protected 1S pack with the reference circuit. Do not join separate packs. Isolate the lamp load during charging unless power-path management is verified.';
export const concerns='BT1 has a JST-PH 2.00 mm footprint. The listed battery has a 1.25 mm plug. Check the installed connectors and polarity. C2 spans BT1 in the board file. The parts list places it at the boost output. Resolve that difference on the physical board before assembly. Check module orientation against the actual pads.';
export const gestures=['1 tap · Power','2 taps · Toggle 30-minute timer','3 taps · Breathing','4 taps · Full brightness','5 taps · Candle','Hold · Dim in steady mode'];
export const controls=[
 ['Ch1','USB-C charger','TP4056 · protected 1S module','The USB-C socket belongs to the module. Check reach and height with the test tray. Use the protected output for the load. Keep the battery return separate from the load return.'],
 ['BT1','Battery','Protected 3.7 V 3000 mAh pack','One 1S pack. Verify the plug, polarity and permitted charge current. The listed plug and footprint have different pitches. A four-pack is a purchase quantity.'],
 ['Boost1','Boost converter','SEAFRONT T64 · 5 V','Confirm Vi, GND and Vo on the actual module. Check continuous output at the lowest permitted cell voltage. The USB charger current rating does not give the boost limit.'],
 ['LED1','LED output','5 V single-channel lighting','Pad 2 is the switched MOSFET drain. Keep it separate from the ground rail. Confirm the segment load before using a full set. Check the strip’s own controller and cut marks.'],
 ['Touch1','Side touch','TTP223 · momentary HIGH','The centre pad carries the touch signal. Route the three leads to the side pocket with the sensing face toward the power symbol. Keep the pad clear of metal.'],
 ['Attiny2','Digispark signals','ATtiny85 · five-pin row','Firmware uses P0 for PWM and P1 for touch. Board pads 1 and 2 go to the gate and sensor. Verify physical pin order with continuity. The printed P0 label alone can mislead.'],
 ['Attiny1','Digispark power','ATtiny85 · three-pin row','Match 5 V and ground to the module. Leave VIN disconnected. Program with the board isolated from lamp power.'],
 ['Mossfet1','LED switch','IRLZ44N · TO-220','Check gate, drain and source against the part drawing. The metal tab must stay clear of unrelated conductors. Verify temperature at the intended load.'],
 ['R1','Gate pull-down','10 kΩ resistor','Connects the gate to ground. Verify the value before soldering.'],
 ['C1','Bypass capacitor','100 nF ceramic','Located across the controller supply. A non-polar ceramic part is specified.'],
 ['C2','Polarized capacitor','100 µF electrolytic · ≥10 V','KiCad connects positive pad 1 to BT1.2 and negative pad 2 to BT1.1. The supplied list specifies the boost output instead. Verify placement and polarity with the original build before soldering.'],
 ['p1','Support pads','p1 and p2','Both single pads are marked unconnected. They are separate from the P1 signal on the Digispark.']
];
export const netNames={'/3V':'Charger output / boost input','/Touch':'Touch signal','/LED_GND':'Switched LED return','Net-(Attiny1-Pin_1)':'5 V rail','Net-(Attiny1-Pin_2)':'Load ground','Net-(Attiny2-Pin_1)':'MOSFET gate','Net-(BT1-Pin_2)':'BT1.2 / C2 +','Net-(BT1-Pin_1)':'BT1.1 / C2 −'};
export const pinList=ref=>board.pads.filter(p=>(p.ref===ref||ref==='p1'&&p.ref==='p2')&&p.id).map(p=>[p.ref+'.'+p.id,netNames[p.net]||'Unused']);
export function power(p,d=layout(p)){
 const metres=d.total/1000, v=p.strip?p.voltage:5, load=metres*p.watts;
 const watts=load+p.loss, amps=watts/v, peak=watts/(3.7*p.eff/100);
 const known=load>0, hours=known?3.7*p.capacity/1000*p.eff/100/watts:0;
 const alerts=[];
 if(d.cutError)alerts.push(d.cutError);
 if(v!==5)alerts.push('Voltage mismatch. This board supplies 5 V. Use a matching strip or redesign the supply.');
 if(!p.strip&&metres>2)alerts.push('One 2 m reel is too short. Check the load before adding strip.');
 if(p.quantity>1)alerts.push('Only one pack is included in calculations. Extra trays do not authorize battery interconnection.');
 if(!known)alerts.push('Enter measured strip watts per metre at full brightness for an estimate.');
 if(!p.converter||!p.cellLimit)alerts.push('Supply limits are incomplete. Check continuous boost and battery ratings.');
 if(p.loss===0)alerts.push('Controller consumption omitted. Runtime is optimistic.');
 const overload=known&&((p.converter>0&&amps>p.converter)||(p.cellLimit>0&&peak>p.cellLimit));
 if(overload)alerts.unshift('Estimated draw exceeds a supplied limit. Reduce the load. Do not energize this configuration.');
 const max=p.converter&&p.cellLimit&&p.watts&&v===5?Math.max(0,(Math.min(p.converter*5,p.cellLimit*3.7*p.eff/100)-p.loss)/p.watts):null;
 const suggest=known&&p.ceiling>0?Math.ceil(watts*p.ceiling/(3.7*p.eff/100)*1000):null;
 return {metres,known,v,load,watts,amps,peak,hours,max,suggest,alerts,overload,headline:v!==5?'Voltage mismatch':overload?'Over limit':!known||!p.converter||!p.cellLimit?'Load unverified':'Nominal estimate only'}
}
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
export const label=p=>[families[p.shape],(p.shape===2?plinths:feet)[p.stand],styles[p.style]].join(' · ');
export function bill(p){
 const d=layout(p);
 return [['Printed',1,d.tube?'Base housing':'Rear housing',mounts[p.mount]],['Printed',1,d.tube?'Light tower':'Light well',d.pairs+' hook pairs'],['Printed',1,d.tube?'Opal sleeve':'Opal plate','Translucent white'],['Printed',1,d.tube?'Snap cap':'Snap bezel',styles[p.style]],['Printed',1,'Lithophane',p.colour?'CMY + white, flat':d.tube?'Upright sleeve':p.vertical?'Upright':'Flat'],['Printed',!d.tube&&p.stand===1?2:1,'Stand pieces',(d.tube?plinths:feet)[p.stand]],
 ['Hardware',5,'M3 × 12 mm round head screws','Check head in 6.5 mm recess'],['Hardware',5,'M3 heat-set inserts','4 mm printed bore, 5.6 mm deep. Check insert spec.'],['Hardware',p.quantity,'Flexible straps','Up to 10 mm wide × 0.7 mm thick'],
 ...(p.mount===0?[['Hardware',4,'M2 × 4 mm screws','Tap the printed 1.65 mm pilots. Verify length on test tray.']]:[]),
 ['PCB',1,'Controller PCB',p.mount===2?'Legacy tray only. Supplied KiCad board is 50 mm wide.':'70 × 50 × 1.6 mm, two layers'],['Controller',1,'Digispark ATtiny85','USB-pad module with 5 + 3 pins'],['Controller',1,'TTP223','14.62 × 10.9 × 1.4 mm pocket reference. Check assembled module.'],['Controller',1,'TP4056 with protection','USB-C 5 V, nominal 1 A. Confirm cell charge limits.'],['Controller',1,'SEAFRONT T64','5 V output, confirm continuous current'],['Controller',1,'IRLZ44N','TO-220'],['Controller',1,'R1','10 kΩ'],['Controller',1,'C1','100 nF ceramic'],['Controller',1,'C2','100 µF ≥10 V electrolytic. Verify location.'],
 ['Power',1,'Protected LiPo, 1S 3.7 V',p.capacity+' mAh estimate. Verify dimensions, polarity and connector.'],['Lighting',d.total,'LED strip (mm)',stripNames[p.strip]+' · '+p.tape+' mm wide · '+p.cut+' mm per interval'],['Wiring',2,'Two-pin PCB connectors + mates','LED1 and BT1 · PH 2.00 mm footprints. Verify harness.'],['Wiring',1,'Three-pin PCB connector + mate','Touch1 · PH 2.00 mm footprint'],['Wiring','As needed','Module headers, insulated wire, solder and insulation','Match actual pads, currents and JST mating parts. Check lead diameter.'],['Supplies','As needed','Strip adhesive, filament and supports','Check diffuser transmission and thermal limits.']]
}
export function csv(p){
 return '\ufeff'+[['Group','Quantity','Part','Specification'],...bill(p)].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'
}
export function estimateRows(p){
 const r=power(p),rows=[['Total strip',r.metres.toFixed(3)+' m'],['Single pack',rnd(p.capacity*.0037)+' Wh nominal']];
 if(r.known)rows.push(['Strip load',r.load.toFixed(2)+' W'],['Output incl. extras',r.amps.toFixed(3)+' A at '+r.v+' V'],['Battery draw',r.peak.toFixed(3)+' A at 3.7 V'],['Runtime at full power',r.hours.toFixed(2)+' h nominal']);
 if(r.max!==null)rows.push(['Length at nominal limits',r.max.toFixed(2)+' m']);
 if(r.suggest)rows.push(['Target capacity',r.suggest+' mAh nominal']);
 return rows
}
export const caveat='Full brightness at nominal 3.7 V. Battery current increases as voltage falls. Verify low-voltage operation, wiring, strip losses, temperature and actual converter limits. The length estimate has no safety margin. It is not a rated maximum.';
export const mounting=p=>p.mount===0?'Fit the board to the four 5 mm diameter posts. They raise the PCB by 3 mm for solder clearance. Tap the 1.65 mm pilots for M2 while the electronics are out. Check screw length on the coupon. Use four M2 × 4 mm screws, tighten gently and check for clearance under all heads.':'Seat the USB edge under the two ledges and press the opposite edge past the clips. This version seats flush. If solder joints protrude, do not force the board. Use the raised mount with the matching board.';
export function review(p){
 return ['ELECTRONICS    /    '+power(p).headline,safety,'',mounts[p.mount]+(p.mount===2?' · Right wall':' · Left wall')+' · USB centre '+p.port+' mm from lower PCB end',stripNames[p.strip]+' · '+(p.strip?p.voltage:5)+' V · '+(p.watts||'unknown')+' W/m · '+p.eff+'% assumed efficiency · '+p.loss+' W extras','Continuous limits entered in A · boost '+(p.converter||'unknown')+' / cell '+(p.cellLimit||'unknown'),...estimateRows(p).map(r=>r.join('   ')),...power(p).alerts,caveat,'',concerns,'','Controls',...gestures,'','PARTS',...bill(p).map(([,n,t,k])=>n+' × '+t+' — '+k)].join('\n')
}
