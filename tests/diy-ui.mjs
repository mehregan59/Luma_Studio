import assert from 'node:assert/strict';
import {defaults,ledFrameSettings} from '../app/spec.mjs';
import {standSupports,guide} from '../app/print.mjs';
import {describe} from '../app/quotes.mjs';
import {layout} from '../app/spec.mjs';
import {previewViews,validPreview,settingTabs} from '../app/diy-ui.mjs';
for(const tube of [false,true]){
 const tea=previewViews(true,tube);
 for(const mode of [2,3,5]){assert.ok(!tea.some(([id])=>id===mode));assert.equal(validPreview(mode,true,tube),0)}
 for(const mode of [0,1,4,6,7,8,9])assert.equal(validPreview(mode,true,tube),mode);
 assert.ok(previewViews(false,tube).some(([,name])=>name==='Cable exit'));
 assert.ok(previewViews(false,tube).some(([,name])=>name==='Inside'));
}
assert.deepEqual(settingTabs.map(([,name])=>name),['Shape','Picture','Finish','Stand','Lighting','Build','Print']);
console.log('PASS Simple DIY model-specific navigation: tea lights have no absent cover or cable views; USB views retained');

for(const shape of [0,1,2]){
 const p={...defaults,frame:false,kit:2,shape,stand:0,style:5,grain:2};
 assert.equal(standSupports(p),'','USB stand support advice must not leak into tea-light models');
 const d=layout(p),q=describe(p,d,'unused');
 assert.equal(q.colours.length,1);
 if(shape===2){assert.match(guide(p),/lights inside the ring/);assert.ok(q.lines.some(line=>line.includes('lights inside the ring')))}
}

for(const kit of [0,1,2]){
 const framed=ledFrameSettings({...defaults,frame:true,kit,fastener:0});
 assert.equal(framed.frame,true);assert.equal(framed.kit,kit);assert.equal(framed.fastener,1);
 const bare=ledFrameSettings({...defaults,frame:false,kit});
 assert.equal(bare.frame,false);assert.equal(bare.kit,2);
}

for(const [shape,changes] of [
 [0,{flatW:5,flatH:12}],
 [1,{flatW:12,flatH:16}],
 [2,{diam:250,tall:300,tape:5,ledH:12,turnCount:2,length:5000}]
]){
 const d=layout({...defaults,shape,...changes});
 assert.equal(d.cutError,'');assert.equal(d.tape,shape===2?changes.tape:changes.flatW);
 assert.equal(d.thick,shape===2?changes.ledH:changes.flatH);
 if(shape===2)assert.equal(d.route.turns,2);
}
console.log('PASS Simple DIY narrow 5 mm, wide 12 mm and 12–16 mm mounted-height strip layouts');
