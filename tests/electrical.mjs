import assert from 'node:assert/strict';
import {defaults,layout} from '../app/spec.mjs';
import {power,bill,quality,pinList,csv} from '../app/electrical.mjs';
import {manual,pcbSvg,steps} from '../app/manual.mjs';
import {guide} from '../app/print.mjs';
import board from '../app/board.json' with {type:'json'};

const base=layout(defaults);
assert.equal(base.total,800);
assert.equal(base.segments.length,8);
assert.equal(base.lift,3);
assert.equal(base.pcbWidth,50);
assert.equal(layout({...defaults,mount:1}).lift,0);
assert.equal(layout({...defaults,mount:2}).pcbWidth,51);
assert.deepEqual(board.holes,[[3.18,4.2],[66.57,4.63],[66.56,45.36],[3.51,45.69]]);
assert.equal(board.traces.length,60);
assert.equal(pinList('C2')[0][1],pinList('BT1')[1][1]);
assert.equal(power(defaults).headline,'Load unverified');
assert.equal(power(defaults).hours,0);
const p={...defaults,watts:4,cellLimit:2,converter:.5};
const over=power(p);
assert.equal(over.headline,'Over limit');
assert.equal(over.amps,.64);
assert.equal(over.max,.625);
assert.equal(power({...p,strip:1,voltage:12}).headline,'Voltage mismatch');
const large={...p,w:320,h:300,converter:10,cellLimit:14};
assert.equal(layout(large).batteries.length,4);
for(let quantity=1;quantity<=4;quantity++){
 const d={...large,quantity};
 assert.equal(power(d).hours,power(large).hours);
 assert.equal(bill(d).find(r=>r[0]==='Power')[1],1);
}
assert.equal(quality(defaults).optimum,.12);
assert.equal(quality({...defaults,colour:1}).optimum,.10);
assert.equal(quality({...defaults,nozzle:.4}).optimum,.20);
assert.equal(quality({...defaults,pitch:.06}).heavy,true);
assert.match(pcbSvg(),/Boost1/);
for(let shape=0;shape<3;shape++)for(let mount=0;mount<3;mount++){
 const d={...defaults,shape,mount,band:shape===2?5:2,cut:16.67};
 const plan=layout(d);
 assert.ok(plan.segments.length);
 for(const s of plan.segments)assert.equal(Math.round(s.len*100)%1667,0);
 const doc=manual(d,guide(d),'Test only');
 assert.equal(steps(d).length,10);
 assert.equal(doc.match(/<svg /g).length,2);
 assert.equal(doc.match(/type="checkbox"/g).length,10);
 assert.match(doc,/BT1.2/);
 assert.ok(!/undefined|NaN/.test(doc));
 assert.ok(doc.includes(plan.total+' mm across '+plan.segments.length+' runs'));
 assert.ok(csv(d).includes('"Lighting","'+plan.total+'"'));
 assert.equal(csv(d).includes('M2 × 4 mm'),mount===0);
}
console.log('PASS board snapshot, mount selection, power limits, one-pack runtime, sampling advice and 9 sets of guides and parts lists.');
