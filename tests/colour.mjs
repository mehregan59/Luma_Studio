import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {defaults} from '../app/spec.mjs';
import {grid,separate} from '../app/pigments.mjs';
import {mixer,pigmentTransmission,displayChannel,bambuFilaments} from '../app/colour.mjs';
import {galleryColourSample} from '../app/gallery-colour.mjs';
import {transmission} from '../app/optics.mjs';
import {layout} from '../app/spec.mjs';
import {createRequire} from 'node:module';
const {unzipSync}=createRequire(new URL('../app/package.json',import.meta.url))('fflate');
import {proof} from '../app/proof.mjs';
import {project} from '../app/print.mjs';
import {fullPreview} from '../app/inspect.mjs';

// Repeat a 4 by 5 chart at the centre of a virtual print. Chart order starts
// at the upper left viewed from the textured side, positive Y up.
const colors=[
 [255,255,255],[210,210,210],[134,134,134],[42,42,42],
 [243,198,165],[207,142,107],[144,85,64],[77,49,41],
 [223,111,113],[232,160,79],[232,209,94],[128,178,107],
 [108,178,180],[116,163,214],[123,112,189],[218,133,197],
 [24,168,190],[210,50,128],[237,204,36],[42,50,113]
];
const p={...defaults,strongDots:true,w:108,h:144,colour:1,pitch:.1,hi:2.5,edge:2.5,vertical:false,brace:false};
for(const look of [0,1,2])for(const grey of [0,42,134,210,255]){
 assert.equal(mixer({...p,look})(grey,grey,grey,.5),0,'Neutral shadows use white relief, not CMY');
 const rgb=galleryColourSample({...p,look},grey,grey,grey,.6);
 assert.equal(rgb[0],rgb[1]);assert.equal(rgb[1],rgb[2]);
}
for(const [C,M,Y,channel] of [[4,0,0,0],[0,4,0,1],[0,0,4,2]]){
 const rgb=pigmentTransmission(C,M,Y);
 assert.ok(rgb[channel]<rgb[(channel+1)%3]&&rgb[channel]<rgb[(channel+2)%3]);
}
assert.equal(displayChannel(1),255);
for(const colour of [0,1])for(const shape of [0,1,2]){
 const opt={...p,colour,shape,scatter:0},d=layout(opt);
 const v=shape===2?[d.ri+1.4,0,d.zi+d.h/2]:[0,0,d.D+1.4];
 const lit=transmission({v:Float32Array.from(v),t:new Uint32Array()},opt,d,{r:1,g:1,b:1},true);
 assert.equal(lit[0],lit[1]);assert.equal(lit[1],lit[2]);
}
console.log('PASS CMYK subtractive channels, white-only neutral tones and neutral lamp backlight');
const {m,n}=grid(p),w=m+1,h=n+1,rgb=new Uint8Array(3*w*h);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const y=Math.min(4,Math.max(0,Math.floor((j-(n/2-150))/60)));
 const x=Math.min(3,Math.max(0,Math.floor((i-(m/2-130))/65)));
 rgb.set(colors[4*y+x],(j*w+i)*3)
}
const image={w,h,rgb},totals=[];
for(const look of [0,1,2]){
 const mix=mixer({...p,look});
 let sum=0;
 for(const [r,g,b] of colors){
  for(let i=0;i<100;i++){
   const k=mix(r,g,b,.11+.78*i/100),a=k&7,m=k>>3&7,y=k>>6;
   assert.ok(a<=5&&m>=0&&y>=0&&a+m+y<=7);
   if(r!==b)sum+=a+m+y;
   if(r===255)assert.equal(k,0);
  }
 }
 totals.push(sum/1600);
}
assert.ok(totals[2]>totals[1]&&totals[1]>totals[0]);
console.log('Mean CMY dose on 16 coloured patches',totals);
const {q,c,g,ox,oy,W,H,gap}=proof(p,image);
assert.equal(q.pieces.length,5);
for(const look of [0,1,2]){
 const ref=separate({...p,look},image);
 for(let j=0;j<H;j++){
  const a=(j*g.m+look*(W+gap))*3,b=((oy+j)*m+ox)*3;
  assert.deepEqual(g.doses.subarray(a,a+W*3),ref.doses.subarray(b,b+W*3));
 }
}
const dim={...p,w:80,h:80,pitch:.2};
const classic=fullPreview({...dim,look:0},image),rich=fullPreview({...dim,look:2},image);
assert.notDeepEqual(classic.rgba,rich.rgba);
const greyImage={w:2,h:2,rgb:Uint8Array.from(Array(4).fill([134,134,134]).flat())};
const whiteField=separate(dim,{w:2,h:2,rgb:new Uint8Array(12).fill(255)});
const greyField=separate(dim,greyImage);
const blackField=separate(dim,{w:2,h:2,rgb:new Uint8Array(12)});
assert.ok(blackField.z[0]>greyField.z[0]&&greyField.z[0]>whiteField.z[0],'Dark tones increase white relief thickness');
assert.ok(greyField.doses.every(v=>v===0)&&blackField.doses.every(v=>v===0),'Neutral shadows need no pigment');
const neutral=fullPreview({...dim,scatter:0},greyImage);
for(let i=0;i<neutral.rgba.length;i+=4){assert.equal(neutral.rgba[i],neutral.rgba[i+1]);assert.equal(neutral.rgba[i+1],neutral.rgba[i+2])}
const bytes=new Uint8Array(await project([q],{...p,separations:true},()=>{}).arrayBuffer());
const archive=unzipSync(bytes),settings=JSON.parse(new TextDecoder().decode(archive['Metadata/project_settings.config']));
assert.deepEqual(settings.filament_colour,bambuFilaments);
const model=new TextDecoder().decode(archive['3D/3dmodel.model']);
for(const [i,name] of ['White','Cyan','Magenta','Yellow'].entries())assert.ok(model.includes('name="'+name+'" displaycolor="'+bambuFilaments[i]+'"'));
console.log('PASS neutral full-resolution inspection and actual Bambu CMYK 3MF material mapping');
for(const shape of [0,1])for(const nozzle of [.2,.4])for(const pitch of [.06,.12,.42]){
 const opt={...p,look:2,strongDots:shape===0,shape,d:80,w:80,h:80,nozzle,pitch};
 const {q,g,ox,oy,W,H,gap}=proof(opt,image);
 assert.ok(q.pieces.length>=4);
 const ref=separate(opt,image);
 for(let j=0;j<H;j++){
  const a=(j*g.m+2*(W+gap))*3,b=((oy+j)*ref.m+ox)*3;
  assert.deepEqual(g.doses.subarray(a,a+W*3),ref.doses.subarray(b,b+W*3));
 }
}
if(process.argv[2])writeFileSync(process.argv[2],new Uint8Array(await project([q],c,()=>{}).arrayBuffer()));
console.log('PASS profile order, neutral white, visible backlight effect and exact crop match for three profiles and 12 shape, nozzle and pitch cases.');
