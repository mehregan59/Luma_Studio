(()=>{var dd=Object.create;var zc=Object.defineProperty;var fd=Object.getOwnPropertyDescriptor;var pd=Object.getOwnPropertyNames;var md=Object.getPrototypeOf,gd=Object.prototype.hasOwnProperty;var _d=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var yd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of pd(t))!gd.call(n,s)&&s!==e&&zc(n,s,{get:()=>t[s],enumerable:!(i=fd(t,s))||i.enumerable});return n};var xd=(n,t,e)=>(e=n!=null?dd(md(n)):{},yd(t||!n||!n.__esModule?zc(e,"default",{value:n,enumerable:!0}):e,n));var _h=_d(($y,ga)=>{"use strict";var on=Math.PI*2,xi=(n,t,e)=>Math.max(t,Math.min(n,e)),rn=(n,t,e)=>n+(t-n)*e,_a=n=>n-Math.floor(n),rh=(n,t)=>(n%t+t)%t,eh=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],oh=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],Od=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]],ya=n=>n>=15&&n<=25,vi=32,Bd=30,zd=31,Hd=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],Ve=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,In=n=>Ve(n)||n.i===2||n.i===5,Yr=n=>Ve({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Vd(n){let[,,,t,e,i,s,r,o,a]=oh[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(ya(n)?Od[n-15]:eh[n]||eh[3]).slice(),low:1,high:2.8,photoLayout:0,picture:Hd[n],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:!1,glow:0,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:In({i:n})?6:8,tapeH:In({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===vi?60:80,brightness:100,origin:n,frame:n===vi?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:Wd[0][1].slice()}}var ir=n=>Math.round(n*100)/100;function yi(n){return Ve(n)&&n.frame===2}function Gd(n){yi(n)&&(n.w=ir(n.recessW-2*n.gap),n.h=ir(n.recessH-2*n.gap))}var Wd=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function qr(n){let t=n.teaD+7.8,e=yi(n)?n.sightW:n.w-2*n.lip,i=yi(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(s,n.teaCount||r)),a=n.teaCount>s,l=i>105,h=e/o>100,u=(yi(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,p=l||h||u,f=[];a&&f.push("Reduced to "+o+" to fit this width."),h&&(f.push("The edges may look dark."),s>=r&&f.push("Try "+r+" LED tea lights.")),l&&f.push("The top may look dark even with more lights along the base."),u&&!h&&!l&&f.push("The image may look dark at this distance."),p?f.push(yi(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):f.push("Allow for a soft glow. Test brightness with your actual LED and print.");let _=f.join(" "),d=o>1?(e-12-t)/(o-1):100,x=Math.max(t,Math.min(100,e/o,d));return{pitch:t,spacing:x,maxCount:s,suggested:r,count:o,tall:l,wide:h,deep:u,clipped:a,dim:p,tip:_}}function Xd(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,o=-r-n.setback-i,a=r+13,l=o-i-12,h=[a,r,-r,o+i,o,o-i,l],u=qr(n),p=u.count,f=u.spacing*(p-1)/2,_=Array.from({length:p},(S,R)=>(2*R+1-p)*u.spacing/2),d=Math.max(f+i+6+(n.spread-38)*.24,t.W*n.spread/200),x=[10,20,20,i+3+f,i+3+f,i+3+f,10],m=(S,R)=>{let E=(S+R)/6,A=n.teaStyle===1?rn(n.plan[S],n.plan[S+1],R):jr({i:14,r:n.plan},E),L=x;return rn(rn(L[S],L[S+1],R),d,A)},g=[],P=[12,10,12,16,16,12],w=0;for(let S=0;S<6;S++)for(let R=0;R<=P[S];R++){if(R===0&&S)continue;let E=R/P[S],A=rn(h[S],h[S+1],E),L=m(S,E);g.push({x:L,d:A,stage:S+E}),w=Math.max(w,2*L)}for(let S of[1,-1]){let R=S*s,E=g.findIndex(y=>y.d<R);if(Math.abs(g[E-1].d-R)<1e-5||Math.abs(g[E].d-R)<1e-5)continue;let{x:A,stage:L}=g[E-1],B=(R-g[E-1].d)/(g[E].d-g[E-1].d);g.splice(E,0,{x:rn(A,g[E].x,B),stage:rn(L,g[E].stage,B),d:R})}return{r:e,A:i,slot:s,lip:r,center:o,front:a,back:l,z:h,max:d,rows:g,maxWidth:w,depth:a-l,half:m,guide:u,count:p,extra:f,limits:x,centres:_}}function Wr(n){let t=yi(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:r+n.high+2.35+4*Math.max(...n.mould),l=o+a,h=!!n.stand,u=n.i===vi?n.w*.5*Math.tan(n.arc*Math.PI/360):n.i===9&&n.power>=2?r:0,p=l-(e?0:u),f=n.arc*Math.PI/360,_=u&&!e?Math.min(8,n.bezel**2*Math.sin(f)/(4*n.w*Math.cos(f)**3)):0,d=(a-(e?0:u)-o-_)/2,x=h&&n.stand===7,m=x?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,g=p+(n.i===vi?.5/Math.cos(f):e&&n.stand!==3?.5:.8)+_,P=e&&n.stand!==3?9:5,w=x?Math.max(g+(e?26:10),s*([11,27,30].includes(n.i)?.34:.28)):g+n.reach,S=h?n.lift:0,R={W:i,H:s,curve:r,depth:o,front:a,seat:l,width:m,reach:w,slot:g,foot:S,stand:h,lip:P,bare:e,bow:u,mid:d};if(h&&n.stand===3){let E=Xd(n,R);Object.assign(R,{tea:E,reach:E.depth,width:E.maxWidth,foot:n.teaBase})}return R}function sr(n,t=n.power){return t===0?3.6+Math.max(8,n.tapeH)+6+1.5:t===1?3.6+8+6+1.5:5}function ma(n){if(!Ve(n))return"";if(yi(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function xa(n){if(n.power===4){let i=qr(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:ir(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=Xr(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var nh=new WeakMap;function va(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!Ve(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[h,u]of[[l,0],[l,1],[0,l],[1,l]]){let p=rr(n,h,u);o=Math.min(o,Math.hypot(p[0],(p[1]-.5)*n.h-r))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=o,i=r)}return[e,i]}function Yd(n){if(Ve(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(on*s);t.push([r,-n.h/2+o]),e.unshift([r,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function Xr(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(h=>n[h])].join("/"),e=nh.get(n);if(e&&e.key===t)return e.value;let[i,s]=In(n)?va(n):[0,0],r=In(n)?null:Math.max(n.bend,xi(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=In(n)?Yd(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(Ve(n)?Wr(n).depth:sr(n))-3.6,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return nh.set(n,{key:t,value:l}),l}var qd="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function ah(n){let t=xa(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,s),h=jr(n,l);if(h<o&&(o=h,r=l),l===s)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function ba(n){if(!Yr(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===vi&&(n.frame||n.power!==3))return lh;if(n.i===27&&n.stand===3)return jd;if(ma(n))return ma(n);if(Ve(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(qr(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=Wr(n);return n.teaH-4<(e.H-(yi(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(Ve(n)){if(!n.frame)return ch;let e=Wr(n).depth;if(e+1e-6<sr(n))return"This light needs "+ir(sr(n))+" mm behind the insert. Only "+ir(e)+" mm is available."}if(In(n)&&n.power===1&&va(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return qd;let t=xa(n);if(n.power===0&&Xr(n).error)return Xr(n).error;if(!In(n)){let e=ah(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var jd="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",lh="Book uses daylight and a frameless fold. Add a matching folded stand if desired.",ch="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function hh(n,t){let e={...n,power:t};return Ve(n)&&t<2&&(e.fastener=1),Ve(n)&&t===4?(e.stand=3,e):(Ve(n)&&e.stand===3&&(e.stand=7),Ve(n)&&t!==3&&n.frame===1&&(t<2&&[26,28].includes(n.i)&&n.bezel===16&&(e.bezel=22),e.depth=Math.max(n.depth,Math.ceil(sr(n,t)))),e)}function Zd(n,t){if(!Yr(n.i).includes(t))return"Unavailable for this shape.";if(n.i===vi&&t!==3)return lh;if(t===3||t===2)return"";if(Ve(n)&&!n.frame&&t<2)return ch;let e=hh(n,t),i=ba(e);return t===0&&In(e)&&i&&i===Xr(e).error?"":i}function uh(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return xi((i-(e?3:10))/s,0,1)}function dh(n,t,e){return rn(4,rn(n.high,n.low,e),uh(n,t))}function $d(n){let t=on/5,e=rh(n-Math.PI/2,t),i=e<=t/2?e:t-e,s=.55*Math.cos(t/2),r=.55*Math.sin(t/2);return r/(Math.cos(i)*r-Math.sin(i)*(s-1))}function Kd(n,t,e){let i=2*t-1,s=2*e-1,r=Math.max(Math.abs(i),Math.abs(s));if(r<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=u=>1.5*u-.5*u*u*u,l=Math.abs(i)>=Math.abs(s)?(i>0?-.1:1.1)*Math.PI+o*a(s/i):s>0?.5*Math.PI-2*o*a(i/s):1.5*Math.PI-o*a(i/s),h=r*$d(l);return[h*Math.cos(l)/.9510565*n.w/2,(h*Math.sin(l)+.809017)/1.809017,0]}function fh(n){if(n.i!==zd)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function rr(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s);if(n.i===14)return[(t-.5)*n.w*jr(n,e),e,0];if(n.i===Bd)return Kd(n,t,e);let o=0,a=1,l=0;if(n.i===9){let u=n.arc*Math.PI/360,p=n.w/(2*Math.sin(u));l=Math.sqrt(p*p-(i*n.w*.5)**2)-p*Math.cos(u)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*r**1.25,a=.66+.34*Math.sqrt(1-(2*r-1)**2);else if(n.i===12)o=Math.max(0,r-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-r*r),a=1-o;else if(n.i===26){let u=r*.9396926;o=((u<=.3288924?Math.sqrt(.1225-u*u):u/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-u*u)-.119707)/.880293}else if(n.i===27)o=.5*r,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-r*r),a=.5+.5*(1-r)**1.25;else if(n.i===29){let u=r>=.1?.36*Math.sqrt(Math.max(0,1-((r-.55)/.45)**2)):-1;a=Math.max(r<.52?.55+.45*Math.sqrt(1-(r/.52)**2):0,u<0?0:.36+u),o=r>.55?.36-u:0}else n.i===vi&&(l=s*n.w*.5*Math.tan(n.arc*Math.PI/360));let h=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,rn(o-h,a+h,e),l]}function jr(n,t){let e=xi(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return rn(r,o,s);let a=(u,p)=>u*p>0?2*u*p/(u+p):0,l=i===0?o-r:a(r-n.r[i-1],o-r),h=i===5?o-r:a(o-r,n.r[i+2]-o);return r+s*(l+s*(3*(o-r)-2*l-h+s*(l+h-2*(o-r))))}function Jd(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,xi(n.w*.166,21,35))+2*n.tapeH+12)}function Oi(n,t,e){let i=n.sides,s=t-n.twist/360*on*(e-.5),r=n.w/2*jr(n,e);if(i>=3){let o=rh(s+Math.PI/i,on/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=rn(1,a,.72)),r*=a}if(n.ribs){let o=n.ribs*(s+(n.i===19?.3*Math.sin(on*e):0));r*=n.i===18?1-.2*Math.abs(_a(o/on)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return n.i!==3&&(n.power===0||n.power===1||n.power===2)&&(r=rn(Jd(n)/2+4,r,uh(n,e))),r}function Qd(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=Oi(n,on*s/96,0);for(let o=1;o<=90;o++){let a=Oi(n,on*s/96,o/90);t=Math.max(t,Math.abs(a-r)*90/n.h),e=Math.max(e,2*a,2*r),i=Math.min(i,a,r),r=a}}return{slope:Math.round(Math.atan(t)*360/on),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function ih(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=In(n)?e:_a(.5+(gh(n,e,i)-.5)*(s?1:n.repeats)),o=Math.floor(r*(t.w-1)),a=Math.floor((1-i)*(t.h-1)),l=(o+a*t.w)*4,h=s?1:n.contrast,u=t.rgba,p=xi(((u[l]*.2126+u[l+1]*.7152+u[l+2]*.0722)/255-.5)*h+.5,0,1);return rn(.52,p,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function ph(n){if(Ve(n)){let s=4*Math.ceil(n.w/.5/4),r=Math.ceil(n.h/.5);return{cols:s,rows:r,triangles:4*(s*r+s+r)}}let t=n.sides||6,e=Math.ceil(xi(Math.PI*n.w/.95,260,650)/t)*t,i=Math.ceil(xi(n.h/.72,130,340));return{cols:e,rows:i,triangles:4*e*(i+1)}}function tf(n,t){if(!Ve(n)&&n.i!==6&&!ya(n.i))throw Error("Use Create shape to make a test shell.");if(!Yr(n.i).includes(n.power)||![14,27].includes(n.holder)||ba(n))throw Error("Review the lighting fit.");let{cols:e,rows:i,triangles:s}=ph(n),r=new ArrayBuffer(84+50*s),o=new DataView(r);o.setUint32(80,s,!0);let a=84;function l(d){o.setFloat32(a,d,!0),a+=4}function h(d,x,m){let g=x[0]-d[0],P=x[1]-d[1],w=x[2]-d[2],S=m[0]-d[0],R=m[1]-d[1],E=m[2]-d[2],A=P*E-w*R,L=w*S-g*E,B=g*R-P*S,y=Math.hypot(A,L,B);if(!(y>1e-10))throw Error("Degenerate face. Change the outline.");l(A/y),l(L/y),l(B/y);for(let M of[d,x,m])l(M[0]),l(M[1]),l(M[2]);a+=2}if(Ve(n)){let d=(m,g,P,w)=>{h(m,g,P),h(m,P,w)},x;for(let m=0;m<=i;m++){let g=[];for(let P=0;P<=e;P++){let w=P/e,[S,R,E]=rr(n,w,m/i),A=R*n.h,L=rn(n.high,n.low,ih(n,t,xi(S/n.w+.5,0,1),R)),B=[S,A,E],y=[S,A,E+L];if(g.push([B,y]),P){let[M,F]=g[P-1];if(m===0&&d(M,B,y,F),m===i&&d(M,F,y,B),m){let[C,N]=x[P-1],[c,b]=x[P];d(N,b,y,F),d(C,M,B,c)}}if(m&&(!P||P===e)){let[M,F]=x[P];P?d(M,B,y,F):d(M,F,y,B)}}x=g}if(a!==r.byteLength)throw Error("Incomplete file.");return r}function u(d){let x=[],m=[],g=d/i,P=g*n.h;for(let w=0;w<e;w++){let S=w/e,R=on*(S-.5),E=Oi(n,R,g),A=Math.sin(R),L=-Math.cos(R),B=E-dh(n,g,ih(n,t,S,g));if(!(B>1))throw Error("Increase the neck diameter.");x.push([A*E,L*E,P]),m.push([A*B,L*B,P])}return[x,m]}function p(d,x){for(let m=0;m<e;m++){let g=(m+1)%e;h(d[m],d[g],x[g]),h(d[m],x[g],x[m])}}let[f,_]=u(0);p(_,f);for(let d=1;d<=i;d++){let[x,m]=u(d);p(f,x),p(m,_),f=x,_=m}if(p(f,_),a!==r.byteLength)throw Error("Incomplete file.");return r}typeof ga<"u"&&(ga.exports={photoWindow:fh,bedside:ya,isArt:Ve,gallery:oh,lightCircle:va,teaSizing:qr,artSize:Wr,frameIssue:ma,withLight:hh,choiceIssue:Zd,minTray:sr,syncInsert:Gd,throat:ah,start:Vd,analyse:Qd,testSTL:tf,dimensions:ph,hardware:xa,fitIssue:ba,allowed:Yr,tilePoint:rr,radius:Oi,wall:dh});function ef(n){if(In(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*on,r=Oi(n,s,.5),o=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function nf(n){let t=[],e=(i,s)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin(on*i)];let[r,o]=rr(n,i,s);return[r,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:ef,outline:nf,radius:Oi,panel:In,tilePoint:rr,isArt:Ve,photoWindow:fh,BOOK:vi};var sh=new WeakMap;function mh(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=sh.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let h=(l/s-.5)*on,u=Oi(n,h,.5),p=[u*Math.sin(h),-u*Math.cos(h)];r&&i.push(i.at(-1)+Math.hypot(p[0]-r[0],p[1]-r[1])),r=p}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return sh.set(n,a),a}function gh(n,t,e){let i=_a(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=mh(n).lengths;return rn(r[s],r[s+1],i-s)}function sf(n,t,e){let i=mh(n).lengths,s=0,r=720;for(;r-s>1;){let a=s+r>>1;i[a]>t?r=a:s=a}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*on+n.twist/360*on*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:gh,photoAngle:sf})});(()=>{let n=(C,N,c)=>Math.max(N,Math.min(C,c));function t(C,N,c,b,{zoom:k=1,x:T=0,y:U=0,rotation:v=0}={}){let G=v%180!==0,$=G?N:C,J=G?C:N,X=Math.max(c/$,b/J)*Math.max(.05,k);return{scale:X,cx:c*(.5+T),cy:b*(.5+U),width:C*X,height:N*X}}function e(C,N,c,b,k={},T=null){let U=T?.w||N.naturalWidth||N.width,v=T?.h||N.naturalHeight||N.height,G=t(U,v,c,b,k);return C.save(),C.translate(G.cx,G.cy),C.rotate((k.rotation||0)*Math.PI/180),C.scale(k.mirror?-G.scale:G.scale,G.scale),T?C.drawImage(N,T.x,T.y,U,v,-U/2,-v/2,U,v):C.drawImage(N,-U/2,-v/2),C.restore(),G}function i(C,N,c,b=0){let k=b%180!==0,T=C.naturalWidth||C.width,U=C.naturalHeight||C.height,v=k?U:T,G=k?T:U;return n(Math.min(N/v,c/G)/Math.max(N/v,c/G),.05,5)}function s(C,N,c){if(C.__lumaCropBound)return;C.__lumaCropBound=!0,C.style.touchAction="none",C.tabIndex=0;let b,k=()=>{let T=C.getBoundingClientRect(),U=Math.min(T.width/C.width,T.height/C.height);return{w:C.width*U,h:C.height*U}};C.onpointerdown=T=>{C.setPointerCapture(T.pointerId),b={x:T.clientX,y:T.clientY,...N()}},C.onpointermove=T=>{if(!b)return;let U=k();c({x:n(b.xOffset+(T.clientX-b.x)/U.w,-1,1),y:n(b.yOffset+(T.clientY-b.y)/U.h,-1,1)})},C.onpointerup=C.onpointercancel=C.onlostpointercapture=()=>b=null,C.onwheel=T=>{T.preventDefault(),c({zoom:n(N().zoom*Math.exp(-T.deltaY*.0015),.05,5)})},C.onkeydown=T=>{let U=N(),v={ArrowLeft:{x:U.xOffset-.02},ArrowRight:{x:U.xOffset+.02},ArrowUp:{y:U.yOffset-.02},ArrowDown:{y:U.yOffset+.02},"+":{zoom:U.zoom+.05},"-":{zoom:U.zoom-.05}}[T.key];v&&(T.preventDefault(),c(v))}}function r(C){if(!Number.isInteger(C)||C<1||C>4)throw Error("Choose up to four photos.");return C}function o(C){return[0,1,2].includes(C)?C:0}function a(C,N=0){return r(C),N=o(N),Array.from({length:C},(c,b)=>N===1?{x:0,y:b/C,w:1,h:1/C}:N===2&&C>2?{x:b===2&&C===3?0:b%2/2,y:Math.floor(b/2)/2,w:b===2&&C===3?1:.5,h:.5}:{x:b/C,y:0,w:1/C,h:1})}function l(C,N,c,b){c=n(c,0,1-Number.EPSILON),b=n(b,0,1-Number.EPSILON);let k=a(C,N);return Math.max(0,k.findIndex(T=>c>=T.x&&c<T.x+T.w&&b>=T.y&&b<T.y+T.h))}function h(C,N,c,b,k,T=0,U=!1,v=0,G=0){let $=a(N.length,T);return $.forEach((J,X)=>{let tt=c[X]||{},ht=J.x*b-v,_t=J.y*k-G,pt=J.w*b,wt=J.h*k;C.save(),C.beginPath(),C.rect(ht,_t,pt,wt),C.clip(),C.translate(ht,_t),e(C,N[X],pt,wt,{zoom:tt.zoom,x:U?(tt.offset||0)/100:tt.dx,y:U?(tt.vertical||0)/100:tt.dy,rotation:tt.rotation,mirror:tt.mirror}),C.restore()}),$}function u(C,N,c,b="segment"){return C?"<p>"+(C>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+b+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:C},(k,T)=>'<button style="min-width:0;white-space:normal" class="'+(T===c?"active":"")+'" data-photo-index="'+T+'" aria-pressed="'+(T===c)+'">Photo '+(T+1)+"</button>").join("")+'</div><div class="'+b+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(C>1?'<h3>Photo layout</h3><div class="'+b+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((k,T)=>'<button style="min-width:0;white-space:normal" class="'+(T===o(N)?"active":"")+'" data-photo-layout="'+T+'" aria-pressed="'+(T===o(N))+'">'+k+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function p(C,N,c,b,k,T){let U=a(b,k)[T];C.save(),C.strokeStyle="#c78024",C.lineWidth=Math.max(2,N/180),C.strokeRect(U.x*N+1,U.y*c+1,U.w*N-2,U.h*c-2),C.restore()}let f="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function _(C,N=!1){if(C===void 0)return[];if(!Array.isArray(C)||C.length>4)throw Error("Invalid photo crops.");return C.map(c=>{let b={};for(let[k,T,U,v]of N?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1],["tone",-.5,.5,0],["gamma",.4,2.6,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let G=c[k]??v;if(!Number.isFinite(G)||G<T||G>U)throw Error("Invalid photo crops.");b[k]=G}return b.rotation=[0,90,180,270].includes(c.rotation)?c.rotation:0,b.mirror=c.mirror===!0,b.invert=c.invert===!0,b.auto=c.auto===!0,b})}let d=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),x=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function m(C={}){return{...x(),zoom:C.zoom??1,x:(C.offset??0)/100,y:(C.vertical??0)/100,rotation:C.rotation??0,mirror:C.mirror===!0,contrast:C.contrast??1,brightness:C.tone??0,gamma:C.gamma??1,invert:C.invert===!0,auto:C.auto===!0}}function g(C={}){return{...x(),zoom:C.zoom??1,x:C.dx??0,y:C.dy??0,rotation:C.rotation??0,mirror:C.mirror===!0,brightness:C.brightness??0,contrast:C.contrast??1,gamma:C.gamma??1,invert:C.invert===!0,auto:C.auto===!0}}function P(C){return{zoom:C.zoom,offset:C.x*100,vertical:C.y*100,contrast:C.contrast,tone:C.brightness??0,gamma:C.gamma??1,invert:C.invert===!0,rotation:C.rotation,mirror:C.mirror,auto:C.auto===!0}}function w(C){return{zoom:C.zoom,dx:C.x,dy:C.y,brightness:C.brightness,contrast:C.contrast,gamma:C.gamma,invert:C.invert,rotation:C.rotation,mirror:C.mirror,auto:C.auto===!0}}function S(){d.photos.splice(0),d.edits=[],d.layout=0,d.active=0,d.layoutAuto=!0}function R(C,N,c){return C.length<2?0:C.length===2?N>=c?0:1:2}function E(C,N){let c=d.photos;if(!c.length)return;d.layoutAuto&&(d.layout=R(c.map(k=>k.img),C,N));let b=a(c.length,d.layout);d.edits=Array.from({length:c.length},(k,T)=>{let U=d.edits[T]||x();return U.auto&&(U.zoom=i(c[T].img,C*b[T].w,N*b[T].h,U.rotation),U.x=U.y=0),U})}let A=C=>!C||!(C.tone||C.invert||(C.gamma??1)!==1);function L(C,N,c,b){let k=typeof b=="function"?null:b;if(k&&A(k))return;let T=C.getImageData(0,0,N,c),U=T.data;for(let v=0;v<c;v++)for(let G=0;G<N;G++){let $=k||b(G/N,v/c);if(A($))continue;let J=4*(v*N+G),X=1/($.gamma??1);for(let tt=0;tt<3;tt++){let ht=n(U[J+tt]/255+($.tone||0),0,1)**X;$.invert&&(ht=1-ht),U[J+tt]=Math.round(255*ht)}}C.putImageData(T,0,0)}let B=3;function y(C,N,c,b,k=0){if(!C.length)return[];let T=a(C.length,k);return C.map((U,v)=>{let G=N[v]||{},$=U.naturalWidth||U.width,J=U.naturalHeight||U.height;return 1/t($,J,c*T[v].w,b*T[v].h,{zoom:G.zoom,rotation:G.rotation}).scale})}function M(C,N,c,b,k=0){return y(C,N,c,b,k).map((T,U)=>T<B?U+1:0).filter(Boolean)}function F(C,N,c,b,k=0,T="note warn"){let U=M(C,N,c,b,k);return U.length?'<p class="'+T+'" data-low-resolution>'+(C.length>1?"Photo "+U.join(", ")+" has too few pixels for this size and may print soft.":"This photo has too few pixels for this size and may print soft.")+" Use a larger original, zoom out or make the design smaller.</p>":""}globalThis.LumaPhoto={tones:L,density:y,softPhotos:M,softNote:F,sharpEnough:B,placement:t,draw:e,fit:i,bind:s,warning:f,readEdits:_,checkCount:r,readLayout:o,slots:a,slotAt:l,compose:h,layoutControls:u,outlineSelection:p,session:d,fromGallery:m,fromDIY:g,toGallery:P,toDIY:w,clearSession:S,adapt:E,autoLayout:R,wrapWidth:C=>globalThis.LumaGallerySurface.wrapWidth(C),outline:C=>globalThis.LumaGallerySurface.outline(C)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=c=>Math.round(c*100)/100,e=(c,b,k)=>{let T=U=>.5*(U*Math.hypot(U,k)+k*k*Math.asinh(U/k));return(T(b)-T(c))/k};function i(c){let{radius:b,core:k,height:T,tape:U,cut:v,bend:G,cy:$=0,mounts:J=1,clipStep:X=40,clear:tt=5.25,turnCount:ht,sx:_t=1,sy:pt=1}=c,wt=k!=null,Bt=ht,Et=wt?k:G+U/2+1,Pt=U+(J?wt?5:tt:3),W=wt?(T-U)/Bt:(b-Et)/Bt,re=ot=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:wt,error:ot});if(!Number.isInteger(Bt)||Bt<1||Bt>30)return re("Choose a whole turn count from 1 to 30.");if(k!=null&&k<G||W<Pt)return re("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Ht=Math.max(256,256*Bt),Nt=ot=>Array.from({length:Ht+1},(yt,ut)=>{let mt=ut/Ht,It=-Math.PI/2+n*Bt*(wt?mt:mt-1),kt=wt?Et:Et+Bt*ot*mt;return[_t*kt*Math.cos(It),$+pt*kt*Math.sin(It),wt?Bt*ot*mt:0,It,wt?It:It-Math.atan2(ot/n,kt)]}),Dt=ot=>ot.slice(1).reduce((yt,ut,mt)=>yt+Math.hypot(...ut.slice(0,3).map((It,kt)=>It-ot[mt][kt])),0),ee=Math.min(1e4,c.length),Gt=Dt(Nt(Pt)),z=Dt(Nt(W)),I=t(Math.floor((Math.min(ee,z)+1e-7)/v)*v);if(!Number.isFinite(I)||I<Gt-1e-4)return re("Selected turns need at least "+Math.ceil(Gt/v)*v+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let Z=Pt,lt=W;for(let ot=0;ot<38;ot++){let yt=(Z+lt)/2;Dt(Nt(yt))<I?Z=yt:lt=yt}let et=(Z+lt)/2,nt=Nt(et),bt=[],ft=Math.min(13,I/6);if(J){let ot=Math.max(2,Math.ceil(I/X)),yt=1,ut=0;for(let mt=0;mt<ot;mt++){let It=ft+mt*(I-2*ft)/(ot-1);for(;yt<nt.length-1&&ut+Math.hypot(...nt[yt].slice(0,3).map((Vt,Y)=>Vt-nt[yt-1][Y]))<It;)ut+=Math.hypot(...nt[yt].slice(0,3).map((Vt,Y)=>Vt-nt[yt-1][Y])),yt++;let kt=nt[yt-1],At=nt[yt],te=Math.hypot(...At.slice(0,3).map((Vt,Y)=>Vt-kt[Y])),Xt=(It-ut)/te;bt.push([kt[0]+Xt*(At[0]-kt[0]),kt[1]+Xt*(At[1]-kt[1]),kt[4]+Xt*(At[4]-kt[4]),kt[2]+Xt*(At[2]-kt[2])])}}return{points:nt,clips:bt,tower:wt,total:I,capacity:Math.floor(z),turns:Bt,pitch:t(et),inner:Et,outer:wt?Et:Et+Bt*et,cy:$,rise:wt?Bt*et:0,error:"",sparse:et>30,name:wt?"Continuous helix":_t!==1||pt!==1?"Oval":"Centre-out spiral"}}function s(c){if(c.turnCount)return i(c);let{radius:b,core:k,height:T,tape:U,thick:v,length:G=2e3,cut:$=25,bend:J=20,cy:X=0,clear:tt=5.25,mounts:ht=1,clipStep:_t=40}=c,pt=k!=null,wt=J+U/2+1,Bt=U+(ht?tt:3),Et=Math.max(0,b||0),Pt=pt?k:wt,W=Math.max(0,T-U),re=U+(ht?5:3),Ht=Math.max(0,Math.floor(pt?k<J||!W?0:W*Math.hypot(n*Pt,re)/re:Et<=wt?0:e(wt,Et,Bt/n))),Nt=Math.round(100*$),Dt=Nt>0?Math.floor(Math.min(1e4,G,Ht)*100/Nt)*Nt/100:0,ee=Dt===0||Dt>Ht?"Space for "+Ht+" mm. "+(Dt?"A "+Dt+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!pt&&Et<=wt&&(ee="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),pt&&k<J&&(ee="Core radius "+t(k)+" mm is below the selected "+J+" mm minimum. Increase the diameter or change the light."),!ee&&pt&&Dt<n*Pt*.94&&(ee="Too short for one wrap. Choose at least "+Math.ceil(n*Pt)+" mm."),!ee&&!pt&&Dt<Math.PI*wt*1.18&&(ee="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Gt=[],z=ee?0:Dt,I=0,Z=0,lt=0,et=0;if(z&&pt)et=Math.min(W,z*.29),Z=Math.sqrt(z*z-et*et)/(n*Pt),I=et/Z,lt=Pt;else if(z){let ft=Bt,ot=32;for(let yt=0;yt<28;yt++){let ut=(ft+ot)/2;e(wt,Et,ut/n)>=z?ft=ut:ot=ut}I=ft,ft=wt,ot=Et;for(let yt=0;yt<29;yt++){let ut=(ft+ot)/2;e(wt,ut,I/n)<z?ft=ut:ot=ut}lt=(ft+ot)/2,Z=(lt-wt)/I}if(z){let ft=Math.max(96,Math.ceil(Z*130),Math.ceil(z/3.2));for(let ot=0;ot<=ft;ot++){let yt=ot/ft,ut=-Math.PI/2+n*Z*(pt?yt:yt-1),mt=pt?Pt:wt+(lt-wt)*yt;Gt.push([mt*Math.cos(ut),X+mt*Math.sin(ut),yt*et,ut,pt?ut:ut-Math.atan2(I/n,mt)])}}let nt=[];if(ht&&Gt.length){let ft=Math.max(2,Math.ceil(z/_t)),ot=Math.min(13,z/6);for(let yt=0;yt<ft;yt++){let ut=ot+yt*(z-2*ot)/(ft-1),mt=I/n;if(pt){let Xt=ut/z,Vt=-Math.PI/2+n*Z*Xt;nt.push([k*Math.cos(Vt),k*Math.sin(Vt),Vt,Xt*et]);continue}let It=wt,kt=lt;for(let Xt=0;Xt<30;Xt++){let Vt=(It+kt)/2;e(wt,Vt,mt)<ut?It=Vt:kt=Vt}let At=(It+kt)/2,te=-Math.PI/2+(At-lt)/mt;nt.push([At*Math.cos(te),X+At*Math.sin(te),te-Math.atan2(mt,At)])}}let bt=!ee&&(Z<1.2||I>30||!pt&&lt<Et*.78||pt&&et<W*.78);return{points:Gt,clips:nt,tower:pt,total:Dt,capacity:Ht,turns:t(Z),pitch:t(I),inner:Pt,outer:lt,cy:X,rise:et,error:ee,sparse:bt,name:pt?"Continuous helix":"Centre-out spiral"}}function r(c,b,k){let T=(U,v)=>[U[0]+Math.cos(U[4])*v,U[1]+Math.sin(U[4])*v];return[...c.map(U=>T(U,k)),...c.slice().reverse().map(U=>T(U,b))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},h=["Auto","Spiral","Oval","Serpentine","Cut & Join"],u=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],p=["No wire clips","Press-in clips","Locking covers"],f="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",_=c=>c?.joins?.length?c.runs.map((b,k)=>k+1+" \xB7 "+b.mm+" mm").join("   /   ")+". "+c.joins.length+" two-wire links \xB7 "+c.joins.map(b=>Math.ceil(d(b.path)-(c.join?2*c.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(c.join?2*c.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+p[c.wireHold]+".":"",d=c=>c.slice(1).reduce((b,k,T)=>b+Math.hypot(k[0]-c[T][0],k[1]-c[T][1]),0);function x(c,b){for(let k=1;k<c.length;k++){let T=c[k-1],U=c[k],v=Math.hypot(U[0]-T[0],U[1]-T[1]);if(b<=v&&v>1e-8){let G=Math.atan2(T[0]-U[0],U[1]-T[1]);return[T[0]+(U[0]-T[0])*b/v,T[1]+(U[1]-T[1])*b/v,0,G,G]}b-=v}return c.at(-1)}function m(c,b){let k=[c[0]];for(let T=1;T<c.length;T++){let U=c[T-1],v=c[T],G=Math.hypot(v[0]-U[0],v[1]-U[1]);if(b<G+1e-6){b>1e-4&&k.push(x([U,v],b));break}k.push(v),b-=G}return k}function g(c,b){if(b.error||b.tower)return b;b.runs??=[{points:b.points,mm:b.total}],b.joins??=[],b.plugW=c.plugW,b.plugL=c.plugL,b.join=c.join,b.wireHold=c.wireHold,b.mounts=c.mounts,b.clips=[];for(let k of b.runs){let T=k.mm,U=T<23?1:Math.max(2,Math.ceil(T/c.clipStep)),v=Math.min(13,T/4);if(c.mounts)for(let G=0;G<U;G++){let[$,J,,,X]=x(k.points,U===1?T/2:v+(T-2*v)*G/(U-1));b.clips.push([$,J,X])}}return b.entry=b.runs[0].points[0].slice(0,2),b.lead??=[b.entry,[0,b.entry[1]-c.tape/2-2]],b}function P(c,b,k){let{w:T,h:U,tape:v,bend:G,cut:$,spacing:J,margin:X,length:tt,join:ht,plugW:_t,plugL:pt}=c,wt=k?([et,nt])=>[-nt,et]:et=>et,Bt=c.outline?.map(wt),Et=(k?U:T)/2,Pt=(k?T:U)/2,W=X+Math.max(v/2+(c.mounts===2?4:c.mounts?2.45:.5),b&&ht?_t/2+2:0),re=b?(ht?pt:0)+Math.max(8,c.wireD+5+(c.wireHold===2?1.5:0)):0,Ht=2*(Et-W-1),Nt=Math.max(J,b?Math.max(16,2*(W-X)+3):2*G);if(Ht<Nt)return;let Dt=new Map;function ee(et){if(Dt.has(et))return Dt.get(et);let nt=-Pt,bt=Pt;if(Bt){let ot=[];for(let yt=0;yt<Bt.length;yt++){let ut=Bt[yt],mt=Bt[(yt+1)%Bt.length];(ut[0]<=et&&et<mt[0]||mt[0]<=et&&et<ut[0])&&ot.push(ut[1]+(mt[1]-ut[1])*(et-ut[0])/(mt[0]-ut[0]))}ot.sort((yt,ut)=>yt-ut),nt=bt=0;for(let yt=1;yt<ot.length;yt+=2)ot[yt]-ot[yt-1]>bt-nt&&(nt=ot[yt-1],bt=ot[yt])}let ft=[nt+W+re+(k?0:5),bt-W-re];return Dt.set(et,ft),ft}function Gt(et,nt){let bt=-1/0,ft=1/0;for(let ot=Math.floor(et-W);ot<=Math.ceil(nt+W);ot++){let[yt,ut]=ee(ot);bt=Math.max(bt,yt),ft=Math.min(ft,ut)}return[bt,ft]}let z=(et,nt,bt=0)=>k?[nt,-et,0,bt-Math.PI/2,bt-Math.PI/2]:[et,nt,0,bt,bt],I=Math.min(1e4,tt),Z=!b&&c.turnCount?c.turnCount+1:0,lt=Math.floor(Ht/Nt)+1;if(!(Z>lt))for(let et=Z||lt;et>=(Z||2);et--){let nt=Math.min(Ht/(et-1),Nt*1.17),bt=nt/2,ft=Array.from({length:et},(Vt,Y)=>{let Mt=(et-1-2*Y)*bt,[K,ct]=Gt(Mt,Mt);return{x:Mt,lo:K,hi:ct}}),ot=0,yt=[],ut=[],mt,It=!1;if(b){if(ht&&c.plugH>c.clearHeight-.5)return;for(let K=0;K<et-1;K++){let ct=ft[K],xt=ft[K+1],gt=Gt(xt.x,ct.x);K%2?ct.lo=xt.lo=gt[0]:ct.hi=xt.hi=gt[1]}let Vt=Math.floor((I+1e-5)/$);if(Vt<et)continue;let Y=ft.map(K=>Math.floor((K.hi-K.lo+1e-5)/$));if(Y.some(K=>K*$<Math.max(12,ht?16:10))||(ot=Y.reduce((K,ct)=>K+ct,0)*$,ot>I*1.3&&et>2))continue;let Mt=Vt;for(let K=0;K<et;K++){let ct=ft[K],xt=Math.min(Y[K],Math.floor(Mt/(et-K)));Mt-=xt;let gt=t(xt*$);if(gt<12){It=!0;break}let Ut=(ct.hi+ct.lo-gt)/2,ne=[z(ct.x,Ut),z(ct.x,Ut+gt)];if(K%2){ne.reverse();for(let vn of ne)vn[4]+=Math.PI}if(yt.push({points:ne,mm:gt}),!K)continue;let Zt=yt[K-1].points.at(-1),$t=ne[0],se=K%2?1:-1,Ot=(ht?pt:0)+5.5,Rt=(vn,Ui)=>[vn[0]+(k?Ui*se:0),vn[1]+(k?0:Ui*se)],Ye=Rt(Zt,Ot),Re=Rt($t,Ot),Hn=[(Ye[0]+Re[0])/2,(Ye[1]+Re[1])/2,Math.atan2(Re[1]-Ye[1],Re[0]-Ye[0])-Math.PI/2];ut.push({path:[Zt.slice(0,2),Ye,Re,$t.slice(0,2)],mid:Hn,sockets:ht?[Zt,$t].map(vn=>[...Rt(vn,pt/2),k?-Math.PI/2:0]):[]})}if(It)continue}else{let Vt=[],Y=0;for(let K=0;K<et;K++){let ct=ft[K],xt=ft[K+1],gt=K%2?-1:1,Ut=K?Vt.at(-1):z(ct.x,ct.lo),ne=gt===1?ct.hi:ct.lo;if(xt){let[Zt,$t]=Gt(xt.x,ct.x);ne=gt===1?$t-bt:Zt+bt}if(gt*(ne-(k?Ut[0]:Ut[1]))<4){It=!0;break}if(K||Vt.push(Ut),Vt.push(z(ct.x,ne,K%2?Math.PI:0)),xt)for(let Zt=1;Zt<=96;Zt++){let $t=Math.PI*Zt/96;Vt.push(z(ct.x-bt+bt*Math.cos($t),ne+gt*bt*Math.sin($t),gt*$t+(gt===1?0:Math.PI)))}xt&&(Y=d(Vt))}if(It)continue;ot=d(Vt);let Mt=t(Math.floor((Math.min(I,ot)+1e-7)/$)*$);if(Z?Mt<Y+4:Mt<Math.max(20,ot*.56)||et>2&&I<ot*.92)continue;yt=[{points:m(Vt,Mt),mm:Mt}]}let kt=t(yt.reduce((Vt,Y)=>Vt+Y.mm,0)),At=yt[0].points[0];mt=[At.slice(0,2)];let te=Math.max(1,Math.ceil(Math.abs(At[0])/3));for(let Vt=0;Vt<=te;Vt++){let Y=At[0]*(1-Vt/te),Mt=-c.h/2;if(c.outline){let K=1/0;for(let ct=0;ct<c.outline.length;ct++){let xt=c.outline[ct],gt=c.outline[(ct+1)%c.outline.length];xt[0]!==gt[0]&&(Y-xt[0])*(Y-gt[0])<=0&&(K=Math.min(K,xt[1]+(gt[1]-xt[1])*(Y-xt[0])/(gt[0]-xt[0])))}Number.isFinite(K)&&(Mt=K)}mt.push([Y,Mt+4.4])}c.outline||(mt=[mt[0],mt[1],mt.at(-1)]);let Xt=Math.max(...yt.flatMap(Vt=>Vt.points.map(Y=>Math.max(Math.abs(Y[0]),Math.abs(Y[1])))));return{runs:yt,joins:ut,lead:mt,total:kt,points:yt[0].points,clips:[],capacity:t(ot),outer:Xt,inner:0,cy:0,turns:b?0:et-1,pitch:t(nt),horizontal:k,rows:et,error:"",sparse:nt>45||Ht-(et-1)*nt>nt||kt<ot*.83,name:b?"Cut & Join":"Serpentine"}}}function w(c){let b={...o,...c},k=b.bend,T=b.cy||0;if(!Number.isInteger(b.turnCount)||b.turnCount<0||b.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(b.core!=null)return s(b);let U=b.margin-4+(b.mounts===2?2:0),v=b.radius-U;function G(X){let tt=X?Math.max(1.05,Math.max(b.w,b.h)/Math.min(b.w,b.h)):1,ht=Math.min(tt,Math.max(1,(v-3)/(k+1))),_t=b.w>=b.h?ht:1,pt=b.h>b.w?ht:1;if(X&&ht<1.03)return;let wt=X?(k+1)*ht:k,Bt=X?Math.min(v,(b.w/2-b.tape/2-5-U)/_t,(b.h/2-b.tape/2-5-U)/pt):v;if(X&&b.outline){let Pt=5+U+b.tape/2;for(let[W,re]of b.outline)Bt=Math.min(Bt,Math.hypot(W/_t,(re-T)/pt)-Pt)}let Et=s({...b,bend:wt,radius:Bt,clear:b.mounts===2?9:5.25,...b.turnCount?{sx:_t,sy:pt}:{}});if(!Et.error){if(X&&!b.turnCount){let Pt=Et.points.map(([Ht,Nt])=>[_t*Ht,pt*(Nt-T)+T,0,0,0]),W=d(Pt),re=d(Et.points);if(Et.total=t(Math.floor(Math.min(b.length,1e4,W)/b.cut)*b.cut),!Et.total||Et.total<W*.5)return;Et.points=m(Pt.reverse(),Et.total);for(let Ht=0;Ht<Et.points.length;Ht++){let Nt=Et.points[Math.max(0,Ht-1)],Dt=Et.points[Math.min(Ht+1,Et.points.length-1)];Et.points[Ht][4]=Math.atan2(Nt[0]-Dt[0],Dt[1]-Nt[1])}return Et.capacity=Math.floor(Et.capacity*W/re),Et.outer=Math.max(...Et.points.map(Ht=>Math.hypot(Ht[0],Ht[1]-T))),Et.name="Oval",Et.turns=t(Et.turns*Et.total/W),Et}Et.points.reverse();for(let Pt of Et.points)Pt[4]+=Math.PI;if(b.turnCount)for(let Pt=0;Pt<Et.points.length;Pt++){let W=Et.points[Math.max(0,Pt-1)],re=Et.points[Math.min(Et.points.length-1,Pt+1)];Et.points[Pt][4]=Math.atan2(W[0]-re[0],re[1]-W[1])}return Et}}let $=b.kind==="round"?1:b.kind==="oval"?2:3,J=b.routing?[b.routing]:[...new Set([$,3,1])];for(let X of J){let tt=b.axis?[b.axis===2]:[b.w>b.h*1.25,b.w<=b.h*1.25];for(let ht of X<3?[!1]:tt){let _t=X<3?G(X===2):P(b,X===4,ht);if(_t)return _t.style=X,g(b,_t)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:b.turnCount&&b.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":b.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let S=new WeakMap;function R(c,b,k,T){let U=S.get(c);if(!U){U=[];for(let G of c.runs){let $=Math.ceil(G.mm/3);for(let J=0;J<$;J++)U.push([...x(G.points,(J+.5)*G.mm/$).slice(0,2),G.mm/$])}S.set(c,U)}let v=0;for(let[G,$,J]of U){let X=T+(b-G)**2+(k-$)**2;v+=J/(X*Math.sqrt(X))}return v}function E(c){return c.error||c.puck?c.error||c.name:c.name+" \xB7 "+c.total+" mm"+(c.joins?.length?" \xB7 "+c.runs.length+" sections":" in one piece")+(c.rows?" \xB7 "+c.rows+(c.horizontal?" rows":" columns"):" \xB7 "+c.turns+" turns")+" \xB7 "+c.pitch+" mm pitch"+(c.clips.length?" \xB7 "+c.clips.length+" mounts":" \xB7 adhesive only")}function A(c,b){return(b?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+_(b)+" "+f+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(c.mounts?u[c.mounts]+". Test a sample first. "+(c.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+c.clipLift+" mm headroom and "+c.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function L(c,b,k=1){if(!c.runs?.length)return"";let T=(v,G,$)=>'<polyline points="'+v.map(([J,X])=>t(J)+","+t(-X)).join(" ")+'" fill="none" stroke="'+G+'" stroke-width="'+$+'" stroke-linejoin="round"/>',U=T(c.lead,"#1ea7a4",2.7);for(let v of c.joins){U+=T(v.path,"#1ea7a4",2.8);for(let[G,$,J]of v.sockets)U+='<rect x="'+-c.plugW/2+'" y="'+-c.plugL/2+'" width="'+c.plugW+'" height="'+c.plugL+'" fill="#758ca8" transform="translate('+G+" "+-$+") rotate("+-J*180/Math.PI+')"/>';c.wireHold&&(U+='<circle cx="'+v.mid[0]+'" cy="'+-v.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let v of c.runs)U+=T(v.points,"#efaf50",b)+T(v.points,"#ffde95",b*.55);for(let[v,[G,$,J]]of c.clips.entries())for(let X of c.mounts===3?[v%2?-1:1]:[-1,1]){let tt=[c.mounts===2?0:b/2-.45,b/2+1.6].map(ht=>[G+X*ht*Math.cos(J),$+X*ht*Math.sin(J)]);U+=T(tt,"#7893aa",2.1)}return c.joins.length&&c.runs.forEach((v,G)=>{let $=v.points[0],J=v.points.at(-1),X=Math.min(8,Math.max(4,6/k));U+='<g transform="translate('+($[0]+J[0])/2+" "+-($[1]+J[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(G+1)+"</text></g>"}),U}let B="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",y={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function M(c){return c?[[y.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[y.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[y.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[y.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let F="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",C="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function N(c,b,k=.32,T=.38){let U=c/2+.38,v=.1+b+k;return[[U,0],[U,v],[U-.38-T,v+.38+T],[U-.38-T,v+.63+T],[U+.08,v+1.8]].map(([G,$])=>[G,U+1.35,$])}return{flux:R,options:o,limits:a,stripLimits:l,layouts:h,mountNames:u,wireNames:p,details:_,diagram:L,alt:f,flat:w,plan:s,stripPoly:r,label:E,note:B,hardware:y,supplies:M,guide:F,caution:C,tab:N,fitting:A}})();var Fr=["Rounded","Flat","Lotus","Pointed"],mn=Math.PI,us=(n,t,e)=>Math.max(t,Math.min(e,n)),Gc={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};function ds(n){let t=us(Math.round(n.fanBlades??12),10,15),e=us(n.fanAngle??140,120,160)*mn/180,i=us(n.fanR??160,100,230),s=n.lo,r=Math.max(n.hi,s+.25),o=r+.35,a=o-.12,l=Math.min(r,a-.4),h=e/t,u=Math.max(.3*i,46),p=h/2+.6/u,f=Array.from({length:t},(b,k)=>(k-(t-1)/2)*h),_=Math.floor((t-1)/2),d=[_];for(let b=1;d.length<t;b++)_+b<t&&d.push(_+b),_-b>=0&&d.push(_-b);let x=[];d.forEach((b,k)=>x[b]=k);let m=4.5,g=6.5,P=2.25,w=24,S=37,R=Math.min(e/2+.6/u,mn/2),E=i*Math.sin(R),A=u*Math.cos(R),L=2*E,B=i-A,y=t*o,M=b=>Math.max(m,b*Math.tan(p)),F=2*i*Math.tan(p),C=i+g,N=Math.max(64,y+36,.34*(i+30)),c=n.fanStand!==!1;return{n:t,A:e,R:i,lo:s,hi:r,T:o,lugT:a,tStick:l,sigma:h,alpha:p,r0:u,angle:f,order:d,layer:x,c:_,stickHW:m,lugR:g,hole:P,rc:w,ra:S,X:E,yb:A,W:L,H:B,S:y,hw:M,bladeW:F,bladeL:C,depth:N,stand:c,tip:us(Math.round(n.fanTip??0),0,3),width:Math.max(L,c?2*(S+30):0),height:i+(c?16.5:g),thick:c?N:y+8}}function Wc(n){let t=ds(n),e=[];return t.bladeL>250&&e.push("A blade is longer than a 256 mm plate. Reduce the fan radius."),e}function vd(n,t){let e=Math.min(1,Math.abs(t));return n===1?0:n===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(e+.6)**2))):n===3?.8*e:1-Math.sqrt(1-e*e)}function kr(){let n=[],t=[];return{v:n,t,add:(e,i,s)=>(n.push(e,i,s),n.length/3-1),tri:(e,i,s)=>{t.push(e,i,s)},quad(e,i,s,r){t.push(e,i,s,e,s,r)},done(e={}){return Md({v:new Float32Array(n),t:new Uint32Array(t),...e})}}}function bd({v:n,t}){let e=0;for(let i=0;i<t.length;i+=3){let s=3*t[i],r=3*t[i+1],o=3*t[i+2];e+=n[s]*(n[r+1]*n[o+2]-n[r+2]*n[o+1])-n[s+1]*(n[r]*n[o+2]-n[r+2]*n[o])+n[s+2]*(n[r]*n[o+1]-n[r+1]*n[o])}return e/6}function Md(n){if(bd(n)<0)for(let t=0;t<n.t.length;t+=3){let e=n.t[t+1];n.t[t+1]=n.t[t+2],n.t[t+2]=e}return n}function wd(n,t){let e=new Float32Array(n.v.length);for(let i=0;i<e.length;i+=3){let s=t(n.v[i],n.v[i+1],n.v[i+2]);e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2]}return{...n,v:e}}function Js(n){let t=0,e=0;for(let l of n)t+=l.v.length,e+=l.t.length;let i=new Float32Array(t),s=new Uint32Array(e),r=n.every(l=>l.th)?new Float32Array(t/3):null,o=0,a=0;for(let l of n){i.set(l.v,o),r&&r.set(l.th,o/3);for(let h=0;h<l.t.length;h++)s[a+h]=l.t[h]+o/3;o+=l.v.length,a+=l.t.length}return r?{v:i,t:s,th:r}:{v:i,t:s}}function Nr(n,t,e,i=(s,r,o)=>[s,r,o]){let s=kr(),r=n.length,o=n.map(([l,h])=>s.add(...i(l,h,t))),a=n.map(([l,h])=>s.add(...i(l,h,e)));for(let l=1;l+1<r;l++)s.tri(o[0],o[l+1],o[l]),s.tri(a[0],a[l],a[l+1]);for(let l=0;l<r;l++){let h=(l+1)%r;s.quad(o[l],o[h],a[h],a[l])}return s.done()}function mi(n,t,e,i,s,r){let o=i-e>2*mn-1e-6,a=Math.max(2,Math.ceil((i-e)/(mn/36))),l=kr(),h=[];for(let p=0;p<=a-(o?1:0);p++){let f=e+(i-e)*p/a,_=Math.sin(f),d=Math.cos(f);h.push([l.add(n*_,n*d,s),l.add(t*_,t*d,s),l.add(t*_,t*d,r),l.add(n*_,n*d,r)])}let u=h.length;for(let p=0;p<(o?u:u-1);p++){let f=h[p],_=h[(p+1)%u];for(let d=0;d<4;d++){let x=(d+1)%4;l.quad(f[d],f[x],_[x],_[d])}}if(!o){let p=h[0],f=h[u-1];l.quad(p[3],p[2],p[1],p[0]),l.quad(f[0],f[1],f[2],f[3])}return l.done()}function Hc(n){let t=kr(),e=n.map(({z:o,pts:a})=>a.map(([l,h])=>t.add(l,h,o))),i=e[0].length;for(let o=0;o+1<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i;t.quad(e[o][a],e[o][l],e[o+1][l],e[o+1][a])}let s=e[0],r=e[e.length-1];for(let o=1;o+1<i;o++)t.tri(s[0],s[o+1],s[o]),t.tri(r[0],r[o],r[o+1]);return t.done()}function Vc(n,t=0,e=40){let r=t*.95,o=[];for(let a=0;a<e;a++){let l=2*mn*(a+.5)/e,h=Math.cos(l),u=Math.sin(l),p=r*h,f=-p+Math.sqrt(Math.max(0,p*p-(r*r-n*n)));Math.abs(u)>1e-9&&(f=Math.min(f,1.6/Math.abs(u))),t&&h*t<-1e-9&&(f=Math.min(f,(r*t-.5)/Math.abs(h))),o.push([r+f*h,f*u])}return o}function Sd(n,t,e,i,s=.5){let{R:r,alpha:o,r0:a,lo:l,hi:h,tStick:u,hw:p,W:f,H:_,yb:d}=t,x=3.4,m=r*Math.sin(o),g=Math.tan(o),P=t.angle[e],w=Math.sin(P),S=Math.cos(P),R=Math.max(6,2*Math.round(Math.min(90,2*m/s)/2)),E=Math.max(24,Math.round(Math.min(700,(r-x)/s))),A=T=>(r-vd(t.tip,T)*m)/Math.sqrt(1+T*T*g*g),L=(T,U)=>{if(!i)return 1;let v=T*S+U*w,G=-T*w+U*S,$=us((v+f/2)/f,0,1)*(i.w-1),J=us(1-(G-d)/_,0,1)*(i.h-1),X=Math.min(i.w-2,$|0),tt=Math.min(i.h-2,J|0),ht=$-X,_t=J-tt,pt=tt*i.w+X;return((1-_t)*((1-ht)*i.p[pt]+ht*i.p[pt+1])+_t*((1-ht)*i.p[pt+i.w]+ht*i.p[pt+i.w+1]))/255},B=kr(),y=[],M=[],F=(T,U)=>{let v=2*T/R-1,G=x+(A(v)-x)*U/E;return[v*p(G),G]};for(let T=0;T<=E;T++){let U=[];for(let v=0;v<=R;v++){let[G,$]=F(v,T),J=Math.hypot(G,$)<a?u:l+(h-l)*(1-L(G,$));U.push(B.add(G,$,J)),M.push(J)}y.push(U)}for(let T=0;T<E;T++)for(let U=0;U<R;U++)B.quad(y[T][U],y[T][U+1],y[T+1][U+1],y[T+1][U]);let C=new Map,N=(T,U)=>{let v=T+"/"+U,G=C.get(v);if(G===void 0){let[$,J]=F(T,U);G=B.add($,J,0),M.push(M[U*(R+1)+T]),C.set(v,G)}return G},c=[];for(let T=0;T<R;T++)c.push([T,0]);for(let T=0;T<E;T++)c.push([R,T]);for(let T=R;T>0;T--)c.push([T,E]);for(let T=E;T>0;T--)c.push([0,T]);for(let T=0;T<c.length;T++){let[U,v]=c[T],[G,$]=c[(T+1)%c.length];B.quad(N(U,v),N(G,$),y[$][G],y[v][U])}for(let T=1;T<E-1;T++)B.quad(N(0,T),N(0,T+1),N(R,T+1),N(R,T));for(let T=0;T<R;T++)B.tri(N(0,1),N(T+1,0),N(T,0));B.tri(N(0,1),N(R,1),N(R,0)),B.tri(N(0,E-1),N(R,E),N(R,E-1));for(let T=R-1;T>=0;T--)B.tri(N(0,E-1),N(T,E),N(T+1,E));let b=B.done({th:new Float32Array(M)}),k=mi(t.hole,t.lugR,0,2*mn,0,t.lugT);return k.th=new Float32Array(k.v.length/3).fill(u),Js([b,k])}var Td=(n,t,e)=>{let i=Math.sin(t),s=Math.cos(t);return wd(n,(r,o,a)=>[r*s+o*i,-r*i+o*s,a+e])};function Ed(n){let t=n.S+.4,e=r=>Vc(r),i=(r,o)=>Vc(r,o),s=[Hc([{z:-2.2,pts:e(4.6)},{z:0,pts:e(4.6)},{z:0,pts:e(2)},{z:t-5,pts:e(2)}])];for(let r of[1,-1])s.push(Hc([{z:t-5.3,pts:i(2,r)},{z:t,pts:i(2,r)},{z:t,pts:i(1.6,r)},{z:t+2.3,pts:i(1.6,r)},{z:t+2.3,pts:i(2.1,r)},{z:t+5,pts:i(1.35,r)}]));return Js(s)}var Ad=n=>mi(1.8,5.2,0,2*mn,n.S+.55,n.S+2.55);function Cd(n){let{n:t,angle:e,layer:i,T:s,tStick:r,rc:o,c:a,sigma:l}=n,h=Math.max(n.alpha,Math.asin(n.stickHW/(o-3.5)))+.5/o,u=7/o,p=o-3.5,f=o+3.5,_=[mi(4.95,8.8,0,2*mn,-2.2,0),mi(8.2,f+.5,e[0]-h-u,e[t-1]+h+u,-2.2,0)];for(let d=0;d<t;d++){let x=(i[d]+1)*s-.3,m=i[d]*s+r;if(d>=a){let g=e[d]+h,P=d===t-1;_.push(mi(p,f,g,P?g+u:g+l,-.2,P?m+1.2:x)),P&&_.push(mi(p,f,g-.9/o,g+.02,m+.2,m+1.2))}if(d<=a){let g=e[d]-h,P=d===0;_.push(mi(p,f,P?g-u:g-l,g,-.2,P?m+1.2:x)),P&&_.push(mi(p,f,g-.02,g+.9/o,m+.2,m+1.2))}}return Js(_)}function la(n,t,e){let i=n.angle[t],s=Math.sign(i)||1,r=s*n.hw(e),o=Math.sin(i),a=Math.cos(i);return[r*a+e*o,-r*o+e*a]}function Pd(n){let i=[],s=Math.min(2.4,n.T-.5),r=n.S/2;for(let u of[0,n.n-1]){let p=la(n,u,n.ra-5),f=la(n,u,n.ra+5),[_,d]=p[0]<f[0]?[p,f]:[f,p],x=n.layer[u]*n.T-.4,m=n.layer[u]*n.T+n.tStick+.4,g=[[_[0],-12.5-.5],[d[0],-12.5-.5],[d[0],d[1]-.3],[_[0],_[1]-.3]],P=[[_[0],-12.5-.5],[d[0],-12.5-.5],[d[0],d[1]+8],[_[0],_[1]+8]];i.push(Nr(g,x-s,m+s),Nr(P,x-s,x),Nr(P,m,m+s))}let o=Math.max(...[0,n.n-1].map(u=>Math.abs(la(n,u,n.ra+5)[0])))+14,a=n.depth/2,l=10,h=[];for(let[u,p,f]of[[o-l,a-l,0],[-o+l,a-l,mn/2],[-o+l,-a+l,mn],[o-l,-a+l,1.5*mn]])for(let _=0;_<=8;_++){let d=f+mn/2*_/8;h.push([u+l*Math.cos(d),p+l*Math.sin(d)])}return i.push(Nr(h,-12.5-4,-12.5,(u,p,f)=>[u,f,r+p])),Js(i)}function Xc(n,t,e=4){let i=ds(n),s=[];for(let a=0;a<i.n;a++)s.push({...Td(Sd(n,i,a,t,e),i.angle[a],i.layer[a]*i.T),idx:3});let r=[{...Js([Ed(i),Ad(i)]),idx:0},{...Cd(i),idx:0}],o=[{name:"Fan blades",zone:"picture",idx:3,pieces:s},{name:"Pin, cap and clip",zone:"rear",idx:0,pieces:r}];return i.stand&&o.push({name:"Fan stand",zone:"foot",idx:0,pieces:[{...Pd(i),idx:0}]}),o}function Yc(n){let t=ds(n);return`LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${t.n} separate blades, radius ${t.R} mm, opening ${Math.round(t.A*180/mn)}\xB0, ${Fr[t.tip].toLowerCase()} blade tips.

Printing
Print the blades flat on their smooth back at 100% scale in millimetres, with 100% infill and 0.10 mm layers in a translucent white filament. Each blade carries its number next to the pivot hole.
Print the pin lying on its flat side. Print the cap and the clip flat. Print the stand upright on its base plate. No supports are needed.
Print the fit test first: two plain blades, the pin and the cap. The blades must turn freely and the cap must snap on and hold.

Assembly
Put the pin through blade 1 from the back, then add blades 2, 3, 4 and so on with the picture facing you. Even numbers go to the right, odd numbers to the left of blade 1. Press the cap onto the split end of the pin until it snaps.
Open the fan and press the clip onto the pin head from the back. Each blade rests against one step of the clip. The two end lips snap over the outer blades. Pull the clip off to fold the fan.
${t.stand?"Lower the open fan into the stand so that the two outer blades sit in the two arms. Check that it stands firmly before leaving it.":"No stand was chosen. Lean the open fan safely or hold it against the light."}

Light
The fan has no built-in light. Place it in front of a window or a lamp. Keep it away from heat, candles and open flames.
These parts have not been test printed for your printer. Check every fit before use.
`}var $n={globeBase:55,lunaTop:0,lunaPhoto:1,photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:!0},sn=["Halo","Orbit","Luna","Globe","Fan"],bn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],gn=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],Mn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Or=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],Qs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function dn(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?Qs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var Fe=Math.PI,qc=n=>n*Fe/180,ca=(n,t)=>[n*Math.cos(qc(t)),n*Math.sin(qc(t))],ge=n=>+n.toFixed(2),Wn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function Rd(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(h,u)=>(2*u+1-a)*l/2)}}function jc(n){return n.shape===3?{...n,frame:!1,fastener:1}:n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}var ki=n=>n.shape===2||n.shape===3;function we(n){if(n.shape===4){let T=ds(n);return{...we({...n,shape:0,kit:1,frame:!0,w:T.W,h:T.H}),fan:T,tea:null,route:{puck:!0,name:"No built-in light",points:[],total:0,error:""},total:0,cutError:"",lightWidth:T.W,lightHeight:T.H}}let t=ki(n),e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=n.shape===3,o=s/2-Math.max(n.hi,n.edge),a=Math.min(.83*o,Math.max(n.kit===1?36.7:n.kit===2?11+(n.teaD+7.8)/2:n.bend+2.6+n.gap+n.ledH,s*(n.globeBase??55)/200-n.edge)),l=r?Fe-Math.asin(a/o):0,h=r?12-o*Math.cos(l):n.tall,u=r?h+s/2:t?n.tall:e?s:n.h,p=r?a+n.edge:s/2,f=p+9,_=r?f:i?Math.max(58,p+(t?9:13)):Math.max(55,p+13),d=i?_:Math.max(56,u/2+13),x=_,m=-12.5,g=i?[53,115,180,245,307].map(T=>ca(_-(t?5.8:6.45),T)):[[-_+16,d-6.5],[_-16,d-6.5],[-_+16,-d+6.5],[_-16,-d+6.5],[-_+6.5,0]],P=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(T=>[...ca(_-5.8,T),T]):[[_-5.8,d-20,0],[_-5.8,-d+20,0],[-_+5.8,d-20,180],[-_+5.8,-d+20,180],[-_*.5,d-5.8,90],[_*.59,-d+5.8,270]];n.fastener||(g=[]);let w=t?n.tape:n.flatW,S=t?n.ledH:n.flatH,R=3.7+(n.kit||t?8:Math.max(8,S))+n.gap,E=R+1,A=E+n.edge+.23,L=A+3.45,B=26+m,y=B+u,M=p-n.edge,F=M-1.6,C=F-1-n.gap-n.ledH,N=()=>0,c=0,b=n.kit===2?Rd(n,t?2*M:s,t?2*(M-5):s):null,k=b?{puck:!0,tea:!0,name:b.count+" \xD7 LED tea light"+(b.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:b.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&F-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:u,kind:e?"round":"rect",outline:e?Array.from({length:180},(T,U)=>ca(p,2*U)):null,clearHeight:R-3.6,radius:Math.min(s,u)/2-5-w/2,core:t?C+.21:null,height:h-24,tape:w,thick:S,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{globe:r,orb:o,angle:l,towerH:h,tea:b,latches:P,tape:w,thick:S,lift:m,route:k,w:s,h:u,A:_,B:d,X:x,R:p,capA:f,tube:t,circle:e,round:i,posts:g,dz:R,D:E,C:A,F:L,zi:B,zt:y,ri:M,rd:F,rt:C,total:k.total,cutError:k.error,bulge:N,swell:c,lightWidth:r?2*Fe*o:t?2*Fe*(M+.7*c):s,lightHeight:r?l*o:u}}function gi(n,t=!1){if(n.shape===4){let g=ds(n),P=Math.ceil(Math.max(g.bladeL,g.stand&&!t?2*(g.ra+30):0));return{large:P>256,near:P>244,span:P}}let e=we(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:h}=e,u=!i&&n.vertical,p=i?Math.max(a,l):u?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),f=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),h-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),_=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,d=Math.ceil(Math.max(p,t?0:Math.max(f,_))),x=d>256,m=d>244||n.colour&&l>144&&!s;return{large:x,near:m,span:d}}var tr=["Classic","Balanced","Rich"];function er(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var Zc=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function $c(n){return tr[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Br(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(u,p,f,_){let d=Math.max(u,p,f),x=n.ink,m=r*Math.log((d+l)/(u+l)),g=o*Math.log((d+l)/(p+l)),P=a*Math.log((d+l)/(f+l));m=Math.min(5,m*x*e),g=Math.min(7,g*x*i),P=Math.min(7,P*x*s);let w=7/Math.max(7,m+g+P),S=Math.min(5,Math.floor(m*w+_)),R=Math.max(S,Math.floor((m+g)*w+_)),E=Math.min(7,Math.floor((m+g+P)*w+_));return S+8*(R-S)+64*(E-R)}}var Kn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,fs=n=>Math.round(n*100),_i=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function Kc(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function ha(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!Kn(i)||!Array.isArray(e)||!e.length||!e.every((d,x)=>d&&Number.isInteger(d.upToMm)&&d.upToMm>(x?e[x-1].upToMm:79)&&d.upToMm<=350&&Kn(d.printAndAssembly)&&Kn(d.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let d of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[d]=n[d]??null,a[d]!==null&&!Kn(a[d]))return null;let{framePercent:l=30,standPercent:h=15}=n;if(!Kn(l)||!Kn(h)||l+h>100)return null;Object.assign(a,{framePercent:l,standPercent:h});let{discountPercent:u=0,minimumPrice:p=0,roundTo90:f=!1,maxOrderMm:_=230}=n;if(!Kn(_)||!_||!Kn(u)||u>100||!Kn(p)||typeof f!="boolean")return null;if(Object.assign(a,{discountPercent:u,minimumPrice:p,roundTo90:f,maxOrderMm:_}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!Kc(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let d=new URL(n.orderEndpoint);(d.protocol==="https:"||d.protocol==="http:"&&d.hostname==="localhost")&&!d.username&&!d.password&&(a.orderEndpoint=d.href)}catch{}}else try{let d=new URL(o);if(d.protocol!=="https:"||d.username||d.password)return null;a.shopUrl=d.href}catch{return null}return a}function zr(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:h,teaCount:u,total:p,problem:f}=t,_=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>_+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+_/10+" cm in any direction. This design is "+t.size.map(B=>+(B/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let d=n.tiers.find(B=>Math.max(e,i)<=B.upToMm);if(f||!d)return{reason:f||"This size needs an individual quote.",total:null,items:[]};let x=[];function m(B,y,M=""){x.push({label:B,value:y,note:M})}let g=fs(d.printAndAssembly),P=Math.round(g*n.standPercent/100),w=o?0:Math.round(g*n.framePercent/100);m(o?"Shade & assembly":"Lithophane & assembly",g-P-w,"Up to "+d.upToMm+" mm"),r&&!o&&m("Printed frame",w,r),s&&m(s+" stand",P),a&&m("Full-colour lithophane",fs(d.colourExtra));let S=x.reduce((B,y)=>B+y.value,0),R=(B,y,M=1,F="")=>m(B,y===null?null:M*fs(y),F);if(l===0){let B=Math.max(1,Math.ceil(p/2e3));R(B+" \xD7 USB strip kit",n.stripAtCost,B,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let y=t.route?.joins?.length||0;y&&(R(y+" \xD7 two-wire link",n.wireLinkAtCost??null,y,"Cut & Join"),t.route.join&&R(2*y+" \xD7 connector end",n.connectorAtCost??null,y*2,"Check compatibility"))}else if(l===1)R("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)R("E"+h+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)R(u+" \xD7 LED tea light"+(u===1?"":"s"),n.teaAtCost,u,n.teaAtCost===null?"":_i(fs(n.teaAtCost))+" each \xB7 flameless");else if(l===3)m("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let E=x.some(B=>B.value===null),A=Math.round(S*(n.discountPercent??0)/100);A&&m("Discount",-A,n.discountPercent+"% off printing and assembly");let L=()=>x.reduce((B,y)=>B+(y.value??0),0);if(!E){let B=fs(n.minimumPrice??0)-L();B>0&&m("Minimum price adjustment",B);let y=n.roundTo90?(90-L()%100+100)%100:0;y&&m("Rounding",y)}return{printing:S,items:x,incomplete:E,total:L(),reason:""}}function Jc(n,t,e,i=!1,s){return e.fan?zr(n,{size:s,w:e.w,h:e.h,power:3,colour:0,stand:e.fan.stand?"Fan":"",frame:"Pin, cap and clip",problem:""}):zr(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?Mn:bn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function Hr(n,t,e){if(t.fan){let u=t.fan,p="Fan \xB7 "+Math.round(u.W)+" \xD7 "+Math.round(u.H)+" mm",f=u.stand?"Fan stand":"";return{title:p,stand:f,colours:[dn(n)[0]],finish:"Frameless",picture:"Monochrome",lines:["Picture \u2013 "+p+", Monochrome",u.n+" separate blades, radius "+u.R+" mm, opening "+Math.round(u.A*180/Math.PI)+"\xB0, "+["rounded","flat","lotus","pointed"][u.tip]+" blade tips.","No frame \u2013 pivot pin, snap-on cap and snap-on clip","Stand \u2013 "+(f||"No stand"),"Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"]}}let i=t.tube?"\xD8 "+t.w+" \xD7 "+ +t.h.toFixed(1):t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=sn[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+tr[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?Mn:bn)[n.stand],a=t.tea?[...new Set([...n.frame?[dn(n)[0]]:[],dn(n)[n.matchBase?0:n.standInk]])]:dn(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[gn[n.style]];n.style>=3&&(l.push(Or[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(Qs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let h=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+dn(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&h.splice(1,h.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+dn(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),t.globe&&h.push("Frameless globe \xB7 seat \xD8 "+(2*t.R).toFixed(1)+" mm"),n.shape===2&&!t.tea&&h.push(n.lunaTop?"Top \u2013 white photo disc":"Top \u2013 solid cap"),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:h}}function ua(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":_i(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+_i(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+_i(fs(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function Qc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!Kc(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function nr(n){let t=Object.fromEntries(Object.keys($n).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var th={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var vt=n=>document.getElementById(n),Vr=new URL(document.baseURI).protocol==="file:",Ld="2026-12-28",Dd=25*1024*1024,Ud=Vr?"https://mehregan59.github.io/Luma_Studio/":"../";async function Nd(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=ha(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var Fd=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>','<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'];function kd(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${Fd[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function da(n,t){let e=vt("quote"),i=Vr?ha(th):null,s=!1,r=({p:S,d:R,problem:E,spec:A,size:L})=>A?zr(i,A):Jc(i,S,R,E,L);function o({p:S,d:R,housing:E,design:A=Hr(S,R,E),print:L},B){vt("backPrint").hidden=!L&&!vt("printFiles");let y=ua(A,B,vt("offer").value),M=globalThis.I18n?globalThis.I18n.mail(y):y;vt("quoteText").textContent=M,vt("lampIcon").hidden=!S,S&&(vt("lampIcon").innerHTML=kd(S.shape)),vt("lampIcon").style.color=A.colours[0],vt("orderTitle").textContent=A.title,vt("orderPicture").textContent=A.picture+(A.stand?" \xB7 "+A.stand+" stand":""),vt("orderFinish").textContent=A.finish,vt("inkChips").replaceChildren(...A.colours.map(U=>{let v=document.createElement("i");return v.style.backgroundColor=U,v.title=U,v})),vt("breakdown").hidden=!!B.reason,vt("byRequest").hidden=!B.reason,vt("quoteWhy").textContent=B.reason,vt("byRequest").querySelector("h3").textContent=B.blocked||"Individual quote";for(let U of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))U.hidden=!!B.blocked;if(!B.reason){let U=B.items.map(({label:v,value:G,note:$})=>{let J=document.createElement("div"),X=document.createElement("div"),tt=document.createElement("b");if(J.className="costRow",X.textContent=v,$){let ht=document.createElement("small");ht.textContent=$,X.append(ht)}return tt.textContent=G===null?"On request":_i(G),J.append(X,tt),J});vt("breakdown").replaceChildren(...U,vt("grandTotal").parentElement),vt("estimateTitle").textContent=B.incomplete?"Known subtotal":"Rough estimate",vt("grandTotal").textContent=_i(B.total)}vt("quoteTime").hidden=!i.leadTime,vt("quoteTime").textContent=i.leadTime;let F=vt("makeContact"),C=i.mode==="shop",N=!Vr&&!C&&!!i.orderEndpoint&&!B.blocked;vt("orderForm").hidden=!N||a,vt("orderDone").hidden=!N||!a,e.querySelector(".attachments").hidden=N||!!B.blocked,F.classList.toggle("quiet",N),N&&x();let c=C?i.shopUrl:Qc(i,A,M);F.hidden=!c;let b=!C&&!B.blocked&&(N||!!c),k=!b||f(),T=vt("consentBox");if(T.hidden=!b,b){let U=N?vt("orderSend"):F;T.nextElementSibling!==U&&U.before(T)}vt("consentHint").hidden=k,vt("orderSend").disabled=l||!k,F.setAttribute("aria-disabled",String(!k)),c&&k?F.href=c:F.removeAttribute("href"),C?F.target="_blank":F.removeAttribute("target"),vt("attachmentTitle").textContent=C||!c?"Two files for your custom lamp":"Please attach two files to your email",F.textContent=C?"Visit external shop \u2197":N?"Or use an email draft \u2197":"Request a quote by email \u2197",vt("howTo").textContent=C?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":N?"The email draft opens in your mail program. Add your files yourself.":c?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,h=null,u=!1,p=null,f=()=>vt("agreePrivacy").checked&&vt("agreeTerms").checked;for(let S of e.querySelectorAll("[data-legal]"))S.href=Ud+S.dataset.legal;function _(){vt("orderProjectMark").textContent=p?"\u2713":"+",vt("orderProjectNote").hidden=!!p,vt("orderProjectName").hidden=!p,vt("orderProjectName").textContent=p?p.name+" \xB7 "+(p.size/1048576).toFixed(1)+" MB":"",vt("orderProjectAdd").hidden=!!p,vt("orderProjectRemove").hidden=!p}vt("orderProject").addEventListener("change",S=>{let R=S.target.files[0];if(S.target.value="",!R)return;let E=vt("orderStatus");if(!/\.3mf$/i.test(R.name)){E.textContent="Please choose a .3mf project file.";return}if(R.size>Dd){E.textContent="This file is larger than 25 MB. Please send it by email instead.";return}E.textContent="",p=R,_(),vt("orderProjectRemove").focus()}),vt("orderProjectRemove").addEventListener("click",()=>{p=null,_(),vt("orderProject").focus()});let d=8*1024*1024;async function x(){let S=null;try{S=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}h=S&&S.size<=d?S:null,vt("orderPhotoRow").hidden=!h,h?u||(vt("orderPhoto").checked=!0,u=!0):(vt("orderPhoto").checked=!1,u=!1)}async function m(S){if(S.preventDefault(),l||!i?.orderEndpoint||!f())return;let R=vt("orderStatus"),E=vt("orderName").value.trim(),A=vt("orderEmail").value.trim();if(!E){R.textContent="Please enter your name.",vt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(A)){R.textContent="Please enter a valid email address.",vt("orderEmail").focus();return}let L=n(),B=r(L),y=L.design||Hr(L.p,L.d,L.housing),M=new FormData;M.set("name",E),M.set("email",A),M.set("message",vt("orderMessage").value.trim()),M.set("offer",vt("offer").value.trim()),M.set("language",globalThis.I18n?.lang||"en"),M.set("designTitle",y.title),M.set("summary",ua(y,B,vt("offer").value)),M.set("estimateTotal",B.reason?"":(B.total/100).toFixed(2)),M.set("design",L.spec?L.json():nr(L.p)),M.set("sourceUrl",location.origin+location.pathname),M.set("trap",vt("orderTrap").value),M.set("privacy","yes"),M.set("terms","yes"),M.set("policyVersion",Ld),vt("orderPhoto").checked&&h&&M.set("photo",h,"photo"),p&&M.set("project",p,p.name);let F=new AbortController,C=setTimeout(()=>F.abort(),p?18e4:45e3),N=vt("orderSend");l=!0,N.disabled=!0,N.setAttribute("aria-busy","true"),R.textContent="";try{let c=await fetch(i.orderEndpoint,{method:"POST",body:M,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:F.signal}),b=await c.json().catch(()=>null);if(!c.ok||!b?.ok||typeof b.reference!="string")throw Error("failed");a=!0,vt("orderRef").textContent=b.reference,vt("orderForm").hidden=!0,vt("orderDone").hidden=!1,vt("orderDone").focus()}catch{R.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(C),l=!1,N.disabled=!f(),N.removeAttribute("aria-busy")}}vt("orderForm").addEventListener("submit",m);for(let S of["agreePrivacy","agreeTerms"])vt(S).addEventListener("change",()=>g());function g(){if(vt("maker")&&(vt("maker").hidden=!i||s),vt("miniMaker")&&(vt("miniMaker").hidden=!i||!s),vt("priceButton")&&(vt("priceButton").hidden=!i),vt("printChoice")&&(vt("printChoice").hidden=!i),!i)return;let S=n(),R=r(S),E=R.blocked?R.blocked:R.reason?"Quote":(R.incomplete?"From ":"")+_i(R.total);for(let A of document.querySelectorAll("[data-price]"))A.textContent!==E&&(A.textContent=E);vt("priceButton")?.removeAttribute("aria-label");for(let A of document.querySelectorAll("[data-action-text]"))A.textContent=R.blocked?"See size limit":R.reason?"Individual quote":"View estimate";for(let A of document.querySelectorAll("[data-estimate],#freeFiles"))A.disabled=S.busy;e.open&&o(S,R)}function P(){if(!i||n().busy)return;a=!1,u=!1,vt("orderStatus").textContent="",_();let S=n();o(S,r(S)),vt("fileStatus").textContent="",vt("requestDetails").open=!1,vt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function w(){e.open&&e.close(),n().print?n().print():vt("printFiles").click()}return vt("foldMaker")&&(vt("foldMaker").onclick=()=>{s=!0,g(),vt("miniMaker").focus()}),vt("freeFiles")&&(vt("freeFiles").onclick=w),vt("backPrint").onclick=w,vt("offer").oninput=g,vt("backEdit").onclick=vt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",S=>{S.target.closest("[data-estimate]")&&P()}),vt("exportSettings").onclick=()=>{let{p:S,d:R,housing:E,spec:A,json:L}=n(),B=A?"Luma_Design.json":"Luma_"+Hr(S,R,E).title.split(" ")[0]+"_"+R.w+"x"+R.h+"_Settings.json";t(B,new Blob([A?L():nr(S)],{type:"application/json"})),vt("fileStatus").textContent="Downloaded "+B+". The photo is separate."},vt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(vt("quoteText").textContent),vt("quoteStatus").textContent="Request copied."}catch{vt("requestDetails").open=!0;let S=vt("quoteText"),R=window.getSelection();S.focus(),R.selectAllChildren(S),vt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},vt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([vt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},Vr||Nd().then(S=>{i=S,!i&&S===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),g()}),g}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=w=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[w]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=w=>Number.isInteger(w.i)&&w.i>=0&&w.i<=32,o=w=>w.i===5||w.i>=8&&w.i<=14&&w.i!==9||w.i>=26&&w.i<=31;function a(w,S){for(let[R,[E,A,L]]of Object.entries(s)){let B=Object.hasOwn(w,R)?w[R]:i[R];if(!Number.isFinite(B)||B<E||B>A||R==="look"&&!Number.isInteger(B)||R==="nozzle"&&![.2,.4].includes(B))throw Error("Invalid colour settings.");S[R]=B}for(let R of["strongDots","cluster"]){if(Object.hasOwn(w,R)&&typeof w[R]!="boolean")throw Error("Invalid colour settings.");S[R]=w[R]??!1}S.colour=r(S)&&w.colour===!0}function l(w,{heading:S,segments:R,range:E,checkbox:A,note:L,proof:B,spacing:y}){return S("Bambu CMYK lithophane")+L("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+L("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+R("look",[["Classic",0],["Balanced",1],["Rich",2]])+L(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][w.look])+E("ink","Colour dose")+"<details><summary>Filament balance</summary>"+E("cyan","Cyan")+E("magenta","Magenta")+E("yellow","Yellow")+L("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+A("strongDots","Use wider colour patches")+"</details>"+E("blend","Colour dither")+R("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(y||E("pitch","Image spacing"))+(B||"")+L("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let h=(w,S)=>w.map(R=>Math.round(Math.max(0,Math.min(1,(R/255-.5)*S+.5))*255));function u(w,S){let R=w.findIndex(([A])=>A===S);if(R<0)return"";let E=(A,L,B)=>w[A]?'<button class="'+B+'" data-tab="'+w[A][0]+'">'+L+": "+w[A][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+E(R-1,"Previous","stepBack")+"<small>Step "+(R+1)+" of "+w.length+"</small>"+E(R+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],f="bambu";try{let w=localStorage.getItem("lumaSlicer");p.some(([S])=>S===w)&&(f=w)}catch{}let _={project:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};_.parts=_.project;function d(w){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([S,R])=>'<button data-slicer="'+S+'" aria-pressed="'+(S===f)+'">'+R+"</button>").join("")+'</div><ol class="slicerSteps">'+_[w][f].map(S=>"<li>"+S+"</li>").join("")+"</ol>"+(f==="orca"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let x=w=>'<ul class="readyList" aria-label="Before you download">'+w.map(([S,R])=>'<li class="'+(S?"ok":"todo")+'"><span aria-hidden="true">'+(S?"\u2713":"!")+"</span>"+R+"</li>").join("")+"</ul>",m=(w,S)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+w.map(([R,E])=>"<li><b>"+R+"</b><span>"+(E||"")+"</span></li>").join("")+'</ul><p class="sub">'+S+"</p></section>",g=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>',P=(w,S,R)=>`LUMA    /    COMPLETE DOWNLOAD

Design \u2013 `+w+`

This ZIP holds everything needed to see and print exactly this design.

`+(S?`Print files: the files for your slicer.
`:`Print files: this design has no printable file yet.
`)+`Design: the Luma design file with every setting and your photos.
`+(R?`Photos: your original photos.
`:`Photos: no own photo was added, so the design uses a sample picture.
`)+`
To see exactly the same result, open Luma Studio, choose Open and select the design file from the Design folder.

Luma Studio \xA9 Mehregan Ebrahimi. All rights reserved. Personal, non-commercial use only. Copying, redistribution and commercial use are not permitted.
`;globalThis.LumaSettings={fileList:m,everything:g,everythingNotes:P,exportCentre:d,checklist:x,get slicer(){return f},setSlicer(w){if(p.some(([S])=>S===w)){f=w;try{localStorage.setItem("lumaSlicer",w)}catch{}}},stepNav:u,adjustedRgb:h,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:o,readColour:a,colourControls:l}})();var Gr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function fa(n,t,e=!1){return(e?["Fan","Front",null,null,null,null,"Parts","Relief",null,null]:n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((s,r)=>s?[[r,s]]:[])}function pa(n,t,e,i=!1){return fa(t,e,i).some(([s])=>s===n)?n:0}var Nx=xd(_h(),1);function or(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,f=>Math.round(f*1e4)/1e4),r=[];for(let f=0;f<n.t.length;f+=3){let _=n.t[f],d=n.t[f+1],x=n.t[f+2];r.push(_,d,x)}for(let f=0;f<12;f++){let _=new Map,d=(g,P)=>g<P?g+":"+P:P+":"+g,x=(g,P)=>{let w=d(g,P);if(_.has(w))return;let S=s[3*g]-s[3*P],R=s[3*g+1]-s[3*P+1];if(Math.hypot(S,R)>e){let E=s.length/3;s.push((s[3*g]+s[3*P])/2,(s[3*g+1]+s[3*P+1])/2,(s[3*g+2]+s[3*P+2])/2),_.set(w,E)}};for(let g=0;g<r.length;g+=3)x(r[g],r[g+1]),x(r[g+1],r[g+2]),x(r[g+2],r[g]);if(!_.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let m=[];for(let g=0;g<r.length;g+=3){let P=r[g],w=r[g+1],S=r[g+2],R=_.get(d(P,w)),E=_.get(d(w,S)),A=_.get(d(S,P)),L=R!==void 0,B=E!==void 0,y=A!==void 0;L&&B&&y?m.push(P,R,A,R,w,E,A,E,S,R,E,A):L&&B?m.push(P,R,S,R,E,S,R,w,E):B&&y?m.push(w,E,P,E,A,P,E,S,A):y&&L?m.push(S,A,w,A,R,w,A,P,R):L?m.push(P,R,S,R,w,S):B?m.push(w,E,P,E,S,P):y?m.push(S,A,w,A,P,w):m.push(P,w,S)}r=m}let o=[],a=new Uint32Array(s.length/3),l=new Map;for(let f=0;f<s.length;f+=3){let _=t(s[f]*(i?1-.02/i:1),s[f+1],s[f+2]),d=_.map(m=>Math.round(m*1e5)).join("/");if(!_.every(Number.isFinite))throw Error("Invalid colour surface.");let x=l.get(d);x===void 0&&(x=o.length/3,l.set(d,x),o.push(..._)),a[f/3]=x}let h=[],u=new Map;for(let f=0;f<r.length;f+=3){let _=a[r[f]],d=a[r[f+1]],x=a[r[f+2]];if(_===d||d===x||_===x)continue;let m=[_,d,x].sort((g,P)=>g-P).join("/");if(u.has(m)){h[u.get(m)]=-1;continue}u.set(m,h.length),h.push(_,d,x)}let p=[];for(let f=0;f<h.length;f+=3)h[f]!==-1&&p.push(h[f],h[f+1],h[f+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(p)}}function Ma(n){let t=new Float32Array(n.reduce((r,o)=>r+o.v.length,0)),e=new Uint32Array(n.reduce((r,o)=>r+o.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let o of r.t)e[s++]=o+i/3;i+=r.v.length}return{v:t,t:e}}function Zr(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let h=Math.min(i,a+r),u=n[t+a],p=a+1,f=-1/0,_=1/0;for(let d=p;d<=h;d++){let x=d-a,m=n[t+d]-u,g=m/x;if(g>=f&&g<=_&&(p=d),f=Math.max(f,(m-s)/x),_=Math.min(_,(m+s)/x),f>_)break}o[t+p]=1,l++,a=p}return l}function yh(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),h=new Uint8Array(a*l);for(let p=0;p<l;p++)for(let f=0;f<a;f++){let _=3*(p*i*s+f*e),d=o[_+t];d&&(h[p*a+f]=8*((t?o[_]:0)+(t>1?o[_+1]:0))+d)}let u=null;for(let p=0;p<5;p++){let f=h.slice(),_=[];for(let d=0;d<l;d++)for(let x=0;x<a;x++){let m=d*a+x,g=f[m];if(g===0)continue;let P=1;for(;x+P<a&&f[m+P]===g;)P++;let w=P,S=1,R=P;for(let E=1;d+E<l&&f[m+E*a]===g;E++){let A=1;for(;A<P&&f[m+E*a+A]===g;)A++;if(p===0&&A<P)break;P=A;let L=(E+1)*P;(p===1||L>R||L===R&&p===3)&&(w=P,S=E+1,R=L)}if(p===4){for(w=1;x+w<a&&f[m+w]===g;)w++;for(S=1;d+S<l;){let E=m+S*a;if(x&&f[E-1]===g||x+w<a&&f[E+w]===g)break;let A=0;for(;A<w&&f[E+A]===g;)A++;if(A<w)break;S++}}for(let E=0;E<S;E++)f.fill(0,m+E*a,m+E*a+w);_.push(x*e,x+w===a?s:(x+w)*e,d*i,d+S===l?r:(d+S)*i,g)}(u===null||_.length<u.length)&&(u=_)}return u}function Jn(n,t=!1){let e=we(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.lightHeight-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function $r(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function rf(n,t,e,i,s){let r=(p,f)=>{let _=!1;for(let d=0,x=n.length-1;d<n.length;x=d++){let[m,g]=n[d],[P,w]=n[x];g>f!=w>f&&p<(P-m)*(f-g)/(w-g)+m&&(_=!_)}return _};if(![[t,e],[i,e],[i,s],[t,s]].every(([p,f])=>r(p,f)))return!1;let o=1e-8,a=t+o,l=i-o,h=e+o,u=s-o;for(let p=0,f=n.length-1;p<n.length;f=p++){let[_,d]=n[f],[x,m]=n[p];if(Math.max(_,x)<=a||Math.min(_,x)>=l||Math.max(d,m)<=h||Math.min(d,m)>=u)continue;let g=0,P=1;for(let[w,S,R,E]of[[_,x,a,l],[d,m,h,u]]){let A=S-w;if(A===0){if(w<=R||w>=E){P=-1;break}}else{let L=(R-w)/A,B=(E-w)/A;g=Math.max(g,Math.min(L,B)),P=Math.min(P,Math.max(L,B))}}if(g<P)return!1}return!0}function ar(n,t,e=!1,i=null){let s=i||Jn(n,e),{m:r,n:o,u:a,v:l}=s,[h,u]=$r(n,s),p=new Uint8Array(r*o*3),f=t.rgb,_=new Float32Array((r+1)*(o+1));if(!f)throw Error("Choose a colour picture.");let d=Br(n),{ox:x=0,oy:m=0,full:g=s}=s,P=(t.w-1)/g.m,w=(t.h-1)/g.n,S=Int32Array.from({length:r+1},(L,B)=>3*Math.round((B+x)*P)),R=Int32Array.from({length:o+1},(L,B)=>3*t.w*Math.round((g.n-B-m)*w));for(let L=0;L<=o;L++)for(let B=0;B<=r;B++){let y=R[L]+S[B],M=f[y],F=f[y+1],C=f[y+2],N=(.72*Math.max(M,F,C)+.28*(.2126*M+.7152*F+.0722*C))/255;_[L*(r+1)+B]=n.lo+(n.hi-n.lo)*(1-N)}let E=n.blend??.78;function A(L,B){L+=x,B+=m;let y=n.cluster?2:1,M=Math.imul(Math.floor(L/(h*y))+4099*Math.floor(B/(u*y))+57,73244475);return M=Math.imul(M^M>>>16,73244475),.5+((M>>>0)/4294967296-.5)*E}for(let L=0,B;L<o;L=B){B=L+2*u>o?o:L+u;let y=n.shape===1?(Math.max(Math.abs(L-o/2),Math.abs(B-o/2))*2/o)**2:0;for(let M=0,F;M<r;M=F){if(F=M+2*h>r?r:M+h,n.colourOutline&&!rf(n.colourOutline,a*(M/r-.5),l*(L/o-.5),a*(F/r-.5),l*(B/o-.5))||n.shape===1&&(Math.max(Math.abs(M-r/2),Math.abs(F-r/2))*2/r)**2+y>1)continue;let C=0,N=0,c=0;for(let G=L;G<=B;G++){let $=G===L||G===B?.5:1;for(let J=M;J<=F;J++){let X=J===M||J===F?$*.5:$,tt=R[G]+S[J];C+=f[tt]*X,N+=f[tt+1]*X,c+=f[tt+2]*X}}let b=1/((F-M)*(B-L));C*=b,N*=b,c*=b;let k=d(C,N,c,A(M,L)),T=k&7,U=k>>3&7,v=k>>6;for(let G=L;G<B;G++)for(let $=M;$<F;$++){let J=(G*r+$)*3;p[J]=T,p[J+1]=U,p[J+2]=v}}}return{m:r,n:o,u:a,v:l,z:_,doses:p}}function Kr(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),h=(l*n.m+a)*3;i[s]=n.doses[h],i[s+1]=n.doses[h+1],i[s+2]=n.doses[h+2];let u=l*(n.m+1)+a,p=r-a,f=o-l,_=n.m+1,d=n.z;return(d[u]*(1-p)+d[u+1]*p)*(1-f)+(d[u+_]*(1-p)+d[u+_+1]*p)*f}function of(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let h of[0,s])r.push(-e+h,-i+h,l,e-h,-i+h,l,e-h,i-h,l,-e+h,i-h,l);function a(l,h,u,p){o.push(l,h,u,u,p,l)}for(let l=0;l<4;l++){let h=(l+1)%4;a(l,h,h+8,l+8),a(l+4,l+12,h+12,h+4),a(l,l+4,h+4,h),a(l+8,h+8,h+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function xh(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,h=t.compact?yh(n,e,...$r(t,n)):[],u=t.shape===1;if(!t.compact){let x=new Map;for(let m=0;m<r;m++){let g=new Map,P=-1,w=-1;for(let S=0;S<=s;S++){let R=(S+m*s)*3,E=0;if(S<s&&l[R+e]&&(!u||((Math.abs(S+.5-s/2)+.5)*2/s)**2+((Math.abs(m+.5-r/2)+.5)*2/r)**2<=1)&&(E=8*((e?l[R]:0)+(e>1?l[R+1]:0))+l[R+e]),w!==E){if(P>=0&&w>0){let A=(P*(s+1)+S)*64+w,L=x.get(A);L!==void 0?h[L+3]=m+1:(L=h.length,h.push(P,S,m,m+1,w)),g.set(A,L)}w=E,P=S}}x=g}}let p=h.length/5;if(!p)return null;let f=new Float32Array(p*24),_=new Uint32Array(p*36),d=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let x=0;x<p;x++){let m=x*5,g=o*(h[m]/s-.5),P=o*(h[m+1]/s-.5),w=a*(h[m+2]/r-.5),S=a*(h[m+3]/r-.5),R=h[m+4],E=i+.2+(R>>3)*.1,A=E+R%8*.1;f.set([g,w,E,P,w,E,P,S,E,g,S,E,g,w,A,P,w,A,P,S,A,g,S,A],24*x);for(let L=0;L<36;L++)_[x*36+L]=8*x+d[L]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:f,t:_}}function Jr(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(of(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>xh(t,n,r,i)})}else{let o=xh(t,n,r,i);o&&s.push(o)}return s}function vh(n,t,e,i,s,{m:r,n:o}){let{orb:a,angle:l,ri:h,R:u,zi:p,towerH:f,lightWidth:_,lightHeight:d}=t,x=p+f,m=n.colour?ar(n,e,i):null,g=[],P=[],w=0;for(let F of[!1,!0]){let C=F?Math.min(o,Math.ceil(d/1.35)):o,N=F?Math.min(r,Math.ceil(_/1.35)):r,c=(k,T,U,v)=>{g.push({v:k,a:T,size:U,z:v,start:w,inside:F}),w+=U},b=k=>Math.max(12,Math.round(N*Math.sin(k)));P.push(g.length),c(0,l,b(l),p),c(0,l,b(l),p+7.5);for(let k=0;k<C;k++){let T=l*(1-k/C);c(k/C,T,b(T))}c(1,0,1)}let S=new Float32Array(w*3),R=new Uint32Array(6*(w-2)),E=m?new Uint8Array(w*3):null,A=0;function L(F,C,N){let c=0,b=0;for(;c<F.size||b<C.size;){let k=F.start+c%F.size,T=C.start+b%C.size,v=(c+1)*C.size<=(b+1)*F.size?F.start+ ++c%F.size:C.start+ ++b%C.size;v===k||v===T||(R[A++]=k,R[A++]=N?T:v,R[A++]=N?v:T)}}for(let[F,C]of g.entries()){let{size:N,start:c,v:b,a:k,z:T,inside:U}=C;for(let v=0;v<N;v++){let G=v/N,$=2*Math.PI*(G-.5),J=(c+v)*3,X=0;if(!U){let _t=Math.round((1-b)*(e.h-1))*e.w+Math.round(G*(e.w-1)),pt=m?Kr(m,(G-.5)*_/m.u+.5,(b-.5)*d/m.v+.5,E,J):n.hi-(n.hi-n.lo)*e.p[_t]/255,wt=Math.min(b,1-b)*d;X=n.edge+(pt-n.edge)*Math.max(0,Math.min(1,(wt-n.band)/2)),E&&Math.min(wt,Math.min(G,1-G)*_)<n.band&&E.fill(0,J,J+3)}let tt=(a+X)*Math.sin(k),ht=T!==void 0?U?h:u:!U&&k>Math.PI/2?Math.max(u,tt):tt;S[J]=ht*Math.sin($),S[J+1]=-ht*Math.cos($),S[J+2]=T??x+(a+X)*Math.cos(k)}F&&F!==P[1]&&L(g[F-1],C,U)}if(L(g[0],g[P[1]],!0),A!==R.length)throw Error("Globe topology mismatch");let B={v:S,t:R,ink:E},y=m&&!i&&s,M=[{idx:y?0:3,name:"White relief",...B}];if(y){let F=(C,N,c)=>{let b=l*(.5-N/d),k=2*Math.PI*C/_,T=(a+c)*Math.sin(b);return[T*Math.sin(k),-T*Math.cos(k),x+(a+c)*Math.cos(b)]};for(let C of Jr({...n,lazy:!1},m,B,0).slice(1))M.push(or(C,F,{span:2.5}))}return{name:"Lithophane",idx:y?0:3,zone:"picture",orient:"z",mono:B,pieces:M}}function Qr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,h=n.shape===1,u=s+1,p=o/s,f=Math.max(2,Math.floor(.62/p)),_=.006,d=new Uint8Array(l.length),x=new Int32Array(r+1),m=new Int32Array(r+1),g=F=>h?o*.5*Math.sqrt(Math.max(0,1-(2*F/r-1)**2)):o*.5,P=0;for(let F=0;F<=r;F++){let C=g(F),N=F*u;if(x[F]=P,C<1e-5){m[F]=P++;continue}let c=h?Math.floor((.5-C/o)*s+1e-4):0,b=s-c;if(n.compact){let G=h&&b-c>2?1:0;G&&(d[N+c]=d[N+b]=1,P+=2),P+=Zr(l,N,c+G,b-G,.01,Math.max(1,Math.floor(1.6/p)),d),m[F]=P-1;continue}let k=c,T=0,U=-1/0,v=1/0;d[N+c]=1,P++;for(let G=c+1;G<=b;G++){let $=G-k,J=l[N+G]-l[N+k],X=J/$;$>1&&(X<U||X>v||$>f||h&&(G===c+2||G===b))&&(k=G-1,d[N+k]=1,P++,U=-1/0,v=1/0),T=l[N+G]-l[N+k],U=Math.max(U,(T-_)/(G-k)),v=Math.min(v,(T+_)/(G-k))}d[N+b]=1,m[F]=P++}let w=[];for(let F=x[0];F<=m[0];F++)w.push(F);for(let F=1;F<r;F++)w.push(m[F]);for(let F=m[r];F>=x[r];F--)w.push(F);for(let F=r-1;F>0;F--)w.push(x[F]);let S=w.length,R=new Float32Array(3*(P+(i?3:1)*S+1)),E=new Uint32Array(3*(2*P+(i?6:2)*S-2)),A=0,L=0;function B(F,C,N){R[A++]=F,R[A++]=C,R[A++]=e+N}function y(F,C,N){E[L++]=F,E[L++]=C,E[L++]=N}for(let F=0;F<=r;F++){let C=g(F),N=a*(F/r-.5),c=F*u;if(C<1e-5)B(0,N,l[c+(s>>1)]);else for(let v=0;v<=s;v++){if(!d[c+v])continue;let G=Math.max(-C,Math.min(C,(v/s-.5)*o));B(G,N,l[c+v])}if(F===0)continue;let b=x[F-1],k=x[F],T=m[F-1],U=m[F];for(;b<T||k<U;)k===U||b<T&&R[3*(b+1)]-R[3*k]<=R[3*(k+1)]-R[3*b]?(y(b,b+1,k),b++):(y(b,k+1,k),k++)}if(i){let F=0;for(let C of[Math.min(.11,n.band*.25),n.band]){let N=A/3;for(let c=0;c<S;c++){let b=3*w[c];B(R[b]*((o+2*C)/(o+2*F)),R[b+1]*((a+2*C)/(a+2*F)),n.edge)}for(let c=0;c<S;c++){let b=(c+1)%S;y(w[c],N+c,N+b),y(w[c],N+b,w[b])}for(let c=0;c<S;c++)w[c]=N+c;F=C}}let M=A/3;for(let F of w)B(R[3*F],R[3*F+1],0);B(0,0,0);for(let F=0;F<S;F++){let C=(F+1)%S;y(w[F],M+F,M+C),y(w[F],M+C,w[C]),y(M+S,M+C,M+F)}if(A!==R.length||L!==E.length)throw Error("Relief triangulation failed.");return{v:R,t:E}}function bh(n,t,e,i,s){if(t.tube)return af(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:h}=t,u=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let f=p/i;for(let _=0;_<=e;_++){let d=_/e,x=l?a-Math.hypot((d-.5)*r,(f-.5)*o):Math.min(r*Math.min(d,1-d),o*Math.min(f,1-f));u[p*(e+1)+_]=s(d,f,x)}}return Qr(n,{m:e,n:i,u:r,v:o,z:u},h,!1)}function af(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,h=new Float32Array(e*l),u=new Uint8Array(h.length),p=new Uint32Array(e+1),f=Math.max(2,Math.floor(.82*i/a)),_=.006,d=0;for(let S=0;S<e;S++){let R=S*l;p[S]=d;let E=0,A=-1/0,L=1/0;u[R]=1,d++,h[R]=n.edge;for(let B=1;B<=i;B++){let y=B/i,M=s(S/e,y,a*Math.min(y,1-y)),F=Math.max(0,a*(1-y)-n.band);if(h[R+B]=B===i?n.edge:Math.min(h[R+B-1]+.92*a/i,Math.max(M,n.edge-.92*F)),n.compact)continue;let C=B-E,N=(h[R+B]-h[R+E])/C;C>1&&(N<A||N>L||C>f)&&(E=B-1,u[R+E]=1,d++,A=-1/0,L=1/0);let c=h[R+B]-h[R+E];A=Math.max(A,(c-_)/(B-E)),L=Math.min(L,(c+_)/(B-E))}n.compact?d+=Zr(h,R,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),u)-1:(u[R+i]=1,d++)}p[e]=d;let x=new Float32Array(3*(d+2*e)),m=new Uint32Array(3*(2*d+4*e)),g=0,P=0,w=(S,R,E)=>{m[P++]=S,m[P++]=R,m[P++]=E};for(let S=0;S<e;S++){let R=2*Math.PI*(S/e-.5),E=Math.sin(R),A=-Math.cos(R);for(let L=0;L<=i;L++)if(u[S*l+L]){let B=r+t.bulge(L/i)+h[S*l+L];x[g++]=B*E,x[g++]=B*A,x[g++]=o+a*L/i}for(let L=0;L<2;L++){let B=3*(d+S+e*L);x[B]=r*E,x[B+1]=r*A,x[B+2]=o+L*a}}for(let S=0;S<e;S++){let R=(S+1)%e,E=p[S+1]-1,A=p[R+1]-1,L=d+S,B=d+R,y=p[S],M=p[R];for(w(y,L,B),w(y,B,M),w(A,B+e,L+e),w(A,L+e,E),w(L,L+e,B),w(B,L+e,B+e);y<E||M<A;)M===A||y<E&&x[3*(y+1)+2]-x[3*M+2]<=x[3*(M+1)+2]-x[3*y+2]?(w(y,M,y+1),y++):(w(y,M,M+1),M++)}if(P!==m.length)throw Error("Sleeve triangulation failed.");return{v:x,t:m}}function Ln(n,t=!1){if(n.colour&&!t){let u=Jn(n);return{m:u.m,n:u.n,step:u.u/u.m,limited:!1}}let e=we(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),h=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=h=2*Math.floor(l/2)),{m:l,n:h,step:i/l,limited:a>o+5e-6}}function lr(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:h,circle:u,tube:p,bulge:f}=we(n),{m:_,n:d}=Ln(n,e);if(n.shape===3)return vh(n,we(n),t,e,i,{m:_,n:d});let x,m,g=0,P=0,w=!!n.colour;if(w&&!e){if(p){let k=we(n),T={...n,shape:0,w:k.lightWidth,h:k.h,vertical:!1,lazy:!1},U=lr(T,t,!1,i),v=we(T).D,G=(J,X,tt)=>{let ht=2*Fe*J/k.lightWidth,_t=k.ri+k.bulge(X/k.h+.5)+tt-v;return[_t*Math.sin(ht),-_t*Math.cos(ht),k.zi+X+k.h/2]},$=U.pieces.map(J=>or(J,G,{seamWidth:k.lightWidth}));return{...U,orient:"z",pieces:$,mono:Ma($)}}let N=ar(n,t),c=Qr(n,N,l,u||!i),b=i?Jr(n,N,c,l):[{idx:3,...c}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:c,pieces:b}}let S=w?new Uint8Array((_+1)*(d+1)*3):null,R=(N,c)=>Math.max(0,Math.min(t.w-1,Math.round(N*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-c)*(t.h-1)))),E=w?ar(n,t,!0):null;function A(N,c,b){if(b<=n.band+1e-4)return n.edge;if(w)return Kr(E,(N-.5)*(p?we(n).lightWidth:r)/E.u+.5,(c-.5)*s/E.v+.5,S,g);let k=t.p[R(N,c)]/255,T=n.lo+(1-k)*(n.hi-n.lo);return n.edge+(T-n.edge)*Math.min(1,(b-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!w&&!e&&(n.compact||_*d>36e5)){let N=bh(n,we(n),_,d,A);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:N,pieces:[{idx:3,...N}]}}let L=(N,c,b)=>(x[g++]=N,x[g++]=c,x[g++]=b,g/3-1),B=(N,c,b)=>{m[P++]=N,m[P++]=c,m[P++]=b},y=(N,c,b,k)=>{B(N,b,k),B(N,k,c)},M=[];if(u){let N=Math.ceil(_/2),c=Array.from({length:N},(v,G)=>4*Math.ceil(Fe*(G+1)*.5)),b=c.reduce((v,G)=>v+G,0),k=c[N-1];x=new Float32Array(3*(2+b+k)),m=new Uint32Array(3*(2*b+2*k)),L(0,0,l+A(.5,.5,o));let T=0,U=0;for(let v=0;v<N;v++){let G=g/3,$=o*(v+1)/N,J=c[v];for(let X=0;X<J;X++){let tt=2*Fe*X/J,ht=$*Math.cos(tt),_t=$*Math.sin(tt);L(ht,_t,l+A(ht/r+.5,_t/r+.5,o-$))}if(v){let X=0,tt=0;for(;X<U||tt<J;)(tt+1)*U<=(X+1)*J?(B(T+X%U,G+tt%J,G+(tt+1)%J),tt++):(B(T+X%U,G+tt%J,T+(X+1)%U),X++)}else for(let X=0;X<J;X++)B(0,G+X,G+(X+1)%J);U=J,T=G}for(let v=0;v<k;v++)M.push(T+v)}else{let N=p?new Float64Array(_):null,c=p?_:_+1,b=2*(_+d),k=c*(d+1)+(p?2*_:b+1);x=new Float32Array(k*3),m=new Uint32Array(3*(2*_*d+(p?6*_:3*b)));for(let T=0;T<=d;T++)for(let U=0;U<c;U++){let v=U/_,G=T/d;if(p){let $=A(v,G,s*Math.min(G,1-G)),J=Math.max(0,s*(1-G)-n.band),X=T?Math.min(N[U]+.92*s/d,Math.max($,n.edge-.92*J)):n.edge;N[U]=X;let tt=2*Fe*(v-.5),ht=a+f(G)+X;L(ht*Math.sin(tt),-ht*Math.cos(tt),h+G*s)}else L((v-.5)*r,(G-.5)*s,l+A(v,G,Math.min(r*Math.min(v,1-v),s*Math.min(G,1-G))));if(T<d&&U<_){let $=T*c+U,J=T*c+(U+1)%c;B($,J,$+c),B(J,J+c,$+c)}}if(p){let T=g/3;for(let U=0;U<2;U++)for(let v=0;v<_;v++){let G=2*Fe*(v/_-.5);L(a*Math.sin(G),-a*Math.cos(G),h+U*s)}for(let U=0;U<_;U++){let v=(U+1)%_,G=T+U,$=T+v;y(U,v,G,$),y(d*_+v,d*_+U,$+_,G+_),B(G,G+_,$),B($,G+_,$+_)}}else{for(let T=0;T<_;T++)M.push(T);for(let T=0;T<d;T++)M.push(T*c+_);for(let T=_;T>0;T--)M.push(d*c+T);for(let T=d;T>0;T--)M.push(T*c)}}if(!p){let N=g/3;for(let b of M)L(x[3*b],x[3*b+1],l);let c=L(0,0,l);for(let b=0;b<M.length;b++){let k=(b+1)%M.length;y(M[b],M[k],N+b,N+k),B(c,N+k,N+b)}}if(g!==x.length||P!==m.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:x,t:m,ink:S},pieces:[{idx:3,v:x,t:m}]}}function wa(n){return{...n,shape:1,d:n.diam-8,edge:1.75,band:3,colour:0,vertical:!1,brace:!1}}function Mh(n,t,e=!1){let i=wa(n),s=lr(i,t,e),r=we(i).D,o=we(n).zt+1.7,{v:a}=s.mono,l=e?new Float32Array(a.length/3):null;for(let h=2;h<a.length;h+=3)l&&(l[(h-2)/3]=a[h]-r),a[h]+=o-r;return l&&(s.mono.th=l),s.name="Top photo",s}function Sa(n){let t=Ln(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Ln({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function to(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...cr(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var ps="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Bi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function cr(n){let t=we(n);return t.tea?[["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],...t.globe?[]:n.shape===2&&n.lunaTop?[["Printed",1,"Photo top ring",gn[n.style]],["Printed",1,"Top photo","White \xB7 relief up"]]:[["Printed",1,t.tube?"Top cap":"Snap bezel",gn[n.style]]],["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?Mn:bn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Bi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Ta(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function Ea(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function hr(n){let t=we(n),e=Ln(n),i=new Map;if(n.colour){let s=Jn(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${sn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Wn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${sn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+$c(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+ge(t.A*2)+" \xD7 "+ge(t.zt+3.75):ge(t.A*2)+" \xD7 "+ge(t.B*2)+" \xD7 "+ge(t.F)} without stand
Pattern   ${gn[n.style]} | ${(t.tube?Mn:bn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+ge(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping edge fully before tightening.
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${gi(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Ta(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${Ea(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.globe?"Print opening down. Use removable supports for the underside and inner crown. Check that they fit through the neck.":t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Bi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${ps}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${t.globe?"Seat the opal diffuser first. Lower the globe onto the outer seat. Lift the lamp by its base.":n.shape===2&&n.lunaTop?"Fit both sleeves and the lift-off ring. Lower the top photo into the recess with its relief facing up. Remove the loose disc before moving the lamp.":n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function wh(n,t,e,i,s){let r=Br(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return er(o,a,l,s).map(Zc)}function dr(n){let t=we(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Wn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.globe?"Seat the opal sleeve. Lower the globe over it into the outer groove.":n.shape===2&&n.lunaTop?"Fit both sleeves. Seat the ring, then lower the top photo in relief up.":t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var ur=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Aa(n,t,e){let i=we(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${sn[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${sn[n.shape]}</h1>${i.tea?"<p>"+Wn+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:Bi(i.tube)} \u2197</a><p>${ps}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${dr(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${ur(o)}</b> \xB7 ${ur(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${cr(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${ur(a)}</td><td>${ur(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${ur(t)}</pre></html>`}var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lf=0,Sh=1,cf=2;var Su=1,hf=2,si=3,Ri=0,en=1,ri=2,Ci=0,Is=1,Th=2,Eh=3,Ah=4,uf=5,qi=100,df=101,ff=102,pf=103,mf=104,gf=200,_f=201,yf=202,xf=203,rl=204,ol=205,vf=206,bf=207,Mf=208,wf=209,Sf=210,Tf=211,Ef=212,Af=213,Cf=214,al=0,ll=1,cl=2,Ns=3,hl=4,ul=5,dl=6,fl=7,Tu=0,Pf=1,Rf=2,Pi=0,If=1,Lf=2,Df=3,Uf=4,Nf=5,Ff=6,kf=7;var Eu=300,Fs=301,ks=302,pl=303,ml=304,Ko=306,gl=1e3,$i=1001,_l=1002,Tn=1003,Of=1004;var eo=1005;var kn=1006,Ca=1007;var Ki=1008;var ci=1009,Au=1010,Cu=1011,wr=1012,xc=1013,Ji=1014,oi=1015,Rr=1016,vc=1017,bc=1018,Os=1020,Pu=35902,Ru=1021,Iu=1022,On=1023,Lu=1024,Du=1025,Ls=1026,Bs=1027,Uu=1028,Mc=1029,Nu=1030,wc=1031;var Sc=1033,So=33776,To=33777,Eo=33778,Ao=33779,yl=35840,xl=35841,vl=35842,bl=35843,Ml=36196,wl=37492,Sl=37496,Tl=37808,El=37809,Al=37810,Cl=37811,Pl=37812,Rl=37813,Il=37814,Ll=37815,Dl=37816,Ul=37817,Nl=37818,Fl=37819,kl=37820,Ol=37821,Co=36492,Bl=36494,zl=36495,Fu=36283,Hl=36284,Vl=36285,Gl=36286;var Ro=2300,Wl=2301,Pa=2302,Ch=2400,Ph=2401,Rh=2402;var Bf=3200,zf=3201;var ku=0,Hf=1,Yn="",Sn="srgb",Di="srgb-linear",Tc="display-p3",Jo="display-p3-linear",Io="linear",Ee="srgb",Lo="rec709",Do="p3";var ms=7680;var Ih=519,Vf=512,Gf=513,Wf=514,Ou=515,Xf=516,Yf=517,qf=518,jf=519,Lh=35044;var Dh="300 es",ai=2e3,Uo=2001,hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,vr=Math.PI/180,Sr=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function Ec(n,t){return(n%t+t)%t}function Zf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $f(n,t,e){return n!==t?(e-n)/(t-n):0}function br(n,t,e){return(1-e)*n+e*t}function Kf(n,t,e,i){return br(n,t,1-Math.exp(-e*i))}function Jf(n,t=1){return t-Math.abs(Ec(n,t*2)-t)}function Qf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function tp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ep(n,t){return n+Math.floor(Math.random()*(t-n+1))}function np(n,t){return n+Math.random()*(t-n)}function ip(n){return n*(.5-Math.random())}function sp(n){n!==void 0&&(Uh=n);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rp(n){return n*vr}function op(n){return n*Sr}function ap(n){return(n&n-1)===0&&n!==0}function lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),u=o((t+i)/2),p=r((t-i)/2),f=o((t-i)/2),_=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*p,l*f,a*h);break;case"YZY":n.set(l*f,a*u,l*p,a*h);break;case"ZXZ":n.set(l*p,l*f,a*u,a*h);break;case"XZX":n.set(a*u,l*d,l*_,a*h);break;case"YXY":n.set(l*_,a*u,l*d,a*h);break;case"ZYZ":n.set(l*d,l*_,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bu={DEG2RAD:vr,RAD2DEG:Sr,generateUUID:Ys,clamp:tn,euclideanModulo:Ec,mapLinear:Zf,inverseLerp:$f,lerp:br,damp:Kf,pingpong:Jf,smoothstep:Qf,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:op,isPowerOfTwo:ap,ceilPowerOfTwo:lp,floorPowerOfTwo:cp,setQuaternionFromProperEuler:hp,normalize:an,denormalize:Ps},ie=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],p=i[7],f=i[2],_=i[5],d=i[8],x=s[0],m=s[3],g=s[6],P=s[1],w=s[4],S=s[7],R=s[2],E=s[5],A=s[8];return r[0]=o*x+a*P+l*R,r[3]=o*m+a*w+l*E,r[6]=o*g+a*S+l*A,r[1]=h*x+u*P+p*R,r[4]=h*m+u*w+p*E,r[7]=h*g+u*S+p*A,r[2]=f*x+_*P+d*R,r[5]=f*m+_*w+d*E,r[8]=f*g+_*S+d*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=u*o-a*h,f=a*l-u*r,_=h*r-o*l,d=e*p+i*f+s*_;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*h-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=_*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new ae;function zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){let n=No("canvas");return n.style.display="block",n}var Nh={};function Po(n){n in Nh||(Nh[n]=!0,console.warn(n))}function dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function fp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Fh=new ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kh=new ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[Di]:{transfer:Io,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Sn]:{transfer:Ee,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jo]:{transfer:Io,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(kh),fromReference:n=>n.applyMatrix3(Fh)},[Tc]:{transfer:Ee,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(kh),fromReference:n=>n.applyMatrix3(Fh).convertLinearToSRGB()}},mp=new Set([Di,Jo]),pe={enabled:!0,_workingColorSpace:Di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=fr[t].toReference,s=fr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return fr[n].primaries},getTransfer:function(n){return n===Yn?Io:fr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(fr[t].luminanceCoefficients)}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=No("canvas")),gs.width=t.width,gs.height=t.height;let i=gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function La(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,xn=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=kn,o=Ki,a=On,l=ci,h=n.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ys(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gl:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gl:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Eu;xn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],f=l[1],_=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(h+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,S=(_+1)/2,R=(g+1)/2,E=(u+f)/4,A=(p+x)/4,L=(d+m)/4;return w>S&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=A/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=L/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=L/r),this.set(i,s,r,e),this}let P=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(f-u)*(f-u));return Math.abs(P)<.001&&(P=1),this.x=(m-d)/P,this.y=(p-x)/P,this.z=(f-u)/P,this.w=Math.acos((h+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends hi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ko=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],u=i[s+2],p=i[s+3],f=r[o+0],_=r[o+1],d=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=f,t[e+1]=_,t[e+2]=d,t[e+3]=x;return}if(p!==x||l!==f||h!==_||u!==d){let m=1-a,g=l*f+h*_+u*d+p*x,P=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let R=Math.sqrt(w),E=Math.atan2(R,g*P);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let S=a*P;if(l=l*m+f*S,h=h*m+_*S,u=u*m+d*S,p=p*m+x*S,m===1-a){let R=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=R,h*=R,u*=R,p*=R}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],p=r[o],f=r[o+1],_=r[o+2],d=r[o+3];return t[e]=a*d+u*p+l*_-h*f,t[e+1]=l*d+u*f+h*p-a*_,t[e+2]=h*d+u*_+a*f-l*p,t[e+3]=u*d-a*p-l*f-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),p=a(r/2),f=l(i/2),_=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*p+h*_*d,this._y=h*_*p-f*u*d,this._z=h*u*d+f*_*p,this._w=h*u*p-f*_*d;break;case"YXZ":this._x=f*u*p+h*_*d,this._y=h*_*p-f*u*d,this._z=h*u*d-f*_*p,this._w=h*u*p+f*_*d;break;case"ZXY":this._x=f*u*p-h*_*d,this._y=h*_*p+f*u*d,this._z=h*u*d+f*_*p,this._w=h*u*p-f*_*d;break;case"ZYX":this._x=f*u*p-h*_*d,this._y=h*_*p+f*u*d,this._z=h*u*d-f*_*p,this._w=h*u*p+f*_*d;break;case"YZX":this._x=f*u*p+h*_*d,this._y=h*_*p+f*u*d,this._z=h*u*d-f*_*p,this._w=h*u*p-f*_*d;break;case"XZY":this._x=f*u*p-h*_*d,this._y=h*_*p-f*u*d,this._z=h*u*d+f*_*p,this._w=h*u*p+f*_*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],p=e[10],f=i+a+p;if(f>0){let _=.5/Math.sqrt(f+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-h)*_,this._z=(o-s)*_}else if(i>a&&i>p){let _=2*Math.sqrt(1+i-a-p);this._w=(u-l)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+h)/_}else if(a>p){let _=2*Math.sqrt(1+a-i-p);this._w=(r-h)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+p-i-a);this._w=(o-s)/_,this._x=(r+h)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-s*a,this._w=o*u-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*i+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),p=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=o*p+this._w*f,this._x=i*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*h+o*p-a*u,this.y=i+l*u+a*h-r*p,this.z=s+l*p+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new Q,Oh=new Bn,qn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),io.subVectors(this.max,pr),_s.subVectors(t.a,pr),ys.subVectors(t.b,pr),xs.subVectors(t.c,pr),bi.subVectors(ys,_s),Mi.subVectors(xs,ys),zi.subVectors(_s,xs);let e=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-zi.z,zi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,zi.z,0,-zi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-zi.y,zi.x,0];return!Ua(e,_s,ys,xs,io)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,_s,ys,xs,io))?!1:(so.crossVectors(bi,Mi),e=[so.x,so.y,so.z],Ua(e,_s,ys,xs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Dn=new Q,no=new qn,_s=new Q,ys=new Q,xs=new Q,bi=new Q,Mi=new Q,zi=new Q,pr=new Q,io=new Q,so=new Q,Hi=new Q;function Ua(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hi.fromArray(n,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),h=e.dot(Hi),u=i.dot(Hi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var yp=new qn,mr=new Q,Na=new Q,Tr=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Na)),this.expandByPoint(mr.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new Q,Fa=new Q,ro=new Q,wi=new Q,ka=new Q,oo=new Q,Oa=new Q,Er=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=wi.dot(this.direction),l=-wi.dot(ro),h=wi.lengthSq(),u=Math.abs(1-o*o),p,f,_,d;if(u>0)if(p=o*l-a,f=o*a-l,d=r*u,p>=0)if(f>=-d)if(f<=d){let x=1/u;p*=x,f*=x,_=p*(p+o*f+2*a)+f*(o*p+f+2*l)+h}else f=r,p=Math.max(0,-(o*f+a)),_=-p*p+f*(f+2*l)+h;else f=-r,p=Math.max(0,-(o*f+a)),_=-p*p+f*(f+2*l)+h;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+h):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),_=f*(f+2*l)+h):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+h);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),_=-p*p+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fa).addScaledVector(ro,f),_}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){ka.subVectors(e,t),oo.subVectors(i,t),Oa.crossVectors(ka,oo);let o=this.direction.dot(Oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);let l=a*this.direction.dot(oo.crossVectors(wi,oo));if(l<0)return null;let h=a*this.direction.dot(ka.cross(wi));if(h<0||l+h>o)return null;let u=-a*wi.dot(Oa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,s,r,o,a,l,h,u,p,f,_,d,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,u,p,f,_,d,x,m)}set(t,e,i,s,r,o,a,l,h,u,p,f,_,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=u,g[10]=p,g[14]=f,g[3]=_,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*u,_=o*p,d=a*u,x=a*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=_+d*h,e[5]=f-x*h,e[9]=-a*l,e[2]=x-f*h,e[6]=d+_*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,_=l*p,d=h*u,x=h*p;e[0]=f+x*a,e[4]=d*a-_,e[8]=o*h,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=_*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,_=l*p,d=h*u,x=h*p;e[0]=f-x*a,e[4]=-o*p,e[8]=d+_*a,e[1]=_+d*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,_=o*p,d=a*u,x=a*p;e[0]=l*u,e[4]=d*h-_,e[8]=f*h+x,e[1]=l*p,e[5]=x*h+f,e[9]=_*h-d,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,_=o*h,d=a*l,x=a*h;e[0]=l*u,e[4]=x-f*p,e[8]=d*p+_,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=_*p+d,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*l,_=o*h,d=a*l,x=a*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=f*p+x,e[5]=o*u,e[9]=_*p-d,e[2]=d*p-_,e[6]=a*u,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,vp)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Si.crossVectors(i,_n),Si.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Si.crossVectors(i,_n)),Si.normalize(),ao.crossVectors(_n,Si),s[0]=Si.x,s[4]=ao.x,s[8]=_n.x,s[1]=Si.y,s[5]=ao.y,s[9]=_n.y,s[2]=Si.z,s[6]=ao.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],p=i[5],f=i[9],_=i[13],d=i[2],x=i[6],m=i[10],g=i[14],P=i[3],w=i[7],S=i[11],R=i[15],E=s[0],A=s[4],L=s[8],B=s[12],y=s[1],M=s[5],F=s[9],C=s[13],N=s[2],c=s[6],b=s[10],k=s[14],T=s[3],U=s[7],v=s[11],G=s[15];return r[0]=o*E+a*y+l*N+h*T,r[4]=o*A+a*M+l*c+h*U,r[8]=o*L+a*F+l*b+h*v,r[12]=o*B+a*C+l*k+h*G,r[1]=u*E+p*y+f*N+_*T,r[5]=u*A+p*M+f*c+_*U,r[9]=u*L+p*F+f*b+_*v,r[13]=u*B+p*C+f*k+_*G,r[2]=d*E+x*y+m*N+g*T,r[6]=d*A+x*M+m*c+g*U,r[10]=d*L+x*F+m*b+g*v,r[14]=d*B+x*C+m*k+g*G,r[3]=P*E+w*y+S*N+R*T,r[7]=P*A+w*M+S*c+R*U,r[11]=P*L+w*F+S*b+R*v,r[15]=P*B+w*C+S*k+R*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],p=t[6],f=t[10],_=t[14],d=t[3],x=t[7],m=t[11],g=t[15];return d*(+r*l*p-s*h*p-r*a*f+i*h*f+s*a*_-i*l*_)+x*(+e*l*_-e*h*f+r*o*f-s*o*_+s*h*u-r*l*u)+m*(+e*h*p-e*a*_-r*o*p+i*o*_+r*a*u-i*h*u)+g*(-s*a*u-e*l*p+e*a*f+s*o*p-i*o*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=t[9],f=t[10],_=t[11],d=t[12],x=t[13],m=t[14],g=t[15],P=p*m*h-x*f*h+x*l*_-a*m*_-p*l*g+a*f*g,w=d*f*h-u*m*h-d*l*_+o*m*_+u*l*g-o*f*g,S=u*x*h-d*p*h+d*a*_-o*x*_-u*a*g+o*p*g,R=d*p*l-u*x*l-d*a*f+o*x*f+u*a*m-o*p*m,E=e*P+i*w+s*S+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=P*A,t[1]=(x*f*r-p*m*r-x*s*_+i*m*_+p*s*g-i*f*g)*A,t[2]=(a*m*r-x*l*r+x*s*h-i*m*h-a*s*g+i*l*g)*A,t[3]=(p*l*r-a*f*r-p*s*h+i*f*h+a*s*_-i*l*_)*A,t[4]=w*A,t[5]=(u*m*r-d*f*r+d*s*_-e*m*_-u*s*g+e*f*g)*A,t[6]=(d*l*r-o*m*r-d*s*h+e*m*h+o*s*g-e*l*g)*A,t[7]=(o*f*r-u*l*r+u*s*h-e*f*h-o*s*_+e*l*_)*A,t[8]=S*A,t[9]=(d*p*r-u*x*r-d*i*_+e*x*_+u*i*g-e*p*g)*A,t[10]=(o*x*r-d*a*r+d*i*h-e*x*h-o*i*g+e*a*g)*A,t[11]=(u*a*r-o*p*r-u*i*h+e*p*h+o*i*_-e*a*_)*A,t[12]=R*A,t[13]=(u*x*s-d*p*s+d*i*f-e*x*f-u*i*m+e*p*m)*A,t[14]=(d*a*s-o*x*s-d*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*p*s-u*a*s+u*i*l-e*p*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,p=a+a,f=r*h,_=r*u,d=r*p,x=o*u,m=o*p,g=a*p,P=l*h,w=l*u,S=l*p,R=i.x,E=i.y,A=i.z;return s[0]=(1-(x+g))*R,s[1]=(_+S)*R,s[2]=(d-w)*R,s[3]=0,s[4]=(_-S)*E,s[5]=(1-(f+g))*E,s[6]=(m+P)*E,s[7]=0,s[8]=(d+w)*A,s[9]=(m-P)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let h=1/r,u=1/o,p=1/a;return Un.elements[0]*=h,Un.elements[1]*=h,Un.elements[2]*=h,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),_,d;if(a===ai)_=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===Uo)_=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai){let l=this.elements,h=1/(e-t),u=1/(i-s),p=1/(o-r),f=(e+t)*h,_=(i+s)*u,d,x;if(a===ai)d=(o+r)*p,x=-2*p;else if(a===Uo)d=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=x,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vs=new Q,Un=new Ae,xp=new Q(0,0,0),vp=new Q(1,1,1),Si=new Q,ao=new Q,_n=new Q,Bh=new Ae,zh=new Bn,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],p=s[2],f=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,Hh=new Q,bs=new Bn,ei=new Ae,lo=new Q,gr=new Q,Mp=new Q,wp=new Bn,Vh=new Q(1,0,0),Gh=new Q(0,1,0),Wh=new Q(0,0,1),Xh={type:"added"},Sp={type:"removed"},Ms={type:"childadded",child:null},Ba={type:"childremoved",child:null},cn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new jn,i=new Bn,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ae}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lo.copy(t):lo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(gr,lo,this.up):ei.lookAt(lo,gr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ei),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),p=o(t.shapes),f=o(t.skeletons),_=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),_.length>0&&(i.animations=_),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new Q(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new Q,ni=new Q,za=new Q,ii=new Q,ws=new Q,Ss=new Q,Yh=new Q,Ha=new Q,Va=new Q,Ga=new Q,Wa=new _e,Xa=new _e,Ya=new _e,ji=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ni.subVectors(i,e),za.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ni),l=Nn.dot(za),h=ni.dot(ni),u=ni.dot(za),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,_=(h*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-_-d,d,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),Ya.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,i),Ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ni.subVectors(t,e),Nn.cross(ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ss.subVectors(r,i),Ha.subVectors(t,i);let l=ws.dot(Ha),h=Ss.dot(Ha);if(l<=0&&h<=0)return e.copy(i);Va.subVectors(t,s);let u=ws.dot(Va),p=Ss.dot(Va);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*h;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(ws,o);Ga.subVectors(t,r);let _=ws.dot(Ga),d=Ss.dot(Ga);if(d>=0&&_<=d)return e.copy(r);let x=_*h-l*d;if(x<=0&&h>=0&&d<=0)return a=h/(h-d),e.copy(i).addScaledVector(Ss,a);let m=u*d-_*p;if(m<=0&&p-u>=0&&_-d>=0)return Yh.subVectors(r,s),a=(p-u)/(p-u+(_-d)),e.copy(s).addScaledVector(Yh,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(ws,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},co={h:0,s:0,l:0};function qa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Ec(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qa(o,r,t+1/3),this.g=qa(o,r,t),this.b=qa(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return pe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(tn(Qe.r*255,0,255))*65536+Math.round(tn(Qe.g*255,0,255))*256+Math.round(tn(Qe.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let p=o-a;switch(h=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Sn){pe.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(co);let i=br(Ti.h,co.h,e),s=br(Ti.s,co.s,e),r=br(Ti.l,co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new le;le.NAMES=Hu;var Tp=0,Qi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Is,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ii=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new Q,ho=new ie,$e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ps(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var Bo=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var li=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ep=0,wn=new Ae,ja=new cn,Ts=new Q,yn=new qn,_r=new qn,je=new Q,di=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?zo:Bo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new li(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(yn.min,_r.min),yn.expandByPoint(je),je.addVectors(yn.max,_r.max),yn.expandByPoint(je)):(yn.expandByPoint(_r.min),yn.expandByPoint(_r.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)je.fromBufferAttribute(a,h),l&&(Ts.fromBufferAttribute(t,h),je.add(Ts)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new Q,l[L]=new Q;let h=new Q,u=new Q,p=new Q,f=new ie,_=new ie,d=new ie,x=new Q,m=new Q;function g(L,B,y){h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,B),p.fromBufferAttribute(i,y),f.fromBufferAttribute(r,L),_.fromBufferAttribute(r,B),d.fromBufferAttribute(r,y),u.sub(h),p.sub(h),_.sub(f),d.sub(f);let M=1/(_.x*d.y-d.x*_.y);isFinite(M)&&(x.copy(u).multiplyScalar(d.y).addScaledVector(p,-_.y).multiplyScalar(M),m.copy(p).multiplyScalar(_.x).addScaledVector(u,-d.x).multiplyScalar(M),a[L].add(x),a[B].add(x),a[y].add(x),l[L].add(m),l[B].add(m),l[y].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let L=0,B=P.length;L<B;++L){let y=P[L],M=y.start,F=y.count;for(let C=M,N=M+F;C<N;C+=3)g(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new Q,S=new Q,R=new Q,E=new Q;function A(L){R.fromBufferAttribute(s,L),E.copy(R);let B=a[L];w.copy(B),w.sub(R.multiplyScalar(R.dot(B))).normalize(),S.crossVectors(E,B);let M=S.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,M)}for(let L=0,B=P.length;L<B;++L){let y=P[L],M=y.start,F=y.count;for(let C=M,N=M+F;C<N;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,_=i.count;f<_;f++)i.setXYZ(f,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,h=new Q,u=new Q,p=new Q;if(t)for(let f=0,_=t.count;f<_;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(u),l.add(u),h.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,_=e.count;f<_;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,p=a.normalized,f=new h.constructor(l.length*u),_=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?_=l[x]*a.data.stride+a.offset:_=l[x]*u;for(let g=0;g<u;g++)f[d++]=h[_++]}return new $e(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,p=h.length;u<p;u++){let f=h[u],_=t(f,i);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,f=h.length;p<f;p++){let _=h[p];u.push(_.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let f=0,_=p.length;f<_;f++)u.push(p[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new Ae,Vi=new Er,uo=new Tr,jh=new Q,fo=new Q,po=new Q,mo=new Q,Za=new Q,go=new Q,Zh=new Q,_o=new Q,ye=class extends cn{constructor(t=new di,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],p=r[l];u!==0&&(Za.fromBufferAttribute(p,t),o?go.addScaledVector(Za,u):go.addScaledVector(Za.sub(e),u))}e.add(go)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(uo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(uo,jh)===null||Vi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(qh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],P=Math.max(m.start,_.start),w=Math.min(a.count,Math.min(m.start+m.count,_.start+_.count));for(let S=P,R=w;S<R;S+=3){let E=a.getX(S),A=a.getX(S+1),L=a.getX(S+2);s=yo(this,g,t,i,h,u,p,E,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(a.count,_.start+_.count);for(let m=d,g=x;m<g;m+=3){let P=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);s=yo(this,o,t,i,h,u,p,P,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],P=Math.max(m.start,_.start),w=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let S=P,R=w;S<R;S+=3){let E=S,A=S+1,L=S+2;s=yo(this,g,t,i,h,u,p,E,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let m=d,g=x;m<g;m+=3){let P=m,w=m+1,S=m+2;s=yo(this,o,t,i,h,u,p,P,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ap(n,t,e,i,s,r,o,a){let l;if(t.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(_o);return h<e.near||h>e.far?null:{distance:h,point:_o.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,fo),n.getVertexPosition(l,po),n.getVertexPosition(h,mo);let u=Ap(n,t,e,i,fo,po,mo,Zh);if(u){let p=new Q;ji.getBarycoord(Zh,fo,po,mo,p),s&&(u.uv=ji.getInterpolatedAttribute(s,a,l,h,p,new ie)),r&&(u.uv1=ji.getInterpolatedAttribute(r,a,l,h,p,new ie)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,l,h,p,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new Q,materialIndex:0};ji.getNormal(fo,po,mo,f.normal),u.face=f,u.barycoord=p}return u}var ts=class n extends di{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],p=[],f=0,_=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new li(h,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(p,2));function d(x,m,g,P,w,S,R,E,A,L,B){let y=S/A,M=R/L,F=S/2,C=R/2,N=E/2,c=A+1,b=L+1,k=0,T=0,U=new Q;for(let v=0;v<b;v++){let G=v*M-C;for(let $=0;$<c;$++){let J=$*y-F;U[x]=J*P,U[m]=G*w,U[g]=N,h.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=E>0?1:-1,u.push(U.x,U.y,U.z),p.push($/A),p.push(1-v/L),k+=1}}for(let v=0;v<L;v++)for(let G=0;G<A;G++){let $=f+G+c*v,J=f+G+c*(v+1),X=f+(G+1)+c*(v+1),tt=f+(G+1)+c*v;l.push($,J,tt),l.push(J,X,tt),T+=6}a.addGroup(_,T,B),_+=T,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Pp={clone:zs,merge:ln},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ho=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new Q,$h=new ie,Kh=new ie,fn=class extends Ho{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Kh),e.subVectors(Kh,$h)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,jl=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new fn(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new fn(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new fn(Es,As,t,e);a.layers=this.layers,this.add(a);let l=new fn(Es,As,t,e);l.layers=this.layers,this.add(l);let h=new fn(Es,As,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(p,f,_),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Vo=class extends xn{constructor(t,e,i,s,r,o,a,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,i,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zl=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ts(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Ci});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=kn),new jl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$a=new Q,Lp=new Q,Dp=new ae,Fn=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$a.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dp.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Tr,xo=new Q,Ar=class{constructor(t=new Fn,e=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],_=s[8],d=s[9],x=s[10],m=s[11],g=s[12],P=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,f-h,m-_,S-g).normalize(),i[1].setComponents(l+r,f+h,m+_,S+g).normalize(),i[2].setComponents(l+o,f+u,m+d,S+P).normalize(),i[3].setComponents(l-o,f-u,m-d,S-P).normalize(),i[4].setComponents(l-a,f-p,m-x,S-w).normalize(),e===ai)i[5].setComponents(l+a,f+p,m+x,S+w).normalize();else if(e===Uo)i[5].setComponents(a,p,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Up(n){let t=new WeakMap;function e(a,l){let h=a.array,u=a.usage,p=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),a.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,h){let u=l.array,p=l.updateRanges;if(n.bindBuffer(h,a),p.length===0)n.bufferSubData(h,0,u);else{p.sort((_,d)=>_.start-d.start);let f=0;for(let _=1;_<p.length;_++){let d=p[f],x=p[_];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,p[f]=x)}p.length=f+1;for(let _=0,d=p.length;_<d;_++){let x=p[_];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Hs=class n extends di{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,p=t/a,f=e/l,_=[],d=[],x=[],m=[];for(let g=0;g<u;g++){let P=g*f-o;for(let w=0;w<h;w++){let S=w*p-r;d.push(S,-P,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let P=0;P<a;P++){let w=P+h*g,S=P+h*(g+1),R=P+1+h*(g+1),E=P+1+h*g;_.push(w,S,E),_.push(S,R,E)}this.setIndex(_),this.setAttribute("position",new li(d,3)),this.setAttribute("normal",new li(x,3)),this.setAttribute("uv",new li(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Am=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Um=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,d0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:kp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:Yp,bsdfs:qp,iridescence_fragment:jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:bm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:wm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:qm,morphcolor_vertex:jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Km,normal_fragment_begin:Jm,normal_fragment_maps:Qm,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:yg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:bg,skinning_vertex:Mg,skinnormal_vertex:wg,specularmap_fragment:Sg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Rg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:kg,cube_vert:Og,cube_frag:Bg,depth_vert:zg,depth_frag:Hg,distanceRGBA_vert:Vg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:Yg,linedashed_frag:qg,meshbasic_vert:jg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:Qg,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Lt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Xn={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Xn.physical={uniforms:ln([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var vo={r:0,b:0,g:0},Wi=new jn,p0=new Ae;function m0(n,t,e,i,s,r,o){let a=new le(0),l=r===!0?0:1,h,u,p=null,f=0,_=null;function d(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?e:t).get(w)),w}function x(P){let w=!1,S=d(P);S===null?g(a,l):S&&S.isColor&&(g(S,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(P,w){let S=d(w);S&&(S.isCubeTexture||S.mapping===Ko)?(u===void 0&&(u=new ye(new ts(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:zs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(w.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Wi)),u.material.toneMapped=pe.getTransfer(S.colorSpace)!==Ee,(p!==S||f!==S.version||_!==n.toneMapping)&&(u.material.needsUpdate=!0,p=S,f=S.version,_=n.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new ye(new Hs(2,2),new Zn({name:"BackgroundMaterial",uniforms:zs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=pe.getTransfer(S.colorSpace)!==Ee,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||f!==S.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,p=S,f=S.version,_=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function g(P,w){P.getRGB(vo,Vu(n)),i.buffers.color.setClear(vo.r,vo.g,vo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(P,w=1){a.set(P),l=w,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,g(a,l)},render:x,addToRenderList:m}}function g0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,M,F,C,N){let c=!1,b=p(C,F,M);r!==b&&(r=b,h(r.object)),c=_(y,C,F,N),c&&d(y,C,F,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(c||o)&&(o=!1,S(y,M,F,C),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function h(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function p(y,M,F){let C=F.wireframe===!0,N=i[y.id];N===void 0&&(N={},i[y.id]=N);let c=N[M.id];c===void 0&&(c={},N[M.id]=c);let b=c[C];return b===void 0&&(b=f(l()),c[C]=b),b}function f(y){let M=[],F=[],C=[];for(let N=0;N<e;N++)M[N]=0,F[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:F,attributeDivisors:C,object:y,attributes:{},index:null}}function _(y,M,F,C){let N=r.attributes,c=M.attributes,b=0,k=F.getAttributes();for(let T in k)if(k[T].location>=0){let v=N[T],G=c[T];if(G===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),v===void 0||v.attribute!==G||G&&v.data!==G.data)return!0;b++}return r.attributesNum!==b||r.index!==C}function d(y,M,F,C){let N={},c=M.attributes,b=0,k=F.getAttributes();for(let T in k)if(k[T].location>=0){let v=c[T];v===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(v=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(v=y.instanceColor));let G={};G.attribute=v,v&&v.data&&(G.data=v.data),N[T]=G,b++}r.attributes=N,r.attributesNum=b,r.index=C}function x(){let y=r.newAttributes;for(let M=0,F=y.length;M<F;M++)y[M]=0}function m(y){g(y,0)}function g(y,M){let F=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;F[y]=1,C[y]===0&&(n.enableVertexAttribArray(y),C[y]=1),N[y]!==M&&(n.vertexAttribDivisor(y,M),N[y]=M)}function P(){let y=r.newAttributes,M=r.enabledAttributes;for(let F=0,C=M.length;F<C;F++)M[F]!==y[F]&&(n.disableVertexAttribArray(F),M[F]=0)}function w(y,M,F,C,N,c,b){b===!0?n.vertexAttribIPointer(y,M,F,N,c):n.vertexAttribPointer(y,M,F,C,N,c)}function S(y,M,F,C){x();let N=C.attributes,c=F.getAttributes(),b=M.defaultAttributeValues;for(let k in c){let T=c[k];if(T.location>=0){let U=N[k];if(U===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),U!==void 0){let v=U.normalized,G=U.itemSize,$=t.get(U);if($===void 0)continue;let J=$.buffer,X=$.type,tt=$.bytesPerElement,ht=X===n.INT||X===n.UNSIGNED_INT||U.gpuType===xc;if(U.isInterleavedBufferAttribute){let _t=U.data,pt=_t.stride,wt=U.offset;if(_t.isInstancedInterleavedBuffer){for(let Bt=0;Bt<T.locationSize;Bt++)g(T.location+Bt,_t.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Bt=0;Bt<T.locationSize;Bt++)m(T.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Bt=0;Bt<T.locationSize;Bt++)w(T.location+Bt,G/T.locationSize,X,v,pt*tt,(wt+G/T.locationSize*Bt)*tt,ht)}else{if(U.isInstancedBufferAttribute){for(let _t=0;_t<T.locationSize;_t++)g(T.location+_t,U.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let _t=0;_t<T.locationSize;_t++)m(T.location+_t);n.bindBuffer(n.ARRAY_BUFFER,J);for(let _t=0;_t<T.locationSize;_t++)w(T.location+_t,G/T.locationSize,X,v,G*tt,G/T.locationSize*_t*tt,ht)}}else if(b!==void 0){let v=b[k];if(v!==void 0)switch(v.length){case 2:n.vertexAttrib2fv(T.location,v);break;case 3:n.vertexAttrib3fv(T.location,v);break;case 4:n.vertexAttrib4fv(T.location,v);break;default:n.vertexAttrib1fv(T.location,v)}}}}P()}function R(){L();for(let y in i){let M=i[y];for(let F in M){let C=M[F];for(let N in C)u(C[N].object),delete C[N];delete M[F]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let F in M){let C=M[F];for(let N in C)u(C[N].object),delete C[N];delete M[F]}delete i[y.id]}function A(y){for(let M in i){let F=i[M];if(F[y.id]===void 0)continue;let C=F[y.id];for(let N in C)u(C[N].object),delete C[N];delete F[y.id]}}function L(){B(),o=!0,r!==s&&(r=s,h(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:B,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:P}}function _0(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function o(h,u,p){p!==0&&(n.drawArraysInstanced(i,h,u,p),e.update(u,i,p))}function a(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,p);let _=0;for(let d=0;d<p;d++)_+=u[d];e.update(_,i,1)}function l(h,u,p,f){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let d=0;d<h.length;d++)o(h[d],u[d],f[d]);else{_.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,p);let d=0;for(let x=0;x<p;x++)d+=u[x];for(let x=0;x<f.length;x++)e.update(d,i,f[x])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==On&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ci&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==oi&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),P=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=d>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:P,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:R,maxSamples:E}}function x0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Fn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let _=p.length!==0||f||i!==0||s;return s=f,i=p.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,_){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?u(null):h();else{let P=r?0:i,w=P*4,S=g.clippingState||null;l.value=S,S=u(d,f,w,_);for(let R=0;R!==w;++R)S[R]=e[R];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,f,_,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=_+x*4,P=f.matrixWorldInverse;a.getNormalMatrix(P),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=_;w!==x;++w,S+=4)o.copy(p[w]).applyMatrix4(P,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function v0(n){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=Fs:a===ml&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Zl(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vs=class extends Ho{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,Jh=[.125,.215,.35,.446,.526,.582],Zi=20,Ka=new Vs,Qh=new le,Ja=null,Qa=0,tl=0,el=!1,Yi=(1+Math.sqrt(5))/2,Cs=1/Yi,tu=[new Q(-Yi,Cs,0),new Q(Yi,Cs,0),new Q(-Cs,0,Yi),new Q(Cs,0,Yi),new Q(0,Yi,-Cs),new Q(0,Yi,Cs),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Rr,format:On,colorSpace:Di,depthBuffer:!1},s=eu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=M0(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,i,s){let a=new fn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Qh),u.toneMapping=Pi,u.autoClear=!1;let _=new Ii({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),d=new ye(new ts,_),x=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,x=!0):(_.color.copy(Qh),x=!0);for(let g=0;g<6;g++){let P=g%3;P===0?(a.up.set(0,l[g],0),a.lookAt(h[g],0,0)):P===1?(a.up.set(0,0,l[g]),a.lookAt(0,h[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,h[g]));let w=this._cubeSize;bo(s,P*w,g>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(d,a),u.render(t,a)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new ye(this._lodPlanes[s],h),f=h.uniforms,_=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Zi-1),x=r/d,m=isFinite(r)?1+Math.floor(u*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let g=[],P=0;for(let A=0;A<Zi;++A){let L=A/x,B=Math.exp(-L*L/2);g.push(B),A===0?P+=B:A<m&&(P+=2*B)}for(let A=0;A<g.length;A++)g[A]=g[A]/P;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=d,f.mipInt.value=w-i;let S=this._sizeLods[s],R=3*S*(s>w-Rs?s-w+Rs:0),E=4*(this._cubeSize-S);bo(e,R,E,3*S,2*S),l.setRenderTarget(e),l.render(p,Ka)}};function b0(n){let t=[],e=[],i=[],s=n,r=n-Rs+1+Jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Rs?l=Jh[o-n+Rs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,p=1+h,f=[u,u,p,u,p,p,u,u,p,p,u,p],_=6,d=6,x=3,m=2,g=1,P=new Float32Array(x*d*_),w=new Float32Array(m*d*_),S=new Float32Array(g*d*_);for(let E=0;E<_;E++){let A=E%3*2/3-1,L=E>2?0:-1,B=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];P.set(B,x*d*E),w.set(f,m*d*E);let y=[E,E,E,E,E,E];S.set(y,g*d*E)}let R=new di;R.setAttribute("position",new $e(P,x)),R.setAttribute("uv",new $e(w,m)),R.setAttribute("faceIndex",new $e(S,g)),t.push(R),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eu(n,t,e){let i=new ui(n,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function M0(n,t,e){let i=new Float32Array(Zi),s=new Q(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function nu(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function iu(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===pl||l===ml,u=l===Fs||l===ks;if(h||u){let p=t.get(a),f=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gs(n)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let _=a.image;return h&&_&&_.height>0||u&&_&&s(_)?(e===null&&(e=new Gs(n)),p=h?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function S0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function T0(n,t,e,i){let s={},r=new WeakMap;function o(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);for(let d in f.morphAttributes){let x=f.morphAttributes[d];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let _=r.get(f);_&&(t.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(p){let f=p.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER);let _=p.morphAttributes;for(let d in _){let x=_[d];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function h(p){let f=[],_=p.index,d=p.attributes.position,x=0;if(_!==null){let P=_.array;x=_.version;for(let w=0,S=P.length;w<S;w+=3){let R=P[w+0],E=P[w+1],A=P[w+2];f.push(R,E,E,A,A,R)}}else if(d!==void 0){let P=d.array;x=d.version;for(let w=0,S=P.length/3-1;w<S;w+=3){let R=w+0,E=w+1,A=w+2;f.push(R,E,E,A,A,R)}}else return;let m=new(zu(f)?zo:Bo)(f,1);m.version=x;let g=r.get(p);g&&t.remove(g),r.set(p,m)}function u(p){let f=r.get(p);if(f){let _=p.index;_!==null&&f.version<_.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function E0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,_){n.drawElements(i,_,r,f*o),e.update(_,i,1)}function h(f,_,d){d!==0&&(n.drawElementsInstanced(i,_,r,f*o,d),e.update(_,i,d))}function u(f,_,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,f,0,d);let m=0;for(let g=0;g<d;g++)m+=_[g];e.update(m,i,1)}function p(f,_,d,x){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)h(f[g]/o,_[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,_,0,r,f,0,x,0,d);let g=0;for(let P=0;P<d;P++)g+=_[P];for(let P=0;P<x.length;P++)e.update(g,i,x[P])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function A0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function C0(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==p){let B=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let _=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],w=0;_===!0&&(w=1),d===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*p),A=new ko(E,S,R,p);A.type=oi,A.needsUpdate=!0;let L=w*4;for(let y=0;y<p;y++){let M=m[y],F=g[y],C=P[y],N=S*R*4*y;for(let c=0;c<M.count;c++){let b=c*L;_===!0&&(s.fromBufferAttribute(M,c),E[N+b+0]=s.x,E[N+b+1]=s.y,E[N+b+2]=s.z,E[N+b+3]=0),d===!0&&(s.fromBufferAttribute(F,c),E[N+b+4]=s.x,E[N+b+5]=s.y,E[N+b+6]=s.z,E[N+b+7]=0),x===!0&&(s.fromBufferAttribute(C,c),E[N+b+8]=s.x,E[N+b+9]=s.y,E[N+b+10]=s.z,E[N+b+11]=C.itemSize===4?s.w:1)}}f={count:p,texture:A,size:new ie(S,R)},i.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let x=0;x<h.length;x++)_+=h[x];let d=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function P0(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return p}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Go=class extends xn{constructor(t,e,i,s,r,o,a,l,h,u=Ls){if(u!==Ls&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ls&&(i=Ji),i===void 0&&u===Bs&&(i=Os),super(null,s,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wu=new xn,su=new Go(1,1),Xu=new ko,Yu=new ql,qu=new Vo,ru=[],ou=[],au=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),We(e,i)}}function N0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;lu.set(i),n.uniformMatrix3fv(this.addr,!1,lu),We(e,i)}}function F0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),We(e,i)}}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function H0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function X0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=Ou,r=su):r=Wu,e.setTexture2D(t||r,s)}function Y0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yu,s)}function q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||qu,s)}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xu,s)}function Z0(n){switch(n){case 5126:return R0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return k0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return j0}}function $0(n,t){n.uniform1fv(this.addr,t)}function K0(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function J0(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function Q0(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function t_(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function e_(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function n_(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function i_(n,t){n.uniform1iv(this.addr,t)}function s_(n,t){n.uniform2iv(this.addr,t)}function r_(n,t){n.uniform3iv(this.addr,t)}function o_(n,t){n.uniform4iv(this.addr,t)}function a_(n,t){n.uniform1uiv(this.addr,t)}function l_(n,t){n.uniform2uiv(this.addr,t)}function c_(n,t){n.uniform3uiv(this.addr,t)}function h_(n,t){n.uniform4uiv(this.addr,t)}function u_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function d_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yu,r[o])}function f_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qu,r[o])}function p_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function m_(n){switch(n){case 5126:return $0;case 35664:return K0;case 35665:return J0;case 35666:return Q0;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var $l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},Kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},Jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nl=/(\w+)(\])?(\[|\.)?/g;function hu(n,t){n.seq.push(t),n.map[t.id]=t}function g_(n,t,e){let i=n.name,s=i.length;for(nl.lastIndex=0;;){let r=nl.exec(i),o=nl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){hu(e,h===void 0?new $l(a,n,t):new Kl(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Jl(a),hu(e,p)),e=p}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);g_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var __=37297,y_=0;function x_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function v_(n){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(n),i;switch(t===e?i="":t===Do&&e===Lo?i="LinearDisplayP3ToLinearSRGB":t===Lo&&e===Do&&(i="LinearSRGBToLinearDisplayP3"),n){case Di:case Jo:return[i,"LinearTransferOETF"];case Sn:case Tc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function du(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x_(n.getShaderSource(t),o)}else return s}function b_(n,t){let e=v_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function M_(n,t){let e;switch(t){case If:e="Linear";break;case Lf:e="Reinhard";break;case Df:e="Cineon";break;case Uf:e="ACESFilmic";break;case Ff:e="AgX";break;case kf:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new Q;function w_(){pe.getLuminanceCoefficients(Mo);let n=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function T_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xr(n){return n!==""}function fu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(n){return n.replace(A_,P_)}var C_=new Map;function P_(n,t){let e=oe[t];if(e===void 0){let i=C_.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(R_,I_)}function I_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function L_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case ks:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function N_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tu:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function F_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function k_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L_(e),h=D_(e),u=U_(e),p=N_(e),f=F_(e),_=S_(e),d=T_(r),x=s.createProgram(),m,g,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Pi?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,b_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=Ql(o),o=fu(o,e),o=pu(o,e),a=Ql(a),a=fu(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,m=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=P+m+o,S=P+g+a,R=uu(s,s.VERTEX_SHADER,w),E=uu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,R),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(M){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(E).trim(),c=!0,b=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(c=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,E);else{let k=du(s,R,"vertex"),T=du(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+k+`
`+T)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(C===""||N==="")&&(b=!1);b&&(M.diagnostics={runnable:c,programLog:F,vertexShader:{log:C,prefix:m},fragmentShader:{log:N,prefix:g}})}s.deleteShader(R),s.deleteShader(E),L=new Us(s,x),B=E_(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let B;this.getAttributes=function(){return B===void 0&&A(this),B};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,__)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var O_=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ec(t),e.set(t,i)),i}},ec=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(n,t,e,i,s,r,o){let a=new Oo,l=new tc,h=new Set,u=[],p=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,_=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,M,F,C,N){let c=C.fog,b=N.geometry,k=y.isMeshStandardMaterial?C.environment:null,T=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),U=T&&T.mapping===Ko?T.image.height:null,v=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let G=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,$=G!==void 0?G.length:0,J=0;b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3);let X,tt,ht,_t;if(v){let se=Xn[v];X=se.vertexShader,tt=se.fragmentShader}else X=y.vertexShader,tt=y.fragmentShader,l.update(y),ht=l.getVertexShaderID(y),_t=l.getFragmentShaderID(y);let pt=n.getRenderTarget(),wt=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,Et=!!y.map,Pt=!!y.matcap,W=!!T,re=!!y.aoMap,Ht=!!y.lightMap,Nt=!!y.bumpMap,Dt=!!y.normalMap,ee=!!y.displacementMap,Gt=!!y.emissiveMap,z=!!y.metalnessMap,I=!!y.roughnessMap,Z=y.anisotropy>0,lt=y.clearcoat>0,et=y.dispersion>0,nt=y.iridescence>0,bt=y.sheen>0,ft=y.transmission>0,ot=Z&&!!y.anisotropyMap,yt=lt&&!!y.clearcoatMap,ut=lt&&!!y.clearcoatNormalMap,mt=lt&&!!y.clearcoatRoughnessMap,It=nt&&!!y.iridescenceMap,kt=nt&&!!y.iridescenceThicknessMap,At=bt&&!!y.sheenColorMap,te=bt&&!!y.sheenRoughnessMap,Xt=!!y.specularMap,Vt=!!y.specularColorMap,Y=!!y.specularIntensityMap,Mt=ft&&!!y.transmissionMap,K=ft&&!!y.thicknessMap,ct=!!y.gradientMap,xt=!!y.alphaMap,gt=y.alphaTest>0,Ut=!!y.alphaHash,ne=!!y.extensions,Zt=Pi;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let $t={shaderID:v,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:tt,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:wt,instancingColor:wt&&N.instanceColor!==null,instancingMorph:wt&&N.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Di,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:Pt,envMap:W,envMapMode:W&&T.mapping,envMapCubeUVHeight:U,aoMap:re,lightMap:Ht,bumpMap:Nt,normalMap:Dt,displacementMap:_&&ee,emissiveMap:Gt,normalMapObjectSpace:Dt&&y.normalMapType===Hf,normalMapTangentSpace:Dt&&y.normalMapType===ku,metalnessMap:z,roughnessMap:I,anisotropy:Z,anisotropyMap:ot,clearcoat:lt,clearcoatMap:yt,clearcoatNormalMap:ut,clearcoatRoughnessMap:mt,dispersion:et,iridescence:nt,iridescenceMap:It,iridescenceThicknessMap:kt,sheen:bt,sheenColorMap:At,sheenRoughnessMap:te,specularMap:Xt,specularColorMap:Vt,specularIntensityMap:Y,transmission:ft,transmissionMap:Mt,thicknessMap:K,gradientMap:ct,opaque:y.transparent===!1&&y.blending===Is&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:gt,alphaHash:Ut,combine:y.combine,mapUv:Et&&m(y.map.channel),aoMapUv:re&&m(y.aoMap.channel),lightMapUv:Ht&&m(y.lightMap.channel),bumpMapUv:Nt&&m(y.bumpMap.channel),normalMapUv:Dt&&m(y.normalMap.channel),displacementMapUv:ee&&m(y.displacementMap.channel),emissiveMapUv:Gt&&m(y.emissiveMap.channel),metalnessMapUv:z&&m(y.metalnessMap.channel),roughnessMapUv:I&&m(y.roughnessMap.channel),anisotropyMapUv:ot&&m(y.anisotropyMap.channel),clearcoatMapUv:yt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(y.sheenRoughnessMap.channel),specularMapUv:Xt&&m(y.specularMap.channel),specularColorMapUv:Vt&&m(y.specularColorMap.channel),specularIntensityMapUv:Y&&m(y.specularIntensityMap.channel),transmissionMapUv:Mt&&m(y.transmissionMap.channel),thicknessMapUv:K&&m(y.thicknessMap.channel),alphaMapUv:xt&&m(y.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Dt||Z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!b.attributes.uv&&(Et||xt),fog:!!c,useFog:y.fog===!0,fogExp2:!!c&&c.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:f,skinning:N.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ri,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=h.has(1),$t.vertexUv2s=h.has(2),$t.vertexUv3s=h.has(3),h.clear(),$t}function P(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)M.push(F),M.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(w(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),y.push(a.mask)}function R(y){let M=x[y.type],F;if(M){let C=Xn[M];F=Pp.clone(C.uniforms)}else F=y.uniforms;return F}function E(y,M){let F;for(let C=0,N=u.length;C<N;C++){let c=u[C];if(c.cacheKey===M){F=c,++F.usedTimes;break}}return F===void 0&&(F=new k_(n,M,y,r),u.push(F)),F}function A(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function L(y){l.remove(y)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:P,getUniforms:R,acquireProgram:E,releaseProgram:A,releaseShaderCache:L,programs:u,dispose:B}}function z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function H_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _u(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p,f,_,d,x,m){let g=n[t];return g===void 0?(g={id:p.id,object:p,geometry:f,material:_,groupOrder:d,renderOrder:p.renderOrder,z:x,group:m},n[t]=g):(g.id=p.id,g.object=p,g.geometry=f,g.material=_,g.groupOrder=d,g.renderOrder=p.renderOrder,g.z=x,g.group=m),t++,g}function a(p,f,_,d,x,m){let g=o(p,f,_,d,x,m);_.transmission>0?i.push(g):_.transparent===!0?s.push(g):e.push(g)}function l(p,f,_,d,x,m){let g=o(p,f,_,d,x,m);_.transmission>0?i.unshift(g):_.transparent===!0?s.unshift(g):e.unshift(g)}function h(p,f){e.length>1&&e.sort(p||H_),i.length>1&&i.sort(f||_u),s.length>1&&s.sort(f||_u)}function u(){for(let p=t,f=n.length;p<f;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function V_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yu,n.set(i,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new le};break;case"SpotLight":e={position:new Q,direction:new Q,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function W_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X_=0;function Y_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q_(n){let t=new G_,e=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Q);let s=new Q,r=new Ae,o=new Ae;function a(h){let u=0,p=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let _=0,d=0,x=0,m=0,g=0,P=0,w=0,S=0,R=0,E=0,A=0;h.sort(Y_);for(let B=0,y=h.length;B<y;B++){let M=h[B],F=M.color,C=M.intensity,N=M.distance,c=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=F.r*C,p+=F.g*C,f+=F.b*C;else if(M.isLightProbe){for(let b=0;b<9;b++)i.probe[b].addScaledVector(M.sh.coefficients[b],C);A++}else if(M.isDirectionalLight){let b=t.get(M);if(b.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let k=M.shadow,T=e.get(M);T.shadowIntensity=k.intensity,T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,i.directionalShadow[_]=T,i.directionalShadowMap[_]=c,i.directionalShadowMatrix[_]=M.shadow.matrix,P++}i.directional[_]=b,_++}else if(M.isSpotLight){let b=t.get(M);b.position.setFromMatrixPosition(M.matrixWorld),b.color.copy(F).multiplyScalar(C),b.distance=N,b.coneCos=Math.cos(M.angle),b.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),b.decay=M.decay,i.spot[x]=b;let k=M.shadow;if(M.map&&(i.spotLightMap[R]=M.map,R++,k.updateMatrices(M),M.castShadow&&E++),i.spotLightMatrix[x]=k.matrix,M.castShadow){let T=e.get(M);T.shadowIntensity=k.intensity,T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,i.spotShadow[x]=T,i.spotShadowMap[x]=c,S++}x++}else if(M.isRectAreaLight){let b=t.get(M);b.color.copy(F).multiplyScalar(C),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=b,m++}else if(M.isPointLight){let b=t.get(M);if(b.color.copy(M.color).multiplyScalar(M.intensity),b.distance=M.distance,b.decay=M.decay,M.castShadow){let k=M.shadow,T=e.get(M);T.shadowIntensity=k.intensity,T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,T.shadowCameraNear=k.camera.near,T.shadowCameraFar=k.camera.far,i.pointShadow[d]=T,i.pointShadowMap[d]=c,i.pointShadowMatrix[d]=M.shadow.matrix,w++}i.point[d]=b,d++}else if(M.isHemisphereLight){let b=t.get(M);b.skyColor.copy(M.color).multiplyScalar(C),b.groundColor.copy(M.groundColor).multiplyScalar(C),i.hemi[g]=b,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==_||L.pointLength!==d||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==g||L.numDirectionalShadows!==P||L.numPointShadows!==w||L.numSpotShadows!==S||L.numSpotMaps!==R||L.numLightProbes!==A)&&(i.directional.length=_,i.spot.length=x,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,L.directionalLength=_,L.pointLength=d,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=g,L.numDirectionalShadows=P,L.numPointShadows=w,L.numSpotShadows=S,L.numSpotMaps=R,L.numLightProbes=A,i.version=X_++)}function l(h,u){let p=0,f=0,_=0,d=0,x=0,m=u.matrixWorldInverse;for(let g=0,P=h.length;g<P;g++){let w=h[g];if(w.isDirectionalLight){let S=i.directional[p];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(w.isSpotLight){let S=i.spot[_];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let S=i.rectArea[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),d++}else if(w.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function xu(n){let t=new q_(n),e=[],i=[];function s(u){h.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xu(n),t.set(s,[a])):r>=o.length?(a=new xu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nc=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K_(n,t,e){let i=new Ar,s=new ie,r=new ie,o=new _e,a=new nc({depthPacking:zf}),l=new ic,h={},u=e.maxTextureSize,p={[Ri]:en,[en]:Ri,[ri]:ri},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Z_,fragmentShader:$_}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let d=new di;d.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let g=this.type;this.render=function(E,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let B=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ci),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=g!==si&&this.type===si,N=g===si&&this.type!==si;for(let c=0,b=E.length;c<b;c++){let k=E[c],T=k.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let U=T.getFrameExtents();if(s.multiply(U),r.copy(T.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,T.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,T.mapSize.y=r.y)),T.map===null||C===!0||N===!0){let G=this.type!==si?{minFilter:Tn,magFilter:Tn}:{};T.map!==null&&T.map.dispose(),T.map=new ui(s.x,s.y,G),T.map.texture.name=k.name+".shadowMap",T.camera.updateProjectionMatrix()}n.setRenderTarget(T.map),n.clear();let v=T.getViewportCount();for(let G=0;G<v;G++){let $=T.getViewport(G);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o),T.updateMatrices(k,G),i=T.getFrustum(),S(A,L,T.camera,k,this.type)}T.isPointLightShadow!==!0&&this.type===si&&P(T,L),T.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(B,y,M)};function P(E,A){let L=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,_.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ui(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,L,f,x,null),_.uniforms.shadow_pass.value=E.mapPass.texture,_.uniforms.resolution.value=E.mapSize,_.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,L,_,x,null)}function w(E,A,L,B){let y=null,M=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)y=M;else if(y=L.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=y.uuid,C=A.uuid,N=h[F];N===void 0&&(N={},h[F]=N);let c=N[C];c===void 0&&(c=y.clone(),N[C]=c,A.addEventListener("dispose",R)),y=c}if(y.visible=A.visible,y.wireframe=A.wireframe,B===si?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:p[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=n.properties.get(y);F.light=L}return y}function S(E,A,L,B,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let C=t.update(E),N=E.material;if(Array.isArray(N)){let c=C.groups;for(let b=0,k=c.length;b<k;b++){let T=c[b],U=N[T.materialIndex];if(U&&U.visible){let v=w(E,U,B,y);E.onBeforeShadow(n,E,A,L,C,v,T),n.renderBufferDirect(L,null,C,v,E,T),E.onAfterShadow(n,E,A,L,C,v,T)}}}else if(N.visible){let c=w(E,N,B,y);E.onBeforeShadow(n,E,A,L,C,c,null),n.renderBufferDirect(L,null,C,c,E,null),E.onAfterShadow(n,E,A,L,C,c,null)}}let F=E.children;for(let C=0,N=F.length;C<N;C++)S(F[C],A,L,B,y)}function R(E){E.target.removeEventListener("dispose",R);for(let L in h){let B=h[L],y=E.target.uuid;y in B&&(B[y].dispose(),delete B[y])}}}var J_={[al]:ll,[cl]:dl,[hl]:fl,[Ns]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:Ns};function Q_(n){function t(){let Y=!1,Mt=new _e,K=null,ct=new _e(0,0,0,0);return{setMask:function(xt){K!==xt&&!Y&&(n.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){Y=xt},setClear:function(xt,gt,Ut,ne,Zt){Zt===!0&&(xt*=ne,gt*=ne,Ut*=ne),Mt.set(xt,gt,Ut,ne),ct.equals(Mt)===!1&&(n.clearColor(xt,gt,Ut,ne),ct.copy(Mt))},reset:function(){Y=!1,K=null,ct.set(-1,0,0,0)}}}function e(){let Y=!1,Mt=!1,K=null,ct=null,xt=null;return{setReversed:function(gt){Mt=gt},setTest:function(gt){gt?ht(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!Y&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(Mt&&(gt=J_[gt]),ct!==gt){switch(gt){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=gt}},setLocked:function(gt){Y=gt},setClear:function(gt){xt!==gt&&(n.clearDepth(gt),xt=gt)},reset:function(){Y=!1,K=null,ct=null,xt=null}}}function i(){let Y=!1,Mt=null,K=null,ct=null,xt=null,gt=null,Ut=null,ne=null,Zt=null;return{setTest:function($t){Y||($t?ht(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function($t){Mt!==$t&&!Y&&(n.stencilMask($t),Mt=$t)},setFunc:function($t,se,Ot){(K!==$t||ct!==se||xt!==Ot)&&(n.stencilFunc($t,se,Ot),K=$t,ct=se,xt=Ot)},setOp:function($t,se,Ot){(gt!==$t||Ut!==se||ne!==Ot)&&(n.stencilOp($t,se,Ot),gt=$t,Ut=se,ne=Ot)},setLocked:function($t){Y=$t},setClear:function($t){Zt!==$t&&(n.clearStencil($t),Zt=$t)},reset:function(){Y=!1,Mt=null,K=null,ct=null,xt=null,gt=null,Ut=null,ne=null,Zt=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],_=null,d=!1,x=null,m=null,g=null,P=null,w=null,S=null,R=null,E=new le(0,0,0),A=0,L=!1,B=null,y=null,M=null,F=null,C=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,b=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(b=parseFloat(/^WebGL (\d)/.exec(k)[1]),c=b>=1):k.indexOf("OpenGL ES")!==-1&&(b=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),c=b>=2);let T=null,U={},v=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),$=new _e().fromArray(v),J=new _e().fromArray(G);function X(Y,Mt,K,ct){let xt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(Y,gt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<K;Ut++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(Mt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return gt}let tt={};tt[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),r.setFunc(Ns),Ht(!1),Nt(Sh),ht(n.CULL_FACE),W(Ci);function ht(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function _t(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function pt(Y,Mt){return u[Y]!==Mt?(n.bindFramebuffer(Y,Mt),u[Y]=Mt,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function wt(Y,Mt){let K=f,ct=!1;if(Y){K=p.get(Mt),K===void 0&&(K=[],p.set(Mt,K));let xt=Y.textures;if(K.length!==xt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ut=xt.length;gt<Ut;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=xt.length,ct=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ct=!0);ct&&n.drawBuffers(K)}function Bt(Y){return _!==Y?(n.useProgram(Y),_=Y,!0):!1}let Et={[qi]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[ff]:n.FUNC_REVERSE_SUBTRACT};Et[pf]=n.MIN,Et[mf]=n.MAX;let Pt={[gf]:n.ZERO,[_f]:n.ONE,[yf]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[vf]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[bf]:n.ONE_MINUS_DST_ALPHA,[Tf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Cf]:n.ONE_MINUS_CONSTANT_ALPHA};function W(Y,Mt,K,ct,xt,gt,Ut,ne,Zt,$t){if(Y===Ci){d===!0&&(_t(n.BLEND),d=!1);return}if(d===!1&&(ht(n.BLEND),d=!0),Y!==uf){if(Y!==x||$t!==L){if((m!==qi||w!==qi)&&(n.blendEquation(n.FUNC_ADD),m=qi,w=qi),$t)switch(Y){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}g=null,P=null,S=null,R=null,E.set(0,0,0),A=0,x=Y,L=$t}return}xt=xt||Mt,gt=gt||K,Ut=Ut||ct,(Mt!==m||xt!==w)&&(n.blendEquationSeparate(Et[Mt],Et[xt]),m=Mt,w=xt),(K!==g||ct!==P||gt!==S||Ut!==R)&&(n.blendFuncSeparate(Pt[K],Pt[ct],Pt[gt],Pt[Ut]),g=K,P=ct,S=gt,R=Ut),(ne.equals(E)===!1||Zt!==A)&&(n.blendColor(ne.r,ne.g,ne.b,Zt),E.copy(ne),A=Zt),x=Y,L=!1}function re(Y,Mt){Y.side===ri?_t(n.CULL_FACE):ht(n.CULL_FACE);let K=Y.side===en;Mt&&(K=!K),Ht(K),Y.blending===Is&&Y.transparent===!1?W(Ci):W(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let ct=Y.stencilWrite;o.setTest(ct),ct&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ee(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Y){B!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),B=Y)}function Nt(Y){Y!==lf?(ht(n.CULL_FACE),Y!==y&&(Y===Sh?n.cullFace(n.BACK):Y===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),y=Y}function Dt(Y){Y!==M&&(c&&n.lineWidth(Y),M=Y)}function ee(Y,Mt,K){Y?(ht(n.POLYGON_OFFSET_FILL),(F!==Mt||C!==K)&&(n.polygonOffset(Mt,K),F=Mt,C=K)):_t(n.POLYGON_OFFSET_FILL)}function Gt(Y){Y?ht(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function z(Y){Y===void 0&&(Y=n.TEXTURE0+N-1),T!==Y&&(n.activeTexture(Y),T=Y)}function I(Y,Mt,K){K===void 0&&(T===null?K=n.TEXTURE0+N-1:K=T);let ct=U[K];ct===void 0&&(ct={type:void 0,texture:void 0},U[K]=ct),(ct.type!==Y||ct.texture!==Mt)&&(T!==K&&(n.activeTexture(K),T=K),n.bindTexture(Y,Mt||tt[Y]),ct.type=Y,ct.texture=Mt)}function Z(){let Y=U[T];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(Y){$.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),$.copy(Y))}function At(Y){J.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function te(Y,Mt){let K=l.get(Mt);K===void 0&&(K=new WeakMap,l.set(Mt,K));let ct=K.get(Y);ct===void 0&&(ct=n.getUniformBlockIndex(Mt,Y.name),K.set(Y,ct))}function Xt(Y,Mt){let ct=l.get(Mt).get(Y);a.get(Mt)!==ct&&(n.uniformBlockBinding(Mt,ct,Y.__bindingPointIndex),a.set(Mt,ct))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},T=null,U={},u={},p=new WeakMap,f=[],_=null,d=!1,x=null,m=null,g=null,P=null,w=null,S=null,R=null,E=new le(0,0,0),A=0,L=!1,B=null,y=null,M=null,F=null,C=null,$.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ht,disable:_t,bindFramebuffer:pt,drawBuffers:wt,useProgram:Bt,setBlending:W,setMaterial:re,setFlipSided:Ht,setCullFace:Nt,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:Gt,activeTexture:z,bindTexture:I,unbindTexture:Z,compressedTexImage2D:lt,compressedTexImage3D:et,texImage2D:mt,texImage3D:It,updateUBOMapping:te,uniformBlockBinding:Xt,texStorage2D:yt,texStorage3D:ut,texSubImage2D:nt,texSubImage3D:bt,compressedTexSubImage2D:ft,compressedTexSubImage3D:ot,scissor:kt,viewport:At,reset:Vt}}function vu(n,t,e,i){let s=ty(i);switch(e){case Ru:return n*t;case Lu:return n*t;case Du:return n*t*2;case Uu:return n*t/s.components*s.byteLength;case Mc:return n*t/s.components*s.byteLength;case Nu:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case Iu:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case Sc:return n*t*4/s.components*s.byteLength;case So:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:case bl:return Math.max(n,16)*Math.max(t,8)/4;case yl:case vl:return Math.max(n,8)*Math.max(t,8)/2;case Ml:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Co:case Bl:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fu:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ty(n){switch(n){case ci:case Au:return{byteLength:1,components:1};case wr:case Cu:case Rr:return{byteLength:2,components:1};case vc:case bc:return{byteLength:2,components:4};case Ji:case xc:case oi:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ie,u=new WeakMap,p,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,I){return _?new OffscreenCanvas(z,I):No("canvas")}function x(z,I,Z){let lt=1,et=Gt(z);if((et.width>Z||et.height>Z)&&(lt=Z/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let nt=Math.floor(lt*et.width),bt=Math.floor(lt*et.height);p===void 0&&(p=d(nt,bt));let ft=I?d(nt,bt):p;return ft.width=nt,ft.height=bt,ft.getContext("2d").drawImage(z,0,0,nt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+nt+"x"+bt+")."),ft}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),z;return z}function m(z){return z.generateMipmaps&&z.minFilter!==Tn&&z.minFilter!==kn}function g(z){n.generateMipmap(z)}function P(z,I,Z,lt,et=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let nt=I;if(I===n.RED&&(Z===n.FLOAT&&(nt=n.R32F),Z===n.HALF_FLOAT&&(nt=n.R16F),Z===n.UNSIGNED_BYTE&&(nt=n.R8)),I===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.R8UI),Z===n.UNSIGNED_SHORT&&(nt=n.R16UI),Z===n.UNSIGNED_INT&&(nt=n.R32UI),Z===n.BYTE&&(nt=n.R8I),Z===n.SHORT&&(nt=n.R16I),Z===n.INT&&(nt=n.R32I)),I===n.RG&&(Z===n.FLOAT&&(nt=n.RG32F),Z===n.HALF_FLOAT&&(nt=n.RG16F),Z===n.UNSIGNED_BYTE&&(nt=n.RG8)),I===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Z===n.UNSIGNED_INT&&(nt=n.RG32UI),Z===n.BYTE&&(nt=n.RG8I),Z===n.SHORT&&(nt=n.RG16I),Z===n.INT&&(nt=n.RG32I)),I===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Z===n.UNSIGNED_INT&&(nt=n.RGB32UI),Z===n.BYTE&&(nt=n.RGB8I),Z===n.SHORT&&(nt=n.RGB16I),Z===n.INT&&(nt=n.RGB32I)),I===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Z===n.BYTE&&(nt=n.RGBA8I),Z===n.SHORT&&(nt=n.RGBA16I),Z===n.INT&&(nt=n.RGBA32I)),I===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),I===n.RGBA){let bt=et?Io:pe.getTransfer(lt);Z===n.FLOAT&&(nt=n.RGBA32F),Z===n.HALF_FLOAT&&(nt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(nt=bt===Ee?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function w(z,I){let Z;return z?I===null||I===Ji||I===Os?Z=n.DEPTH24_STENCIL8:I===oi?Z=n.DEPTH32F_STENCIL8:I===wr&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ji||I===Os?Z=n.DEPTH_COMPONENT24:I===oi?Z=n.DEPTH_COMPONENT32F:I===wr&&(Z=n.DEPTH_COMPONENT16),Z}function S(z,I){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Tn&&z.minFilter!==kn?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function R(z){let I=z.target;I.removeEventListener("dispose",R),A(I),I.isVideoTexture&&u.delete(I)}function E(z){let I=z.target;I.removeEventListener("dispose",E),B(I)}function A(z){let I=i.get(z);if(I.__webglInit===void 0)return;let Z=z.source,lt=f.get(Z);if(lt){let et=lt[I.__cacheKey];et.usedTimes--,et.usedTimes===0&&L(z),Object.keys(lt).length===0&&f.delete(Z)}i.remove(z)}function L(z){let I=i.get(z);n.deleteTexture(I.__webglTexture);let Z=z.source,lt=f.get(Z);delete lt[I.__cacheKey],o.memory.textures--}function B(z){let I=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(I.__webglFramebuffer[lt]))for(let et=0;et<I.__webglFramebuffer[lt].length;et++)n.deleteFramebuffer(I.__webglFramebuffer[lt][et]);else n.deleteFramebuffer(I.__webglFramebuffer[lt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let lt=0;lt<I.__webglFramebuffer.length;lt++)n.deleteFramebuffer(I.__webglFramebuffer[lt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let lt=0;lt<I.__webglColorRenderbuffer.length;lt++)I.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[lt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Z=z.textures;for(let lt=0,et=Z.length;lt<et;lt++){let nt=i.get(Z[lt]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(Z[lt])}i.remove(z)}let y=0;function M(){y=0}function F(){let z=y;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),y+=1,z}function C(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function N(z,I){let Z=i.get(z);if(z.isVideoTexture&&Dt(z),z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){let lt=z.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Z,z,I);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+I)}function c(z,I){let Z=i.get(z);if(z.version>0&&Z.__version!==z.version){J(Z,z,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+I)}function b(z,I){let Z=i.get(z);if(z.version>0&&Z.__version!==z.version){J(Z,z,I);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+I)}function k(z,I){let Z=i.get(z);if(z.version>0&&Z.__version!==z.version){X(Z,z,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+I)}let T={[gl]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},U={[Tn]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Ca]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},v={[Vf]:n.NEVER,[jf]:n.ALWAYS,[Gf]:n.LESS,[Ou]:n.LEQUAL,[Wf]:n.EQUAL,[qf]:n.GEQUAL,[Xf]:n.GREATER,[Yf]:n.NOTEQUAL};function G(z,I){if(I.type===oi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===kn||I.magFilter===Ca||I.magFilter===eo||I.magFilter===Ki||I.minFilter===kn||I.minFilter===Ca||I.minFilter===eo||I.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,T[I.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,T[I.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,T[I.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,v[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Tn||I.minFilter!==eo&&I.minFilter!==Ki||I.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function $(z,I){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",R));let lt=I.source,et=f.get(lt);et===void 0&&(et={},f.set(lt,et));let nt=C(I);if(nt!==z.__cacheKey){et[nt]===void 0&&(et[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),et[nt].usedTimes++;let bt=et[z.__cacheKey];bt!==void 0&&(et[z.__cacheKey].usedTimes--,bt.usedTimes===0&&L(I)),z.__cacheKey=nt,z.__webglTexture=et[nt].texture}return Z}function J(z,I,Z){let lt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(lt=n.TEXTURE_3D);let et=$(z,I),nt=I.source;e.bindTexture(lt,z.__webglTexture,n.TEXTURE0+Z);let bt=i.get(nt);if(nt.version!==bt.__version||et===!0){e.activeTexture(n.TEXTURE0+Z);let ft=pe.getPrimaries(pe.workingColorSpace),ot=I.colorSpace===Yn?null:pe.getPrimaries(I.colorSpace),yt=I.colorSpace===Yn||ft===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ut=x(I.image,!1,s.maxTextureSize);ut=ee(I,ut);let mt=r.convert(I.format,I.colorSpace),It=r.convert(I.type),kt=P(I.internalFormat,mt,It,I.colorSpace,I.isVideoTexture);G(lt,I);let At,te=I.mipmaps,Xt=I.isVideoTexture!==!0,Vt=bt.__version===void 0||et===!0,Y=nt.dataReady,Mt=S(I,ut);if(I.isDepthTexture)kt=w(I.format===Bs,I.type),Vt&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,kt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,kt,ut.width,ut.height,0,mt,It,null));else if(I.isDataTexture)if(te.length>0){Xt&&Vt&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,te[0].width,te[0].height);for(let K=0,ct=te.length;K<ct;K++)At=te[K],Xt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,mt,It,At.data):e.texImage2D(n.TEXTURE_2D,K,kt,At.width,At.height,0,mt,It,At.data);I.generateMipmaps=!1}else Xt?(Vt&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,ut.width,ut.height),Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,mt,It,ut.data)):e.texImage2D(n.TEXTURE_2D,0,kt,ut.width,ut.height,0,mt,It,ut.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Xt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,kt,te[0].width,te[0].height,ut.depth);for(let K=0,ct=te.length;K<ct;K++)if(At=te[K],I.format!==On)if(mt!==null)if(Xt){if(Y)if(I.layerUpdates.size>0){let xt=vu(At.width,At.height,I.format,I.type);for(let gt of I.layerUpdates){let Ut=At.data.subarray(gt*xt/At.data.BYTES_PER_ELEMENT,(gt+1)*xt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,gt,At.width,At.height,1,mt,Ut,0,0)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ut.depth,mt,At.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,kt,At.width,At.height,ut.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ut.depth,mt,It,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,kt,At.width,At.height,ut.depth,0,mt,It,At.data)}else{Xt&&Vt&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,te[0].width,te[0].height);for(let K=0,ct=te.length;K<ct;K++)At=te[K],I.format!==On?mt!==null?Xt?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,mt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,K,kt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,mt,It,At.data):e.texImage2D(n.TEXTURE_2D,K,kt,At.width,At.height,0,mt,It,At.data)}else if(I.isDataArrayTexture)if(Xt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,kt,ut.width,ut.height,ut.depth),Y)if(I.layerUpdates.size>0){let K=vu(ut.width,ut.height,I.format,I.type);for(let ct of I.layerUpdates){let xt=ut.data.subarray(ct*K/ut.data.BYTES_PER_ELEMENT,(ct+1)*K/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ut.width,ut.height,1,mt,It,xt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,mt,It,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ut.width,ut.height,ut.depth,0,mt,It,ut.data);else if(I.isData3DTexture)Xt?(Vt&&e.texStorage3D(n.TEXTURE_3D,Mt,kt,ut.width,ut.height,ut.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,mt,It,ut.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ut.width,ut.height,ut.depth,0,mt,It,ut.data);else if(I.isFramebufferTexture){if(Vt)if(Xt)e.texStorage2D(n.TEXTURE_2D,Mt,kt,ut.width,ut.height);else{let K=ut.width,ct=ut.height;for(let xt=0;xt<Mt;xt++)e.texImage2D(n.TEXTURE_2D,xt,kt,K,ct,0,mt,It,null),K>>=1,ct>>=1}}else if(te.length>0){if(Xt&&Vt){let K=Gt(te[0]);e.texStorage2D(n.TEXTURE_2D,Mt,kt,K.width,K.height)}for(let K=0,ct=te.length;K<ct;K++)At=te[K],Xt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,mt,It,At):e.texImage2D(n.TEXTURE_2D,K,kt,mt,It,At);I.generateMipmaps=!1}else if(Xt){if(Vt){let K=Gt(ut);e.texStorage2D(n.TEXTURE_2D,Mt,kt,K.width,K.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,ut)}else e.texImage2D(n.TEXTURE_2D,0,kt,mt,It,ut);m(I)&&g(lt),bt.__version=nt.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function X(z,I,Z){if(I.image.length!==6)return;let lt=$(z,I),et=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+Z);let nt=i.get(et);if(et.version!==nt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Z);let bt=pe.getPrimaries(pe.workingColorSpace),ft=I.colorSpace===Yn?null:pe.getPrimaries(I.colorSpace),ot=I.colorSpace===Yn||bt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let yt=I.isCompressedTexture||I.image[0].isCompressedTexture,ut=I.image[0]&&I.image[0].isDataTexture,mt=[];for(let ct=0;ct<6;ct++)!yt&&!ut?mt[ct]=x(I.image[ct],!0,s.maxCubemapSize):mt[ct]=ut?I.image[ct].image:I.image[ct],mt[ct]=ee(I,mt[ct]);let It=mt[0],kt=r.convert(I.format,I.colorSpace),At=r.convert(I.type),te=P(I.internalFormat,kt,At,I.colorSpace),Xt=I.isVideoTexture!==!0,Vt=nt.__version===void 0||lt===!0,Y=et.dataReady,Mt=S(I,It);G(n.TEXTURE_CUBE_MAP,I);let K;if(yt){Xt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,te,It.width,It.height);for(let ct=0;ct<6;ct++){K=mt[ct].mipmaps;for(let xt=0;xt<K.length;xt++){let gt=K[xt];I.format!==On?kt!==null?Xt?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt,0,0,gt.width,gt.height,kt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt,te,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt,0,0,gt.width,gt.height,kt,At,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt,te,gt.width,gt.height,0,kt,At,gt.data)}}}else{if(K=I.mipmaps,Xt&&Vt){K.length>0&&Mt++;let ct=Gt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,te,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ut){Xt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,mt[ct].width,mt[ct].height,kt,At,mt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,te,mt[ct].width,mt[ct].height,0,kt,At,mt[ct].data);for(let xt=0;xt<K.length;xt++){let Ut=K[xt].image[ct].image;Xt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt+1,0,0,Ut.width,Ut.height,kt,At,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt+1,te,Ut.width,Ut.height,0,kt,At,Ut.data)}}else{Xt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,kt,At,mt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,te,kt,At,mt[ct]);for(let xt=0;xt<K.length;xt++){let gt=K[xt];Xt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt+1,0,0,kt,At,gt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt+1,te,kt,At,gt.image[ct])}}}m(I)&&g(n.TEXTURE_CUBE_MAP),nt.__version=et.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function tt(z,I,Z,lt,et,nt){let bt=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),ot=P(Z.internalFormat,bt,ft,Z.colorSpace);if(!i.get(I).__hasExternalTextures){let ut=Math.max(1,I.width>>nt),mt=Math.max(1,I.height>>nt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,nt,ot,ut,mt,I.depth,0,bt,ft,null):e.texImage2D(et,nt,ot,ut,mt,0,bt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,et,i.get(Z).__webglTexture,0,Ht(I)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,et,i.get(Z).__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(z,I,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,z),I.depthBuffer){let lt=I.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,nt=w(I.stencilBuffer,et),bt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Ht(I);Nt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,nt,I.width,I.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,nt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,nt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,z)}else{let lt=I.textures;for(let et=0;et<lt.length;et++){let nt=lt[et],bt=r.convert(nt.format,nt.colorSpace),ft=r.convert(nt.type),ot=P(nt.internalFormat,bt,ft,nt.colorSpace),yt=Ht(I);Z&&Nt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ot,I.width,I.height):Nt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ot,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ot,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(z,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),N(I.depthTexture,0);let lt=i.get(I.depthTexture).__webglTexture,et=Ht(I);if(I.depthTexture.format===Ls)Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(I.depthTexture.format===Bs)Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function pt(z){let I=i.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let lt=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),lt){let et=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),I.__depthDisposeCallback=et}I.__boundDepthTexture=lt}if(z.depthTexture&&!I.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");_t(I.__webglFramebuffer,z)}else if(Z){I.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[lt]),I.__webglDepthbuffer[lt]===void 0)I.__webglDepthbuffer[lt]=n.createRenderbuffer(),ht(I.__webglDepthbuffer[lt],z,!1);else{let et=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=I.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ht(I.__webglDepthbuffer,z,!1);else{let lt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(z,I,Z){let lt=i.get(z);I!==void 0&&tt(lt.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&pt(z)}function Bt(z){let I=z.texture,Z=i.get(z),lt=i.get(I);z.addEventListener("dispose",E);let et=z.textures,nt=z.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=I.version,o.memory.textures++),nt){Z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer[ft]=[];for(let ot=0;ot<I.mipmaps.length;ot++)Z.__webglFramebuffer[ft][ot]=n.createFramebuffer()}else Z.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ft=0;ft<I.mipmaps.length;ft++)Z.__webglFramebuffer[ft]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ft=0,ot=et.length;ft<ot;ft++){let yt=i.get(et[ft]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Nt(z)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let ot=et[ft];Z.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ft]);let yt=r.convert(ot.format,ot.colorSpace),ut=r.convert(ot.type),mt=P(ot.internalFormat,yt,ut,ot.colorSpace,z.isXRRenderTarget===!0),It=Ht(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,mt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(Z.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),G(n.TEXTURE_CUBE_MAP,I);for(let ft=0;ft<6;ft++)if(I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)tt(Z.__webglFramebuffer[ft][ot],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ot);else tt(Z.__webglFramebuffer[ft],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(I)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ft=0,ot=et.length;ft<ot;ft++){let yt=et[ft],ut=i.get(yt);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),G(n.TEXTURE_2D,yt),tt(Z.__webglFramebuffer,z,yt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(yt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ft=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,lt.__webglTexture),G(ft,I),I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)tt(Z.__webglFramebuffer[ot],z,I,n.COLOR_ATTACHMENT0,ft,ot);else tt(Z.__webglFramebuffer,z,I,n.COLOR_ATTACHMENT0,ft,0);m(I)&&g(ft),e.unbindTexture()}z.depthBuffer&&pt(z)}function Et(z){let I=z.textures;for(let Z=0,lt=I.length;Z<lt;Z++){let et=I[Z];if(m(et)){let nt=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,bt=i.get(et).__webglTexture;e.bindTexture(nt,bt),g(nt),e.unbindTexture()}}}let Pt=[],W=[];function re(z){if(z.samples>0){if(Nt(z)===!1){let I=z.textures,Z=z.width,lt=z.height,et=n.COLOR_BUFFER_BIT,nt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(z),ft=I.length>1;if(ft)for(let ot=0;ot<I.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ot=0;ot<I.length;ot++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]);let yt=i.get(I[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,Z,lt,0,0,Z,lt,et,n.NEAREST),l===!0&&(Pt.length=0,W.length=0,Pt.push(n.COLOR_ATTACHMENT0+ot),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Pt.push(nt),W.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let ot=0;ot<I.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]);let yt=i.get(I[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let I=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ht(z){return Math.min(s.maxSamples,z.samples)}function Nt(z){let I=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Dt(z){let I=o.render.frame;u.get(z)!==I&&(u.set(z,I),z.update())}function ee(z,I){let Z=z.colorSpace,lt=z.format,et=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Di&&Z!==Yn&&(pe.getTransfer(Z)===Ee?(lt!==On||et!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),I}function Gt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=M,this.setTexture2D=N,this.setTexture2DArray=c,this.setTexture3D=b,this.setTextureCube=k,this.rebindTextures=wt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Nt}function ny(n,t){function e(i,s=Yn){let r,o=pe.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return n.BYTE;if(i===Cu)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Rr)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Iu)return n.RGB;if(i===On)return n.RGBA;if(i===Lu)return n.LUMINANCE;if(i===Du)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===Uu)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Nu)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===So||i===To||i===Eo||i===Ao)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===xl||i===vl||i===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===wl||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===wl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tl||i===El||i===Al||i===Cl||i===Pl||i===Rl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===kl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Bl||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fu||i===Hl||i===Vl||i===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ai=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},iy={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=u.position.distanceTo(p.position),_=.02,d=.005;h.inputState.pinching&&f>_+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=_-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,p=null,f=null,_=null,d=null,x=new rc,m=e.getContextAttributes(),g=null,P=null,w=[],S=[],R=new ie,E=null,A=new fn;A.layers.enable(1),A.viewport=new _e;let L=new fn;L.layers.enable(2),L.viewport=new _e;let B=[A,L],y=new sc;y.layers.enable(1),y.layers.enable(2);let M=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=w[X];return tt===void 0&&(tt=new Mr,w[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=w[X];return tt===void 0&&(tt=new Mr,w[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=w[X];return tt===void 0&&(tt=new Mr,w[X]=tt),tt.getHandSpace()};function C(X){let tt=S.indexOf(X.inputSource);if(tt===-1)return;let ht=w[tt];ht!==void 0&&(ht.update(X.inputSource,X.frame,h||o),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",c);for(let X=0;X<w.length;X++){let tt=S[X];tt!==null&&(S[X]=null,w[X].disconnect(tt))}M=null,F=null,x.reset(),t.setRenderTarget(g),_=null,f=null,p=null,s=null,P=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return f!==null?f:_},this.getBinding=function(){return p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",c),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),P=new ui(_.framebufferWidth,_.framebufferHeight,{format:On,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,ht=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Bs:Ls,ht=m.stencil?Os:Ji);let pt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),P=new ui(f.textureWidth,f.textureHeight,{format:On,type:ci,depthTexture:new Go(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function c(X){for(let tt=0;tt<X.removed.length;tt++){let ht=X.removed[tt],_t=S.indexOf(ht);_t>=0&&(S[_t]=null,w[_t].disconnect(ht))}for(let tt=0;tt<X.added.length;tt++){let ht=X.added[tt],_t=S.indexOf(ht);if(_t===-1){for(let wt=0;wt<w.length;wt++)if(wt>=S.length){S.push(ht),_t=wt;break}else if(S[wt]===null){S[wt]=ht,_t=wt;break}if(_t===-1)break}let pt=w[_t];pt&&pt.connect(ht)}}let b=new Q,k=new Q;function T(X,tt,ht){b.setFromMatrixPosition(tt.matrixWorld),k.setFromMatrixPosition(ht.matrixWorld);let _t=b.distanceTo(k),pt=tt.projectionMatrix.elements,wt=ht.projectionMatrix.elements,Bt=pt[14]/(pt[10]-1),Et=pt[14]/(pt[10]+1),Pt=(pt[9]+1)/pt[5],W=(pt[9]-1)/pt[5],re=(pt[8]-1)/pt[0],Ht=(wt[8]+1)/wt[0],Nt=Bt*re,Dt=Bt*Ht,ee=_t/(-re+Ht),Gt=ee*-re;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Gt),X.translateZ(ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let z=Bt+ee,I=Et+ee,Z=Nt-Gt,lt=Dt+(_t-Gt),et=Pt*Et/I*z,nt=W*Et/I*z;X.projectionMatrix.makePerspective(Z,lt,et,nt,z,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function U(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,ht=X.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),y.near=L.near=A.near=tt,y.far=L.far=A.far=ht,(M!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,F=y.far);let _t=X.parent,pt=y.cameras;U(y,_t);for(let wt=0;wt<pt.length;wt++)U(pt[wt],_t);pt.length===2?T(y,A,L):y.projectionMatrix.copy(A.projectionMatrix),v(X,y,_t)};function v(X,tt,ht){ht===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Sr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&_===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let G=null;function $(X,tt){if(u=tt.getViewerPose(h||o),d=tt,u!==null){let ht=u.views;_!==null&&(t.setRenderTargetFramebuffer(P,_.framebuffer),t.setRenderTarget(P));let _t=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,_t=!0);for(let wt=0;wt<ht.length;wt++){let Bt=ht[wt],Et=null;if(_!==null)Et=_.getViewport(Bt);else{let W=p.getViewSubImage(f,Bt);Et=W.viewport,wt===0&&(t.setRenderTargetTextures(P,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(P))}let Pt=B[wt];Pt===void 0&&(Pt=new fn,Pt.layers.enable(wt),Pt.viewport=new _e,B[wt]=Pt),Pt.matrix.fromArray(Bt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Bt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Et.x,Et.y,Et.width,Et.height),wt===0&&(y.matrix.copy(Pt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),_t===!0&&y.cameras.push(Pt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let wt=p.getDepthInformation(ht[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let ht=0;ht<w.length;ht++){let _t=S[ht],pt=w[ht];_t!==null&&pt!==void 0&&pt.update(_t,tt,h||o)}G&&G(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),d=null}let J=new Gu;J.setAnimationLoop($),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},Xi=new jn,oy=new Ae;function ay(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Vu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,P,w,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&_(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,P,w):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let P=t.get(g),w=P.envMap,S=P.envMapRotation;w&&(m.envMap.value=w,Xi.copy(S),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Xi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,P,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*P,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function _(m,g,P){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=P.texture,m.transmissionSamplerSize.value.set(P.width,P.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let P=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(P.matrixWorld),m.nearDistance.value=P.shadow.camera.near,m.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,w){let S=w.program;i.uniformBlockBinding(P,S)}function h(P,w){let S=s[P.id];S===void 0&&(d(P),S=u(P),s[P.id]=S,P.addEventListener("dispose",m));let R=w.program;i.updateUBOMapping(P,R);let E=t.render.frame;r[P.id]!==E&&(f(P),r[P.id]=E)}function u(P){let w=p();P.__bindingPointIndex=w;let S=n.createBuffer(),R=P.__size,E=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function p(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){let w=s[P.id],S=P.uniforms,R=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,A=S.length;E<A;E++){let L=Array.isArray(S[E])?S[E]:[S[E]];for(let B=0,y=L.length;B<y;B++){let M=L[B];if(_(M,E,B,R)===!0){let F=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],N=0;for(let c=0;c<C.length;c++){let b=C[c],k=x(b);typeof b=="number"||typeof b=="boolean"?(M.__data[0]=b,n.bufferSubData(n.UNIFORM_BUFFER,F+N,M.__data)):b.isMatrix3?(M.__data[0]=b.elements[0],M.__data[1]=b.elements[1],M.__data[2]=b.elements[2],M.__data[3]=0,M.__data[4]=b.elements[3],M.__data[5]=b.elements[4],M.__data[6]=b.elements[5],M.__data[7]=0,M.__data[8]=b.elements[6],M.__data[9]=b.elements[7],M.__data[10]=b.elements[8],M.__data[11]=0):(b.toArray(M.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(P,w,S,R){let E=P.value,A=w+"_"+S;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let L=R[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return R[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function d(P){let w=P.uniforms,S=0,R=16;for(let A=0,L=w.length;A<L;A++){let B=Array.isArray(w[A])?w[A]:[w[A]];for(let y=0,M=B.length;y<M;y++){let F=B[y],C=Array.isArray(F.value)?F.value:[F.value];for(let N=0,c=C.length;N<c;N++){let b=C[N],k=x(b),T=S%R,U=T%k.boundary,v=T+U;S+=U,v!==0&&R-v<k.storage&&(S+=R-v),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=k.storage}}}let E=S%R;return E>0&&(S+=R-E),P.__size=S,P.__cache={},this}function x(P){let w={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(w.boundary=4,w.storage=4):P.isVector2?(w.boundary=8,w.storage=8):P.isVector3||P.isColor?(w.boundary=16,w.storage=12):P.isVector4?(w.boundary=16,w.storage=16):P.isMatrix3?(w.boundary=48,w.storage=48):P.isMatrix4?(w.boundary=64,w.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),w}function m(P){let w=P.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let P in s)n.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:l,update:h,dispose:g}}var Wo=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),d=new Int32Array(4),x=null,m=null,g=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=Pi,this.toneMappingExposure=1;let w=this,S=!1,R=0,E=0,A=null,L=-1,B=null,y=new _e,M=new _e,F=null,C=new le(0),N=0,c=e.width,b=e.height,k=1,T=null,U=null,v=new _e(0,0,c,b),G=new _e(0,0,c,b),$=!1,J=new Ar,X=!1,tt=!1,ht=new Ae,_t=new Ae,pt=new Q,wt=new _e,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Pt(){return A===null?k:1}let W=i;function re(O,j){return e.getContext(O,j)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),W===null){let j="webgl2";if(W=re(j,O),W===null)throw re(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Ht,Nt,Dt,ee,Gt,z,I,Z,lt,et,nt,bt,ft,ot,yt,ut,mt,It,kt,At,te,Xt,Vt,Y;function Mt(){Ht=new S0(W),Ht.init(),Xt=new ny(W,Ht),Nt=new y0(W,Ht,t,Xt),Dt=new Q_(W),Nt.reverseDepthBuffer&&Dt.buffers.depth.setReversed(!0),ee=new A0(W),Gt=new z_,z=new ey(W,Ht,Dt,Gt,Nt,Xt,ee),I=new v0(w),Z=new w0(w),lt=new Up(W),Vt=new g0(W,lt),et=new T0(W,lt,ee,Vt),nt=new P0(W,et,lt,ee),kt=new C0(W,Nt,z),ut=new x0(Gt),bt=new B_(w,I,Z,Ht,Nt,Vt,ut),ft=new ay(w,Gt),ot=new V_,yt=new j_(Ht),It=new m0(w,I,Z,Dt,nt,f,l),mt=new K_(w,nt,Nt),Y=new ly(W,ee,Nt,Dt),At=new _0(W,Ht,ee),te=new E0(W,Ht,ee),ee.programs=bt.programs,w.capabilities=Nt,w.extensions=Ht,w.properties=Gt,w.renderLists=ot,w.shadowMap=mt,w.state=Dt,w.info=ee}Mt();let K=new oc(w,W);this.xr=K,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let O=Ht.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ht.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(O){O!==void 0&&(k=O,this.setSize(c,b,!1))},this.getSize=function(O){return O.set(c,b)},this.setSize=function(O,j,it=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}c=O,b=j,e.width=Math.floor(O*k),e.height=Math.floor(j*k),it===!0&&(e.style.width=O+"px",e.style.height=j+"px"),this.setViewport(0,0,O,j)},this.getDrawingBufferSize=function(O){return O.set(c*k,b*k).floor()},this.setDrawingBufferSize=function(O,j,it){c=O,b=j,k=it,e.width=Math.floor(O*it),e.height=Math.floor(j*it),this.setViewport(0,0,O,j)},this.getCurrentViewport=function(O){return O.copy(y)},this.getViewport=function(O){return O.copy(v)},this.setViewport=function(O,j,it,st){O.isVector4?v.set(O.x,O.y,O.z,O.w):v.set(O,j,it,st),Dt.viewport(y.copy(v).multiplyScalar(k).round())},this.getScissor=function(O){return O.copy(G)},this.setScissor=function(O,j,it,st){O.isVector4?G.set(O.x,O.y,O.z,O.w):G.set(O,j,it,st),Dt.scissor(M.copy(G).multiplyScalar(k).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(O){Dt.setScissorTest($=O)},this.setOpaqueSort=function(O){T=O},this.setTransparentSort=function(O){U=O},this.getClearColor=function(O){return O.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(O=!0,j=!0,it=!0){let st=0;if(O){let q=!1;if(A!==null){let St=A.texture.format;q=St===Sc||St===wc||St===Mc}if(q){let St=A.texture.type,Ft=St===ci||St===Ji||St===wr||St===Os||St===vc||St===bc,zt=It.getClearColor(),Wt=It.getClearAlpha(),Kt=zt.r,Jt=zt.g,Yt=zt.b;Ft?(_[0]=Kt,_[1]=Jt,_[2]=Yt,_[3]=Wt,W.clearBufferuiv(W.COLOR,0,_)):(d[0]=Kt,d[1]=Jt,d[2]=Yt,d[3]=Wt,W.clearBufferiv(W.COLOR,0,d))}else st|=W.COLOR_BUFFER_BIT}j&&(st|=W.DEPTH_BUFFER_BIT,W.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),it&&(st|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ot.dispose(),yt.dispose(),Gt.dispose(),I.dispose(),Z.dispose(),nt.dispose(),Vt.dispose(),Y.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Rt),K.removeEventListener("sessionend",Ye),Re.stop()};function ct(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let O=ee.autoReset,j=mt.enabled,it=mt.autoUpdate,st=mt.needsUpdate,q=mt.type;Mt(),ee.autoReset=O,mt.enabled=j,mt.autoUpdate=it,mt.needsUpdate=st,mt.type=q}function gt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Ut(O){let j=O.target;j.removeEventListener("dispose",Ut),ne(j)}function ne(O){Zt(O),Gt.remove(O)}function Zt(O){let j=Gt.get(O).programs;j!==void 0&&(j.forEach(function(it){bt.releaseProgram(it)}),O.isShaderMaterial&&bt.releaseShaderCache(O))}this.renderBufferDirect=function(O,j,it,st,q,St){j===null&&(j=Bt);let Ft=q.isMesh&&q.matrixWorld.determinant()<0,zt=sa(O,j,it,st,q);Dt.setMaterial(st,Ft);let Wt=it.index,Kt=1;if(st.wireframe===!0){if(Wt=et.getWireframeAttribute(it),Wt===void 0)return;Kt=2}let Jt=it.drawRange,Yt=it.attributes.position,fe=Jt.start*Kt,ve=(Jt.start+Jt.count)*Kt;St!==null&&(fe=Math.max(fe,St.start*Kt),ve=Math.min(ve,(St.start+St.count)*Kt)),Wt!==null?(fe=Math.max(fe,0),ve=Math.min(ve,Wt.count)):Yt!=null&&(fe=Math.max(fe,0),ve=Math.min(ve,Yt.count));let Ce=ve-fe;if(Ce<0||Ce===1/0)return;Vt.setup(q,st,zt,it,Wt);let nn,de=At;if(Wt!==null&&(nn=lt.get(Wt),de=te,de.setIndex(nn)),q.isMesh)st.wireframe===!0?(Dt.setLineWidth(st.wireframeLinewidth*Pt()),de.setMode(W.LINES)):de.setMode(W.TRIANGLES);else if(q.isLine){let jt=st.linewidth;jt===void 0&&(jt=1),Dt.setLineWidth(jt*Pt()),q.isLineSegments?de.setMode(W.LINES):q.isLineLoop?de.setMode(W.LINE_LOOP):de.setMode(W.LINE_STRIP)}else q.isPoints?de.setMode(W.POINTS):q.isSprite&&de.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jt=q._multiDrawStarts,ze=q._multiDrawCounts,he=q._multiDrawCount,De=Wt?lt.get(Wt).bytesPerElement:1,hn=Gt.get(st).currentProgram.getUniforms();for(let Ze=0;Ze<he;Ze++)hn.setValue(W,"_gl_DrawID",Ze),de.render(jt[Ze]/De,ze[Ze])}else if(q.isInstancedMesh)de.renderInstances(fe,Ce,q.count);else if(it.isInstancedBufferGeometry){let jt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,ze=Math.min(it.instanceCount,jt);de.renderInstances(fe,Ce,ze)}else de.render(fe,Ce)};function $t(O,j,it){O.transparent===!0&&O.side===ri&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,ls(O,j,it),O.side=Ri,O.needsUpdate=!0,ls(O,j,it),O.side=ri):ls(O,j,it)}this.compile=function(O,j,it=null){it===null&&(it=O),m=yt.get(it),m.init(j),P.push(m),it.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),O!==it&&O.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let st=new Set;return O.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){let zt=St[Ft];$t(zt,it,q),st.add(zt)}else $t(St,it,q),st.add(St)}),P.pop(),m=null,st},this.compileAsync=function(O,j,it=null){let st=this.compile(O,j,it);return new Promise(q=>{function St(){if(st.forEach(function(Ft){Gt.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){q(O);return}setTimeout(St,10)}Ht.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let se=null;function Ot(O){se&&se(O)}function Rt(){Re.stop()}function Ye(){Re.start()}let Re=new Gu;Re.setAnimationLoop(Ot),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(O){se=O,K.setAnimationLoop(O),O===null?Re.stop():Re.start()},K.addEventListener("sessionstart",Rt),K.addEventListener("sessionend",Ye),this.render=function(O,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(j),j=K.getCamera()),O.isScene===!0&&O.onBeforeRender(w,O,j,A),m=yt.get(O,P.length),m.init(j),P.push(m),_t.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J.setFromProjectionMatrix(_t),tt=this.localClippingEnabled,X=ut.init(this.clippingPlanes,tt),x=ot.get(O,g.length),x.init(),g.push(x),K.enabled===!0&&K.isPresenting===!0){let St=w.xr.getDepthSensingMesh();St!==null&&Hn(St,j,-1/0,w.sortObjects)}Hn(O,j,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(T,U),Et=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Et&&It.addToRenderList(x,O),this.info.render.frame++,X===!0&&ut.beginShadows();let it=m.state.shadowsArray;mt.render(it,O,j),X===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=x.opaque,q=x.transmissive;if(m.setupLights(),j.isArrayCamera){let St=j.cameras;if(q.length>0)for(let Ft=0,zt=St.length;Ft<zt;Ft++){let Wt=St[Ft];Ui(st,q,O,Wt)}Et&&It.render(O);for(let Ft=0,zt=St.length;Ft<zt;Ft++){let Wt=St[Ft];vn(x,O,Wt,Wt.viewport)}}else q.length>0&&Ui(st,q,O,j),Et&&It.render(O),vn(x,O,j);A!==null&&(z.updateMultisampleRenderTarget(A),z.updateRenderTargetMipmap(A)),O.isScene===!0&&O.onAfterRender(w,O,j),Vt.resetDefaultState(),L=-1,B=null,P.pop(),P.length>0?(m=P[P.length-1],X===!0&&ut.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function Hn(O,j,it,st){if(O.visible===!1)return;if(O.layers.test(j.layers)){if(O.isGroup)it=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(j);else if(O.isLight)m.pushLight(O),O.castShadow&&m.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||J.intersectsSprite(O)){st&&wt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(_t);let Ft=nt.update(O),zt=O.material;zt.visible&&x.push(O,Ft,zt,it,wt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||J.intersectsObject(O))){let Ft=nt.update(O),zt=O.material;if(st&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),wt.copy(O.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),wt.copy(Ft.boundingSphere.center)),wt.applyMatrix4(O.matrixWorld).applyMatrix4(_t)),Array.isArray(zt)){let Wt=Ft.groups;for(let Kt=0,Jt=Wt.length;Kt<Jt;Kt++){let Yt=Wt[Kt],fe=zt[Yt.materialIndex];fe&&fe.visible&&x.push(O,Ft,fe,it,wt.z,Yt)}}else zt.visible&&x.push(O,Ft,zt,it,wt.z,null)}}let St=O.children;for(let Ft=0,zt=St.length;Ft<zt;Ft++)Hn(St[Ft],j,it,st)}function vn(O,j,it,st){let q=O.opaque,St=O.transmissive,Ft=O.transparent;m.setupLightsView(it),X===!0&&ut.setGlobalState(w.clippingPlanes,it),st&&Dt.viewport(y.copy(st)),q.length>0&&as(q,j,it),St.length>0&&as(St,j,it),Ft.length>0&&as(Ft,j,it),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Ui(O,j,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[st.id]===void 0&&(m.state.transmissionRenderTarget[st.id]=new ui(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Rr:ci,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let St=m.state.transmissionRenderTarget[st.id],Ft=st.viewport||y;St.setSize(Ft.z,Ft.w);let zt=w.getRenderTarget();w.setRenderTarget(St),w.getClearColor(C),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),Et&&It.render(it);let Wt=w.toneMapping;w.toneMapping=Pi;let Kt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),m.setupLightsView(st),X===!0&&ut.setGlobalState(w.clippingPlanes,st),as(O,it,st),z.updateMultisampleRenderTarget(St),z.updateRenderTargetMipmap(St),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Yt=0,fe=j.length;Yt<fe;Yt++){let ve=j[Yt],Ce=ve.object,nn=ve.geometry,de=ve.material,jt=ve.group;if(de.side===ri&&Ce.layers.test(st.layers)){let ze=de.side;de.side=en,de.needsUpdate=!0,Lr(Ce,it,st,nn,de,jt),de.side=ze,de.needsUpdate=!0,Jt=!0}}Jt===!0&&(z.updateMultisampleRenderTarget(St),z.updateRenderTargetMipmap(St))}w.setRenderTarget(zt),w.setClearColor(C,N),Kt!==void 0&&(st.viewport=Kt),w.toneMapping=Wt}function as(O,j,it){let st=j.isScene===!0?j.overrideMaterial:null;for(let q=0,St=O.length;q<St;q++){let Ft=O[q],zt=Ft.object,Wt=Ft.geometry,Kt=st===null?Ft.material:st,Jt=Ft.group;zt.layers.test(it.layers)&&Lr(zt,j,it,Wt,Kt,Jt)}}function Lr(O,j,it,st,q,St){O.onBeforeRender(w,j,it,st,q,St),O.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),q.onBeforeRender(w,j,it,st,O,St),q.transparent===!0&&q.side===ri&&q.forceSinglePass===!1?(q.side=en,q.needsUpdate=!0,w.renderBufferDirect(it,j,st,q,O,St),q.side=Ri,q.needsUpdate=!0,w.renderBufferDirect(it,j,st,q,O,St),q.side=ri):w.renderBufferDirect(it,j,st,q,O,St),O.onAfterRender(w,j,it,st,q,St)}function ls(O,j,it){j.isScene!==!0&&(j=Bt);let st=Gt.get(O),q=m.state.lights,St=m.state.shadowsArray,Ft=q.state.version,zt=bt.getParameters(O,q.state,St,j,it),Wt=bt.getProgramCacheKey(zt),Kt=st.programs;st.environment=O.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(O.isMeshStandardMaterial?Z:I).get(O.envMap||st.environment),st.envMapRotation=st.environment!==null&&O.envMap===null?j.environmentRotation:O.envMapRotation,Kt===void 0&&(O.addEventListener("dispose",Ut),Kt=new Map,st.programs=Kt);let Jt=Kt.get(Wt);if(Jt!==void 0){if(st.currentProgram===Jt&&st.lightsStateVersion===Ft)return Dr(O,zt),Jt}else zt.uniforms=bt.getUniforms(O),O.onBeforeCompile(zt,w),Jt=bt.acquireProgram(zt,Wt),Kt.set(Wt,Jt),st.uniforms=zt.uniforms;let Yt=st.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Yt.clippingPlanes=ut.uniform),Dr(O,zt),st.needsLights=ra(O),st.lightsStateVersion=Ft,st.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Jt,st.uniformsList=null,Jt}function Zs(O){if(O.uniformsList===null){let j=O.currentProgram.getUniforms();O.uniformsList=Us.seqWithValue(j.seq,O.uniforms)}return O.uniformsList}function Dr(O,j){let it=Gt.get(O);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function sa(O,j,it,st,q){j.isScene!==!0&&(j=Bt),z.resetTextureUnits();let St=j.fog,Ft=st.isMeshStandardMaterial?j.environment:null,zt=A===null?w.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Di,Wt=(st.isMeshStandardMaterial?Z:I).get(st.envMap||Ft),Kt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Jt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Yt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,ve=!!it.morphAttributes.color,Ce=Pi;st.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ce=w.toneMapping);let nn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,de=nn!==void 0?nn.length:0,jt=Gt.get(st),ze=m.state.lights;if(X===!0&&(tt===!0||O!==B)){let ke=O===B&&st.id===L;ut.setState(st,O,ke)}let he=!1;st.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ze.state.version||jt.outputColorSpace!==zt||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isBatchedMesh&&jt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&jt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Wt||st.fog===!0&&jt.fog!==St||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ut.numPlanes||jt.numIntersection!==ut.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==Jt||jt.morphTargets!==Yt||jt.morphNormals!==fe||jt.morphColors!==ve||jt.toneMapping!==Ce||jt.morphTargetsCount!==de)&&(he=!0):(he=!0,jt.__version=st.version);let De=jt.currentProgram;he===!0&&(De=ls(st,j,q));let hn=!1,Ze=!1,fi=!1,be=De.getUniforms(),Vn=jt.uniforms;if(Dt.useProgram(De.program)&&(hn=!0,Ze=!0,fi=!0),st.id!==L&&(L=st.id,Ze=!0),hn||B!==O){Nt.reverseDepthBuffer?(ht.copy(O.projectionMatrix),fp(ht),pp(ht),be.setValue(W,"projectionMatrix",ht)):be.setValue(W,"projectionMatrix",O.projectionMatrix),be.setValue(W,"viewMatrix",O.matrixWorldInverse);let ke=be.map.cameraPosition;ke!==void 0&&ke.setValue(W,pt.setFromMatrixPosition(O.matrixWorld)),Nt.logarithmicDepthBuffer&&be.setValue(W,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&be.setValue(W,"isOrthographic",O.isOrthographicCamera===!0),B!==O&&(B=O,Ze=!0,fi=!0)}if(q.isSkinnedMesh){be.setOptional(W,q,"bindMatrix"),be.setOptional(W,q,"bindMatrixInverse");let ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(W,"boneTexture",ke.boneTexture,z))}q.isBatchedMesh&&(be.setOptional(W,q,"batchingTexture"),be.setValue(W,"batchingTexture",q._matricesTexture,z),be.setOptional(W,q,"batchingIdTexture"),be.setValue(W,"batchingIdTexture",q._indirectTexture,z),be.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(W,"batchingColorTexture",q._colorsTexture,z));let pi=it.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&kt.update(q,it,De),(Ze||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,be.setValue(W,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Vn.envMap.value=Wt,Vn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(Vn.envMapIntensity.value=j.environmentIntensity),Ze&&(be.setValue(W,"toneMappingExposure",w.toneMappingExposure),jt.needsLights&&cs(Vn,fi),St&&st.fog===!0&&ft.refreshFogUniforms(Vn,St),ft.refreshMaterialUniforms(Vn,st,k,b,m.state.transmissionRenderTarget[O.id]),Us.upload(W,Zs(jt),Vn,z)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Us.upload(W,Zs(jt),Vn,z),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&be.setValue(W,"center",q.center),be.setValue(W,"modelViewMatrix",q.modelViewMatrix),be.setValue(W,"normalMatrix",q.normalMatrix),be.setValue(W,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let ke=st.uniformsGroups;for(let Ke=0,$s=ke.length;Ke<$s;Ke++){let Ni=ke[Ke];Y.update(Ni,De),Y.bind(Ni,De)}}return De}function cs(O,j){O.ambientLightColor.needsUpdate=j,O.lightProbe.needsUpdate=j,O.directionalLights.needsUpdate=j,O.directionalLightShadows.needsUpdate=j,O.pointLights.needsUpdate=j,O.pointLightShadows.needsUpdate=j,O.spotLights.needsUpdate=j,O.spotLightShadows.needsUpdate=j,O.rectAreaLights.needsUpdate=j,O.hemisphereLights.needsUpdate=j}function ra(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,j,it){Gt.get(O.texture).__webglTexture=j,Gt.get(O.depthTexture).__webglTexture=it;let st=Gt.get(O);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,j){let it=Gt.get(O);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(O,j=0,it=0){A=O,R=j,E=it;let st=!0,q=null,St=!1,Ft=!1;if(O){let Wt=Gt.get(O);if(Wt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(W.FRAMEBUFFER,null),st=!1;else if(Wt.__webglFramebuffer===void 0)z.setupRenderTarget(O);else if(Wt.__hasExternalTextures)z.rebindTextures(O,Gt.get(O.texture).__webglTexture,Gt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Yt=O.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Gt.has(Yt)&&(O.width!==Yt.image.width||O.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(O)}}let Kt=O.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ft=!0);let Jt=Gt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Jt[j])?q=Jt[j][it]:q=Jt[j],St=!0):O.samples>0&&z.useMultisampledRTT(O)===!1?q=Gt.get(O).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[it]:q=Jt,y.copy(O.viewport),M.copy(O.scissor),F=O.scissorTest}else y.copy(v).multiplyScalar(k).floor(),M.copy(G).multiplyScalar(k).floor(),F=$;if(Dt.bindFramebuffer(W.FRAMEBUFFER,q)&&st&&Dt.drawBuffers(O,q),Dt.viewport(y),Dt.scissor(M),Dt.setScissorTest(F),St){let Wt=Gt.get(O.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+j,Wt.__webglTexture,it)}else if(Ft){let Wt=Gt.get(O.texture),Kt=j||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.__webglTexture,it||0,Kt)}L=-1},this.readRenderTargetPixels=function(O,j,it,st,q,St,Ft){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Gt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){Dt.bindFramebuffer(W.FRAMEBUFFER,zt);try{let Wt=O.texture,Kt=Wt.format,Jt=Wt.type;if(!Nt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=O.width-st&&it>=0&&it<=O.height-q&&W.readPixels(j,it,st,q,Xt.convert(Kt),Xt.convert(Jt),St)}finally{let Wt=A!==null?Gt.get(A).__webglFramebuffer:null;Dt.bindFramebuffer(W.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(O,j,it,st,q,St,Ft){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Gt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){let Wt=O.texture,Kt=Wt.format,Jt=Wt.type;if(!Nt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=O.width-st&&it>=0&&it<=O.height-q){Dt.bindFramebuffer(W.FRAMEBUFFER,zt);let Yt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Yt),W.bufferData(W.PIXEL_PACK_BUFFER,St.byteLength,W.STREAM_READ),W.readPixels(j,it,st,q,Xt.convert(Kt),Xt.convert(Jt),0);let fe=A!==null?Gt.get(A).__webglFramebuffer:null;Dt.bindFramebuffer(W.FRAMEBUFFER,fe);let ve=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await dp(W,ve,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Yt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,St),W.deleteBuffer(Yt),W.deleteSync(ve),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,j=null,it=0){O.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,O=arguments[1]);let st=Math.pow(2,-it),q=Math.floor(O.image.width*st),St=Math.floor(O.image.height*st),Ft=j!==null?j.x:0,zt=j!==null?j.y:0;z.setTexture2D(O,0),W.copyTexSubImage2D(W.TEXTURE_2D,it,0,0,Ft,zt,q,St),Dt.unbindTexture()},this.copyTextureToTexture=function(O,j,it=null,st=null,q=0){O.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,O=arguments[1],j=arguments[2],q=arguments[3]||0,it=null);let St,Ft,zt,Wt,Kt,Jt;it!==null?(St=it.max.x-it.min.x,Ft=it.max.y-it.min.y,zt=it.min.x,Wt=it.min.y):(St=O.image.width,Ft=O.image.height,zt=0,Wt=0),st!==null?(Kt=st.x,Jt=st.y):(Kt=0,Jt=0);let Yt=Xt.convert(j.format),fe=Xt.convert(j.type);z.setTexture2D(j,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let ve=W.getParameter(W.UNPACK_ROW_LENGTH),Ce=W.getParameter(W.UNPACK_IMAGE_HEIGHT),nn=W.getParameter(W.UNPACK_SKIP_PIXELS),de=W.getParameter(W.UNPACK_SKIP_ROWS),jt=W.getParameter(W.UNPACK_SKIP_IMAGES),ze=O.isCompressedTexture?O.mipmaps[q]:O.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,zt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Wt),O.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Kt,Jt,St,Ft,Yt,fe,ze.data):O.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Kt,Jt,ze.width,ze.height,Yt,ze.data):W.texSubImage2D(W.TEXTURE_2D,q,Kt,Jt,St,Ft,Yt,fe,ze),W.pixelStorei(W.UNPACK_ROW_LENGTH,ve),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce),W.pixelStorei(W.UNPACK_SKIP_PIXELS,nn),W.pixelStorei(W.UNPACK_SKIP_ROWS,de),W.pixelStorei(W.UNPACK_SKIP_IMAGES,jt),q===0&&j.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Dt.unbindTexture()},this.copyTextureToTexture3D=function(O,j,it=null,st=null,q=0){O.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,O=arguments[2],j=arguments[3],q=arguments[4]||0);let St,Ft,zt,Wt,Kt,Jt,Yt,fe,ve,Ce=O.isCompressedTexture?O.mipmaps[q]:O.image;it!==null?(St=it.max.x-it.min.x,Ft=it.max.y-it.min.y,zt=it.max.z-it.min.z,Wt=it.min.x,Kt=it.min.y,Jt=it.min.z):(St=Ce.width,Ft=Ce.height,zt=Ce.depth,Wt=0,Kt=0,Jt=0),st!==null?(Yt=st.x,fe=st.y,ve=st.z):(Yt=0,fe=0,ve=0);let nn=Xt.convert(j.format),de=Xt.convert(j.type),jt;if(j.isData3DTexture)z.setTexture3D(j,0),jt=W.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)z.setTexture2DArray(j,0),jt=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let ze=W.getParameter(W.UNPACK_ROW_LENGTH),he=W.getParameter(W.UNPACK_IMAGE_HEIGHT),De=W.getParameter(W.UNPACK_SKIP_PIXELS),hn=W.getParameter(W.UNPACK_SKIP_ROWS),Ze=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ce.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Wt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Kt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt),O.isDataTexture||O.isData3DTexture?W.texSubImage3D(jt,q,Yt,fe,ve,St,Ft,zt,nn,de,Ce.data):j.isCompressedArrayTexture?W.compressedTexSubImage3D(jt,q,Yt,fe,ve,St,Ft,zt,nn,Ce.data):W.texSubImage3D(jt,q,Yt,fe,ve,St,Ft,zt,nn,de,Ce),W.pixelStorei(W.UNPACK_ROW_LENGTH,ze),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he),W.pixelStorei(W.UNPACK_SKIP_PIXELS,De),W.pixelStorei(W.UNPACK_SKIP_ROWS,hn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ze),q===0&&j.generateMipmaps&&W.generateMipmap(jt),Dt.unbindTexture()},this.initRenderTarget=function(O){Gt.get(O).__webglFramebuffer===void 0&&z.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?z.setTextureCube(O,0):O.isData3DTexture?z.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?z.setTexture2DArray(O,0):z.setTexture2D(O,0),Dt.unbindTexture()},this.resetState=function(){R=0,E=0,A=null,Dt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Tc?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Jo?"display-p3":"srgb"}};var Ws=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var es=class extends xn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-i;break;case Rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*i-e;break;case Rh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,_=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,P=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,w=(-1-_)*m+(1.5+_)*x+.5*d,S=_*m-_*x;for(let R=0;R!==a;++R)r[R]=g*o[u+R]+P*o[h+R]+w*o[l+R]+S*o[p+R];return r}},lc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(i-e)/(s-e),p=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*p+o[l+f]*u;return r}},cc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,_=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[f+d]||x!==e[_+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let _=0;_!==i;++_)e[f+_]=e[p+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Wl;var ns=class extends zn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ro;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends zn{};hc.prototype.ValueTypeName="color";var uc=class extends zn{};uc.prototype.ValueTypeName="number";var dc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Bn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Xo=class extends zn{InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends zn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ro;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends zn{};fc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=h.length;p<f;p+=2){let _=h[p],d=h[p+1];if(_.global&&(_.lastIndex=0),_.test(u))return d}return null}}},hy=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yo=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},il=new Ae,bu=new Q,Mu=new Q,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wu=new Ae,yr=new Q,sl=new Q,gc=class extends qo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(yr),sl.copy(i.position),sl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sl),i.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),wu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu)}},jo=class extends Cr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_c=class extends qo{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cc="\\[\\]\\.:\\/",uy=new RegExp("["+Cc+"]","g"),Pc="[^"+Cc+"]",dy="[^"+Cc.replace("\\.","")+"]",fy=/((?:WC+[\/:])*)/.source.replace("WC",Pc),py=/(WCOD+)?/.source.replace("WCOD",dy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),_y=new RegExp("^"+fy+py+my+gy+"$"),yy=["material","materials","bones","map"],yc=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uy,"")}static parseTrackName(t){let e=_y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=yc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Pr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(tn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $o=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Zu(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(u,p){let f=Math.min(1.35,devicePixelRatio||1,1024/Math.max(u,p));e=n.width=Math.max(1,Math.round(f*u)),i=n.height=Math.max(1,Math.round(f*p)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function h(u,p){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let f=s.data;f.fill(0),r.fill(1/0),u.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let _=new Ae().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);u.traverse(d=>{if(!d.isMesh||!d.userData.zone)return;let x=d.geometry,m=d.material,g=x.attributes.position.array,P=x.index.array,w=x.attributes.color?.array,S=x.attributes.uv?.array,R=new Ae().multiplyMatrices(_,d.matrixWorld).elements,E=new Float32Array(g.length),A;if(S&&m.map){let y=m.map.image;a.has(y)||a.set(y,y.getContext("2d").getImageData(0,0,y.width,y.height)),A=a.get(y)}let L=m.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),B=m.userData.flux;for(let y=0;y<g.length;y+=3){let M=g[y],F=g[y+1],C=g[y+2];E[y]=(R[0]*M+R[4]*F+R[8]*C+R[12]+1)*e*.5,E[y+1]=(1-R[1]*M-R[5]*F-R[9]*C-R[13])*i*.5,E[y+2]=(R[2]*M+R[6]*F+R[10]*C+R[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let y=0;y<P.length;y+=3){let M=3*P[y],F=3*P[y+1],C=3*P[y+2],N=E[M],c=E[M+1],b=E[M+2],k=E[F]-N,T=E[F+1]-c,U=E[F+2]-b,v=E[C]-N,G=E[C+1]-c,$=E[C+2]-b,J=k*G-T*v;if(J>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(N,E[F],E[C])-.5)),tt=Math.min(e-1,Math.floor(Math.max(N,E[F],E[C])-.5)),ht=Math.max(0,Math.ceil(Math.min(c,E[F+1],E[C+1])-.5)),_t=Math.min(i-1,Math.floor(Math.max(c,E[F+1],E[C+1])-.5));if(X>tt||ht>_t)continue;let pt=T*$-U*G,wt=U*v-k*$,Bt=Math.sqrt(pt*pt+wt*wt+J*J),Et=Math.max(0,(-.42*pt-.67*wt-.6*J)/Bt),Pt=B?B*(.65-.35*J/Bt):.63+.49*Et,W=L[0]*Pt,re=L[1]*Pt,Ht=L[2]*Pt;for(let Nt=ht;Nt<=_t;Nt++)for(let Dt=X;Dt<=tt;Dt++){let ee=Dt+.5-N,Gt=Nt+.5-c,z=(ee*G-Gt*v)/J,I=(Gt*k-ee*T)/J,Z=1-z-I;if(z<-1e-5||I<-1e-5||Z<-1e-5)continue;let lt=Nt*e+Dt,et=b+U*z+$*I;if(et>=r[lt])continue;r[lt]=et;let nt=4*lt;if(w)for(let bt=0;bt<3;bt++)f[nt+bt]=255*Math.sqrt(Math.max(0,Pt*(Z*w[M+bt]+z*w[F+bt]+I*w[C+bt])));else if(A){let bt=2*P[y],ft=2*P[y+1],ot=2*P[y+2],yt=Math.min(A.width-1,Math.max(0,Math.floor(A.width*(S[bt]*Z+S[ft]*z+S[ot]*I)))),mt=4*(Math.min(A.height-1,Math.max(0,Math.floor(A.height*(1-S[bt+1]*Z-S[ft+1]*z-S[ot+1]*I))))*A.width+yt);for(let It=0;It<3;It++)f[nt+It]=Pt*A.data[mt+It]}else f[nt]=W,f[nt+1]=re,f[nt+2]=Ht;f[nt+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:h,setPixelRatio(){}}}function xy(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let h=0;h<=48;h++)for(let u=0;u<=48;u++){let p=(h/48-.5)*t.h,f=(u/48-.5)*t.w,_=n.kit===2?1/(1+(.25*f*f+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:f*f+p*p)/1600):0;if(t.route.runs)_=globalThis.Wind.flux(t.route,f,p,o);else for(let d=1;d<t.route.points.length;d++){let[x,m,g,P]=t.route.points[d],w=t.route.points[d-1],S=Math.hypot(x-w[0],m-w[1],g-w[2]),R=2*t.rt*Math.sin((Math.PI*2*u/48-1.5*Math.PI-P)*.5),E=9+n.tape*.5+g-h/48*t.h,A=o+R*R+E*E;_+=S/(A*Math.sqrt(A))}a=Math.max(a,_),s[u+49*h]=_}let l=.61/Math.max(1e-5,a);return(h,u,p)=>{let f=t.tube?Math.atan2(h,-u)/(2*Math.PI)+.5:h/t.w+.5,_=t.tube?(p-t.zi)/t.h:u/t.h+.5,d=Math.min(48-1e-5,Math.max(0,f*48)),x=Math.min(48-1e-5,Math.max(0,_*48)),m=d|0,g=x|0,P=49*g+m;return d-=m,x-=g,(.39+l*((1-x)*((1-d)*s[P]+d*s[P+1])+x*((1-d)*s[P+49]+d*s[P+49+1])))*n.exposure}}function $u(n,t,e,i){let s=new Float32Array(n.v.length);for(let r=0,o=0;r<s.length;r+=3,o++){let a=n.th[o];if(i)s.set(er(0,0,0,Math.max(.003,.62*t.exposure*Math.exp(-1.55*(a-1)))),r);else{let l=.74+.18*Math.max(0,Math.min(1,(t.hi-a)/(t.hi-t.lo)));s[r]=l*e.r,s[r+1]=l*e.g,s[r+2]=l*e.b}}return s}function Ku(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?xy(t,e):null;for(let l=0;l<r.length;l+=3){let h=r[l],u=r[l+1],p=r[l+2],f=e.globe?Math.hypot(h,u,p-e.zi-e.towerH)-e.orb:e.tube?Math.hypot(h,u)-e.ri-e.bulge((p-e.zi)/e.h):p-e.D,_=n.ink?.[l]||0,d=n.ink?.[l+1]||0,x=n.ink?.[l+2]||0;if(s){let m=Math.max(.2,f-.1*(_+d+x)),g=t.colour?2.16:1.55,P=a(h,u,p)*Math.exp(-g*(m-1)-.132*(_+d+x)),w=Math.max(.003,P),S=er(_,d,x,w);o.set(S,l)}else{let m=.74+.18*Math.max(0,Math.min(1,(t.hi-f)/(t.hi-t.lo)));o[l]=m*i.r*Math.exp(-.06*_),o[l+1]=m*i.g*Math.exp(-.06*d),o[l+2]=m*i.b*Math.exp(-.06*x)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),h=new Uint16Array(o.length/3),u=n.t;for(let p=0;p<2;p++){l.fill(0),h.fill(0);for(let f=0;f<u.length;f+=3){let _=u[f],d=u[f+1],x=u[f+2];if(!(!e.tube&&(r[3*_+2]<=e.D+.01||r[3*d+2]<=e.D+.01||r[3*x+2]<=e.D+.01))){h[_]+=2,h[d]+=2,h[x]+=2;for(let m=0;m<3;m++){let g=3*_+m,P=3*d+m,w=3*x+m;l[g]+=o[P]+o[w],l[P]+=o[g]+o[w],l[w]+=o[g]+o[P]}}}for(let f=0;f<o.length;f++)h[f/3|0]&&(o[f]+=t.scatter*(l[f]/h[f/3|0]-o[f]))}}return o}var Ju={type:"change"},Ic={type:"start"},td={type:"end"},ta=new Er,Qu=new Fn,vy=Math.cos(70*Bu.DEG2RAD),Xe=new Q,pn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rc=1e-6,ea=class extends $o{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Bn,this._lastTargetPosition=new Q,this._quat=new Bn().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pr,this._sphericalDelta=new Pr,this._scale=1,this._panOffset=new Q,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new Q,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=My.bind(this),this._onPointerDown=by.bind(this),this._onPointerUp=wy.bind(this),this._onContextMenu=Ry.bind(this),this._onMouseWheel=Ey.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Cy.bind(this),this._onTouchMove=Py.bind(this),this._onMouseDown=Sy.bind(this),this._onMouseMove=Ty.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Ly.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ju),this.update(),this.state=xe.NONE}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Q(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<vy?this.object.lookAt(this.target):(Qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(Qu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rc||this._lastTargetPosition.distanceToSquared(this.target)>Rc?(this.dispatchEvent(Ju),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function by(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function My(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function wy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(td),this.state=xe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case ss.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case ss.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ic)}function Ty(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ey(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(td))}function Ay(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Cy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ic)}function Py(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function Ry(n){this.enabled!==!1&&n.preventDefault()}function Iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ly(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var na=class extends Ws{constructor(){super();let t=new ts;t.deleteAttribute("uv");let e=new Li({side:en}),i=new Li,s=new jo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ye(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ye(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ye(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new ye(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let u=new ye(t,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new ye(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let f=new ye(t,js(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let _=new ye(t,js(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let d=new ye(t,js(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let x=new ye(t,js(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ye(t,js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new ye(t,js(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function js(n){let t=new Ii;return t.color.setScalar(n),t}var{sin:En,cos:Lc,abs:ed}=Math,Dy=0,Ir=new Float32Array(65536),Dc=1124;for(let n=0;n<65536;n++)Dc=Math.imul(Dc,1664525)+1013904223>>>0,Ir[n]=Dc/2147483648-1;function Le(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(Ir[s&65535]*(1-n)+Ir[s+1&65535]*n)*(1-t)+(Ir[s+257&65535]*(1-n)+Ir[s+258&65535]*n)*t}var Uc=n=>Math.max(0,Math.min(n,1));function nd(n,t){return Le(n*.065,t*.065)+.47*Le(.16*n,.16*t)+.21*Le(n*.36,t*.36)+.1*Le(n*.86,t*.86)+.05*Le(n*1.65,t*1.65)+.03*Le(n*4.9,t*4.9)}function id(n,t){let e=t+1.39*Le(n/61,t/13)+.52*Le(n/24,t/8)+.22*Le(n/9.6,t/5),i=e+.09*Le(n/6,e/2)+.55*En(n/26+t*.32),s=Le(n*.039,i*.74),r=Le(n*.12,i*4.8),o=Le(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*En(n*.025))/2.7,h=a*a+l*l,u=.8*Math.exp(-h)*En(l*2),p=i*3.47+u*4.6+.43*s+1.7*Le(n*.015,i*.28),f=Uc(En(p)*.5+.5),_=Math.max(0,Le(n*.2,i*6.48)-.32);return .99+.24*Le(n/50,e*.28)+.12*s+.115*r+.065*o+.044*En(p*4.74)-.19*f**6+.1*En(p)-.44*_-.17*Math.exp(-h*3)+.09*En(9*h)*Math.exp(-h)}function sd(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*En(r*1.92)+.14*En(r*4.32+1.3)+.25*Math.pow(Math.max(0,Lc(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,En(r*3.25)),8),a=.85+.26*Lc(2*s+.2)+.27*Math.pow(Math.max(0,Lc(4*s-2)),6);return .04+(.076*Le(n*.013,t*9)+.052*Le(n*.19,t*13)+.025*Le(n*.31,t*6))+(Dy===1?.37*o+.63*a:o)}function rd(n,t,e){let i=n+.26*t,s=t-.27*n,r=nd(i*.38+12,s*.38+5),o=nd(i,s)*.62+r*.78,a=ed(En((i+.83*s)*.105+o+Le(n*.027,t*.024+5))),l=ed(En((i-.56*s)*.144+o*1.6-.41)),h=Uc(.65+.6*Le(i*.04,s*.053)),u=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*h,p=Uc(.58+.47*Le(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-u-.13*p:1+.16*r+.16*o+4.4*u+.7*p}var ia=n=>n.shape<2&&n.vertical;var os=(...n)=>new Q(...n),Uy=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function od(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new Wo({canvas:e,context:s,...i}):Zu(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new Ws,a=new Vs(-1,1,1,-1,.1,9e3),l=new Ai,h=new ea(a,e);if(h.enablePan=!1,h.minZoom=.42,h.maxZoom=9,h.zoomSpeed=.8,o.add(l),s){let M=new Gs(r),F=new na;o.environment=M.fromScene(F,.03).texture,o.environmentIntensity=.46,F.dispose(),M.dispose()}o.add(new Yo(16776437,13754592,.91));for(let[M,F,C]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let N=new Zo(C,F);N.position.set(...M),o.add(N)}function u(){let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),C=F.createRadialGradient(128,128,0,128,128,128);for(let[c,b]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])C.addColorStop(c,"rgba(22,39,42,"+b+")");F.fillStyle=C,F.fillRect(0,0,256,256);let N=new ye(new Hs(1,1),new Ii({transparent:!0,map:new es(M),depthWrite:!1,opacity:.77}));return o.add(N),N.rotation.x=-Math.PI*.5,N}let p=u(),f=0,_,d,x,m,g=null,P="",w=null;function S(){r.render(o,a)}h.addEventListener("change",S);function R(){let M=[_.style,_.marble,d.w,d.h,d.round,dn(_)[0]].join();if(P===M)return g;g?.dispose(),P=M;let F=document.createElement("canvas"),C=F.width=640,N=F.height=640,c=F.getContext("2d"),b=c.createImageData(C,N),k=new le(dn(_)[0]).convertLinearToSRGB().toArray();for(let T=0;T<N;T++)for(let U=0;U<C;U++){let v=4*(U+T*C),G=d.A*(U/C*2-1),$=d.B*(1-T/N*2),J=G,X=$;d.round?(J=Math.atan2($,G)*d.A,X=d.A-Math.hypot(G,$)):d.A-Math.abs(G)<d.B-Math.abs($)?(J=$,X=d.A-Math.abs(G)):X=d.B-Math.abs($);let tt=_.style===3?id(J,X):_.style===4?sd(J,X,G,$,0):rd(G,$,_.marble);for(let ht=0;ht<3;ht++)b.data[v+ht]=255*k[ht]*tt;b.data[v+3]=255}return c.putImageData(b,0,0),g=new es(F),g.colorSpace=Sn,g.anisotropy=4,g}function E(M,F,C,N={}){let c=new di,b=M.v,k=dn(_);c.setAttribute("position",new $e(b,3)),c.setIndex(new $e(M.t,1)),c.computeVertexNormals();let T;if(F==="picture"){let v=x&&f!==8,G=M.th?$u(M,_,new le("#ffffff"),v):Ku(M,_,d,new le("#ffffff"),v);if(v&&_.glow===1)for(let $=0;$<G.length;$+=3)G[$+1]*=.94,G[$+2]*=.8;c.setAttribute("color",new $e(G,3)),T=new Li({vertexColors:!0,color:v?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:v?.1:.22}),T.userData.flux=v?.15+.085*_.dimmer:0,T.customProgramCacheKey=()=>String(T.userData.flux),v&&(T.onBeforeCompile=$=>{$.fragmentShader=$.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(_.dimmer||10)).toFixed(3)};`)})}else{let v=!d.tea&&_.style>=3&&M.idx===0&&!_.monoView,G={color:k[M.idx]||8556690,flatShading:F!=="picture",roughness:v&&_.style===4?.36:.57,metalness:v&&_.style===4?.52:.075,...N};if(v){let $=new Float32Array(b.length/3*2);for(let J=0,X=0;J<b.length;J+=3,X+=2)$[X]=.5+.5*b[J]/d.A,$[X+1]=.5+.5*(F==="foot"&&!d.tube?b[J+2]-22:b[J+1])/d.B;c.setAttribute("uv",new $e($,2)),G.map=R(),G.color=16777215}T=new Li(G)}let U=new ye(c,T);return U.userData={zone:F,name:C},l.add(U),U}function A(M){for(let F of[...l.children])(!M||M(F))&&(l.remove(F),F.geometry.dispose(),F.material.dispose())}function L(M,F,C,N,c,b=!0){if(_=M,d=we(_),x=N,f=C,m=F,A(),d.fan){l.rotation.x=0,o.environmentIntensity=f===7&&!x?.19:.46;for(let v of Xc(_,c,f===7?1.6:3.2))if(!(f===7&&v.zone!=="picture"))for(let G of v.pieces){let $=E(G,v.zone,v.name);f===6&&(v.zone==="rear"&&($.position.z=-46),v.zone==="foot"&&($.position.y=-34))}let U=new qn().setFromObject(l,!0);w={center:U.getCenter(os()),size:U.getSize(os())},p.visible=f===0||f===1,p.position.set(w.center.x,U.min.y-.4,w.center.z),p.scale.set(w.size.x*1.3,Math.max(w.size.z,60)*1.9,1),b?y():S();return}l.rotation.x=d.tube||f===8&&!ia(_)?-Math.PI/2:0,o.environmentIntensity=f===7&&!x||f===8?.19:.46;let k=[null,null,null,["rear","foot","light"],d.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][f];d.tea&&f===4&&(k=["foot"]);for(let U of F.parts)if(!(U.zone==="locks"||k&&!k.includes(U.zone)))for(let v of U.pieces)E(v,U.zone,U.name);if((!k||k.includes("picture"))&&(E(lr(_,c,!0).mono,"picture","Lithophane"),_.shape===2&&_.lunaTop&&!d.tea&&f!==8)){let U=E(Mh(_,c.top,!0).mono,"picture","Top photo");U.userData.top=!0}if(f===8&&ia(_))for(let U of F.ribs||[])E(U,"rib",U.name,{color:14982472,metalness:.1});for(let U of F.refs){let v=U.name==="LED tape";if(U.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(f)&&E(U,"guide",U.name,{color:U.c,emissive:U.c,emissiveIntensity:.31});continue}(f===6||f===3||f===4||U.name==="LED tea light"&&f!==7&&f!==8)&&E(U,v?"strip":"kit",U.name,U.name==="LED tea light"?{color:15985366,...x?{emissive:16756294,emissiveIntensity:.035*_.dimmer}:{}}:{color:U.c,...v&&x?{emissive:16756294,emissiveIntensity:.054*_.dimmer}:{}})}if(f===6)for(let U of l.children){let v=U.userData.zone;d.tube?(U.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[v],v==="diffuser"&&(U.position.x=d.A*2.35),U.userData.top?U.position.z=105:v==="picture"&&(U.position.x=Math.max(d.A*4.64,d.A*3.55+d.w/2))):(U.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[v],v==="foot"&&(U.position.y=-38))}let T=new qn().setFromObject(l,!0);w={center:T.getCenter(os()),size:T.getSize(os())},p.visible=f===9||f===8||f===0||f===1||f===2||f===5,p.position.set(w.center.x,T.min.y-.4,w.center.z),p.scale.set(w.size.x*1.72,w.size.z*1.94,1),b?y():S()}function B(){let M=t.clientWidth,F=t.clientHeight;if(!M||!F||(r.setSize(M,F,!1),!w))return;let{size:C}=w,N=a.position.clone().sub(h.target).normalize(),c=os().crossVectors(a.up,N).normalize(),b=os().crossVectors(N,c);function k(U){return Math.abs(U.x)*C.x+Math.abs(U.y)*C.y+Math.abs(U.z)*C.z}let T=Math.max(k(b)/(.86*F),k(c)/(.86*M))*F/2;a.left=-T*M/F,a.right=T*M/F,a.top=T,a.bottom=-T,a.updateProjectionMatrix(),S()}function y(){if(!w)return;a.zoom=1;let M=f===9?d.tube?[.48,.29,1]:[.42,.39,1]:f===8?ia(_)?[1,.58,.9]:[.6,1,.84]:d.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][f]:Uy[f];h.target.copy(w.center),a.position.copy(w.center).addScaledVector(os(...M).normalize(),1200),h.update(),B()}new ResizeObserver(B).observe(t),n("home").onclick=y;for(let[M,F]of[["plus",1.22],["minus",1/1.22]])n(M).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*F)),a.updateProjectionMatrix(),S()};return{show:L,home:y}}function ad(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let h=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-h*e.width)/2,(o-h*e.height)/2,h*e.width,h*e.height);let u=a.getImageData(0,0,r,o),p=u.data;for(let f=0;f<p.length;f+=4){let _=p[f]*.21+p[f+1]*.72+p[f+2]*.07;p[f]=p[f+1]=p[f+2]=_}a.putImageData(u,0,0)}else{let p=function(B,y,M,F,C,N=1){a.strokeStyle=C,a.lineWidth=N,a.beginPath(),a.moveTo(B,y),a.lineTo(M,F),a.stroke()},f=function(B,y){a.fillStyle=y,a.beginPath();for(let M of B)a.lineTo(...M);a.closePath(),a.fill()},_=function(B,y,M,F){a.fillStyle=F,a.beginPath(),a.arc(B,y,M,0,Math.PI*2),a.fill()},R=function(B,y,M,F){let C=[[B,y-M]];for(let N of[-1,1]){let c=[];for(let b=0;b<16;b++){let k=(b+1)/17;c.push([B+M*N*(.015+.108*k)*(.6+.65*u()),y-M*(1-k)],[B+M*N*(.009+.046*k),y-M*(1-k+.022)])}N>0&&c.reverse(),C.push(...c)}f(C,F),p(B,y-M*.47,B,y+1,F,Math.max(1,M*.019))},E=function(B,y,M,F){let C=B.map(([c,b])=>[c*r,b*o]),N=[];for(let c=1;c<C.length;c++){let[b,k]=C[c-1],[T,U]=C[c];for(let v=b;v<T;v+=1.75){let G=(v-b)/(T-b),$=k+(U-k)*G+o*(.003*Math.sin(.06*v)+.0025*Math.cos(.102*v)+.0035*(u()-.5)+.0045*Math.sin(.031*v))*Math.sin(Math.PI*G);N.push([v,$])}}if(f([...N,[r+2,x],[-2,x]],d(y)),M)for(let[c,b]of N){let k=Math.sin(c*.025)*.018+.019,T=(k+u()*.026)*o,U=T*(.55+.6*Math.sin(c*.033));b<x-.13*o&&f([[c-1,b],[c+2,b],[c+U,b+T]],"rgba(255,255,255,"+(.4*u()+.16)+")")}if(F)for(let[c,b]of N)u()<.7&&R(c,b+5,F*o*(.17+.83*u()**2),d(y))},h=18042,u=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=B=>"rgb("+B+","+B+","+B+")",x=.673*o,m=r*.634,g=.3*o,P=.184*Math.min(r,o),w=a.createLinearGradient(0,0,0,x);for(let[B,y]of[[0,131],[.32,213],[.74,251],[1,185]])w.addColorStop(B,d(y));a.fillStyle=w,a.fillRect(0,0,r,o);let S=a.createRadialGradient(m,g,P*.92,m,g,2.1*P);S.addColorStop(0,"#fff7"),S.addColorStop(1,"#fff0"),a.fillStyle=S,a.fillRect(0,0,r,o),_(m,g,P,"white");for(let B=0;B<96;B++){let y=u()*r,M=u()*.22*o;_(y,M,.4+u()*1.6,"#ffffffaa")}for(let B=0;B<16;B++){let y=u()*r-.1*r,M=(.06+.34*u())*o,F=r*(.06+u()*.36);f([[y,M],[y+F*.55,M-o*.0035],[y+F,M+2],[y+F*.38,M+3]],"#ffffff4a")}for(let B=0;B<6;B++){let y=r*(.18+B*.041),M=o*(.205-.028*Math.sin(B*1.25)-B*.008),F=(.007+u()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(y-F,M-.55*F),a.quadraticCurveTo(y-.2*F,M-.4*F,y,M),a.quadraticCurveTo(y+.3*F,M-.55*F,y+F,M-.45*F),a.stroke()}E([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),E([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),E([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),E([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),E([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),E([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let A=document.createElement("canvas");A.width=r,A.height=o,A.getContext("2d").drawImage(i,0,0);for(let B=Math.floor(x);B<o;B+=2){let y=B-x,M=y/(o-x);a.drawImage(A,0,x-y*.86,r,2,(u()-.5)*M*28,B,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*M)+")",a.fillRect(0,B,r,2);for(let C=0;C<7;C++){let N=u()*r;p(N,B,N+u()*r*.14,B,"#ffffff42",1+u())}let F=(.11+.42*M)*r*u()**2;p(m-F*.5+(u()-.5)*r*.08,B,m+F*.47,B,"#ffffffaa",u()*2)}for(let B of[0,1]){let y=B*r,M=B?-1:1,F=B?.94:.87;f([[y,o*F],[y+M*r*.42,o],[y,o]],"#292929");for(let C=0;C<74;C++){let N=u()**2*.42;R(y+M*N*r,o*(F+(1-F)*N/.42)+.026*o,(.1+.36*u()**3)*o*(1-N/.42),d(26+Math.round(u()*22)))}}let L=a.createLinearGradient(0,o*.8,0,o);L.addColorStop(0,"#12121200"),L.addColorStop(1,"#12121299"),a.fillStyle=L,a.fillRect(0,.8*o,r,o*.2)}let l=new es(i);return l.anisotropy=4,l.colorSpace=Yn,l}function ld(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(D,H)=>'<button class="secondary" id="'+D+'">'+H+"</button>",o=(D,H)=>'<button class="primary full" id="'+D+'">'+H+"</button>";function a(){let D=Sa(c),H=D.optimum.toFixed(2),V=c.pitch===D.optimum,rt=D.mb>=1e3?(D.mb/1e3).toFixed(2)+" GB":D.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(D.heavy?"warn":"")+'"><div class="between"><b>'+D.level+"</b>"+(V?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+H+" mm</button>")+"</div><p>"+H+" mm is suggested for this nozzle and picture type. "+(D.ratio>1.01?D.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(D.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+se("Dense surface STL",rt)+se("Working memory scale",D.mem>=1e3?(D.mem/1e3).toFixed(2)+" GB":D.mem+" MB")+Rt("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(v.tea?Wn:ps)+"</p></div>";function h(){let D=dr(c),H=e.filter(Boolean).length;return Ot("Assembly checklist","Exploded \u2197","explode")+Rt("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+H*10+'%"></div></div>'+se("Completed",H+" / 10")+'<div class="buildlist">'+D.map(([V,rt,dt],at)=>'<div class="step '+(i===at?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+at+'" aria-label="Complete '+V+'" '+(e[at]?"checked":"")+'><button data-step="'+at+'"><span>'+String(at+1).padStart(2,"0")+"</span> "+V+"</button></div>"+(i===at?"<p>"+dt+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+ne(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+cr(c).map(([,V,rt,dt])=>"<p><b>"+V+" \xD7 "+rt+"</b><br>"+dt+"</p>").join("")+"</details>"+se("Lighting",globalThis.Wind.label(v.route))+l()}function u(D,H,V=!0){clearTimeout(Bt);let rt=d("task");rt.hidden=!1,d("job").textContent=D,d("bar").value=H,d("percentage").textContent=H+"%",d("cancel").hidden=!V,H===100&&(Bt=setTimeout(()=>rt.hidden=!0,2500))}function p(D,H){Dt(D,H),u("Download ready \xB7 "+(H.size>999999?(H.size/1e6).toFixed(2)+" MB":Math.ceil(H.size/1e3)+" KB"),100,!1)}let f=()=>new Promise(D=>requestAnimationFrame(()=>setTimeout(D,0)));async function _(D){if(pt)return;let H=pt={terminate(){}};yt(),u("Preparing download",10);try{if(await f(),pt!==H)return;let V=sn[c.shape],rt,dt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(D){case"getParts":rt=[V+"_Parts.csv",dt?dt.table(to(c)):to(c),"text/csv;charset=utf-8"];break;case"getManual":rt=[V+"_Build_Guide.html",dt?dt.page(Aa(c,hr(c),e)):Aa(c,hr(c),e),"text/html;charset=utf-8"];break;case"notes2":rt=[V+"_Assembly.txt",dt?dt.doc(hr(c)):hr(c),"text/plain;charset=utf-8"];break}if(u("Preparing "+rt[0],85),await f(),pt!==H)return;mt(),p(rt[0],new Blob([rt[1]],{type:rt[2]}))}catch(V){mt(),Nt(V.message)}}let d=D=>n.getElementById(D),x=d("panel"),m=(D,H,V)=>Math.max(H,Math.min(D,V)),g=D=>D?" selected":"",P=D=>D?' class="active" aria-pressed="true"':' aria-pressed="false"',w=D=>JSON.parse(JSON.stringify(D)),S=()=>w($n),R=!1,E=LumaPhoto.session,A=E.photos,L=E.active;function B(){if(c.photoEdits?.[L]){for(let D of re)c.photoEdits[L][D]=c[D];E.edits[L]=LumaPhoto.fromDIY(c.photoEdits[L])}E.active=L,E.layout=c.photoLayout}function y(){c.photoEdits?.[L]&&Object.assign(c,c.photoEdits[L])}function M(){A=E.photos,L=Math.min(E.active,Math.max(0,A.length-1)),c.photoLayout=E.layout,c.photoEdits=E.edits.map(LumaPhoto.toDIY),A.length&&($=A[L].img,J=A[L].src,R=!1,y())}function F(){!A.length||!v||(LumaPhoto.adapt(v.lightWidth,v.lightHeight),c.photoLayout=E.layout,c.photoEdits=E.edits.map(LumaPhoto.toDIY),L=Math.min(E.active,A.length-1),$=A[L].img,J=A[L].src,y())}function C(){return LumaPhoto.layoutControls(A.length,c.photoLayout,L)}function N(D){if(A.length){if(D==="clear"){LumaPhoto.clearSession(),A=E.photos,L=0,c.photoEdits=[],R=!1,J="",Ur(),q(),ot();return}if(B(),D==="remove")A.splice(L,1),E.edits.splice(L,1),L=Math.min(L,A.length-1);else{let H=L+(D==="earlier"?-1:1);if(H<0||H>=A.length)return;[A[H],A[L]]=[A[L],A[H]],[E.edits[H],E.edits[L]]=[E.edits[L],E.edits[H]],L=H}E.active=L,A.length?(c.photoEdits=E.edits.map(LumaPhoto.toDIY),$=A[L].img,J=A[L].src,y()):(LumaPhoto.clearSession(),L=0,J="",Ur()),q(),ot()}}let c=S(),b=0,k=0,T=!0,U=null,v,G,$,J="",X={},tt="",ht=!1,_t,pt,wt,Bt,Et=0;try{G=od(d)}catch(D){d("alert").textContent="The 3D preview could not start in this browser. File exports still work.",d("alert").hidden=!1,console.warn(D)}let Pt={globeBase:[35,80,1],...Gc,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,D])=>D.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},W={lunaTop:[0,1],lunaPhoto:[0,1,2,3],glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},re=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],Ht=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Nt(D,H=!1){d("toast").hidden=!D,d("toast").firstElementChild.textContent=D,d("cancel").hidden=!H,H||setTimeout(()=>d("toast").hidden=!0,4700)}function Dt(D,H){let V=document.createElement("a");V.href=URL.createObjectURL(H),V.download=D,document.body.appendChild(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(V.href),9e4)}function ee(){if(ht||!U?.parts?.length)return null;let D=[1/0,1/0,1/0],H=[-1/0,-1/0,-1/0];for(let V of U.parts)for(let{v:rt,t:dt}of V.pieces){let at=0;for(let Ct of dt)Ct>=at&&(at=Ct+1);let Tt=rt.length/at;for(let Ct=0;Ct<at;Ct++)for(let qt=0;qt<3;qt++){let Me=rt[Ct*Tt+qt];Me<D[qt]&&(D[qt]=Me),Me>H[qt]&&(H[qt]=Me)}}if(v.globe){for(let V of[0,1])D[V]=Math.min(D[V],-v.w/2),H[V]=Math.max(H[V],v.w/2);H[2]=Math.max(H[2],v.zt)}return H.map((V,rt)=>V-D[rt])}let Gt=()=>({p:c,d:v,size:v.fan?[v.fan.width,v.fan.height,v.fan.thick]:ee(),housing:K(),busy:!!pt,problem:!ht&&!!(tt||U?.issues?.length)}),z=t?()=>t(Gt()):da(Gt,Dt);function I(){c=jc(c),A.length>1&&c.lunaPhoto>=A.length&&(c.lunaPhoto=0),c.manualCut&&(c.cut=ge(c.customCut)),c.compact||(c.cluster=!1),ki(c)&&(c.band=Math.max(5,c.band)),ki(c)&&(c.vertical=!0),c.shape===4&&(c.colour=0,c.vertical=!1,c.brace=!1,c.fanBlades=Math.round(c.fanBlades),c.fanAngle=Math.round(c.fanAngle),c.fanR=Math.round(c.fanR)),c.colour&&(c.brace=!1),c.pitch=Math.max(.06,c.pitch),c.colour&&(c.lo=Math.max(c.lo,ki(c)?1.5:1),c.edge=Math.max(c.edge,c.lo),c.hi=Math.max(c.lo+.4,c.hi)),c.hi=Math.max(c.hi,c.lo+.25),v=we(c),k=pa(k,!!v.tea,v.tube,!!v.fan)}function Z(D){F();let H=bt(D),V;do V=H.next();while(!V.done);return V.value}let lt=new Image;lt.onload=()=>{let D=lt.naturalWidth/3,H=lt.naturalHeight/3;for(let[V,rt,dt,at]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Tt=document.createElement("canvas");Tt.width=Math.round(at*D)-10,Tt.height=Math.round(H)-10,Tt.getContext("2d").drawImage(lt,5+rt*D,5+dt*H,Tt.width,Tt.height,0,0,Tt.width,Tt.height),X[V]=Tt}!J&&U&&ot()},lt.src="data:image/webp;base64,LUMA_ART_WEBP";function et(){return c.shape===2&&!!c.lunaTop&&!v.tea}function nt(D){let H=Ln(wa(c),D).m+1,V=document.createElement("canvas");V.width=V.height=H;let rt=V.getContext("2d"),dt=Math.min(c.lunaPhoto,A.length-1),at=A.length>1?c.photoEdits[dt]:c;rt.fillStyle="white",rt.fillRect(0,0,H,H),LumaPhoto.draw(rt,A[dt]?.img||$,H,H,{zoom:at.zoom,x:at.dx,y:at.dy,rotation:at.rotation,mirror:at.mirror});let Tt=rt.getImageData(0,0,H,H).data,Ct=new Uint8Array(H*H);for(let qt=0,Me=0;qt<Tt.length;qt+=4,Me++){let Ue=(.2126*Tt[qt]+.7152*Tt[qt+1]+.0722*Tt[qt+2])/255,ue=m(.5+(Ue-.5)*at.contrast+at.brightness,0,1)**(1/at.gamma);Ct[Me]=Math.round(255*(at.invert?1-ue:ue))}return{w:H,h:H,p:Ct}}function*bt(D){let H=A.map((me,Oe)=>Oe).filter(me=>!et()||A.length===1||me!==c.lunaPhoto),V=H.map(me=>c.photoEdits?.[me]||c),{m:rt,n:dt}=c.colour?Jn(c,D):Ln(c,D),at=rt+1,Tt=dt+1,Ct=c.colour?new Uint8Array(3*at*Tt):null;if(!J){let me=String(c.shape);X[me]||(X[me]=ad(...[[109,153],[165,165],[545,156],[545,156],[320,152]][c.shape],null).image),$=X[me]}let qt=document.createElement("canvas"),Me=new Uint8Array(at*Tt),Ue=D&&b===1&&d("thumb"),ue,Te=D?at:Math.min(at,4096),An=D?Tt:Math.min(Tt,1024);for(let me=0;me<Tt;me+=An)for(let Oe=0;Oe<at;Oe+=Te){let un=qt.width=Math.min(at-Oe,Te),ce=qt.height=Math.min(Tt-me,An),He=qt.getContext("2d",{willReadFrequently:!0});He.fillStyle="white",He.fillRect(0,0,at,Tt);let Cn=H.length>1;if(Cn)LumaPhoto.compose(He,H.map(Se=>A[Se].img),V,at,Tt,c.photoLayout,!1,Oe,me);else{let Se=A.length>1?V[0]:c;He.save(),He.translate(-Oe,-me),LumaPhoto.draw(He,A[H[0]]?.img||$,at,Tt,{zoom:Se.zoom,x:Se.dx,y:Se.dy,rotation:Se.rotation,mirror:Se.mirror}),He.restore()}ue=He.getImageData(0,0,un,ce);let Qt=ue.data;for(let Se=0,Ne=0;Ne<ce;Ne++)for(let hs=0,Pn=(me+Ne)*at+Oe;hs<un;hs++,Se+=4,Pn++){let qe=Cn?V[LumaPhoto.slotAt(H.length,c.photoLayout,(Oe+hs)/at,(me+Ne)/Tt)]:A.length>1?V[0]:c,Rn=(.2126*Qt[Se]+.7152*Qt[Se+1]+.0722*Qt[Se+2])/255;if(Rn=m(.5+(Rn-.5)*qe.contrast+qe.brightness,0,1)**(1/qe.gamma),qe.invert&&(Rn=1-Rn),Me[Pn]=Math.round(255*Rn),Ct){let hd=Pn/(at*Tt)<.47,Oc=hd?[.53,.81,1]:[.24,.7,.69],ud=m(1.7*Rn-.45,0,1);for(let Gn=0;Gn<3;Gn++){let Fi=J?Qt[Se+Gn]/255:Rn*(Oc[Gn]+(1-Oc[Gn])*ud);if(!J&&Rn>.69){let Bc=m((Rn-.69)/.12,0,1);Fi=Fi*(1-Bc)+Bc*(Rn*[1,.88,.67][Gn]+(Rn-.69)*[0,.25,.49][Gn])}J&&(Fi=m(.5+(Fi-.5)*qe.contrast+qe.brightness,0,1)**(1/qe.gamma),qe.invert&&(Fi=1-Fi)),Ct[3*Pn+Gn]=Math.round(m(Fi,0,1)*255),Qt[Se+Gn]=Ct[3*Pn+Gn]}}else Ue&&(Qt[Se]=Qt[Se+1]=Qt[Se+2]=Me[Pn])}D||(yield(me*at+ce*(Oe+un))/(Tt*at))}if(Ue){let me=et()&&A.length>1&&L===c.lunaPhoto,Oe=H.length||1,un=LumaPhoto.slots(Oe,c.photoLayout)[H.indexOf(L)]||LumaPhoto.slots(1)[0];Ue.width=Math.round(at*un.w),Ue.height=Math.round(Tt*un.h);let ce=Ue.getContext("2d");ce.putImageData(ue,-Math.round(un.x*at),-Math.round(un.y*Tt));let He=x.querySelector("[data-photo-overview]");if(He){He.width=at,He.height=Tt,He.style.cssText="width:100%;max-height:260px;object-fit:contain";let Qt=He.getContext("2d");Qt.putImageData(ue,0,0),v.circle&&(Qt.globalCompositeOperation="destination-in",Qt.beginPath(),Qt.arc(at/2,Tt/2,at/2,0,2*Fe),Qt.fill(),Qt.globalCompositeOperation="source-over"),me||LumaPhoto.outlineSelection(Qt,at,Tt,Oe,c.photoLayout,H.indexOf(L))}if(me){let Qt=nt(!0);Ue.width=Ue.height=Qt.w;let Se=ce.createImageData(Qt.w,Qt.h);for(let Ne=0;Ne<Qt.p.length;Ne++)Se.data.set([Qt.p[Ne],Qt.p[Ne],Qt.p[Ne],255],4*Ne);ce.putImageData(Se,0,0),ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(Qt.w/2,Qt.w/2,Qt.w/2,0,2*Fe),ce.fill(),ce.globalCompositeOperation="source-over"}v.circle&&Oe===1&&(ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(at/2,Tt/2,at/2,0,2*Fe),ce.fill());let Cn=c.colour?1:c.band*at/v.lightWidth;if(ce.globalCompositeOperation="source-over",ce.strokeStyle="#e6be78",ce.lineWidth=1.6,me){let Qt=nt(!0);Ue.width=Ue.height=Qt.w;let Se=ce.createImageData(Qt.w,Qt.h);for(let Ne=0;Ne<Qt.p.length;Ne++)Se.data.set([Qt.p[Ne],Qt.p[Ne],Qt.p[Ne],255],4*Ne);ce.putImageData(Se,0,0),ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(Qt.w/2,Qt.w/2,Qt.w/2,0,2*Fe),ce.fill(),ce.globalCompositeOperation="source-over"}if(v.circle&&Oe===1?(ce.beginPath(),ce.arc(at/2,Tt/2,at/2-Cn,0,2*Fe),ce.stroke()):Oe===1&&!v.fan&&!me&&ce.strokeRect(v.tube?-4:Cn,Cn,v.tube?Ue.width+8:at-2*Cn,Tt-2*Cn),v.fan){let Qt=v.fan,Se=at/Qt.W,Ne=at/2,hs=Tt*(1+Qt.yb/Qt.H),Pn=Math.min(Qt.A/2+.6/Qt.r0,Fe/2);for(let qe of[ce,He?.getContext("2d")].filter(Boolean))qe.save(),qe.beginPath(),qe.rect(0,0,at,Tt),qe.arc(Ne,hs,Qt.R*Se,-Fe/2-Pn,-Fe/2+Pn),qe.arc(Ne,hs,Qt.r0*Se,-Fe/2+Pn,-Fe/2-Pn,!0),qe.closePath(),qe.fillStyle="rgba(20,28,38,.62)",qe.fill("evenodd"),qe.restore()}}return{w:at,h:Tt,p:Me,rgb:Ct,top:et()?nt(D):null}}let ft=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function ot(D=!1){if(!U||ht||tt){b===1&&Z(!0);return}let H=Z(!0);try{G?.show(c,U,k,T,H,D)}catch(V){console.error(V),Nt("Preview failed. "+V.message)}}function yt(){z(),d("save").disabled=!!pt,d("panel").inert=!!pt,d("tabs").inert=!!pt;for(let V of["reset","load","printFiles","guide","check"])d(V).disabled=!!pt;let D=tt||U?.issues?.join(" \xB7 "),H=v.cutError;d("status").className="status "+(ht?"wait":D||H?"error":""),d("sceneWait").hidden=!ht,d("status").querySelector("span").textContent=ht?"Checking part fit\u2026":D?"Check the layout before printing":H?"Review the light fit":v.fan?"Fan parts ready \xB7 print the fit test first":U.checks+" fit checks \xB7 No overlaps found";for(let V of n.querySelectorAll("[data-dl]"))V.disabled=!!pt||R&&["stl","3mf","picture","photo3mf","proof"].includes(V.dataset.dl)||!!H&&["3mf","frame","stl"].includes(V.dataset.dl)||(ht||!!D)&&!["test","picture"].includes(V.dataset.dl);d("checks")&&(d("checks").textContent=ht?"Rebuilding geometry\u2026":D||H||(v.fan?v.fan.n+" blades, one pin, one cap and one clip"+(v.fan.stand?", plus the stand. ":". ")+"Print the fit test first: the blades must turn freely and the cap must snap on.":"")||U.parts.length+1+" printable parts. "+U.checks+" pair checks passed. "+(v.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function ut(){if(clearTimeout(Et),_t?.terminate(),v.fan){_t=null,ht=!1,tt=Wc(c).join(" "),U={fan:!0,parts:[],refs:[],ribs:[],issues:[],checks:0},tt?Nt(tt):ot(!0),yt(),z();return}ht=!0,tt="",yt(),Et=setTimeout(()=>{let D=_t=new Worker(ft);function H(V){_t===D&&(D.terminate(),_t=null,ht=!1,tt=V.error||"",U=V.data||null,tt?Nt(tt):ot(!0),yt(),z())}D.onmessage=V=>H(V.data),D.onerror=V=>H({error:V.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),D.postMessage({kind:"show",p:c})},95)}function mt(){pt?.terminate(),pt=null,d("task").hidden=!0,yt()}function It(D,H){return new Promise(async(V,rt)=>{let dt=pt=new Worker(ft);yt(),dt.onmessage=({data:at})=>{if(pt===dt){if(at.status){u(at.status,at.progress);return}dt.terminate(),at.error?rt(Error(at.error)):V(at)}},dt.onerror=at=>{pt===dt&&(dt.terminate(),rt(Error(at.message||"Export failed. Try a coarser image spacing.")))};try{if(await f(),pt!==dt)return;if(D==="save"){B(),dt.postMessage({kind:D,p:c,photo:J,photos:A.map(Tt=>Tt.src),checks:e,waitingForPhoto:R});return}if(D==="bundle"){dt.postMessage({kind:D,p:H,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},H.files.map(Tt=>Tt.data));return}let at=null;if(!["test","frame","standmf","stand","fantest"].includes(D)&&!(D==="3mf"&&c.colour)){let Tt=bt(!1);for(;;){let Ct=Tt.next();if(Ct.done){at=Ct.value;break}if(u("Sampling image",Math.round(3+9*Ct.value)),await f(),pt!==dt)return}}!at&&et()&&["frame","3mf"].includes(D)&&(at={top:nt(!1),p:new Uint8Array}),dt.postMessage({p:c,img:at,kind:D,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},at?[at.p.buffer,...at.rgb?[at.rgb.buffer]:[]]:[])}catch(at){pt===dt&&rt(at)}})}async function kt(D){if(!pt){u(D==="save"?"Collecting settings":"Preparing export",2);try{let H=await It(D);mt(),p(H.name,H.file)}catch(H){mt(),Nt(H.message)}}}async function At(){if(!pt){if(R){Nt("Choose the original photo first.");return}if(ht||tt||U?.issues?.length||v.cutError){Nt("Check the layout before downloading everything.");return}u("Preparing export",2);try{let D=globalThis.LumaSettings.slicer==="stl",H=v.fan?["fan"]:[D?"stl":"3mf",...c.colour?["photo3mf"]:[]],V=[];for(let Tt of H){let Ct=await It(Tt);V.push({name:"Print files/"+Ct.name,data:await Ct.file.arrayBuffer()})}let rt=await It("save");V.push({name:"Design/Luma_"+rt.name,data:await rt.file.arrayBuffer()});let dt=sn[c.shape],at=await It("bundle",{files:V,photos:A.map(Tt=>Tt.src),title:dt,readme:globalThis.LumaSettings.everythingNotes(dt+" \xB7 Simple DIY",!0,A.length)});mt(),p(at.name,at.file)}catch(D){mt(),Nt(D.message)}}}function te(){if(!A.length)return"";let D=(c.photoEdits||[]).map((H,V)=>V===L?{zoom:c.zoom,rotation:c.rotation}:H);return LumaPhoto.softNote(A.map(H=>H.img),D,v.lightWidth,v.lightHeight,c.photoLayout,"box warn")}let Xt=()=>'<div id="lowRes">'+te()+"</div>",Vt=()=>globalThis.LumaSettings.everything();function Y(){let D=globalThis.LumaSettings.slicer==="stl",H=[["Picture",c.colour?"Separate colour file":"Included"],[v.tea?c.frame?"Frame":"No frame":v.globe?"Base and diffuser":"Housing, diffuser and rim",v.tea?"":(U?.parts?.length||"")+" parts"],["Stand",v.tea?"LED tea-light":(v.tube?Mn:bn)[c.stand]]];return et()&&H.push(["Top photo","White disc \xB7 included"]),globalThis.LumaSettings.fileList(H,D?"ZIP with one STL per part and the build guide":gi(c).large?"ZIP with one 3MF per part":"One ready 3MF project, one plate per part")}function Mt(){d("return").hidden=k===0,d("light").hidden=![0,1,4,6,7].includes(k),d("views").innerHTML=fa(!!v.tea,v.tube,!!v.fan).map(([V,rt])=>'<button data-mode="'+V+'"'+P(k===V)+">"+rt+"</button>").join(""),d("tabs").innerHTML=Gr.map(([V,rt])=>'<button data-tab="'+V+'" aria-pressed="'+(b===V)+'"'+P(b===V)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[Gr.findIndex(([dt])=>dt===V)][0])+"<span>"+rt+"</span></button>").join(""),d("eyebrow").textContent="0"+(c.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE","FOLDING FAN"][c.shape],d("family").textContent=sn[c.shape]+"  \xB7  "+(v.fan?Fr[v.fan.tip]:gn[c.style]),d("light").setAttribute("aria-pressed",String(T)),d("light").lastElementChild.textContent=T?"Lamp on":"Lamp off";let D=K(),H=[["Assembled lamp",v.globe?"One continuous shell rests in the bottom seat. Lift the globe straight up to access the light.":et()?"The photo disc rests in the top ring. Lift it out before moving the lamp.":v.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",v.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],c.fastener?["Five recessed M3 screws",v.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",v.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(v.route)+" \xB7 "+globalThis.Wind.details(v.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(v.route)+(c.kit?" \xB7 Check the plug and cable bend before fixing the disc.":v.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(v.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",v.globe?"Seat the diffuser over the light, then lower the globe onto its base.":et()?"Seat the diffuser and cylinder. Fit the top ring and place the disc relief up.":v.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",T?"Simulated backlight through the relief and "+(c.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",v.globe?"Print opening down. Check supports inside the crown and under the lower curve before slicing.":v.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":c.colour&&!c.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":c.vertical?c.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(v.tube?Mn:bn)[c.stand]+(v.tube?" base":" stand"),vn()+" Drag to rotate. Select Lamp to return."]][k];v.tea&&k!==7&&k!==8&&(H=[k===9?"LED tea-light "+(v.tube?"base":"stand"):c.frame?"Open-frame picture":"Frameless picture",(c.frame?"The open frame sits in its matching tea-light stand.":v.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+v.route.name+". "+Wn]),v.fan&&(H={0:["Folding fan",v.fan.n+" separate blades turn on one pin. No frame. Drag to rotate."],1:["The picture side","Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line."],6:["Fan parts","Blades, pin, snap-on cap, open-angle clip"+(v.fan.stand?" and stand":"")+", laid out beside each other."],7:["Picture relief",T?"Simulated light from behind the blades. Switch off to inspect the surface.":"Dark areas print thicker. Switch on the light to see the picture."]}[k]||["Folding fan",""]),d("viewTitle").textContent=H[0],d("caption").textContent=H[1],d("metric").textContent=v.fan?"R "+v.fan.R+" mm \xB7 "+v.fan.n+" blades":v.tea?ct()+" mm":k===9?"Fits "+D+" mm":(k>=7?ct():D)+" mm"}function K(){return v.globe?"\xD8 "+ge(Math.max(v.w,2*v.A))+" \xD7 "+ge(v.zt):v.fan?[v.fan.width,v.fan.height,v.fan.thick].map(ge).join(" \xD7 "):(v.round?"\xD8 ":"")+[2*v.A,...v.round?[]:[2*v.B],v.tube?v.zt+3.75:v.F].map(ge).join(" \xD7 ")}function ct(){return(v.round?"\xD8 ":"")+v.w+(v.circle?"":" \xD7 "+v.h)}let xt=(D,H,V)=>'<button data-key="'+D+'" data-val="'+H+'"'+P(c[D]===H)+">"+V+"</button>",gt=(D,H,V=rt=>rt)=>'<div class="segment">'+H.map(rt=>xt(D,rt,V(rt))).join("")+"</div>";function Ut(D,H,V="mm"){let[rt,dt,at]=Pt[D];return D==="band"&&v.tube&&(rt=5),"<label>"+H+'<div class="num"><input type="number" id="'+D+'" min="'+rt+'" max="'+dt+'" step="'+at+'" value="'+c[D]+'"><span>'+V+"</span></div></label>"}let ne=(...D)=>'<div class="two">'+D.join("")+"</div>",Zt=(D,H)=>'<label class="field"><span>'+H+'</span><input type="range" id="'+D+'" min="'+Pt[D][0]+'" max="'+Pt[D][1]+'" step="'+Pt[D][2]+'" value="'+c[D]+'"><output id="o'+D+'">'+c[D]+"</output></label>",$t=(D,H,V,rt=dt=>dt)=>'<label class="field">'+V+'<select id="'+D+'">'+H.map(dt=>'<option value="'+dt+'"'+g(c[D]===dt)+">"+rt(dt)+"</option>").join("")+"</select></label>",se=(D,H)=>'<div class="result"><span>'+D+"</span><b>"+H+"</b></div>",Ot=(D,H,V)=>'<div class="between"><h3>'+D+"</h3>"+(H?'<button class="link" id="'+V+'">'+H+"</button>":"")+"</div>",Rt=D=>'<p class="note">'+D+"</p>",Ye=(D,H,V=!1)=>'<button class="full '+(V?"primary":"secondary")+'" data-dl="'+D+'">'+H+" \u2193</button>",Re=(D,H)=>'<label class="checkline"><input type="checkbox" id="'+D+'" '+(c[D]?"checked":"")+">"+H+"</label>";function Hn(){let D=gi(c);return D.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':D.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function vn(){return c.stand===11?v.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+ge(v.circle?1.3*v.A:1.97*v.A)+" mm wide \xD7 "+ge(Math.max(v.F+10,(v.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":c.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][c.stand-8]+" Check balance at the chosen dimensions.":(v.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[c.stand]}function Ui(){let D=v.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return D.push(...v.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(H,V)=>"M"+(7+V*6)+" 9q"+(V<4?5:-5)+" 9 0 17h3q"+(V<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((H,V)=>"M"+(5+5*V)+" 27v-"+H+"h3v"+H+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),D.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),D.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+D.map((H,V)=>xt("stand",V,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+H+'"/></svg>'+(v.tube?Mn:bn)[V])).join("")+"</div>"}function as(){return globalThis.LumaSettings.colourControls(c,{heading:D=>Ot(D,"Reset","resetColour"),segments:(D,H)=>gt(D,H.map(([,V])=>V),V=>H.find(([,rt])=>rt===V)[0]),range:(D,H)=>D==="pitch"?$t(D,W.pitch,H,V=>V.toFixed(2)+" mm"):Zt(D,H),checkbox:Re,note:Rt,proof:'<div class="box"><b>Try all three on one strip</b>'+Ye("proof","Colour test strip \xB7 3MF")+"</div>"})}function Lr(){return Ot("Choose picture type","Reference settings","preset")+'<div class="segment">'+xt("colour",0,"Monochrome")+xt("colour",1,"Full colour")+"</div>"+(c.colour&&(v.tube||c.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(c.colour?as():Rt(v.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function ls(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+Zt("exposure","Intensity")+Zt("scatter","Scattering")+Rt("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function Zs(){return Ot("Picture setup","Print view \u2197","bed")+(v.tube?Rt("Upright on the bottom ring. Check brim and seam placement.")+(c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):c.colour&&!c.vertical?Rt("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):gt("vertical",[!0,!1],D=>D?"Vertical":"Flat")+(c.vertical?Re("brace","Include four removable braces")+Rt("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Dr(){return Ot("File size")+gt("compact",[!0,!1],D=>D?"Compact":"Original")+Rt(c.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(c.colour&&c.compact?Re("cluster","Group colour dots for smaller files")+Rt(c.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function sa(){return globalThis.LumaSettings.slicer==="stl"&&!c.colour?"":Ye("photo3mf",c.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function cs(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function ra(D){let H=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',D];return Ot("Lamp shape")+'<div class="cards">'+sn.map((V,rt)=>xt("shape",rt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+H[rt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+V+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][rt]+"</small>")).join("")+"</div><hr>"}function O(){let D=v.fan,H=globalThis.LumaSettings.slicer==="stl";return globalThis.LumaSettings.fileList([["Blades",D.n+" \xB7 numbered"],["Pin, cap and clip","One plate"],["Stand",D.stand?"Fan stand":"No stand"]],H?"ZIP with one STL per plate and the build notes":"One ready 3MF project, one plate per group")}function j(){return Ot("Light preview")+'<div class="segment" role="group" aria-label="Light preview">'+[["Daylight",0],["Warm white",1],["Off",2]].map(([D,H])=>'<button data-glow="'+H+'"'+P(H===2?!T:T&&c.glow===H)+">"+D+"</button>").join("")+"</div>"+Rt("The preview colour is an estimate. Your lamp or bulb decides the real colour.")}function it(){let D=v.fan,H=globalThis.LumaSettings.slicer;return b===0?Ot("Fan size")+ne(Ut("fanR","Fan radius"),Ut("fanBlades","Blades",""))+ne(Ut("fanAngle","Opening","\xB0"),"<div>"+Rt("10\u201315 blades \xB7 120\u2013160\xB0.")+"</div>")+Ot("Blade tip")+gt("fanTip",[0,1,2,3],V=>Fr[V])+'<div class="box">'+se("Open fan",ge(D.W)+" \xD7 "+ge(D.H)+" mm")+se("One blade",ge(D.bladeW)+" \xD7 "+ge(D.bladeL)+" mm")+se("Stack on the pin",ge(D.S)+" mm")+se("Frame","None \xB7 frameless")+"</div>"+Rt("The blades are the picture. They fold together on one pin and open again in the same order.")+Hn()+Ot("Stand","Edit stand \u2197","standSettings")+Rt(D.stand?"Two-arm fan stand":"No stand")+"<hr>"+Ot("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(J?"Add photos":"Add your own photo")+"</button>":b===2?Ot("Frame")+Rt("The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.")+"<hr>"+Ot("Colours")+'<div class="colors"><label><input id="col3" type="color" value="'+c.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+c.cols[0]+'">Pin, clip and stand</label></div>'+Rt("Use translucent white for the blades."):b===6?Ot("Stand")+gt("fanStand",[!0,!1],V=>V?"Fan stand":"No stand")+Rt(D.stand?"A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base "+ge(2*(D.ra+30))+" \xD7 "+ge(D.depth)+" mm. Check that it stands firmly.":"No stand: lean the open fan safely or hold it against the light."):b===4?j()+Ot("Lighting")+Rt("The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+Zt("dimmer","Preview brightness"):s?cs()+Ot("Fan assembly")+["Print the fit test first: two plain blades, the pin and the cap.","Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.","Press the cap onto the split end of the pin until it snaps.","Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.",...D.stand?["Lower the open fan into the stand: the two outer blades sit in the two arms."]:[]].map((V,rt)=>"<p><b>"+(rt+1)+".</b> "+V+"</p>").join("")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes \u2193</button>':cs()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Ot("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+O()+Hn()+Ye("fan",H==="stl"?"Fan STL kit + notes (ZIP)":"Fan kit 3MF",!0)+Ye("fantest",H==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF")+Vt()+Rt("Monochrome \xB7 blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.")+Rt("These parts have not been test printed for your printer. Print the fit test first.")+'<button id="fanNotes" class="link">Save the build notes \u2193</button>'}function st(D){return Ot("Picture",J||R?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(R?"Choose original photo":J?"Add photos":"Upload a photo")+"</button>"+C()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Rt("The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.")+Xt()+"<hr>"+Ot("Crop","Reset crop","resetCrop")+Zt("zoom","Zoom")+Zt("dx","Horizontal")+Zt("dy","Vertical")+gt("rotation",W.rotation,H=>H+"\xB0")+'<div class="two">'+["mirror","invert"].map((H,V)=>'<button data-key="'+H+'" data-val="'+!c[H]+'"'+P(c[H])+">"+["Mirror","Invert tones"][V]+"</button>").join("")+"</div>"+Ot("Image tones","Reset this photo","resetPhoto")+Zt("brightness","Brightness")+Zt("contrast","Contrast")+Zt("gamma","Gamma")+"<hr>"+Ot("Thickness")+ne(Ut("lo","Lightest"),Ut("hi","Darkest"))+Rt("Thinner blades keep the stack on the pin short. Dark pixels print thicker.")+'<button id="review" class="primary full">Review print files \u2192</button>'}function q(D=!1){F();let H=D?0:x.scrollTop,V=D?[]:[...x.querySelectorAll("details[open] summary")].map(Ct=>Ct.textContent);Mt();let rt=Ln(c,!1),dt=dn(c),at="",Tt='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';if(v.fan&&b!==1)at=(b===0&&!t?ra(Tt):"")+it();else if(v.fan)at=st(rt);else if(b===0){let Ct=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',Tt];at=(t?"":Ot("Lamp shape")+'<div class="cards">'+sn.map((qt,Me)=>xt("shape",Me,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Ct[Me]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+qt+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][Me]+"</small>")).join("")+"</div><hr>")+Ot("Lithophane size",v.round?"":c.lock?"Unlock ratio":"Lock ratio","lock")+(v.globe?Ut("diam","Globe diameter")+Wt():v.tube?ne(Ut("diam","Edge diameter"),Ut("tall","Height")):v.circle?'<div class="two">'+Ut("d","Diameter")+"<div>"+Rt("The image crops to a circle.")+"</div></div>":ne(Ut("w","Width"),Ut("h","Height")))+(c.shape===2&&!v.tea?Kt():"")+(v.cutError?'<div class="box warn">'+v.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+Rt("80\u2013350 mm per picture dimension."+(v.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(v.tea?se("Frame",c.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):se("Housing, no stand",K()+" mm"))+se("Picture edge",c.edge+" mm")+(v.tube?se("Wrap length",ge(v.lightWidth)+" mm"):"")+"</div>"+Hn()+(v.tea?"":nn())+Ot("Lighting","Change lighting \u2197","cutEdit")+Rt(globalThis.Wind.label(v.route))+Ot("Stand","Edit stand \u2197","standSettings")+Rt(v.tea?v.tube?"LED tea-light ring base":"LED tea-light stand":(v.tube?Mn:bn)[c.stand])+"<hr>"+Ot("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(J?"Add photos":"Add your own photo")+"</button>"+(v.tea?"":"<details><summary>Light and cable fit</summary>"+he()+"</details>")}else if(b===1)at=Ot("Picture",J||R?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(R?"Choose original photo":J?"Add photos":"Upload a photo")+"</button>"+C()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Xt()+Lr()+ls()+Rt((v.globe?"Keep faces near the equator. The photo narrows towards the crown. ":v.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(c.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+zt(rt)+"<hr>"+Ot("Crop","Reset crop","resetCrop")+Zt("zoom","Zoom")+Zt("dx","Horizontal")+Zt("dy","Vertical")+gt("rotation",W.rotation,Ct=>Ct+"\xB0")+'<div class="two">'+["mirror","invert"].map((Ct,qt)=>'<button data-key="'+Ct+'" data-val="'+!c[Ct]+'"'+P(c[Ct])+">"+["Mirror","Invert tones"][qt]+"</button>").join("")+"</div>"+Ot("Image tones","Reset this photo","resetPhoto")+(c.colour?Zt("blend","Colour dither")+Rt("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+Zt("brightness","Brightness")+Zt("contrast","Contrast")+Zt("gamma","Gamma")+"<hr>"+Ot("Thickness and border")+ne(Ut("lo","Lightest"),Ut("hi","Darkest"))+ne(Ut("edge","Edge thickness"),Ut("band","Flat border"))+Rt(v.tea&&c.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":v.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+Zs(),at+='<button id="review" class="primary full">Review print files \u2192</button>';else if(b===6)at=Ot("Stand",k===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(v.tea?'<div class="box"><b>'+(v.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(c.frame?"The stand seat follows the selected open frame.":v.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+Rt("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Ui()+Ce()+Rt(vn()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(b===2&&v.tea){let Ct=c.matchBase?0:c.standInk;at=Ot(c.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...c.frame?[0]:[],Ct,3])].map(qt=>'<label><input id="col'+qt+'" type="color" value="'+c.cols[qt]+'">'+(qt===3?"Picture":qt===0&&c.frame?Ct===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+Rt("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+Rt("Use translucent white for the picture.")}else if(b===2){let Ct=c.style===1?c.pin:c.style===2?c.tide:1,qt=["","","","wood","metal","marble"][c.style],Me=[c.cols[0],"linear-gradient(0deg,"+c.cols[0]+" 40%,"+c.cols[1]+" 40% 53%,"+c.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+c.cols[0]+" 42%,"+c.cols[1]+" 44% 64%,"+(c.tide>2?c.cols[2]:c.cols[0])+" 66% 80%,"+c.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],Ue=ue=>'<div class="grid">'+ue.map(Te=>xt("style",Te,'<i style="background:'+Me[Te]+'"></i>'+gn[Te])).join("")+"</div>";at=Ot("Colour patterns")+Ue([0,1,2])+Ot("Material finishes")+Ue([3,4,5])+"<hr>",Ct>1&&(at+=Ot("Frame colours")+gt(c.style===1?"pin":"tide",[2,3,4],ue=>ue+" colours")+Rt(Ct===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),qt&&(at+=Ot(gn[c.style]+" texture")+gt("grain",[0,1,2],ue=>Or[c.style-3][ue])+$t("texture",[.65,1,1.35],"Cut depth",ue=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(ue)])+Re("smoothBack","Smooth rear face \xB7 faster slicing")+(c.shape===2?Re("smoothCap","Smooth cap face \xB7 faster slicing"):"")+Rt(c.shape===2?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":c.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+Ot(gn[c.style]+" finish")+gt(qt,[0,1,2],ue=>Qs[c.style-3][ue][0])+Re("monoView","Use a single custom filament colour")+Rt("Custom colour turns off the simulated material and keeps the printed relief.")),qt||(at+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+Ht.map(([ue],Te)=>'<option value="'+Te+'">'+ue+"</option>").join("")+"</select></label>"),at+='<div class="colors">'+[0,1,2,3].filter(ue=>ue===3||(!qt||c.monoView)&&ue<Ct).map(ue=>'<label><input id="col'+ue+'" type="color" value="'+c.cols[ue]+'">'+["Body","Accent","Outer band",Ct===4?"Light + stripe":"Light parts"][ue]+"</label>").join("")+"</div>"+Rt("Use translucent white for the picture and diffuser.")+Re("matchBase","Match stand to frame")+(c.matchBase?"":$t("standInk",[1,2,3],"Stand filament",ue=>"Slot "+(ue+1)+" \xB7 "+c.cols[ue])+(c.standInk>=Ct&&c.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+c.standInk+'" value="'+c.cols[c.standInk]+'"></label>':"")+Rt("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+se("Distinct filaments",new Set(dt).size+" of 4")+se("Frame finish",gn[c.style])+"</div>"}else b===4?at=j()+he():b===3&&s?at=cs()+h():at=cs()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Ot("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+((v.tube||c.vertical)&&c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+Ot(c.colour?v.tube||c.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+Zs()+Dr()+Hn()+Y()+(globalThis.LumaSettings.slicer==="stl"?Ye("stl","Complete STL kit + guide",!0):Ye("3mf",gi(c).large?"Individual 3MFs \xB7 ZIP":v.tea?c.frame?"Frame + stand"+(c.colour?"":" + picture")+" 3MF":c.colour?"Stand 3MF":"Stand + picture 3MF":c.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0))+Vt()+Ot("Single parts and tests")+sa()+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':c.colour||v.tea?"":Ye("frame",gi(c).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+(v.tea?"":Ye("test",globalThis.LumaSettings.slicer==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF"))+(!v.tea&&c.style>=3?Rt(c.shape===2?"If slicing is slow, use Finish to smooth the cap or rear face.":c.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(Ea(c)?Rt("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Ta(c)?Rt("The Simple stand uses automatic "+(v.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+Ot("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF \u2193</button>')+Rt("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(gi(c).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(c.colour?Rt("Selected colour profile \xB7 "+tr[c.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(v.tube||c.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+Rt(v.tea&&c.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":v.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+zt(rt)+"<hr>"+he()+"<hr>"+Ot("Assembly notes")+(v.tea?"":Rt("Print the 3.6 mm back in opaque filament with solid infill. Align the overlapping edge and keep the cable in the exit."))+Rt(v.tea?(c.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Wn:c.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';R&&[0,1,3].includes(b)&&(at='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(b===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+at),b===6&&v.globe&&(at=Ot("Globe seat")+Wt()+at),b===2&&v.globe&&(at=Ot("Frameless globe")+Rt("The shell closes at the crown and lifts out of its base.")+at),b===2&&!v.fan&&!v.globe&&(at=Ot("Frame")+gt("frame",[!0,!1],Ct=>Ct?"Frame":"Frameless")+Rt(c.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+at),x.innerHTML=at+globalThis.LumaSettings.stepNav(Gr,b);for(let Ct of x.querySelectorAll("details"))V.includes(Ct.querySelector("summary")?.textContent)&&(Ct.open=!0);x.scrollTop=H,Ft(),b===1&&(Z(!0),St()),(U||ht||tt)&&yt()}function St(){let D=d("thumb");D&&LumaPhoto.bind(D,()=>({zoom:c.zoom,xOffset:c.dx,yOffset:c.dy}),H=>{c.photoEdits?.[L]&&(c.photoEdits[L].auto=!1),H.x!==void 0&&(c.dx=m(H.x,-1,1)),H.y!==void 0&&(c.dy=m(H.y,-1,1)),H.zoom!==void 0&&(c.zoom=m(H.zoom,.05,5)),B();for(let V of["zoom","dx","dy"])d(V)&&(d(V).value=c[V]),d("o"+V)&&(d("o"+V).textContent=c[V].toFixed(2));ot()})}function Ft(){let D=d("sourceNote");if(!D)return;let H=Ln(c);if(!J){D.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let V=c.rotation%180!==0?$.height:$.width,rt=c.rotation%180!==0?$.width:$.height,dt=Math.max(H.m/V,H.n/rt)*c.zoom;D.classList.toggle("short",dt>1.003),D.textContent="Photo after crop \xB7 "+Math.round(H.m/dt)+" \xD7 "+Math.round(H.n/dt)+" px. "+(dt>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function zt(D){let H=W.pitch,V=Tt=>Tt.toFixed(2)+" mm"+(Tt===.06?" \xB7 Finest":Tt===.08?" \xB7 Very fine":Tt===.1?" \xB7 Fine":c.colour&&Tt===.22?" \xB7 Reference":""),rt=D.m*D.n,dt=c.colour?Jn(c):null,at=dt?$r(c,dt)[0]*dt.u/dt.m:0;return Ot("Image resolution")+gt("nozzle",[.4,.2],Tt=>Tt.toFixed(1)+" mm nozzle")+$t("pitch",H,"Sample spacing",V)+'<div class="box hdBox"><div class="result"><span>'+(c.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+D.m+" \xD7 "+D.n+"</span></div>"+se("Image samples",(rt/1e6).toFixed(2)+" million")+(dt?se("Colour patch","\u2248 "+at.toFixed(2)+" mm"):"")+se("Effective spacing","\u2248 "+D.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(c.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(b===1?a():"")+Rt("0.06 mm is the finest image spacing. Layer height is separate."+(c.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(rt>35e5?" Large files can take several minutes to build and slice.":""))+(c.nozzle===.2?Re("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(c.nozzle!==.2||!c.x1?Rt("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Wt(){return Zt("globeBase","Base opening \xB7 % of globe")+Rt("Seat \xD8 "+ge(2*v.R)+" mm \xB7 base \xD8 "+ge(2*(v.tea?v.R+5:v.A))+" mm. The light sets the minimum opening. A wider base improves stability. Use removable supports under the sphere and inside the crown. Check access through the opening.")}function Kt(){return Ot("Cylinder top")+gt("lunaTop",[0,1],D=>D?"Photo disc":"Solid cap")+(c.lunaTop?(A.length>1?gt("lunaPhoto",A.map((D,H)=>H),D=>"Photo "+(D+1)):"")+Rt("The round top prints separately in white. "+(A.length>1?"The selected photo goes on top. The others wrap the side.":"Add a second photo for a different top.")):"")}function Jt(){return'<div class="segment">'+[0,1,2].map(D=>!v.globe&&c.frame===!1&&D<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][D]+"</button>":xt("kit",D,["USB strip","USB puck","LED tea light"][D])).join("")+"</div>"}function Yt(){return Ot("Lighting")+Jt()+'<div class="box warn"><b>'+(c.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Wn+"</p></div>"+Rt(c.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(v.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+Ot("LED tea lights")+gt("teaCount",[0,1,2,3,4],D=>D||"Auto")+Rt(v.cutError||v.tea.count+" LED tea light"+(v.tea.count===1?"":"s")+" \xB7 "+v.tea.max+(v.tea.max===1?" fits":" fit")+" by width."+(v.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(v.tube?Ut("teaD","LED diameter"):ne(Ut("teaD","LED diameter"),Ut("teaGap","Rear spacing")))+Rt("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(v.w,v.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+Zt("dimmer","Preview brightness")}function fe(){let D=new Map;return'<label class="field">Cut interval<select id="cut">'+W.cut.map(H=>'<option value="'+H+'"'+g(!c.manualCut&&c.cut===H)+">"+H+" mm</option>").join("")+'<option value="custom"'+g(c.manualCut)+">Custom</option></select></label>"+(c.manualCut?Ut("customCut","Distance between cut marks")+Rt("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+v.route.capacity+" mm."):"")+(v.cutError?'<div class="box warn">'+v.cutError+"</div>":"")}function ve(){return v.route.sparse||!c.kit&&!v.tube&&Math.max(v.w,v.h)>2.8*v.route.outer?Rt("The edges may look dim. Check illumination before printing the final picture."):""}function Ce(){return c.stand<8||c.stand===11?"":'<div class="box">'+(v.tube?Zt("baseWidth","Foot spread \xB7 %"):Zt("baseWidth","Width \xB7 %")+Zt("baseDepth","Foot depth \xB7 mm"))+(c.stand===8?"":Zt("baseRise","Stand height \xB7 mm")+Zt("stem","Stem thickness \xB7 mm")+Zt("lean","Lean \xB7 %")+(c.stand===9?Zt("branch","Branch spread \xB7 %"):""))+"</div>"}function nn(){return Ot("Back attachment")+Rt("M3 screws \xB7 required for LED-lit frames")+Rt("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function de(){if(v.tube)return"";let D=globalThis.Wind,H=v.route;return Ot("LED layout")+$t("routing",W.routing,"Route",V=>D.layouts[V])+Rt("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(c.routing===0||c.routing>=3?$t("axis",W.axis,"Direction",V=>["Auto","Vertical","Horizontal"][V])+Ut("spacing","Target row spacing"):"")+Ut("margin","Edge clearance")+(c.routing===4?Ot("Electrical connection")+gt("join",[0,1],V=>V?"Solderless":"Solder wires")+Rt("Unplug and check polarity. "+D.alt)+(c.join?ne(Ut("plugW","Connector width"),Ut("plugL","Connector length"))+Ut("plugH","Connector height"):"")+$t("wireHold",W.wireHold,"Wire retention",V=>D.wireNames[V])+Ut("wireD","One insulated wire \xD8"):"")+(c.routing===4||c.mounts?Ut("slack","Print clearance"):"")+(H.error?Rt(H.error):'<div class="box"><b>'+D.label(H)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-v.A,-v.B,2*v.A,2*v.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+D.diagram(H,v.tape)+'<path d="M0 '+-H.lead.at(-1)[1]+"V"+v.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+D.details(H)+"</div>")}function jt(){return Ot("Strip mounting")+$t("mounts",v.tube?[1,0]:[1,2,3,0],"Retention",D=>globalThis.Wind.mountNames[D])+(c.mounts?Zt("clipStep","Clip spacing \xB7 mm")+Zt("clipLift","Height above strip \xB7 mm")+Zt("grip","Edge grip \xB7 mm")+Rt("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):Rt("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function ze(){return!v.tube&&c.routing===4?"":Ot("Turn count")+gt("turnCount",[0,c.turnCount||3],D=>D?"Choose count":"Auto count")+(c.turnCount?Ut("turnCount","Selected turns",""):"")+Rt("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function he(){return v.tea?Yt():Ot("USB lighting","See inside \u2197","inside")+Jt()+Rt("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(c.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+Zt("dimmer","Preview brightness")+Ut("fit","Fit per side")+$t("gap",W.gap,"Light gap",D=>D+" mm"):'<div class="box"><b>'+Bi(v.tube)+"</b>"+globalThis.Wind.supplies(v.tube).map(([D,H,V])=>'<p><a class="link" href="'+D+'" target="_blank" rel="noopener noreferrer">'+H+" \u2197</a><br>"+V+"</p>").join("")+"</div>"+Zt("dimmer","Preview level \xB7 1\u201310")+Rt("The slider simulates the light. Use the inline dimmer on the actual strip.")+ve()+ne(Ut(v.tube?"tape":"flatW","Strip width"),Ut(v.tube?"ledH":"flatH","Mounted height"))+Ut("fit","Fit per side")+fe()+$t("gap",W.gap,"Minimum light gap",D=>D+" mm")+ne(Ut("length","Available strip"),Ut("bend","Min. bend radius"))+de()+ze()+jt()+Ye("test","Print a small fit test")+'<div class="box">'+se(v.route.joins?.length?"Total cut length":"One continuous piece",v.cutError?"Check fit":v.total+" mm")+se("Full intervals",Math.round(v.total/c.cut))+se("Mounts",v.route.clips.length)+se("Turns",v.route.turns)+se("Pitch",v.route.pitch+" mm")+se("Unused",ge(c.length-v.total)+" mm")+(v.tube?"":se("Actual clearance to diffuser",ge(v.dz-2.1-v.thick)+" mm"))+"</div>"+Rt(globalThis.Wind.caution+" "+globalThis.Wind.note)+Rt(v.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(c,v.route)))}function De(D,H){if(D==="turnCount"&&(H=Math.round(H)),(D==="w"||D==="h")&&c.lock){let rt=D==="w"?"h":"w",dt=c[rt]/c[D],at=m(H*dt,Pt[rt][0],Pt[rt][1]);c[rt]=Math.round(10*at)/10,H=Math.round(at/dt*10)/10}if(D==="kit"&&H<2&&!v.globe&&c.frame===!1)return;let V=c[D];if(c[D]=H,re.includes(D)&&(c.photoEdits?.[L]&&(c.photoEdits[L].auto=!1),B()),D==="frame"&&H===!1&&(c.kit=2),D==="nozzle"&&c.pitch!==.06&&(c.pitch=c.colour?H===.2?.1:.2:H===.2?.12:.2),D==="colour"&&(c.nozzle=.2,c.x1=!0,c.hi=H?2.5:3.2,c.lo=1,c.edge=c.hi,c.pitch=Math.min(c.pitch,H?.1:.12),c.vertical=ki(c)||!H,c.brace=!H,k!==7&&(k=0),T=!0),D==="style"&&(c.grain=0),D==="shape"&&(V===3&&(c.frame=!0),B(),E.active=L,H===4?Object.assign(c,{colour:0,lo:.6,hi:2.2}):V===4&&Object.assign(c,{lo:1,hi:3.2,edge:3.2,vertical:!0,brace:!0})),D==="shape"&&(H===2||H===3)&&c.mounts>1&&(c.mounts=1),D==="routing"&&(k=3),D==="shape"&&H<2&&c.band===5&&(c.band=2),D==="shape"&&c.colour&&(c.lo=1),(D==="wood"||D==="metal"||D==="marble")&&(c.monoView=!1),(D==="shape"||D==="stand"||D==="style")&&(k=k===9?9:0),(D==="shape"||D==="style")&&(T=!0),D==="dimmer"){c.dimmer=Math.round(H),T=!0,Mt(),ot();return}[...re,"pitch","nozzle","lock","x1","glow"].includes(D)||(e.fill(!1),i=-1),I(),q(),[...re,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock","glow"].includes(D)?ot():ut()}let hn=null,Ze=1,fi=null,be=null,Vn=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function pi(D){if(!fi)return;let{m:H,n:V,rgba:rt,doses:dt,round:at}=fi,Tt=+d("layer").value,Ct=Tt-3;for(let Te of["layer","layerNumber","layerLegend"])d(Te).hidden=!D;for(let[Te,An]of[["whole",!D],["layerMode",D]])d(Te).setAttribute("aria-pressed",String(An)),d(Te).classList.toggle("active",An);d("inspectTitle").textContent=(D?"Material map":"Backlit detail")+" \xB7 "+H+" \xD7 "+V,d("layerNumber").textContent="Layer "+Tt+" \xB7 top Z "+(Tt*.1).toFixed(2)+" mm",d("inspectNote").textContent=D?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let qt=Ke.getContext("2d");if(!D){qt.putImageData(new ImageData(rt,H,V),0,0);return}be||(be=qt.createImageData(H,V));let Me=be.data,Ue=[0,0,0,0];for(let Te=0;Te<V;Te++){let An=at?((Math.abs(Te+.5-V/2)+.5)*2/V)**2:0;for(let me=0;me<H;me++){let Oe=3*(Te*H+me),un=4*((V-Te-1)*H+me);if(!rt[un+3])continue;let ce=0;if(Ct>=0&&Ct<7&&(!at||((Math.abs(me+.5-H/2)+.5)*2/H)**2+An<=1)){let Cn=dt[Oe],Qt=Cn+dt[Oe+1];ce=Ct<Cn?1:Ct<Qt?2:Ct<Qt+dt[Oe+2]?3:0}Ue[ce]++;let He=Vn[ce];Me[un]=He[0],Me[un+1]=He[1],Me[un+2]=He[2],Me[un+3]=255}}let ue=Ue.reduce((Te,An)=>Te+An,0);d("inspectNote").textContent="Before slicing \xB7 "+Ue.map((Te,An)=>["White","Cyan","Magenta","Yellow"][An]+" "+(100*Te/ue).toFixed(1)+"%").join(" \xB7 ")+". "+(Tt<=2?"White foundation.":Tt<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),qt.putImageData(be,0,0)}d("layer").oninput=()=>pi(!0),d("whole").onclick=()=>pi(!1),d("layerMode").onclick=()=>pi(!0);let ke=d("detailArea"),Ke=d("detailCanvas"),$s=d("inspect");function Ni(D,H=!1){let V=ke,rt=Ke,dt=H?.5:(V.scrollLeft+V.clientWidth/2)/Math.max(V.clientWidth,rt.offsetWidth),at=H?.5:(V.scrollTop+V.clientHeight/2)/Math.max(V.clientHeight,rt.offsetHeight);Ze=D;let Tt=D||Math.min((V.clientWidth-16)/rt.width,(V.clientHeight-16)/rt.height,1);rt.style.width=rt.width*Tt+"px",rt.style.height=rt.height*Tt+"px",rt.style.imageRendering=D===2?"pixelated":"auto",V.scrollLeft=dt*rt.offsetWidth-V.clientWidth/2,V.scrollTop=at*rt.offsetHeight-V.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Ct,qt)=>{d(Ct).classList.toggle("active",D===qt),d(Ct).setAttribute("aria-pressed",String(D===qt))})}function cd(){if(!c.colour)return;let D=hn=new Worker(ft);Ke.style.display="none",d("detailStatus").hidden=!1,d("detailStatus").textContent="Building full-resolution preview\u2026",d("inspectTitle").textContent="Backlit detail",ke.setAttribute("aria-busy","true"),d("layer").value="3",d("whole").disabled=d("layerMode").disabled=!0;for(let V of["layer","layerNumber","layerLegend"])d(V).hidden=!0;$s.showModal(),Ze=1;function H(V){if(D!==hn)return;if(D.terminate(),hn=null,ke.setAttribute("aria-busy","false"),V.error){d("detailStatus").textContent=V.error;return}d("detailStatus").hidden=!0,Ke.style.display="block";let{m:rt,n:dt,rgba:at}=V;Ke.width=rt,Ke.height=dt,fi={...V,round:v.circle},d("whole").disabled=d("layerMode").disabled=!1,pi(!1),Ni(Ze,!0)}D.onmessage=V=>H(V.data),D.onerror=V=>H({error:V.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(hn===D)try{let V=bt(!1);for(;;){let rt=V.next();if(rt.done){let dt=rt.value;d("detailStatus").textContent="Simulating the backlight\u2026",D.postMessage({kind:"inspect",p:c,img:dt},[dt.p.buffer,dt.rgb.buffer]);break}if(d("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*rt.value)+"%",await f(),hn!==D)return}}catch(V){H({error:V.message})}},0))}$s.addEventListener("close",()=>{hn?.terminate(),hn=null,fi=be=null,Ke.width=Ke.height=1});let Ks=null;Ke.onpointerdown=D=>{D.pointerType!=="touch"&&(Ke.setPointerCapture(D.pointerId),Ks=[D.clientX+ke.scrollLeft,D.clientY+ke.scrollTop])},Ke.onpointermove=D=>{Ks&&(ke.scrollLeft=Ks[0]-D.clientX,ke.scrollTop=Ks[1]-D.clientY)},Ke.onlostpointercapture=()=>Ks=null;let Nc=!0;function Ie(D,H){k===0&&D!==0&&(Nc=T),D===7&&(T=H===!0),D===0&&k!==0&&(T=Nc),k=pa(D,!!v.tea,v.tube,!!v.fan),Mt(),ot(!0)}n.addEventListener("keydown",D=>{D.key==="Escape"&&!n.querySelector("dialog[open]")&&k!==0&&Ie(0)});function Ur(){for(let D of re)c[D]=$n[D]}function Fc(D){return new Promise((H,V)=>{let rt=new FileReader;rt.onload=()=>H(rt.result),rt.onerror=V,rt.readAsDataURL(D)})}function oa(D){return new Promise((H,V)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(D)){V(Error("Please use PNG, JPG or WebP."));return}let rt=new Image;rt.onload=()=>H(rt),rt.onerror=()=>V(Error("Could not decode the picture.")),rt.src=D})}async function aa(D,H,V){if(D)try{if(H){let rt=Array.isArray(D)?D:[D],dt=R?[]:A,at=dt.length;LumaPhoto.checkCount(at+rt.length),B();let Tt=[];for(let Ue of rt){let ue=await Fc(Ue),Te=await oa(ue);Tt.push({src:ue,img:Te})}let Ct=R,qt=Ct&&c.photoEdits?.length?c.photoEdits.map(LumaPhoto.fromDIY):E.edits.slice(0,dt.length);A.splice(0,A.length,...dt,...Tt),E.photos=A,L=at,E.active=L,$=A[L].img,J=A[L].src;let Me=()=>LumaPhoto.fromDIY({auto:!0});E.edits=Ct&&qt.length===A.length?qt:[...qt.slice(0,at),...Tt.map(Me)],c.photoEdits=E.edits.map(LumaPhoto.toDIY),c.photoLayout=E.layout,y(),e.fill(!1),i=-1,R=!1,b=1,k=0,T=!0,q(!0),ot(!0)}else{let rt=JSON.parse(await D.text());if(rt.luma!==1||!rt.settings)throw Error("Choose a Luma design JSON file.");let dt=S();for(let[Ct,qt]of Object.entries(rt.settings))Object.hasOwn(Pt,Ct)&&Number.isFinite(qt)&&(dt[Ct]=m(Ct==="dimmer"||Ct==="turnCount"?Math.round(qt):qt,Pt[Ct][0],Pt[Ct][1])),Object.hasOwn(W,Ct)&&W[Ct].includes(qt)&&(dt[Ct]=qt),Ct==="pitch"&&typeof qt=="number"&&qt<.06&&(dt[Ct]=.06),typeof $n[Ct]=="boolean"&&typeof qt=="boolean"&&(dt[Ct]=qt),Ct==="cols"&&Array.isArray(qt)&&qt.length===4&&qt.every(Me=>typeof Me=="string"&&/^#[a-f0-9]{6}$/i.test(Me))&&(dt.cols=qt);if(Object.hasOwn(rt.settings,"routing")||(dt.routing=1),ki(dt)&&dt.mounts>1&&(dt.mounts=1),Object.hasOwn(rt.settings,"frame")||(dt.frame=dt.kit!==2),Object.hasOwn(rt.settings,"fastener")||(dt.fastener=1),rt.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let at=rt.purpose==="quote";if(V&&!at)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");dt.photoEdits=LumaPhoto.readEdits(rt.settings.photoEdits);let Tt=at?V?await Fc(V):"":rt.photo||"";if(LumaPhoto.clearSession(),A=E.photos,L=0,!at&&Array.isArray(rt.photos)&&rt.photos.length){LumaPhoto.checkCount(rt.photos.length);for(let Ct of rt.photos)A.push({src:Ct,img:await oa(Ct)});$=A[0].img}else Tt&&($=await oa(Tt),A.push({src:Tt,img:$}));E.photos=A,E.layout=dt.photoLayout??0,E.layoutAuto=!1,E.edits=A.length?dt.photoEdits.length===A.length?dt.photoEdits.map(LumaPhoto.fromDIY):A.map(()=>LumaPhoto.fromDIY({auto:!0})):[],A.length&&dt.photoEdits.length!==A.length&&(dt.photoEdits=A.map(()=>Object.fromEntries(re.map(Ct=>[Ct,dt[Ct]])))),R=at&&!Tt,e=Array.from({length:10},(Ct,qt)=>!at&&rt.version>=13&&rt.checks?.[qt]===!0),i=-1,J=A[0]?.src||Tt,c=dt,c.photoEdits=E.edits.map(LumaPhoto.toDIY),c.photoLayout=E.layout,y(),b=at?1:0,k=0,T=!0,I(),q(!0),ut()}}catch(rt){Nt(rt.message)}}d("photo").onchange=D=>{aa(Array.from(D.target.files),!0),D.target.value=""},d("project").onchange=D=>{let H=Array.from(D.target.files);D.target.value="";let V=H.filter(rt=>/\.json$/i.test(rt.name)||rt.type==="application/json");if(V.length!==1||H.length>2){Nt("Select one design JSON and optionally its original photo.");return}aa(V[0],!1,H.find(rt=>rt!==V[0]))};let kc=0;x.addEventListener("input",D=>{let H=D.target,V=H.id;if(H.type==="range")c[V]=+H.value,V==="zoom"&&d("lowRes")&&(d("lowRes").innerHTML=te()),re.includes(V)&&(c.photoEdits?.[L]&&(c.photoEdits[L].auto=!1),B()),d("o"+V).textContent=H.value,V==="zoom"&&Ft(),V==="dimmer"&&(T=!0,[0,1,7].includes(k)?Mt():Ie(1));else if(H.type==="color")c.cols[+V[3]]=H.value;else return;cancelAnimationFrame(kc),kc=requestAnimationFrame(()=>ot())}),x.addEventListener("change",D=>{let H=D.target,V=H.id;if(H.type==="range"&&["globeBase","grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(V)){let rt=H.closest("details")?.open;De(V,+H.value),rt&&d(V)?.closest("details")&&(d(V).closest("details").open=!0);return}if(H.dataset.check!==void 0){e[+H.dataset.check]=H.checked,q();return}if(H.type==="checkbox"){De(V,H.checked);return}if(H.type==="number"){let[rt,dt]=Pt[V],at=H.valueAsNumber;if(!Number.isFinite(at)){H.value=c[V];return}if(V==="customCut"&&(at<rt||at>dt)){H.value=c[V],Nt("Enter a cut interval from 0.01 to 350 mm.");return}let Tt=m(ge(at),rt,dt);V==="customCut"&&at!==Tt?Nt("Cut interval rounded to "+Tt+" mm."):Tt!==at&&Nt("Allowed range is "+rt+"\u2013"+dt+" mm."),De(V,Tt)}else if(H.type==="select-one"){if(V==="cut"){c.manualCut=H.value==="custom",De("cut",c.manualCut?c.customCut:+H.value),c.manualCut&&(d("customCut").focus(),d("customCut").select());return}V==="palette"?+H.value>=0&&(c.cols=Ht[+H.value].slice(1),q(),ot()):De(V,+H.value)}else H.type==="color"&&q()}),n.addEventListener("click",D=>{let H=D.target.closest("button");if(!H||H.disabled)return;let V=H.dataset;if(V.glow!==void 0){let rt=+V.glow;rt===2?T=!1:(c.glow=rt,T=!0),[0,1,7].includes(k)||Ie(k===6?6:0),q(),Mt(),ot();return}if(V.photoLayout!==void 0){c.photoLayout=+V.photoLayout,E.layout=c.photoLayout,E.layoutAuto=!1,q(),ot();return}if(V.photoAction){N(V.photoAction);return}if(V.photoIndex!==void 0){B(),L=+V.photoIndex,E.active=L,$=A[L].img,J=A[L].src,y(),q(),ot();return}if(!(V.key==="colour"&&+V.val===c.colour)){if(V.key)return De(V.key,V.val==="true"?!0:V.val==="false"?!1:+V.val);if(V.tab!==void 0){b=+V.tab,b===6?Ie(9):b===4?Ie(4):b===3&&s?Ie(i<0?6:dr(c)[i][1]):(b===2||b===1&&k!==7)&&Ie(0),q(!0);return}if(V.step!==void 0){i=i===+V.step?-1:+V.step,Ie(i<0?6:dr(c)[i][1]),q();return}if(["getParts","getManual"].includes(H.id))return _(H.id);if(V.mode!==void 0){Ie(+V.mode===k?0:+V.mode),d("isolate")&&(d("isolate").textContent=k===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(V.slicer){globalThis.LumaSettings.setSlicer(V.slicer),q(!0);return}if(V.dl)return kt(V.dl);if(V.everything!==void 0)return At();switch(H.id){case"printDownloads":s=!1,q(!0);break;case"printAssembly":s=!0,q(!0);break;case"resetColour":Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),q(),ot();break;case"explode":Ie(6);break;case"recommend":De("pitch",Sa(c).optimum);break;case"isolate":Ie(k===9?0:9),q();break;case"cutEdit":b=4,Ie(4),q(!0);break;case"standSettings":b=6,Ie(9),q(!0);break;case"standFinish":b=2,Ie(9),q(!0);break;case"reset":{let dt=c.shape;R=!1,e.fill(!1),i=-1,c=S(),c.shape=dt,dt===4&&Object.assign(c,{lo:.6,hi:2.2});for(let at of E.edits)Object.assign(at,LumaPhoto.fromDIY({auto:!0}));E.layoutAuto=!0,k=0,T=!0,b=0,I(),F(),q(!0),ut(),Nt(A.length?"Settings reset. Your photos are kept.":"Settings reset.");break}case"resetPhoto":Ur(),E.edits[L]&&Object.assign(E.edits[L],LumaPhoto.fromDIY({auto:!0})),F(),q(),ot(),Nt(A.length>1?"Photo "+(L+1)+" reset. Your other photos are unchanged.":"Photo edits reset.");break;case"fitWholePhoto":case"fillShapePhoto":let rt=LumaPhoto.slots(A.length||1,c.photoLayout)[L]||LumaPhoto.slots(1)[0];c.photoEdits?.[L]&&(c.photoEdits[L].auto=!1),c.zoom=H.id==="fillShapePhoto"?1:LumaPhoto.fit($,v.lightWidth*rt.w,v.lightHeight*rt.h,c.rotation),c.dx=c.dy=0,B(),q(),ot();break;case"inspectBtn":cd();break;case"closeImage":$s.close();break;case"fitImage":Ni(0);break;case"actualSize":Ni(1);break;case"twiceSize":Ni(2);break;case"load":d("project").click();break;case"save":kt("save");break;case"sample":LumaPhoto.clearSession(),A=E.photos,L=0,c.photoEdits=[],R=!1,J&&(J=""),Ur(),q(),ot();break;case"resetCrop":c.photoEdits?.[L]&&(c.photoEdits[L].auto=!1);for(let dt of["zoom","rotation","dx","dy","mirror"])c[dt]=$n[dt];B(),q(),ot();break;case"edit":b=1,q(!0),Ie(0);break;case"review":case"printFiles":case"check":b=3,s=!1,q(!0),d("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":d("photo").click();break;case"lock":De("lock",!c.lock);break;case"inside":Ie(3);break;case"strips":Ie(4);break;case"seeRelief":Ie(7);break;case"bed":Ie(8);break;case"return":Ie(0);break;case"litPhoto":Ie(7,!0);break;case"preset":c.shape||(c.w=108,c.h=144),c.band=v.tube?5:2,Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),c.ink=1,c.blend=.78,c.nozzle=.2,c.x1=!0,c.lo=1,c.hi=c.edge=c.colour?2.5:3.2,c.pitch=c.colour?.22:.12,c.vertical=c.brace=!c.colour,I(),q(),ut();break;case"light":T=!T,Mt(),ot();break;case"guide":case"showGuide":b=3,s=!0,i=-1,Ie(6),q(!0);break;case"close":d("manual").close();break;case"notes":case"notes2":_("notes2");break;case"fanNotes":{let dt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null,at=Yc(c);Dt("Fan_Build_Notes.txt",new Blob([dt?dt.doc(at):at],{type:"text/plain;charset=utf-8"}));break}case"cancel":mt(),Nt("Cancelled");break}}});for(let D of n.querySelectorAll("header .action"))D.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return I(),q(),ut(),{load:aa,syncPhotos:()=>{M(),I(),q(!0),ot(!0)},photos:()=>A.map(D=>D.src),saved:()=>JSON.stringify({luma:1,version:14,settings:c,photos:A.map(D=>D.src),photo:J,checks:e}),action:D=>d(D).click(),family:D=>De("shape",D),state:Gt,photo:()=>{if(!J)return"";if(A.length<2)return J;let D=document.createElement("canvas");D.width=1200,D.height=Math.round(1200*v.lightHeight/v.lightWidth);let H=D.getContext("2d");return H.fillStyle="white",H.fillRect(0,0,D.width,D.height),LumaPhoto.compose(H,A.map(V=>V.img),c.photoEdits,D.width,D.height,c.photoLayout),D.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:ld,orderUI:da,designFile:nr,colourSample:wh}:ld(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
