import '../gallery/settings.js';
import '../gallery/shape.js';
import '../gallery/photo.js';
import {warpMesh,combine} from './surface-colour.mjs';
import {defaults,layout} from './spec.mjs';
import {mixer,pigmentTransmission,displayChannel} from './colour.mjs';
import {makeRelief} from './relief.mjs';
import {project,colourSet,slicerTarget,meshFromSTL} from './print.mjs';
// The CMY stack is the same seven 0.10 mm pigment steps as Simple DIY.
export function galleryColourSample(s,r,g,b,light){
 const code=mixer(s)(r,g,b,.5),C=code&7,M=code>>3&7,Y=code>>6;
 return pigmentTransmission(C,M,Y,light).map(displayChannel);
}
export function galleryColourParams(s){
 if(!globalThis.LumaSettings.supportsColour(s))throw Error('Colour needs a flat print. Choose a flat Photo art shape or Portal.');
 const v={...s};globalThis.LumaSettings.readColour({...s,colour:true},v);
 if(!Number.isFinite(s.w)||!Number.isFinite(s.h)||s.w<80||s.w>350||s.h<80||s.h>350||s.low<1||s.high<s.low+.4)throw Error('Review colour thickness and dimensions.');
 return {...defaults,...v,shape:0,w:s.w,h:s.h,colour:1,vertical:false,brace:false,lo:s.low,hi:s.high,edge:s.high,band:2,compact:true,cluster:false,separations:true};
}
export function insideOutline(points,x,y){
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 return inside;
}
export function galleryColourPart(mod,s,outline,img){
 const p=galleryColourParams(s),surface=globalThis.LumaGallerySurface;
 if(!globalThis.LumaSettings.flatColour(s)){
  const wrap=!surface.panel(s),width=wrap?surface.wrapWidth(s):s.w,flat={...p,w:width,h:s.h,shape:0,vertical:false,lazy:false};
  const rgb=new Uint8Array(img.w*img.h*3),multi=s.picture===7&&s.photos?.length>1;
  for(let y=0;y<img.h;y++)for(let x=0;x<img.w;x++){let u=2/width+x/(img.w-1)*(1-4/width),v=2/s.h+y/(img.h-1)*(1-4/s.h);if(wrap&&!multi)u=((.5+(u-.5)*s.repeats)%1+1)%1;const k=4*(Math.round(u*(img.w-1))+img.w*Math.round(v*(img.h-1)));rgb.set(img.rgba.subarray(k,k+3),3*(x+y*img.w))}
  const q=makeRelief(flat,{w:img.w,h:img.h,rgb},false,true),D=layout(flat).D;
  const map=(x,y,z)=>{const u=x/width+.5,t=y/s.h+.5,depth=z-D;if(wrap){const a=surface.photoAngle(s,u,.5)+s.twist*Math.PI/180*(t-.5),r=surface.radius(s,a,t)-(s.power===2?Math.max(s.high,4):s.high)+depth;return [r*Math.sin(a),-r*Math.cos(a),t*s.h]}if(s.i===9){const a=(2*u-1)*Math.sin(s.arc*Math.PI/360),R=s.w/(2*Math.sin(s.arc*Math.PI/360));return [x,y,R*Math.sqrt(1-a*a)-R*Math.cos(s.arc*Math.PI/360)+depth]}if(s.i===surface.BOOK)return [x,y,Math.abs(x)*Math.tan(s.arc*Math.PI/360)+depth];const [X,v,Z]=surface.tilePoint(s,u,t);return [X,(v-.5)*s.h,Z+depth]};
  const pieces=q.pieces.map(r=>warpMesh(r,map,{seamWidth:wrap?width:0}));
  return {p:{...p,vertical:!wrap,shape:wrap?2:0},q:{...q,name:'Gallery lithophane',orient:wrap?'z':'up',pieces,mono:combine(pieces)}};
 }
 if(!Array.isArray(outline)||outline.length<4||outline.length>1200||outline.some(q=>q.length!==2||q.some(x=>!Number.isFinite(x))))throw Error('Invalid picture outline.');
 const rgb=new Uint8Array(img.w*img.h*3);
 // The engine takes the photo inside the two-mm white border, not the entire crop.
 for(let y=0;y<img.h;y++)for(let x=0;x<img.w;x++){
  const u=2/p.w+(x/(img.w-1))*(1-4/p.w),v=2/p.h+(y/(img.h-1))*(1-4/p.h);
  const i=4*(Math.round(u*(img.w-1))+img.w*Math.round(v*(img.h-1)));
  rgb.set(img.rgba.subarray(i,i+3),3*(x+y*img.w));
 }
 const q=makeRelief({...p,colourOutline:outline}, {w:img.w,h:img.h,rgb},false,true);
 const clip=new mod.CrossSection([outline],'EvenOdd').extrude(p.high+2).translate([0,0,layout(p).D-1]);
 const pieces=[];
 // Pigments are retained only when a complete printable patch lies within the outline.
 // Clip the continuous white solid exactly to that same outline.
 for(const r of q.pieces){
  if(r.idx!==0){pieces.push(r);continue}
  const source=new mod.Manifold(new mod.Mesh({numProp:3,vertProperties:r.v,triVerts:r.t}));
  const cut=source.intersect(clip);
  if(cut.status()!=='NoError')throw Error('Unable to trim the white relief. Review the outline.');
  if(cut.volume()>0){const mesh=cut.getMesh();pieces.push({...r,v:mesh.vertProperties,t:mesh.triVerts})}
  cut.delete();source.delete();
 }
 clip.delete();
 if(!pieces.some(r=>r.idx===0))throw Error('Empty picture outline.');
 return {p,q:{...q,name:'Gallery lithophane',pieces}};
}
export function galleryColourArchive(mod,s,outline,img,tell,extra=[]){
 const {p,q}=galleryColourPart(mod,s,outline,img);
 const parts=[q,...extra.map(r=>{const m=meshFromSTL(r.data);return {name:r.name,idx:0,zone:'part',orient:'z',mono:m,pieces:[{...m,idx:0}]}})];
 return slicerTarget()==='stl'?colourSet(parts,p,tell):project(parts,p,tell);
}
