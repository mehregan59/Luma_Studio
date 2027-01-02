import '../gallery/route.js';
import {fanSpec} from './fan.mjs';
export const defaults={globeBase:55,lunaTop:0,lunaPhoto:1,photoLayout:0,...globalThis.Wind.options,frame:true,matchBase:true,standInk:1,kit:0,smoothBack:false,smoothCap:false,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2000,look:0,cyan:1,magenta:1,yellow:1,strongDots:false,dimmer:10,manualCut:false,customCut:25,compact:true,cluster:false,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:['#293446','#f7f6f2','#8391a7','#ffffff'],pitch:.12,nozzle:.2,colour:0,x1:true,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:false,vertical:true,brace:true,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:false,invert:false,lock:false,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:true};
export const families=['Halo','Orbit','Luna','Globe','Fan'],feet=['Simple','Blade','Arch','Tulip','Cross','Loop','Reed','Eclipse','Line','Grove','Trunk','Minimal'],styles=['Plain','Pinstripe','Tide','Wood','Metal','Marble'];
export const plinths=['Simple','Blade','Arcade','Tulip','Lattice','Helix','Flute','Orrery','Line','Grove','Trunk','Minimal'];
export const grains=[['Cathedral','Straight grain','Burls'],['Brushed','Rust pits','Matte'],['Veined','Rough stone','Slate']];
export const materials=[[['Walnut','#96552f'],['Honey oak','#c6914f'],['Dark ash','#544031']],[['Steel','#a8b2bc'],['Brass','#c59b56'],['Copper','#bc7653']],[['Carrara','#e6e5e0'],['Nero','#282830'],['Verde','#20534a']]];
export function palette(p){
 const m=p.kit===2?p.cols[0]:p.style>2&&p.monoView?p.cols[0]:p.style>2?materials[p.style-3][[p.wood,p.metal,p.marble][p.style-3]][1]:p.cols[0],k=p.style===1?p.pin:p.style===2?p.tide:1;
 return [m,k>1||!p.matchBase&&p.standInk===1?p.cols[1]:m,k>2||!p.matchBase&&p.standInk===2?p.cols[2]:m,p.cols[3]]
}
export const pi=Math.PI,rad=a=>a*pi/180,polar=(r,a)=>[r*Math.cos(rad(a)),r*Math.sin(rad(a))],rnd=x=>+x.toFixed(2);
// Flameless LED tea lights behind a frameless picture. Planning heuristics shared with Photo art.
export const teaWarning='Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.';
export function teaLight(p,width,room){
 const r=p.teaD/2+.4,pitch=p.teaD+7.8,max=Math.max(0,Math.min(4,Math.floor((room-12+1e-6)/pitch)));
 const auto=Math.max(1,Math.min(4,Math.ceil(width/100))),count=Math.max(1,Math.min(max,p.teaCount||auto));
 const step=count>1?Math.max(pitch,Math.min(100,width/count,(room-12-pitch)/(count-1))):0;
 return {r,pitch,max,count,clipped:p.teaCount>max,centres:Array.from({length:count},(_,i)=>(2*i+1-count)*step/2)}
}
// Keep legacy snap geometry for fit samples, but every LED-lit frame in the editor uses screws.
export function ledFrameSettings(p){
 if(p.shape===3)return {...p,frame:false,fastener:1};
 if(p.frame===false)return {...p,kit:2};
 return p.kit===2&&p.frame!==true?p:{...p,fastener:1}
}
// Luna and Globe wrap the picture around a tower. The Fan (4) is a flat, frameless set of blades.
export const tubeShape=p=>p.shape===2||p.shape===3;
export function layout(p){
 if(p.shape===4){
  // The photo covers the open fan. Housing values come from a plain rectangle of that size and are not printed.
  const fan=fanSpec(p),flat=layout({...p,shape:0,kit:1,frame:true,w:fan.W,h:fan.H});
  return {...flat,fan,tea:null,route:{puck:true,name:'No built-in light',points:[],total:0,error:''},total:0,cutError:'',lightWidth:fan.W,lightHeight:fan.H}
 }
 let tube=tubeShape(p),circle=p.shape===1,round=tube||circle;
 const w=tube?p.diam:circle?p.d:p.w,globe=p.shape===3;
 const orb=w/2-Math.max(p.hi,p.edge);
 const neck=Math.min(.83*orb,Math.max(p.kit===1?36.7:p.kit===2?11+(p.teaD+7.8)/2:p.bend+2.6+p.gap+p.ledH,w*(p.globeBase??55)/200-p.edge));
 const angle=globe?pi-Math.asin(neck/orb):0;
 const towerH=globe?12-orb*Math.cos(angle):p.tall;
 const h=globe?towerH+w/2:tube?p.tall:circle?w:p.h;
 const R=globe?neck+p.edge:w/2,capA=R+9;
 // Keep the five mounting posts. A shallow cable tray takes the rear load.
 const A=globe?capA:round?Math.max(58,R+(tube?9:13)):Math.max(55,R+13),B=round?A:Math.max(56,h/2+13),X=A;
 const lift=-12.5;
 let posts=round?[53,115,180,245,307].map(a=>polar(A-(tube?5.8:6.45),a)):[[-A+16,B-6.5],[A-16,B-6.5],[-A+16,-B+6.5],[A-16,-B+6.5],[-A+6.5,0]];
 // The rear latches sit clear of the picture snaps, cable entry and diffuser tabs.
 const latches=round?(tube?[45,135,225,315]:[52,118,180,244,308]).map(a=>[...polar(A-5.8,a),a]):
 [[A-5.8,B-20,0],[A-5.8,-B+20,0],[-A+5.8,B-20,180],[-A+5.8,-B+20,180],[-A*.5,B-5.8,90],[A*.59,-B+5.8,270]];
 if(!p.fastener)posts=[];
 const tape=tube?p.tape:p.flatW,thick=tube?p.ledH:p.flatH;
 const dz=3.7+(p.kit||tube?8:Math.max(8,thick))+p.gap,D=dz+1,C=D+p.edge+.23,F=C+3.45;
 const zi=26+lift,zt=zi+h,ri=R-p.edge,rd=ri-1.6,rt=rd-1-p.gap-p.ledH;
 const bulge=()=>0,swell=0;
 const tea=p.kit===2?teaLight(p,tube?2*ri:w,tube?2*(ri-5):w):null;
 const route=tea?{puck:true,tea:true,name:tea.count+' × LED tea light'+(tea.count===1?'':'s')+(p.frame===true?' · framed':' · frameless'),points:[],total:0,error:tea.max<1?'Increase the size or reduce the LED diameter for an LED tea light.':''}:p.kit?{puck:true,name:'USB puck · Ø60 × 8 mm',points:[],total:0,error:tube&&rd-1<34?'Increase diameter for the puck and its cable.':''}:
 globalThis.Wind.flat({...p,w,h,kind:circle?'round':'rect',outline:circle?Array.from({length:180},(_,i)=>polar(R,2*i)):null,clearHeight:dz-3.6,radius:Math.min(w,h)/2-5-tape/2,core:tube?rt+.21:null,height:towerH-24,tape,thick,mounts:p.mounts,clipStep:p.clipStep,length:p.length,bend:p.bend,cut:p.cut});
 return {globe,orb,angle,towerH,tea,latches,tape,thick,lift,route,w,h,A,B,X,R,capA,tube,circle,round,posts,dz,D,C,F,zi,zt,ri,rd,rt,total:route.total,cutError:route.error,bulge,swell,lightWidth:globe?2*pi*orb:tube?2*pi*(ri+.7*swell):w,lightHeight:globe?angle*orb:h}
}
export function bedInfo(p,onlyPhoto=false){
 if(p.shape===4){const f=fanSpec(p),span=Math.ceil(Math.max(f.bladeL,f.stand&&!onlyPhoto?2*(f.ra+30):0));return {large:span>256,near:span>244,span}}
 const l=layout(p),{tube,circle,A,B,w,h,zt}=l;
 const upright=!tube&&p.vertical;
 const size=tube?Math.max(w,h):upright?Math.max(w,h+(circle&&p.brace?3:0)):Math.max(w,h);
 const outer=tube?Math.max(2*A+(p.stand===7?20:p.stand===1?17:p.stand===6?12:8),zt-21-l.lift+.3):Math.max(2*A+(p.stand===7?(circle?16:24):0),2*B);
 const standMax=p.stand>=8&&p.stand!==11?(tube?2*(A+4+(p.baseWidth-72)*.32):Math.max(p.baseDepth,p.baseRise+8)):0;
 const span=Math.ceil(Math.max(size,onlyPhoto?0:Math.max(outer,standMax)));
 const large=span>256,near=span>244||p.colour&&h>144&&!circle;
 return {large,near,span}
}

