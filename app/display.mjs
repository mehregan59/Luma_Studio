import {software} from './software.mjs';
import {transmission,bladeLight} from './optics.mjs';
import {fanAssembly} from './fan.mjs';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {palette,layout} from './spec.mjs';
import {wood,steel,stone} from './surface.mjs';
import {upright} from './scaffold.mjs';
import {makeRelief,topRelief} from './relief.mjs';

const vec=(...a)=>new T.Vector3(...a);
const vectors=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];
export function viewer($){
 const stage=$('scene'),canvas=$('canvas');
 const options={alpha:true,antialias:true,preserveDrawingBuffer:true};
 const context=canvas.getContext('webgl2',options);
 const renderer=context?new T.WebGLRenderer({canvas,context,...options}):software(canvas);
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,9000),root=new T.Group();
 const control=new OrbitControls(cam,canvas);control.enablePan=false;control.minZoom=.42;control.maxZoom=9;control.zoomSpeed=.8;
 scene.add(root);
 if(context){const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
 scene.environment=env.fromScene(room,.03).texture;scene.environmentIntensity=.46;room.dispose();env.dispose()}
 scene.add(new T.HemisphereLight(0xfffcf5,0xd1e0e0,.91));
 for(let [dir,val,col] of [[[-2,3.8,2],1.45,0xfff8ea],[[2.6,.6,1],.43,0xeaf0ff],[[.4,1,-3],1.29,0xfff6e8]]){
  let l=new T.DirectionalLight(col,val);l.position.set(...dir);scene.add(l)}
 function shadow(){
  const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),f=ctx.createRadialGradient(128,128,0,128,128,128);
  for(let [a,n] of [[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])f.addColorStop(a,'rgba(22,39,42,'+n+')');
  ctx.fillStyle=f;ctx.fillRect(0,0,256,256);
  let o=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(c),depthWrite:false,opacity:.77}));
  scene.add(o);o.rotation.x=-Math.PI*.5;return o}
 const ground=shadow();
 let view=0,p,d,lit,full,lightMap=null,key='',curr=null;
 function paint(){
  renderer.render(scene,cam)
 }
 control.addEventListener('change',paint);
 function texture(){
  const id=[p.style,p.marble,d.w,d.h,d.round,palette(p)[0]].join();
  if(key===id)return lightMap;
  lightMap?.dispose();key=id;
  let c=document.createElement('canvas'),W=c.width=640,H=c.height=640,ctx=c.getContext('2d'),buf=ctx.createImageData(W,H);
  let rgb=new T.Color(palette(p)[0]).convertLinearToSRGB().toArray();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   let i=4*(x+y*W),a=d.A*(x/W*2-1),b=d.B*(1-y/H*2),u=a,v=b;
   if(d.round){u=Math.atan2(b,a)*d.A;v=d.A-Math.hypot(a,b)}
   else if(d.A-Math.abs(a)<d.B-Math.abs(b)){u=b;v=d.A-Math.abs(a)}else v=d.B-Math.abs(b);
   const k=p.style===3?wood(u,v):p.style===4?steel(u,v,a,b,0):stone(a,b,p.marble);
   for(let j=0;j<3;j++)buf.data[i+j]=255*rgb[j]*k;
   buf.data[i+3]=255
  }
  ctx.putImageData(buf,0,0);lightMap=new T.CanvasTexture(c);lightMap.colorSpace=T.SRGBColorSpace;lightMap.anisotropy=4;return lightMap
 }
 function append(r,zone,name,extra={}){
  const g=new T.BufferGeometry(),v=r.v,c=palette(p);
  g.setAttribute('position',new T.BufferAttribute(v,3));
  g.setIndex(new T.BufferAttribute(r.t,1));g.computeVertexNormals();
  let mat;
  if(zone==='picture'){
   const on=lit&&view!==8;
   const a=r.th?bladeLight(r,p,new T.Color('#ffffff'),on):transmission(r,p,d,new T.Color('#ffffff'),on);
   // Warm white bulb preview; daylight stays neutral.
   if(on&&p.glow===1)for(let i=0;i<a.length;i+=3){a[i+1]*=.94;a[i+2]*=.8}
   g.setAttribute('color',new T.BufferAttribute(a,3));
   mat=new T.MeshStandardMaterial({vertexColors:true,color:on?0x313131:0xffffff,roughness:.84,metalness:0,envMapIntensity:on?.1:.22});
   mat.userData.flux=on?.15+.085*p.dimmer:0;
   mat.customProgramCacheKey=()=>String(mat.userData.flux);
   if(on)mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(p.dimmer||10)).toFixed(3)};`);
   };
  }else{
   const surf=!d.tea&&p.style>=3&&r.idx===0&&!p.monoView;
   let options={color:c[r.idx]||0x829092,flatShading:zone!=='picture',roughness:surf&&p.style===4?.36:.57,metalness:surf&&p.style===4?.52:.075,...extra};
   if(surf){
    let u=new Float32Array(v.length/3*2);
    for(let i=0,j=0;i<v.length;i+=3,j+=2){
     u[j]=.5+.5*v[i]/d.A;u[j+1]=.5+.5*(zone==='foot'&&!d.tube?v[i+2]-22:v[i+1])/d.B
    }
    g.setAttribute('uv',new T.BufferAttribute(u,2));options.map=texture();options.color=0xffffff
   }
   mat=new T.MeshStandardMaterial(options)
  }
  let mesh=new T.Mesh(g,mat);mesh.userData={zone,name};root.add(mesh);return mesh
 }
 function clear(pred){
  for(let o of [...root.children])if(!pred||pred(o)){root.remove(o);o.geometry.dispose();o.material.dispose()}
 }
 function show(s,data,mode,on,img,change=true){
  p=s;d=layout(p);lit=on;view=mode;full=data;
  clear();
  if(d.fan){
   // The folding fan is drawn from its own parts: blades from the photo, then pin, cap, clip and stand.
   root.rotation.x=0;scene.environmentIntensity=view===7&&!lit?.19:.46;
   for(const q of fanAssembly(p,img,view===7?1.6:3.2)){
    if(view===7&&q.zone!=='picture')continue;
    for(const r of q.pieces){const o=append(r,q.zone,q.name);if(view===6){if(q.zone==='rear')o.position.z=-46;if(q.zone==='foot')o.position.y=-34}}
   }
   const box=new T.Box3().setFromObject(root,true);
   curr={center:box.getCenter(vec()),size:box.getSize(vec())};
   ground.visible=view===0||view===1;ground.position.set(curr.center.x,box.min.y-.4,curr.center.z);ground.scale.set(curr.size.x*1.3,Math.max(curr.size.z,60)*1.9,1);
   if(change)home();else paint();
   return
  }
  root.rotation.x=(d.tube||view===8&&!upright(p))?-Math.PI/2:0;
  scene.environmentIntensity=(view===7&&!lit||view===8)?.19:.46;
  let zones=[null,null,null,['rear','foot','light'],d.tube?['light']:['rear'],null,null,['picture'],['picture'],['foot']][view];
  if(d.tea&&view===4)zones=['foot'];
  for(let q of data.parts){
   if(q.zone==='locks'||zones&&!zones.includes(q.zone))continue;
   for(let r of q.pieces)append(r,q.zone,q.name)
  }
  if(!zones||zones.includes('picture')){
   append(makeRelief(p,img,true).mono,'picture','Lithophane');
   if(p.shape===2&&p.lunaTop&&!d.tea&&view!==8){
    const top=append(topRelief(p,img.top,true).mono,'picture','Top photo');
    top.userData.top=true
   }
  }
  if(view===8&&upright(p))for(let r of data.ribs||[])append(r,'rib',r.name,{color:0xe49d48,metalness:.1});
  for(let r of data.refs){
   const led=r.name==='LED tape';
   if(r.name.startsWith('Cable ')){
    if([0,2,3,4,5,9].includes(view))append(r,'guide',r.name,{color:r.c,emissive:r.c,emissiveIntensity:.31});
    continue
   }
   if(view===6||view===3||view===4||r.name==='LED tea light'&&view!==7&&view!==8){
    append(r,led?'strip':'kit',r.name,r.name==='LED tea light'?{color:0xf3ead6,...(lit?{emissive:0xffae46,emissiveIntensity:.035*p.dimmer}:{})}:{color:r.c,...(led&&lit?{emissive:0xffae46,emissiveIntensity:.054*p.dimmer}:{})})
   }
  }
  if(view===6)for(let o of root.children){
   let z=o.userData.zone;
   if(!d.tube){
    o.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[z];
    if(z==='foot')o.position.y=-38
   }else{
    o.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[z];
    if(z==='diffuser')o.position.x=d.A*2.35;
    if(o.userData.top)o.position.z=105;else if(z==='picture')o.position.x=Math.max(d.A*4.64,d.A*3.55+d.w/2)
   }
  }
  let bb=new T.Box3().setFromObject(root,true);
  curr={center:bb.getCenter(vec()),size:bb.getSize(vec())};
  ground.visible=view===9||view===8||view===0||view===1||view===2||view===5;
  ground.position.set(curr.center.x,bb.min.y-.4,curr.center.z);
  ground.scale.set(curr.size.x*1.72,curr.size.z*1.94,1);
  if(change)home();else paint()
 }
 function fit(){
  let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);if(!curr)return;
  const {size}=curr,dir=cam.position.clone().sub(control.target).normalize(),side=vec().crossVectors(cam.up,dir).normalize(),up=vec().crossVectors(dir,side);
  function range(a){return Math.abs(a.x)*size.x+Math.abs(a.y)*size.y+Math.abs(a.z)*size.z}
  const hh=Math.max(range(up)/(.86*h),range(side)/(.86*w))*h/2;
  cam.left=-hh*w/h;cam.right=hh*w/h;cam.top=hh;cam.bottom=-hh;cam.updateProjectionMatrix();paint()
 }
 function home(){
  if(!curr)return;cam.zoom=1;
  let dir=view===9?(d.tube?[.48,.29,1]:[.42,.39,1]):view===8?(upright(p)?[1,.58,.9]:[.6,1,.84]):d.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][view]:vectors[view];
  control.target.copy(curr.center);cam.position.copy(curr.center).addScaledVector(vec(...dir).normalize(),1200);
  control.update();fit()
 }
 new ResizeObserver(fit).observe(stage);
 $('home').onclick=home;
 for(let [id,x] of [['plus',1.22],['minus',1/1.22]])$(id).onclick=()=>{cam.zoom=Math.max(.42,Math.min(9,cam.zoom*x));cam.updateProjectionMatrix();paint()};
 return {show,home}
}
