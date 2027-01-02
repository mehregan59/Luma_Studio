import assert from 'node:assert/strict';
import {defaults,layout} from '../app/spec.mjs';
import {bill,csv,quality} from '../app/electrical.mjs';
for(const shape of [0,1,2,3])for(const kit of [0,1,2]){
 const p={...defaults,kit,shape},list=bill(p),text=csv(p);
 assert.doesNotMatch(text,/TP4056|PCB|Digispark|battery|touch pad|USB-C/i);
 if(kit===2){
   assert.match(text,/Flameless LED tea light/);
   assert.doesNotMatch(text,/USB supply|strip kit/);
   assert.equal(list.find(x=>x[2]==='Flameless LED tea light')[1],layout(p).tea.count);
 }else{
   assert.match(text,/5 V USB supply/);
   assert.match(text,kit?/USB puck/:/inline dimmer/);
   assert.match(text,/USB cable cover/);
 }
}
for(const join of [0,1]){
 const p={...defaults,routing:4,w:160,h:180,cut:5,join};
 const n=layout(p).route.joins.length;
 assert.ok(n>0);
 const quantity=name=>bill(p).find(x=>x[2]===name)?.[1]??0;
 assert.equal(quantity('Two-wire links'),n);
 assert.equal(quantity('Compatible connector ends'),join?2*n:0)
}
assert.equal(quality({...defaults,pitch:.06}).heavy,true);
console.log('PASS current wired USB, tea light, connector counts and resolution warning');
