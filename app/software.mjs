// Orthographic fallback for browsers without WebGL 2. Share the camera,
// indexed display meshes, colour separations and transmission map with WebGL.
import {Matrix4} from 'three';
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:true});
 let width=0,height=0,frame,depth,tick=0;
 const images=new WeakMap();
 function setSize(w,h){
  const k=Math.min(1.35,devicePixelRatio||1,1024/Math.max(w,h));
  width=canvas.width=Math.max(1,Math.round(k*w));
  height=canvas.height=Math.max(1,Math.round(k*h));
  frame=ctx.createImageData(width,height);
  depth=new Float32Array(width*height)
 }
 function render(scene,camera){
  if(tick)return;
  tick=requestAnimationFrame(()=>{
   tick=0;if(!frame)return;
   const pixels=frame.data;
   pixels.fill(0);depth.fill(Infinity);
   scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const proj=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   scene.traverse(obj=>{
    if(!obj.isMesh||!obj.userData.zone)return;
    const g=obj.geometry,m=obj.material,V=g.attributes.position.array,T=g.index.array;
    const C=g.attributes.color?.array,uv=g.attributes.uv?.array;
    const M=new Matrix4().multiplyMatrices(proj,obj.matrixWorld).elements;
    const P=new Float32Array(V.length);
    let tex;
    if(uv&&m.map){
     const el=m.map.image;
     if(!images.has(el))images.set(el,el.getContext('2d').getImageData(0,0,el.width,el.height));
     tex=images.get(el)
    }
    const rgb=m.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray();
    const light=m.userData.flux;
    for(let i=0;i<V.length;i+=3){
     const x=V[i],y=V[i+1],z=V[i+2];
     P[i]=(M[0]*x+M[4]*y+M[8]*z+M[12]+1)*width*.5;
     P[i+1]=(1-M[1]*x-M[5]*y-M[9]*z-M[13])*height*.5;
     P[i+2]=(M[2]*x+M[6]*y+M[10]*z+M[14])*camera.far*height*camera.zoom/(2*(camera.top-camera.bottom))
    }
    for(let j=0;j<T.length;j+=3){
     const a=3*T[j],b=3*T[j+1],c=3*T[j+2],x=P[a],y=P[a+1],z=P[a+2];
     const dx=P[b]-x,dy=P[b+1]-y,dz=P[b+2]-z,ex=P[c]-x,ey=P[c+1]-y,ez=P[c+2]-z;
     const det=dx*ey-dy*ex;
     if(det>=-1e-8)continue;
     const loX=Math.max(0,Math.ceil(Math.min(x,P[b],P[c])-.5)),hiX=Math.min(width-1,Math.floor(Math.max(x,P[b],P[c])-.5));
     const loY=Math.max(0,Math.ceil(Math.min(y,P[b+1],P[c+1])-.5)),hiY=Math.min(height-1,Math.floor(Math.max(y,P[b+1],P[c+1])-.5));
     if(loX>hiX||loY>hiY)continue;
     const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,len=Math.sqrt(nx*nx+ny*ny+det*det);
     const diffuse=Math.max(0,(-.42*nx-.67*ny-.6*det)/len);
     const k=light?light*(.65-.35*det/len):.63+.49*diffuse;
     const R=rgb[0]*k,G=rgb[1]*k,B=rgb[2]*k;
     for(let v=loY;v<=hiY;v++)for(let u=loX;u<=hiX;u++){
      const l=u+.5-x,t=v+.5-y;
      const s=(l*ey-t*ex)/det,f=(t*dx-l*dy)/det,g=1-s-f;
      if(s<-.00001||f<-.00001||g<-.00001)continue;
      const idx=v*width+u,Z=z+dz*s+ez*f;
      if(Z>=depth[idx])continue;
      depth[idx]=Z;
      const px=4*idx;
      if(C){
       for(let ch=0;ch<3;ch++)pixels[px+ch]=255*Math.sqrt(Math.max(0,k*(g*C[a+ch]+s*C[b+ch]+f*C[c+ch])))
      }else if(tex){
       const i=2*T[j],o=2*T[j+1],q=2*T[j+2];
       const tx=Math.min(tex.width-1,Math.max(0,Math.floor(tex.width*(uv[i]*g+uv[o]*s+uv[q]*f))));
       const ty=Math.min(tex.height-1,Math.max(0,Math.floor(tex.height*(1-uv[i+1]*g-uv[o+1]*s-uv[q+1]*f))));
       const off=4*(ty*tex.width+tx);
       for(let ch=0;ch<3;ch++)pixels[px+ch]=k*tex.data[off+ch]
      }else{pixels[px]=R;pixels[px+1]=G;pixels[px+2]=B}
      pixels[px+3]=255
     }
    }
   });
   ctx.putImageData(frame,0,0)
  })
 }
 return {setSize,render,setPixelRatio(){}}
}
