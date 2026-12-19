import * as T from 'three';
/* Illustration drawn in the browser in the proportions of the image area. */
export function artwork(w,h,img){
 const c=document.createElement('canvas'),s=1480/Math.max(w,h);
 const W=c.width=Math.round(w*s),H=c.height=Math.round(h*s),g=c.getContext('2d',{willReadFrequently:true});
 if(img){
  const k=Math.max(W/img.width,H/img.height);g.drawImage(img,(W-k*img.width)/2,(H-k*img.height)/2,k*img.width,k*img.height);
  const a=g.getImageData(0,0,W,H),d=a.data;
  for(let i=0;i<d.length;i+=4){let l=d[i]*.21+d[i+1]*.72+d[i+2]*.07;d[i]=d[i+1]=d[i+2]=l}
  g.putImageData(a,0,0)
 }else{
 let seed=18042,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function line(x,y,u,v,col,l=1){g.strokeStyle=col;g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
 function poly(a,col){g.fillStyle=col;g.beginPath();for(let xy of a)g.lineTo(...xy);g.closePath();g.fill()}
 function dot(x,y,R,col){g.fillStyle=col;g.beginPath();g.arc(x,y,R,0,Math.PI*2);g.fill()}
 const gray=v=>'rgb('+v+','+v+','+v+')';
 const horizon=.673*H,S=W*.634,Tp=.30*H,R=.184*Math.min(W,H);
 let grad=g.createLinearGradient(0,0,0,horizon);
 for(let [t,v] of [[0,131],[.32,213],[.74,251],[1,185]])grad.addColorStop(t,gray(v));
 g.fillStyle=grad;g.fillRect(0,0,W,H);
 const glow=g.createRadialGradient(S,Tp,R*.92,S,Tp,2.1*R);glow.addColorStop(0,'#fff7');glow.addColorStop(1,'#fff0');g.fillStyle=glow;g.fillRect(0,0,W,H);
 dot(S,Tp,R,'white');
 for(let i=0;i<96;i++){let x=r()*W,y=r()*.22*H;dot(x,y,.4+r()*1.6,'#ffffffaa')}
 for(let n=0;n<16;n++){let x=r()*W-.1*W,y=(.06+.34*r())*H;let l=W*(.06+r()*.36);poly([[x,y],[x+l*.55,y-H*.0035],[x+l,y+2],[x+l*.38,y+3]],'#ffffff4a')}
 for(let j=0;j<6;j++){let x=W*(.18+j*.041),y=H*(.205-.028*Math.sin(j*1.25)-j*.008),d=(.007+r()*.006)*W;g.strokeStyle='#414141';g.lineWidth=2.3;g.beginPath();g.moveTo(x-d,y-.55*d);g.quadraticCurveTo(x-.2*d,y-.4*d,x,y);g.quadraticCurveTo(x+.3*d,y-.55*d,x+d,y-.45*d);g.stroke()}
 function tree(x,y,l,col){
  let a=[[x,y-l]];for(let side of [-1,1]){let row=[];for(let j=0;j<16;j++){let f=(j+1)/17;row.push([x+l*side*(.015+.108*f)*(.6+.65*r()),y-l*(1-f)],[x+l*side*(.009+.046*f),y-l*(1-f+.022)])}if(side>0)row.reverse();a.push(...row)}
  poly(a,col);line(x,y-l*.47,x,y+1,col,Math.max(1,l*.019))}
 function ridge(arr,v,frost,wood){
  let a=arr.map(([x,y])=>[x*W,y*H]),b=[];
  for(let i=1;i<a.length;i++){let [x,y]=a[i-1],[u,v]=a[i];for(let xx=x;xx<u;xx+=1.75){let p=(xx-x)/(u-x),yy=y+(v-y)*p+H*(.003*Math.sin(.06*xx)+.0025*Math.cos(.102*xx)+.0035*(r()-.5)+.0045*Math.sin(.031*xx))*Math.sin(Math.PI*p);b.push([xx,yy])}}
  poly([...b,[W+2,horizon],[-2,horizon]],gray(v));
  if(frost)for(let [x,y] of b){
   let a=Math.sin(x*.025)*.018+.019,h=(a+r()*.026)*H,l=h*(.55+.6*Math.sin(x*.033));
   if(y<horizon-.13*H)poly([[x-1,y],[x+2,y],[x+l,y+h]],'rgba(255,255,255,'+(.4*r()+.16)+')')}
  if(wood)for(let [x,y] of b)if(r()<.7)tree(x,y+5,wood*H*(.17+.83*r()**2),gray(v));
 }
 ridge([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,true,0);
 ridge([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,true,0);
 ridge([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,true,0);
 ridge([[-.1,.39],[.19,.53],[.44,.591],[.60,.55],[.68,.58],[.87,.51],[1.05,.48]],91,false,.022);
 ridge([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,false,.035);
 ridge([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,false,.047);
 const snap=document.createElement('canvas');snap.width=W;snap.height=H;snap.getContext('2d').drawImage(c,0,0);
 for(let j=Math.floor(horizon);j<H;j+=2){
  let y=j-horizon,t=y/(H-horizon);g.drawImage(snap,0,horizon-y*.86,W,2,(r()-.5)*t*28,j,W,2);
  g.fillStyle='rgba(240,240,240,'+(.41-.09*t)+')';g.fillRect(0,j,W,2);
  for(let i=0;i<7;i++){let x=r()*W;line(x,j,x+r()*W*.14,j,'#ffffff42',1+r())}
  let l=(.11+.42*t)*W*r()**2;line(S-l*.5+(r()-.5)*W*.08,j,S+l*.47,j,'#ffffffaa',r()*2)
 }
 for(let side of [0,1]){
  let x=side*W,d=side?-1:1,base=side?.94:.87;
  poly([[x,H*base],[x+d*W*.42,H],[x,H]],'#292929');
  for(let i=0;i<74;i++){let z=r()**2*.42;tree(x+d*z*W,H*(base+(1-base)*z/.42)+.026*H,(.1+.36*r()**3)*H*(1-z/.42),gray(26+Math.round(r()*22)))}
 }
 let tone=g.createLinearGradient(0,H*.8,0,H);tone.addColorStop(0,'#12121200');tone.addColorStop(1,'#12121299');g.fillStyle=tone;g.fillRect(0,.8*H,W,H*.2)
 }
 const tex=new T.CanvasTexture(c);tex.anisotropy=4;tex.colorSpace=T.NoColorSpace;
 return tex
}
