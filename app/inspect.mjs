import {separate} from './pigments.mjs';
import {layout} from './spec.mjs';
import {irradiance} from './optics.mjs';
// Evaluate individual colour cells, including the surrounding illumination.
// A small separable scatter kernel is applied in linear light.
export function fullPreview(p,img){
 const d=layout(p),ill=irradiance(p,d);
 const {m,n,u,v,z,doses}=separate(p,img);
 const rgba=new Uint8ClampedArray(m*n*4),gamma=new Uint8Array(4096);
 for(let i=0;i<4096;i++){let x=i/4095;gamma[i]=Math.round(255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))}
 const step=p.scatter===0?0:Math.max(1,Math.min(5,Math.round(.13*m/u))),width=2*step+1;
 const L=3*m,rows=Array.from({length:width},()=>new Float32Array(L));
 const line=new Float32Array(L),sum=new Float32Array(L),blur=new Float32Array(L);
 for(let j=-step;j<n+step;j++){
  const y=Math.min(n-1,Math.max(0,j)),h=v*((y+.5)/n-.5),cur=rows[(j+step)%width];
  for(let i=0;i<m;i++){
   const k=i+y*(m+1),t=(z[k]+z[k+1]+z[k+m+1]+z[k+m+2])*.25;
   const a=3*(i+y*m),C=doses[a],M=doses[a+1],Y=doses[a+2],x=u*((i+.5)/m-.5);
   const b=ill(x,h,d.D)*Math.exp(-2.16*(t-.1*(C+M+Y)-1)-.132*(C+M+Y));
   line[3*i]=.005+b*1.17*Math.exp(-.30*C-.052*M-.028*Y);
   line[3*i+1]=.004+b*1.027*Math.exp(-.045*C-.55*M-.045*Y);
   line[3*i+2]=.003+b*.858*Math.exp(-.035*C-.053*M-1.045*Y)
  }
  for(let k=0;k<3;k++){
   let x=0;
   for(let j=-step;j<=step;j++)x+=line[3*Math.max(0,j)+k];
   for(let i=0;i<m;i++){
    let a=3*i+k;
    blur[a]=x/width;
    x+=line[3*Math.min(m-1,i+step+1)+k]-line[3*Math.max(0,i-step)+k]
   }
  }
  for(let a=0;a<L;a++){sum[a]+=blur[a]-cur[a];cur[a]=blur[a]}
  if(j<step)continue;
  const yy=j-step,bottom=4*m*(n-1-yy),center=rows[(yy+step)%width];
  for(let i=0;i<m;i++){
   if(d.circle&&((i+.5)*2/m-1)**2+((yy+.5)*2/n-1)**2>1)continue;
   for(let k=0;k<3;k++){
    const a=3*i+k,light=center[a]*(1-p.scatter)+sum[a]*p.scatter/width;
    rgba[bottom+4*i+k]=gamma[Math.min(4095,Math.max(0,Math.round(4095*light)))]
   }
   rgba[bottom+4*i+3]=255
  }
 }
 return {m,n,rgba,doses}
}
