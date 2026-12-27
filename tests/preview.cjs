// Run the actual CPU rasteriser and the SVG interior code with a memory canvas.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const code=['route','shape','frames','studio','hardware','render'].map(n=>fs.readFileSync(path.join(__dirname,'../gallery/'+n+'.js'),'utf8')).join('\n');
const stage={};
let painted=0;
const ctx={
 createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},
 putImageData(img){
  const pixels=img.data.reduce((a,v,i)=>a+(i%4===3&&v>0),0);
  assert.ok(pixels>150);painted++
 }
};
const canvas={getContext:()=>ctx,getBoundingClientRect:()=>({width:200,height:200})};
const model=vm.runInNewContext(code+`
let s;
const $=()=>stage;
const render=makeRenderer(canvas);
({start,withLight,allowed,fitIssue,routeFor,standPresets,check(v){
 s=v;render(s,{w:8,h:8,rgba:new Uint8ClampedArray(256).fill(198)},{tilt:.15,yaw:.25,zoom:1},true,true);drawInside()
}})
`,{devicePixelRatio:1,canvas,stage});
for(let i=0;i<18;i++)for(const p of model.allowed(i)){
 const s=model.withLight(model.start(i),p);
 if(model.fitIssue(s))continue;
 if([3,4,5,6].includes(i))s.pedestal=i-3;
 stage.innerHTML='';
 model.check(s);assert.match(stage.innerHTML,/<svg/);
 assert.doesNotMatch(stage.innerHTML,/NaN|undefined|Infinity/);
 if(!p)assert.match(stage.innerHTML,/marked intervals/);
}
console.log('PASS',painted,'gallery light previews and interior diagrams');


for(const i of [2,5,8,9,10,11,12,13,14]){
 const s=model.withLight({...model.start(i),turnCount:30},0);
 assert.ok(model.fitIssue(s));stage.innerHTML='';model.check(s);
 assert.match(stage.innerHTML,/Lighting hidden until the light fits/);
 assert.doesNotMatch(stage.innerHTML,/NaN|undefined|Infinity/);
}
console.log('PASS impossible selected-count inside previews show adjustment warnings without crashing');
