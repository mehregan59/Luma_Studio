import '../gallery/settings.js';
import {defaults,layout} from './spec.mjs';
import {mixer} from './colour.mjs';
import {makeRelief} from './relief.mjs';
import {project,colourSet,slicerTarget} from './print.mjs';
// The CMY stack is the same seven 0.10 mm pigment steps as Simple DIY.
export function galleryColourSample(s,r,g,b,light){
 const code=mixer(s)(r,g,b,.5),C=code&7,M=code>>3&7,Y=code>>6;
 return [280*light*Math.exp(-.30*C-.052*M-.028*Y),269*light*Math.exp(-.045*C-.55*M-.045*Y),252*light*Math.exp(-.035*C-.053*M-1.045*Y)];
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
 const p=galleryColourParams(s);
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
export function galleryColourArchive(mod,s,outline,img,tell){
 const {p,q}=galleryColourPart(mod,s,outline,img);
 return slicerTarget()==='stl'?colourSet([q],p,tell):project([q],p,tell);
}
