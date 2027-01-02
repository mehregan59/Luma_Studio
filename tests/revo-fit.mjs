import M from '../app/node_modules/manifold-3d/manifold.js';
import {fittings} from '../app/gallery-kit.mjs';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const {start,withLight,mountInput,fitIssue}=runInNewContext(['route','shape','frames'].map(n=>readFileSync(new URL('../gallery/'+n+'.js', import.meta.url),'utf8')).join('\n')+'\n;({start,withLight,mountInput,fitIssue})');
const mod=await M();mod.setup();
let bad=0;
for(const i of [5,2,3,4,6,15,16,17,18,19,20,21,22,23,24,25,8,9,10,11,12,13,14,26,27,28,29,30,31,32]){
 const state=start(i);
 for(const power of (i<8||i>=15&&i<=25?[0,1]:[3,4])){
 const s=withLight(state,power);
 if(fitIssue(s))continue;
 try{
 const parts=fittings(mod,mountInput(s));assert.ok(parts.length>=1);
 for(const q of parts)assert.ok(q.data.byteLength>1000);
 console.log('PASS',i,power,parts.map(p=>p.name).join(' / '))
 }catch(e){console.log('FAIL',i,power,e.message);bad++}
 }
}
assert.equal(bad,0)
import {fanStand,fanSpec,toSTL} from '../app/fan.mjs';
import {defaults} from '../app/spec.mjs';
const m=fanStand(fanSpec(defaults));
for(let i=0;i<m.v.length;i+=3){const y=m.v[i+1];m.v[i+1]=-m.v[i+2];m.v[i+2]=y}
assert.equal(fittings(mod,{fan:true,stand:toSTL(m)})[0].name,'Stand');
console.log('PASS fan base')
