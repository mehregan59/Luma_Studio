import M from 'manifold-3d';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {artArchive} from './artback.mjs';
import {unzipSync} from 'fflate';
import assert from 'node:assert/strict';
const src=['route','shape','frames'].map(n=>readFileSync(new URL('../gallery/'+n+'.js', import.meta.url),'utf8')).join('\n');
const {start,withLight,pairedInput}=runInNewContext(src+'\n;({start,withLight,pairedInput})');
const mod=await M();mod.setup();
let cases=0;
for(const i of [8,9,10,11,12,13,14,26,27,28,29,30,31])for(const power of [0,1])for(const fastener of (i<26?[0,1]:[1])){
 const s={...withLight(start(i),power),fastener};
 assert.equal(start(i).fastener,1,'Every new Photo art frame defaults to screws');
 try{
  const files=unzipSync(artArchive(mod,pairedInput(s)));
  if(fastener){assert.match(new TextDecoder().decode(files['Assembly.txt']),/four M3 heat-set inserts/);assert.match(new TextDecoder().decode(files['Assembly.txt']),/M3 × 7 mm/)}
  for(const name of ['Frame.stl','Rear_plate.stl']){
   const file=files[name],view=new DataView(file.buffer,file.byteOffset,file.length);
   assert.equal(view.getUint32(80,true)*50+84,file.length);
   const edges=new Map();
   for(let j=84;j<file.length;j+=50){
    const v=[0,1,2].map(n=>[0,4,8].map(k=>view.getFloat32(j+12+n*12+k,true)).join(','));
    for(let k=0;k<3;k++){
     const a=v[k],b=v[(k+1)%3],key=a<b?a+'/'+b:b+'/'+a;
     edges.set(key,(edges.get(key)||0)+1)
    }
   }
   for(const count of edges.values())assert.equal(count,2)
  }
  cases++
 }catch(err){console.log(i,power,fastener,String(err).slice(0,200));if(!cases)console.log(err.stack.slice(0,250))}
}
assert.equal(cases,40);
console.log('PASS',cases,'paired Photo art kits, frame/plate interference and STL edge checks.');
