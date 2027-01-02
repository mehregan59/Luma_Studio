import {defaults} from './spec.mjs';
import {makeRelief} from './relief.mjs';
import {project,stl} from './print.mjs';

// A flat reference with no user photo. The neutral row is linear in physical
// thickness. The swatches pass through the same pigment mixer as a full print.
const swatches=[[0,210,226],[218,0,120],[255,224,0],[185,98,57],[95,155,91],[55,95,199]];
export function reference(options,colour){
 const p={...defaults,shape:0,kit:1,w:60,h:30,lo:1,hi:3,band:1.2,edge:3,
  vertical:false,brace:false,separations:colour,colour:+colour,compact:true,lazy:false,
  nozzle:options.nozzle===.4?.4:.2,pitch:.1,title:'Luma calibration'};
 for(const k of ['look','cyan','magenta','yellow','ink','strongDots','blend','cluster','x1'])
  if(options[k]!==undefined)p[k]=options[k];
 const w=601,h=301,img={w,h,p:new Uint8Array(w*h),rgb:new Uint8Array(w*h*3)};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x,j=Math.min(5,Math.floor(6*x/w)),grey=255-51*j;
  img.p[i]=grey;
  img.rgb.set(y<h*.5?swatches[j]:[grey,grey,grey],3*i);
 }
 const part=makeRelief(p,img,false,true);
 part.name=colour?'CMY and neutral steps':'White thickness steps';
 return {part,p}
}
export function calibrationFile(options,colour,tell){
 const {part,p}=reference(options,colour);
 return colour?project([part],p,tell):new Blob([stl(part)],{type:'model/stl'});
}
