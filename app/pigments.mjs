import {mixer} from './colour.mjs';
import {packInk} from './compact.mjs';
import {layout} from './spec.mjs';
// Image spacing and extrusion width are separate settings.
export function grid(p,preview=false){
 const d=layout(p),u=d.w-2*p.band,v=d.h-2*p.band;
 const gap=Math.max(.06,p.pitch,preview?Math.sqrt(u*v/750000):0);
 return {u,v,m:Math.max(4,2*Math.floor(u/(2*gap)+1e-6)),n:Math.max(4,2*Math.floor(v/(2*gap)+1e-6))}
}
// Keep the full relief grid. Treat each pigment patch as a single colour
// decision so a narrow region cannot lose its entire toolpath during slicing.
export function patchSize(p,g){
 const count=(n,mm)=>Math.max(1,Math.ceil((p.strongDots?2:1.4)*p.nozzle*n/mm-1e-6));
 return [count(g.m,g.u),count(g.n,g.v)]
}
// Corners alone are insufficient for concave outlines: a notch can enter
// and leave between them. Reject any outline edge inside the open rectangle.
export function completePatchInside(outline,x0,y0,x1,y1){
 const inside=(x,y)=>{let yes=false;for(let k=0,l=outline.length-1;k<outline.length;l=k++){
  const [ax,ay]=outline[k],[bx,by]=outline[l];
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)yes=!yes;
 }return yes};
 if(![[x0,y0],[x1,y0],[x1,y1],[x0,y1]].every(([x,y])=>inside(x,y)))return false;
 const eps=1e-8,left=x0+eps,right=x1-eps,bottom=y0+eps,top=y1-eps;
 for(let k=0,l=outline.length-1;k<outline.length;l=k++){
  const [ax,ay]=outline[l],[bx,by]=outline[k];
  if(Math.max(ax,bx)<=left||Math.min(ax,bx)>=right||Math.max(ay,by)<=bottom||Math.min(ay,by)>=top)continue;
  let lo=0,hi=1;
  for(const [a,b,min,max] of [[ax,bx,left,right],[ay,by,bottom,top]]){
   const d=b-a;
   if(d===0){if(a<=min||a>=max){hi=-1;break}}
   else{const t0=(min-a)/d,t1=(max-a)/d;lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1))}
  }
  if(lo<hi)return false;
 }
 return true;
}
export function separate(p,img,preview=false,crop=null){
 if(p.shape===2||p.vertical)throw Error('Colour pictures must be flat.');
 const g=crop||grid(p,preview),{m,n,u,v}=g,[dx,dy]=patchSize(p,g);
 const out=new Uint8Array(m*n*3),rgb=img.rgb,z=new Float32Array((m+1)*(n+1));
 if(!rgb)throw Error('Choose a colour picture.');
 const encode=mixer(p),{ox=0,oy=0,full=g}=g;
 const sx=(img.w-1)/full.m,sy=(img.h-1)/full.n;
 const X=Int32Array.from({length:m+1},(_,x)=>3*Math.round((x+ox)*sx));
 const Y=Int32Array.from({length:n+1},(_,y)=>3*img.w*Math.round((full.n-y-oy)*sy));
 for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
  const k=Y[j]+X[i],r=rgb[k],g=rgb[k+1],b=rgb[k+2];
  const value=(.72*Math.max(r,g,b)+.28*(.2126*r+.7152*g+.0722*b))/255;
  z[j*(m+1)+i]=p.lo+(p.hi-p.lo)*(1-value)
 }
 const mix=p.blend??.78;
 function threshold(i,j){
  i+=ox;j+=oy;const scale=p.cluster?2:1;
  let h=Math.imul(Math.floor(i/(dx*scale))+4099*Math.floor(j/(dy*scale))+57,0x45d9f3b);
  h=Math.imul(h^(h>>>16),0x45d9f3b);
  return .5+((h>>>0)/4294967296-.5)*mix
 }
 // Fold the final partial row and column into the preceding patch. A
 // circular patch must fit entirely inside the rim. Corner samples receive
 // one quarter weight and shared edge samples receive half weight.
 for(let j=0,endY;j<n;j=endY){
  endY=j+2*dy>n?n:j+dy;
  const ry=p.shape===1?(Math.max(Math.abs(j-n/2),Math.abs(endY-n/2))*2/n)**2:0;
  for(let i=0,endX;i<m;i=endX){
   endX=i+2*dx>m?m:i+dx;
   if(p.colourOutline){
    if(!completePatchInside(p.colourOutline,u*(i/m-.5),v*(j/n-.5),u*(endX/m-.5),v*(endY/n-.5)))continue;
   }
   if(p.shape===1&&(Math.max(Math.abs(i-m/2),Math.abs(endX-m/2))*2/m)**2+ry>1)continue;
   let r=0,g=0,b=0;
   for(let y=j;y<=endY;y++){
    const wy=(y===j||y===endY)?.5:1;
    for(let x=i;x<=endX;x++){
     const w=(x===i||x===endX)?wy*.5:wy,k=Y[y]+X[x];
     r+=rgb[k]*w;g+=rgb[k+1]*w;b+=rgb[k+2]*w
    }
   }
   const norm=1/((endX-i)*(endY-j));
   r*=norm;g*=norm;b*=norm;
   const code=encode(r,g,b,threshold(i,j));
   const C=code&7,M=code>>3&7,Ydose=code>>6;
   for(let row=j;row<endY;row++)for(let col=i;col<endX;col++){
    const pos=(row*m+col)*3;
    out[pos]=C;out[pos+1]=M;out[pos+2]=Ydose
   }
  }
 }
 return {m,n,u,v,z,doses:out}
}
export function atField(g,u,v,ink,i){
 const x=Math.min(g.m,Math.max(0,g.m*u)),y=Math.min(g.n,Math.max(0,g.n*v));
 let a=Math.min(g.m-1,Math.floor(x)),b=Math.min(g.n-1,Math.floor(y)),k=(b*g.m+a)*3;
 ink[i]=g.doses[k];ink[i+1]=g.doses[k+1];ink[i+2]=g.doses[k+2];
 let j=b*(g.m+1)+a,dx=x-a,dy=y-b,N=g.m+1,z=g.z;
 return (z[j]*(1-dx)+z[j+1]*dx)*(1-dy)+(z[j+N]*(1-dx)+z[j+N+1]*dx)*dy
}
function band(p,D){
 const x=p.w/2,y=p.h/2,b=p.band,v=[],t=[];
 for(let h of [D,D+p.edge])for(let f of [0,b])v.push(-x+f,-y+f,h,x-f,-y+f,h,x-f,y-f,h,-x+f,y-f,h);
 function q(a,b,c,d){t.push(a,b,c,c,d,a)}
 for(let i=0;i<4;i++){let j=(i+1)%4;q(i,j,j+8,i+8);q(i+4,i+12,j+12,j+4);q(i,i+4,j+4,j);q(i+8,j+8,j+12,i+12)}
 return {name:'White margin',idx:0,v:Float32Array.from(v),t:Uint32Array.from(t)}
}
// Treat each channel as contiguous stepped spans. Combine equal spans across rows.
// As in the supplied Bambu project, these are positive colour bodies inside the white volume.
function channel(g,p,slot,D){
 const {m,n,u,v,doses}=g,rects=p.compact?packInk(g,slot,...patchSize(p,g)):[],round=p.shape===1;
 if(!p.compact){
 let prev=new Map();
 for(let j=0;j<n;j++){
  const cur=new Map();let start=-1,key=-1;
  for(let i=0;i<=m;i++){
   let k=(i+j*m)*3,r=0;
   if(i<m&&doses[k+slot]&&(!round||((Math.abs(i+.5-m/2)+.5)*2/m)**2+((Math.abs(j+.5-n/2)+.5)*2/n)**2<=1)){
    const z=(slot?doses[k]:0)+(slot>1?doses[k+1]:0);
    r=8*z+doses[k+slot]
   }
   if(key===r)continue;
   if(start>=0&&key>0){
    const tag=(start*(m+1)+i)*64+key;
    let a=prev.get(tag);
    if(a!==undefined)rects[a+3]=j+1;
    else{a=rects.length;rects.push(start,i,j,j+1,key)}
    cur.set(tag,a)
   }
   key=r;start=i
  }
  prev=cur
 }
 }
 const L=rects.length/5;
 if(!L)return null;
 const pts=new Float32Array(L*24),tri=new Uint32Array(L*36);
 const order=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];
 for(let i=0;i<L;i++){
  let h=i*5,x0=u*(rects[h]/m-.5),x1=u*(rects[h+1]/m-.5),y0=v*(rects[h+2]/n-.5),y1=v*(rects[h+3]/n-.5),
  code=rects[h+4],b=D+.2+(code>>3)*.10,t=b+(code%8)*.10;
  pts.set([x0,y0,b,x1,y0,b,x1,y1,b,x0,y1,b,x0,y0,t,x1,y0,t,x1,y1,t,x0,y1,t],24*i);
  for(let k=0;k<36;k++)tri[i*36+k]=8*i+order[k]
 }
 return {name:['Cyan','Magenta','Yellow'][slot],idx:slot+1,v:pts,t:tri}
}
export function flatPieces(p,g,white,D){
 let pieces=[{idx:0,name:'White relief',v:white.v,t:white.t}];
 if(!p.shape)pieces.push(band(p,D));
 for(let k=0;k<3;k++){
  if(p.lazy){
   let i=k;while(i<g.doses.length&&!g.doses[i])i+=3;
   if(i<g.doses.length)pieces.push({idx:k+1,make:()=>channel(g,p,k,D)})
  }else{
   const q=channel(g,p,k,D);if(q)pieces.push(q)
  }
 }
 return pieces
}
