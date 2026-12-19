const {sin,cos,abs}=Math; let shape=0;
const randtab=new Float32Array(65536);
let seed=1124;for(let i=0;i<65536;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;randtab[i]=seed/2147483648-1}
export function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),p=i+257*j;
 x-=i;y-=j;x*=x*(3-2*x);y*=y*(3-2*y);
 return (randtab[p&65535]*(1-x)+randtab[(p+1)&65535]*x)*(1-y)+(randtab[(p+257)&65535]*(1-x)+randtab[(p+258)&65535]*x)*y
}
const clamp=v=>Math.max(0,Math.min(v,1)), sq=x=>x*x;
export function marbleNoise(x,y){return noise(x*.065,y*.065)+.47*noise(.16*x,.16*y)+.21*noise(x*.36,y*.36)+.10*noise(x*.86,y*.86)+.05*noise(x*1.65,y*1.65)+.03*noise(x*4.9,y*4.9)}
function wood(u,v){
 const folds=v+1.39*noise(u/61,v/13)+.52*noise(u/24,v/8)+.22*noise(u/9.6,v/5);
 let layer=folds+.09*noise(u/6,folds/2)+.55*sin(u/26+v*.32);
 let n1=noise(u*.039,layer*.74),n2=noise(u*.12,layer*4.8),n3=noise(u*.31,layer*9.5);
 const knotU=((u+189.8)%104-47)/24,knotV=(folds-6.7+1.4*sin(u*.025))/2.7;
 let r=knotU*knotU+knotV*knotV;
 let warp=.8*Math.exp(-r)*sin(knotV*2);
 let t=layer*3.47+warp*4.6+.43*n1+1.7*noise(u*.015,layer*.28);
 let dark=clamp(sin(t)*.5+.5);
 const pore=Math.max(0,noise(u*.20,layer*6.48)-.32);
 const coarse=noise(u/50,folds*.28);
 return .99+.24*coarse+.12*n1+.115*n2+.065*n3+.044*sin(t*4.74)-.19*dark**6+.10*sin(t)-.44*pore-.17*Math.exp(-r*3)+.09*sin(9*r)*Math.exp(-r)
}
function steel(u,v,x,y,theta){
 const p=x*.034+y*.021;
 const reflex=.86+.19*sin(p*1.92)+.14*sin(p*4.32+1.3)+.25*Math.pow(Math.max(0,cos(p*2.15+.32)),12)-.21*Math.pow(Math.max(0,sin(p*3.25)),8);
 const spec=.85+.26*cos(2*theta+.2)+.27*Math.pow(Math.max(0,cos(4*theta-2)),6);
 const brush=.076*noise(u*.013,v*9)+.052*noise(u*.19,v*13)+.025*noise(u*.31,v*6);
 return .04+brush+(shape===1?.37*reflex+.63*spec:reflex)
}
function stone(x,y,variant){
 let u=x+.26*y, v=y-.27*x;
 const fog=marbleNoise(u*.38+12,v*.38+5);
 const distortion=marbleNoise(u,v)*.62+fog*.78;
 const trace=abs(sin((u+.83*v)*.105+distortion+noise(x*.027,y*.024+5)));
 const second=abs(sin((u-.56*v)*.144+distortion*1.6-.41));
 const mask=clamp(.65+.6*noise(u*.04,v*.053));
 let streak=(.27*Math.exp(-trace*9)+.42*Math.exp(-trace*37)+.19*Math.exp(-second*25))*mask;
 let vein=clamp(.58+.47*noise(u*.026,v*.031+62))*Math.exp(-trace*4);
 return variant===0?1+.047*fog+.055*distortion-streak-.13*vein:1+.16*fog+.16*distortion+4.4*streak+.7*vein
}

export {wood,steel,stone};