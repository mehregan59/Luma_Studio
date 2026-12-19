import M from 'manifold-3d';import {defaults,layout} from './spec.mjs';import {makeRelief,resolution} from './relief.mjs';import {attach} from './scaffold.mjs';import {project,stl} from './print.mjs';import {writeFileSync,mkdirSync} from 'node:fs';
mkdirSync('qa',{recursive:true})
for(let shape=0;shape<3;shape++)for(let colour=0;colour<=1;colour++){
 if(colour&&shape===2)continue;
 const p={...defaults,shape,colour,vertical:!colour,brace:!colour,d:164,diam:172,tall:106,lo:colour&&shape===2?1.5:1,hi:colour?2.5:3.2,edge:colour?2.5:3.2,band:shape===2?5:2,pitch:.42},l=layout(p),res=resolution(p);
 const m=await M();m.setup();const w=120,h=135,arr=new Uint8Array(w*h),rgb=new Uint8Array(3*w*h);
 for(let j=0;j<w*h;j++){arr[j]=j%256;rgb.set([[255,62,7],[20,110,183],[105,181,104],[252,234,225],[4,4,4],[249,2,183]][Math.floor(j%w/20)],3*j)}
 const q=attach(makeRelief(p,{p:arr,w,h,rgb}),p,m);
 const file=project([q],{...p,separations:colour},()=>{}),base='qa/'+shape+'_'+colour;
 writeFileSync(base+'.3mf',new Uint8Array(await file.arrayBuffer()));writeFileSync(base+'.stl',stl(colour?makeRelief(p,{p:arr,w,h,rgb},false,false):q));
 function vol({v,t}){
  let sum=0;
  for(let i=0;i<t.length;i+=3){
   let a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3;
   sum+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])-v[a+1]*(v[b]*v[c+2]-v[b+2]*v[c])+v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
  }return sum/6
 }
 let V=vol(q.mono),sum=0;for(let part of q.pieces){if(vol(part)<=0)throw Error('reversed');sum+=vol(part)}
 if(!colour&&Math.abs(sum-V)>.01)throw Error('volume mismatch')
 console.log(shape,colour,q.pieces.length,V.toFixed(5),sum.toFixed(5))
}
