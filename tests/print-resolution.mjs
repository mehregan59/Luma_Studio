// Source resolution, light independence and both clearance axes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import '../gallery/photo.js';
import {defaults,layout} from '../app/spec.mjs';
const m=runInNewContext(['route','settings','shape','frames'].map(n=>readFileSync(new URL('../gallery/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;({start,dimensions,testSTL})');
for(const brightness of [10,100]){
 const model={...m.start(8),w:80,h:80,brightness,pitch:.06};
 assert.equal(LumaPhoto.exposure(.5,model),.5);
 assert.equal(LumaPhoto.exposure(.5,{...model,tone:.1}),.6);
 assert.ok(m.dimensions(model).cols>=80/.06);
 const q=m.testSTL({...model,pitch:.4},{rgba:new Uint8Array([0,0,0,255,255,255,255,255]),w:2,h:1},true);
 assert.equal(q.t.length,m.dimensions({...model,pitch:.4}).triangles*3);
 assert.ok(q.v.every(Number.isFinite));
}
for(const axis of [1,2])for(const routing of [3,4]){
 function spans(margin,sideMargin){
  const q=layout({...defaults,w:160,h:180,axis,routing,cut:5,margin,sideMargin}).route;
  assert.equal(q.error,'');
  return [0,1].map(i=>Math.max(...q.runs.flatMap(r=>r.points.map(pt=>Math.abs(pt[i])))))
 }
 const [x,y]=spans(4,4);
 assert.ok(spans(4,28)[0]<x);
 assert.ok(spans(28,4)[1]<y);
}
console.log('PASS photo exposure independent of LED dimmer, fine mono sampling and two-axis strip clearance.');
