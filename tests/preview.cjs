// Run the actual CPU rasteriser and the SVG interior code with a memory canvas.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const code=['route','shape','frames','studio','hardware','render'].map(n=>fs.readFileSync(path.join(__dirname,'../gallery/'+n+'.js'),'utf8')).join('\n');
const stage={};
let painted=0,neutralPixels=0;
const ctx={
 createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},
 putImageData(img){
  neutralPixels=0;
  for(let i=0;i<img.data.length;i+=4)if(img.data[i+3]>0&&img.data[i]>40&&img.data[i]===img.data[i+1]&&img.data[i+1]===img.data[i+2])neutralPixels++;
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
for(const i of [0,2,5,6,8,9]){
 const s=model.start(i);stage.innerHTML='';model.check(s);
 assert.ok(neutralPixels>500,'Neutral white lithophane surface for gallery shape '+i);
}
console.log('PASS neutral-white monochrome across lamps, Portal and Photo art');


for(const i of [2,5,8,9,10,11,12,13,14]){
 const s=model.withLight({...model.start(i),turnCount:30},0);
 assert.ok(model.fitIssue(s));stage.innerHTML='';model.check(s);
 assert.match(stage.innerHTML,/Lighting hidden until the light fits/);
 assert.doesNotMatch(stage.innerHTML,/NaN|undefined|Infinity/);
}
console.log('PASS impossible selected-count inside previews show adjustment warnings without crashing');
