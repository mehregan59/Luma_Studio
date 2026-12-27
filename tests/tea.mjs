import M from '../app/node_modules/manifold-3d/manifold.js';
import assert from 'node:assert/strict';
import {construct} from '../app/geometry.mjs';
import {defaults,layout} from '../app/spec.mjs';
import {bill} from '../app/electrical.mjs';
import {steps,manual} from '../app/manual.mjs';
import {guide} from '../app/print.mjs';
const mod=await M();mod.setup();
let n=0;
for(const shape of [0,1,2])for(const teaCount of [0,1,4])for(const size of [80,150,350]){
 const p={...defaults,kit:2,shape,teaCount,w:size,h:size,d:size,diam:size,tall:size};
 const d=layout(p),q=construct(mod,p);
 assert.deepEqual(q.issues,[],shape+'/'+size+' '+q.issues.join());
 assert.equal(q.parts.length,1);assert.equal(q.parts[0].zone,'foot');
 assert.ok(d.tea.count>=1&&d.tea.count<=4&&d.tea.count<=d.tea.max);
 if(size===80)assert.equal(d.tea.count,1);
 assert.equal(steps(p).length,10);assert.equal(bill(p).length,3);
 assert.match(guide(p),/Flameless/);assert.match(manual(p,guide(p),[]),/Flameless/);
 n++
}
assert.equal(layout({...defaults,kit:1}).tea,null);
console.log('PASS '+n+' frameless LED tea-light stands in Simple DIY');
