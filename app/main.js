(()=>{var fd=Object.create;var zc=Object.defineProperty;var pd=Object.getOwnPropertyDescriptor;var md=Object.getOwnPropertyNames;var gd=Object.getPrototypeOf,_d=Object.prototype.hasOwnProperty;var yd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var xd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of md(t))!_d.call(n,s)&&s!==e&&zc(n,s,{get:()=>t[s],enumerable:!(i=pd(t,s))||i.enumerable});return n};var vd=(n,t,e)=>(e=n!=null?fd(gd(n)):{},xd(t||!n||!n.__esModule?zc(e,"default",{value:n,enumerable:!0}):e,n));var yh=yd(($y,ga)=>{"use strict";var $e=Math.PI*2,Xn=(n,t,e)=>Math.max(t,Math.min(n,e)),Xe=(n,t,e)=>n+(t-n)*e,_a=n=>n-Math.floor(n),sh=(n,t)=>(n%t+t)%t,th=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],rh=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],zd=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]],oh=n=>n>=15&&n<=25,bi=32,Bd=30,Hd=31,Vd=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],Ke=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,fn=n=>Ke(n)||n.i===2||n.i===5,Yr=n=>Ke({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Gd(n){let[,,,t,e,i,s,r,o,a]=rh[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(oh(n)?zd[n-15]:th[n]||th[3]).slice(),low:1,high:2.8,photoLayout:0,picture:Vd[n],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:!1,glow:0,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:fn({i:n})?6:8,tapeH:fn({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===bi?60:80,brightness:100,origin:n,frame:n===bi?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:Xd[0][1].slice()}}var sr=n=>Math.round(n*100)/100;function vi(n){return Ke(n)&&n.frame===2}function Wd(n){vi(n)&&(n.w=sr(n.recessW-2*n.gap),n.h=sr(n.recessH-2*n.gap))}var Xd=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function qr(n){let t=n.teaD+7.8,e=vi(n)?n.sightW:n.w-2*n.lip,i=vi(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(s,n.teaCount||r)),a=n.teaCount>s,l=i>105,h=e/o>100,u=(vi(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,p=l||h||u,d=[];a&&d.push("Reduced to "+o+" to fit this width."),h&&(d.push("The edges may look dark."),s>=r&&d.push("Try "+r+" LED tea lights.")),l&&d.push("The top may look dark even with more lights along the base."),u&&!h&&!l&&d.push("The image may look dark at this distance."),p?d.push(vi(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):d.push("Allow for a soft glow. Test brightness with your actual LED and print.");let m=d.join(" "),f=o>1?(e-12-t)/(o-1):100,b=Math.max(t,Math.min(100,e/o,f));return{pitch:t,spacing:b,maxCount:s,suggested:r,count:o,tall:l,wide:h,deep:u,clipped:a,dim:p,tip:m}}function Yd(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,o=-r-n.setback-i,a=r+13,l=o-i-12,h=[a,r,-r,o+i,o,o-i,l],u=qr(n),p=u.count,d=u.spacing*(p-1)/2,m=Array.from({length:p},(w,P)=>(2*P+1-p)*u.spacing/2),f=Math.max(d+i+6+(n.spread-38)*.24,t.W*n.spread/200),b=[10,20,20,i+3+d,i+3+d,i+3+d,10],_=(w,P)=>{let T=(w+P)/6,E=n.teaStyle===1?Xe(n.plan[w],n.plan[w+1],P):jr({i:14,r:n.plan},T),D=b;return Xe(Xe(D[w],D[w+1],P),f,E)},g=[],R=[12,10,12,16,16,12],S=0;for(let w=0;w<6;w++)for(let P=0;P<=R[w];P++){if(P===0&&w)continue;let T=P/R[w],E=Xe(h[w],h[w+1],T),D=_(w,T);g.push({x:D,d:E,stage:w+T}),S=Math.max(S,2*D)}for(let w of[1,-1]){let P=w*s,T=g.findIndex(y=>y.d<P);if(Math.abs(g[T-1].d-P)<1e-5||Math.abs(g[T].d-P)<1e-5)continue;let{x:E,stage:D}=g[T-1],O=(P-g[T-1].d)/(g[T].d-g[T-1].d);g.splice(T,0,{x:Xe(E,g[T].x,O),stage:Xe(D,g[T].stage,O),d:P})}return{r:e,A:i,slot:s,lip:r,center:o,front:a,back:l,z:h,max:f,rows:g,maxWidth:S,depth:a-l,half:_,guide:u,count:p,extra:d,limits:b,centres:m}}function Wr(n){let t=vi(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:r+n.high+2.35+4*Math.max(...n.mould),l=o+a,h=!!n.stand,u=n.i===bi?n.w*.5*Math.tan(n.arc*Math.PI/360):n.i===9&&n.power>=2?r:0,p=l-(e?0:u),d=n.arc*Math.PI/360,m=u&&!e?Math.min(8,n.bezel**2*Math.sin(d)/(4*n.w*Math.cos(d)**3)):0,f=(a-(e?0:u)-o-m)/2,b=h&&n.stand===7,_=b?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,g=p+(n.i===bi?.5/Math.cos(d):e&&n.stand!==3?.5:.8)+m,R=e&&n.stand!==3?9:5,S=b?Math.max(g+(e?26:10),s*([11,27,30].includes(n.i)?.34:.28)):g+n.reach,w=h?n.lift:0,P={W:i,H:s,curve:r,depth:o,front:a,seat:l,width:_,reach:S,slot:g,foot:w,stand:h,lip:R,bare:e,bow:u,mid:f};if(h&&n.stand===3){let T=Yd(n,P);Object.assign(P,{tea:T,reach:T.depth,width:T.maxWidth,foot:n.teaBase})}return P}function rr(n,t=n.power){return t===0?3.6+Math.max(8,n.tapeH)+6+1.5:t===1?3.6+8+6+1.5:5}function ma(n){if(!Ke(n))return"";if(vi(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function ya(n){if(n.power===4){let i=qr(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:sr(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=Xr(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var eh=new WeakMap;function xa(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!Ke(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[h,u]of[[l,0],[l,1],[0,l],[1,l]]){let p=or(n,h,u);o=Math.min(o,Math.hypot(p[0],(p[1]-.5)*n.h-r))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=o,i=r)}return[e,i]}function qd(n){if(Ke(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin($e*s);t.push([r,-n.h/2+o]),e.unshift([r,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function Xr(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(h=>n[h])].join("/"),e=eh.get(n);if(e&&e.key===t)return e.value;let[i,s]=fn(n)?xa(n):[0,0],r=fn(n)?null:Math.max(n.bend,Xn(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=fn(n)?qd(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(Ke(n)?Wr(n).depth:rr(n))-3.6,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return eh.set(n,{key:t,value:l}),l}var jd="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function ah(n){let t=ya(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,s),h=jr(n,l);if(h<o&&(o=h,r=l),l===s)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function va(n){if(!Yr(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===bi&&(n.frame||n.power!==3))return lh;if(n.i===27&&n.stand===3)return Zd;if(ma(n))return ma(n);if(Ke(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(qr(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=Wr(n);return n.teaH-4<(e.H-(vi(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(Ke(n)){if(!n.frame)return ch;let e=Wr(n).depth;if(e+1e-6<rr(n))return"This light needs "+sr(rr(n))+" mm behind the insert. Only "+sr(e)+" mm is available."}if(fn(n)&&n.power===1&&xa(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return jd;let t=ya(n);if(n.power===0&&Xr(n).error)return Xr(n).error;if(!fn(n)){let e=ah(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var Zd="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",lh="Book uses daylight and a frameless fold. Add a matching folded stand if desired.",ch="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function hh(n,t){let e={...n,power:t};return Ke(n)&&t<2&&(e.fastener=1),Ke(n)&&t===4?(e.stand=3,e):(Ke(n)&&e.stand===3&&(e.stand=7),Ke(n)&&t!==3&&n.frame===1&&(t<2&&[26,28].includes(n.i)&&n.bezel===16&&(e.bezel=22),e.depth=Math.max(n.depth,Math.ceil(rr(n,t)))),e)}function $d(n,t){if(!Yr(n.i).includes(t))return"Unavailable for this shape.";if(n.i===bi&&t!==3)return lh;if(t===3||t===2)return"";if(Ke(n)&&!n.frame&&t<2)return ch;let e=hh(n,t),i=va(e);return t===0&&fn(e)&&i&&i===Xr(e).error?"":i}function uh(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return Xn((i-(e?3:10))/s,0,1)}function dh(n,t,e){return Xe(4,Xe(n.high,n.low,e),uh(n,t))}function Kd(n){let t=$e/5,e=sh(n-Math.PI/2,t),i=e<=t/2?e:t-e,s=.55*Math.cos(t/2),r=.55*Math.sin(t/2);return r/(Math.cos(i)*r-Math.sin(i)*(s-1))}function Jd(n,t,e){let i=2*t-1,s=2*e-1,r=Math.max(Math.abs(i),Math.abs(s));if(r<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=u=>1.5*u-.5*u*u*u,l=Math.abs(i)>=Math.abs(s)?(i>0?-.1:1.1)*Math.PI+o*a(s/i):s>0?.5*Math.PI-2*o*a(i/s):1.5*Math.PI-o*a(i/s),h=r*Kd(l);return[h*Math.cos(l)/.9510565*n.w/2,(h*Math.sin(l)+.809017)/1.809017,0]}function fh(n){if(n.i!==Hd)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function or(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s),o=0,a=1,l=0;if(n.i===5&&(a=1-Math.min(.59,n.w/(2*n.h))*(1-Math.sqrt(Math.max(0,1-i*i)))),n.i===2){let u=n.w/(2*Math.sin(.725));return[(t-.5)*n.w,e+.061*Math.sin($e*t),Math.sqrt(u*u-(i*n.w*.5)**2)-u*Math.cos(.725)]}if(n.i===14)return[(t-.5)*n.w*jr(n,e),e,0];if(n.i===Bd)return Jd(n,t,e);if(n.i===9){let u=n.arc*Math.PI/360,p=n.w/(2*Math.sin(u));l=Math.sqrt(p*p-(i*n.w*.5)**2)-p*Math.cos(u)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*r**1.25,a=.66+.34*Math.sqrt(1-(2*r-1)**2);else if(n.i===12)o=Math.max(0,r-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-r*r),a=1-o;else if(n.i===26){let u=r*.9396926;o=((u<=.3288924?Math.sqrt(.1225-u*u):u/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-u*u)-.119707)/.880293}else if(n.i===27)o=.5*r,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-r*r),a=.5+.5*(1-r)**1.25;else if(n.i===29){let u=r>=.1?.36*Math.sqrt(Math.max(0,1-((r-.55)/.45)**2)):-1;a=Math.max(r<.52?.55+.45*Math.sqrt(1-(r/.52)**2):0,u<0?0:.36+u),o=r>.55?.36-u:0}else n.i===bi&&(l=s*n.w*.5*Math.tan(n.arc*Math.PI/360));let h=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,Xe(o-h,a+h,e),l]}function jr(n,t){let e=Xn(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return Xe(r,o,s);let a=(u,p)=>u*p>0?2*u*p/(u+p):0,l=i===0?o-r:a(r-n.r[i-1],o-r),h=i===5?o-r:a(o-r,n.r[i+2]-o);return r+s*(l+s*(3*(o-r)-2*l-h+s*(l+h-2*(o-r))))}function Qd(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,Xn(n.w*.166,21,35))+2*n.tapeH+12)}function Oi(n,t,e){let i=n.sides,s=t-n.twist/360*$e*(e-.5),r=n.w/2*jr(n,e);if(i>=3){let o=sh(s+Math.PI/i,$e/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=Xe(1,a,.72)),r*=a}if(n.ribs){let o=n.ribs*(s+(n.i===19?.3*Math.sin($e*e):0));r*=n.i===18?1-.2*Math.abs(_a(o/$e)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return(n.power<2||n.power===2)&&(r=Xe(Qd(n)/2+4,r,uh(n,e)),n.power<2&&(r+=2*Xn((2.3-e*n.h)/.6,0,1))),r}function tf(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=Oi(n,$e*s/96,0);for(let o=1;o<=90;o++){let a=Oi(n,$e*s/96,o/90);t=Math.max(t,Math.abs(a-r)*90/n.h),e=Math.max(e,2*a,2*r),i=Math.min(i,a,r),r=a}}return{slope:Math.round(Math.atan(t)*360/$e),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function nh(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=fn(n)?e:_a(.5+(_h(n,e,i)-.5)*(s?1:n.repeats)),o=Xn(r,0,1)*(t.w-1),a=(1-Xn(i,0,1))*(t.h-1),l=Math.floor(o),h=Math.floor(a),u=(l+h*t.w)*4,p=s||t.edited?1:n.contrast,d=t.rgba,m=R=>d[R]*.2126+d[R+1]*.7152+d[R+2]*.0722,f=l===t.w-1?0:4,b=h===t.h-1?0:4*t.w,_=Xe(Xe(m(u),m(u+f),o-l),Xe(m(u+b),m(u+b+f),o-l),a-h),g=Xn((_/255-.5)*p+.5,0,1);return Xe(.52,g,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function ph(n){let t=fn(n)?n.w:mh(n),i=Math.max(.06,n.pitch??.2);if(fn(n)){let a=4*Math.ceil(n.w/i/4),l=Math.ceil(n.h/i);return{cols:a,rows:l,triangles:4*(a*l+a+l)}}let s=n.sides||6,r=Math.ceil(Math.max(64,t/i)/s)*s,o=Math.ceil(n.h/i);return{cols:r,rows:o,triangles:4*r*(o+1)}}function ef(n,t,e=!1){if(!Yr(n.i).includes(n.power)||![14,27].includes(n.holder)||va(n))throw Error("Review the lighting fit.");let{cols:i,rows:s,triangles:r}=ph(n);if(r>24e6)throw Error("Large print. Increase image spacing or reduce the size. No detail was silently removed.");let o=e?new Float32Array(6*(i+1)*(s+1)):null,a=e?new Uint32Array(3*r):null,l=0,h=0,u=()=>e?{v:o.subarray(0,l*3),t:a}:p,p=new ArrayBuffer(e?84:84+50*r),d=new DataView(p);d.setUint32(80,r,!0);let m=84;function f(w){d.setFloat32(m,w,!0),m+=4}function b(w,P,T){let E=P[0]-w[0],D=P[1]-w[1],O=P[2]-w[2],y=T[0]-w[0],M=T[1]-w[1],F=T[2]-w[2],H=D*F-O*M,A=O*y-E*F,c=E*M-D*y,v=Math.hypot(H,A,c);if(!(v>1e-10))throw Error("Degenerate face. Change the outline.");if(e){for(let L of[w,P,T])L.id===void 0&&(L.id=l++,o.set(L,3*L.id)),a[h++]=L.id;return}f(H/v),f(A/v),f(c/v);for(let L of[w,P,T])f(L[0]),f(L[1]),f(L[2]);m+=2}if(fn(n)){let w=(T,E,D,O)=>{b(T,E,D),b(T,D,O)},P;for(let T=0;T<=s;T++){let E=[];for(let D=0;D<=i;D++){let O=D/i,[y,M,F]=or(n,O,T/s),H=M*n.h,A=Xe(n.high,n.low,nh(n,t,Xn(y/n.w+.5,0,1),M)),c=[y,H,F],v=[y,H,F+A];if(E.push([c,v]),D){let[L,C]=E[D-1];if(T===0&&w(L,c,v,C),T===s&&w(L,C,v,c),T){let[U,x]=P[D-1],[W,j]=P[D];w(x,j,v,C),w(U,L,c,W)}}if(T&&(!D||D===i)){let[L,C]=P[D];D?w(L,c,v,C):w(L,C,v,c)}}P=E}if(e?h!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return u()}function _(w){let P=[],T=[],E=w/s,D=E*n.h;for(let O=0;O<i;O++){let y=O/i,M=$e*(y-.5),F=Oi(n,M,E),H=Math.sin(M),A=-Math.cos(M),c=F-dh(n,E,nh(n,t,y,E))-(n.power<2?2*Xn((2.3-D)/.6,0,1):0);if(!(c>1))throw Error("Increase the neck diameter.");P.push([H*F,A*F,D]),T.push([H*c,A*c,D])}return[P,T]}function g(w,P){for(let T=0;T<i;T++){let E=(T+1)%i;b(w[T],w[E],P[E]),b(w[T],P[E],P[T])}}let[R,S]=_(0);g(S,R);for(let w=1;w<=s;w++){let[P,T]=_(w);g(R,P),g(T,S),R=P,S=T}if(g(R,S),e?h!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return u()}typeof ga<"u"&&(ga.exports={photoWindow:fh,bedside:oh,isArt:Ke,gallery:rh,lightCircle:xa,teaSizing:qr,artSize:Wr,frameIssue:ma,withLight:hh,choiceIssue:$d,minTray:rr,syncInsert:Wd,throat:ah,start:Gd,analyse:tf,testSTL:ef,dimensions:ph,hardware:ya,fitIssue:va,allowed:Yr,tilePoint:or,radius:Oi,wall:dh});function mh(n){if(fn(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*$e,r=Oi(n,s,.5),o=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function nf(n){let t=[],e=(i,s)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin($e*i)];let[r,o]=or(n,i,s);return[r,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:mh,outline:nf,radius:Oi,panel:fn,tilePoint:or,isArt:Ke,photoWindow:fh,BOOK:bi};var ih=new WeakMap;function gh(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=ih.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let h=(l/s-.5)*$e,u=Oi(n,h,.5),p=[u*Math.sin(h),-u*Math.cos(h)];r&&i.push(i.at(-1)+Math.hypot(p[0]-r[0],p[1]-r[1])),r=p}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return ih.set(n,a),a}function _h(n,t,e){let i=_a(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=gh(n).lengths;return Xe(r[s],r[s+1],i-s)}function sf(n,t,e){let i=gh(n).lengths,s=0,r=720;for(;r-s>1;){let a=s+r>>1;i[a]>t?r=a:s=a}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*$e+n.twist/360*$e*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:_h,photoAngle:sf})});(()=>{let n=(A,c,v)=>Math.max(c,Math.min(A,v));function t(A,c,v,L,{zoom:C=1,x:U=0,y:x=0,rotation:W=0}={}){let j=W%180!==0,K=j?c:A,X=j?A:c,Q=Math.max(v/K,L/X)*Math.max(.05,C);return{scale:Q,cx:v*(.5+U),cy:L*(.5+x),width:A*Q,height:c*Q}}function e(A,c,v,L,C={},U=null){let x=U?.w||c.naturalWidth||c.width,W=U?.h||c.naturalHeight||c.height,j=t(x,W,v,L,C);return A.save(),A.translate(j.cx,j.cy),A.rotate((C.rotation||0)*Math.PI/180),A.scale(C.mirror?-j.scale:j.scale,j.scale),U?A.drawImage(c,U.x,U.y,x,W,-x/2,-W/2,x,W):A.drawImage(c,-x/2,-W/2),A.restore(),j}function i(A,c,v,L=0){let C=L%180!==0,U=A.naturalWidth||A.width,x=A.naturalHeight||A.height,W=C?x:U,j=C?U:x;return n(Math.min(c/W,v/j)/Math.max(c/W,v/j),.05,5)}function s(A,c,v){if(A.__lumaCropBound)return;A.__lumaCropBound=!0,A.style.touchAction="none",A.tabIndex=0;let L,C=()=>{let U=A.getBoundingClientRect(),x=Math.min(U.width/A.width,U.height/A.height);return{w:A.width*x,h:A.height*x}};A.onpointerdown=U=>{A.setPointerCapture(U.pointerId),L={x:U.clientX,y:U.clientY,...c()}},A.onpointermove=U=>{if(!L)return;let x=C();v({x:n(L.xOffset+(U.clientX-L.x)/x.w,-1,1),y:n(L.yOffset+(U.clientY-L.y)/x.h,-1,1)})},A.onpointerup=A.onpointercancel=A.onlostpointercapture=()=>L=null,A.onwheel=U=>{U.preventDefault(),v({zoom:n(c().zoom*Math.exp(-U.deltaY*.0015),.05,5)})},A.onkeydown=U=>{let x=c(),W={ArrowLeft:{x:x.xOffset-.02},ArrowRight:{x:x.xOffset+.02},ArrowUp:{y:x.yOffset-.02},ArrowDown:{y:x.yOffset+.02},"+":{zoom:x.zoom+.05},"-":{zoom:x.zoom-.05}}[U.key];W&&(U.preventDefault(),v(W))}}function r(A){if(!Number.isInteger(A)||A<1||A>4)throw Error("Choose up to four photos.");return A}function o(A){return[0,1,2].includes(A)?A:0}function a(A,c=0){return r(A),c=o(c),Array.from({length:A},(v,L)=>c===1?{x:0,y:L/A,w:1,h:1/A}:c===2&&A>2?{x:L===2&&A===3?0:L%2/2,y:Math.floor(L/2)/2,w:L===2&&A===3?1:.5,h:.5}:{x:L/A,y:0,w:1/A,h:1})}function l(A,c,v,L){v=n(v,0,1-Number.EPSILON),L=n(L,0,1-Number.EPSILON);let C=a(A,c);return Math.max(0,C.findIndex(U=>v>=U.x&&v<U.x+U.w&&L>=U.y&&L<U.y+U.h))}function h(A,c,v,L,C,U=0,x=!1,W=0,j=0){let K=a(c.length,U);return K.forEach((X,Q)=>{let st=v[Q]||{},xt=X.x*L-W,yt=X.y*C-j,bt=X.w*L,kt=X.h*C;A.save(),A.beginPath(),A.rect(xt,yt,bt,kt),A.clip(),A.translate(xt,yt),e(A,c[Q],bt,kt,{zoom:st.zoom,x:x?(st.offset||0)/100:st.dx,y:x?(st.vertical||0)/100:st.dy,rotation:st.rotation,mirror:st.mirror}),A.restore()}),K}function u(A,c,v,L="segment"){return A?"<p>"+(A>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+L+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:A},(C,U)=>'<button style="min-width:0;white-space:normal" class="'+(U===v?"active":"")+'" data-photo-index="'+U+'" aria-pressed="'+(U===v)+'">Photo '+(U+1)+"</button>").join("")+'</div><div class="'+L+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(A>1?'<h3>Photo layout</h3><div class="'+L+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((C,U)=>'<button style="min-width:0;white-space:normal" class="'+(U===o(c)?"active":"")+'" data-photo-layout="'+U+'" aria-pressed="'+(U===o(c))+'">'+C+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function p(A,c,v,L,C,U){let x=a(L,C)[U];A.save(),A.strokeStyle="#c78024",A.lineWidth=Math.max(2,c/180),A.strokeRect(x.x*c+1,x.y*v+1,x.w*c-2,x.h*v-2),A.restore()}let d="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function m(A,c=!1){if(A===void 0)return[];if(!Array.isArray(A)||A.length>4)throw Error("Invalid photo crops.");return A.map(v=>{let L={};for(let[C,U,x,W]of c?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1],["tone",-.5,.5,0],["gamma",.4,2.6,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let j=v[C]??W;if(!Number.isFinite(j)||j<U||j>x)throw Error("Invalid photo crops.");L[C]=j}return L.rotation=[0,90,180,270].includes(v.rotation)?v.rotation:0,L.mirror=v.mirror===!0,L.invert=v.invert===!0,L.auto=v.auto===!0,L})}let f=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),b=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function _(A={}){return{...b(),zoom:A.zoom??1,x:(A.offset??0)/100,y:(A.vertical??0)/100,rotation:A.rotation??0,mirror:A.mirror===!0,contrast:A.contrast??1,brightness:A.tone??0,gamma:A.gamma??1,invert:A.invert===!0,auto:A.auto===!0}}function g(A={}){return{...b(),zoom:A.zoom??1,x:A.dx??0,y:A.dy??0,rotation:A.rotation??0,mirror:A.mirror===!0,brightness:A.brightness??0,contrast:A.contrast??1,gamma:A.gamma??1,invert:A.invert===!0,auto:A.auto===!0}}function R(A){return{zoom:A.zoom,offset:A.x*100,vertical:A.y*100,contrast:A.contrast,tone:A.brightness??0,gamma:A.gamma??1,invert:A.invert===!0,rotation:A.rotation,mirror:A.mirror,auto:A.auto===!0}}function S(A){return{zoom:A.zoom,dx:A.x,dy:A.y,brightness:A.brightness,contrast:A.contrast,gamma:A.gamma,invert:A.invert,rotation:A.rotation,mirror:A.mirror,auto:A.auto===!0}}function w(){f.photos.splice(0),f.edits=[],f.layout=0,f.active=0,f.layoutAuto=!0}function P(A,c,v){return A.length<2?0:A.length===2?c>=v?0:1:2}function T(A,c){let v=f.photos;if(!v.length)return;f.layoutAuto&&(f.layout=P(v.map(C=>C.img),A,c));let L=a(v.length,f.layout);f.edits=Array.from({length:v.length},(C,U)=>{let x=f.edits[U]||b();return x.auto&&(x.zoom=i(v[U].img,A*L[U].w,c*L[U].h,x.rotation),x.x=x.y=0),x})}let E=A=>!A||!(A.tone||A.invert||(A.gamma??1)!==1);function D(A,c,v,L){let C=typeof L=="function"?null:L;if(C&&E(C))return;let U=A.getImageData(0,0,c,v),x=U.data;for(let W=0;W<v;W++)for(let j=0;j<c;j++){let K=C||L(j/c,W/v);if(E(K))continue;let X=4*(W*c+j),Q=1/(K.gamma??1);for(let st=0;st<3;st++){let xt=n(x[X+st]/255+(K.tone||0),0,1)**Q;K.invert&&(xt=1-xt),x[X+st]=Math.round(255*xt)}}A.putImageData(U,0,0)}let O=3;function y(A,c,v,L,C=0){if(!A.length)return[];let U=a(A.length,C);return A.map((x,W)=>{let j=c[W]||{},K=x.naturalWidth||x.width,X=x.naturalHeight||x.height;return 1/t(K,X,v*U[W].w,L*U[W].h,{zoom:j.zoom,rotation:j.rotation}).scale})}function M(A,c,v,L,C=0){return y(A,c,v,L,C).map((U,x)=>U<O?x+1:0).filter(Boolean)}function F(A,c,v,L,C=0,U="note warn"){let x=M(A,c,v,L,C);return x.length?'<p class="'+U+'" data-low-resolution>'+(A.length>1?"Photo "+x.join(", ")+" has too few pixels for this size and may print soft.":"This photo has too few pixels for this size and may print soft.")+" Use a larger original, zoom out or make the design smaller.</p>":""}function H(A,c){let v=n(.5+(A-.5)*(c.contrast??1)+(c.tone??c.brightness??0),0,1)**(1/(c.gamma??1));return c.invert?1-v:v}globalThis.LumaPhoto={exposure:H,tones:D,density:y,softPhotos:M,softNote:F,sharpEnough:O,placement:t,draw:e,fit:i,bind:s,warning:d,readEdits:m,checkCount:r,readLayout:o,slots:a,slotAt:l,compose:h,layoutControls:u,outlineSelection:p,session:f,fromGallery:_,fromDIY:g,toGallery:R,toDIY:S,clearSession:w,adapt:T,autoLayout:P,wrapWidth:A=>globalThis.LumaGallerySurface.wrapWidth(A),outline:A=>globalThis.LumaGallerySurface.outline(A)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=c=>Math.round(c*100)/100,e=(c,v,L)=>{let C=U=>.5*(U*Math.hypot(U,L)+L*L*Math.asinh(U/L));return(C(v)-C(c))/L};function i(c){let{radius:v,core:L,height:C,tape:U,cut:x,bend:W,cy:j=0,mounts:K=1,clipStep:X=40,clear:Q=5.25,turnCount:st,sx:xt=1,sy:yt=1}=c,bt=L!=null,kt=st,Kt=bt?L:W+U/2+1,Ot=U+(K?bt?5:Q:3),V=bt?(C-U)/kt:(v-Kt)/kt,ne=rt=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:bt,error:rt});if(!Number.isInteger(kt)||kt<1||kt>30)return ne("Choose a whole turn count from 1 to 30.");if(L!=null&&L<W||V<Ot)return ne("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Gt=Math.max(256,256*kt),Nt=rt=>Array.from({length:Gt+1},(wt,lt)=>{let dt=lt/Gt,At=-Math.PI/2+n*kt*(bt?dt:dt-1),Pt=bt?Kt:Kt+kt*rt*dt;return[xt*Pt*Math.cos(At),j+yt*Pt*Math.sin(At),bt?kt*rt*dt:0,At,bt?At:At-Math.atan2(rt/n,Pt)]}),Tt=rt=>rt.slice(1).reduce((wt,lt,dt)=>wt+Math.hypot(...lt.slice(0,3).map((At,Pt)=>At-rt[dt][Pt])),0),qt=Math.min(1e4,c.length),zt=Tt(Nt(Ot)),z=Tt(Nt(V)),I=t(Math.floor((Math.min(qt,z)+1e-7)/x)*x);if(!Number.isFinite(I)||I<zt-1e-4)return ne("Selected turns need at least "+Math.ceil(zt/x)*x+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let $=Ot,at=V;for(let rt=0;rt<38;rt++){let wt=($+at)/2;Tt(Nt(wt))<I?$=wt:at=wt}let ht=($+at)/2,ot=Nt(ht),_t=[],pt=Math.min(13,I/6);if(K){let rt=Math.max(2,Math.ceil(I/X)),wt=1,lt=0;for(let dt=0;dt<rt;dt++){let At=pt+dt*(I-2*pt)/(rt-1);for(;wt<ot.length-1&&lt+Math.hypot(...ot[wt].slice(0,3).map((se,q)=>se-ot[wt-1][q]))<At;)lt+=Math.hypot(...ot[wt].slice(0,3).map((se,q)=>se-ot[wt-1][q])),wt++;let Pt=ot[wt-1],Rt=ot[wt],ie=Math.hypot(...Rt.slice(0,3).map((se,q)=>se-Pt[q])),Wt=(At-lt)/ie;_t.push([Pt[0]+Wt*(Rt[0]-Pt[0]),Pt[1]+Wt*(Rt[1]-Pt[1]),Pt[4]+Wt*(Rt[4]-Pt[4]),Pt[2]+Wt*(Rt[2]-Pt[2])])}}return{points:ot,clips:_t,tower:bt,total:I,capacity:Math.floor(z),turns:kt,pitch:t(ht),inner:Kt,outer:bt?Kt:Kt+kt*ht,cy:j,rise:bt?kt*ht:0,error:"",sparse:ht>30,name:bt?"Continuous helix":xt!==1||yt!==1?"Oval":"Centre-out spiral"}}function s(c){if(c.turnCount)return i(c);let{radius:v,core:L,height:C,tape:U,thick:x,length:W=2e3,cut:j=25,bend:K=20,cy:X=0,clear:Q=5.25,mounts:st=1,clipStep:xt=40}=c,yt=L!=null,bt=K+U/2+1,kt=U+(st?Q:3),Kt=Math.max(0,v||0),Ot=yt?L:bt,V=Math.max(0,C-U),ne=U+(st?5:3),Gt=Math.max(0,Math.floor(yt?L<K||!V?0:V*Math.hypot(n*Ot,ne)/ne:Kt<=bt?0:e(bt,Kt,kt/n))),Nt=Math.round(100*j),Tt=Nt>0?Math.floor(Math.min(1e4,W,Gt)*100/Nt)*Nt/100:0,qt=Tt===0||Tt>Gt?"Space for "+Gt+" mm. "+(Tt?"A "+Tt+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!yt&&Kt<=bt&&(qt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),yt&&L<K&&(qt="Core radius "+t(L)+" mm is below the selected "+K+" mm minimum. Increase the diameter or change the light."),!qt&&yt&&Tt<n*Ot*.94&&(qt="Too short for one wrap. Choose at least "+Math.ceil(n*Ot)+" mm."),!qt&&!yt&&Tt<Math.PI*bt*1.18&&(qt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let zt=[],z=qt?0:Tt,I=0,$=0,at=0,ht=0;if(z&&yt)ht=Math.min(V,z*.29),$=Math.sqrt(z*z-ht*ht)/(n*Ot),I=ht/$,at=Ot;else if(z){let pt=kt,rt=32;for(let wt=0;wt<28;wt++){let lt=(pt+rt)/2;e(bt,Kt,lt/n)>=z?pt=lt:rt=lt}I=pt,pt=bt,rt=Kt;for(let wt=0;wt<29;wt++){let lt=(pt+rt)/2;e(bt,lt,I/n)<z?pt=lt:rt=lt}at=(pt+rt)/2,$=(at-bt)/I}if(z){let pt=Math.max(96,Math.ceil($*130),Math.ceil(z/3.2));for(let rt=0;rt<=pt;rt++){let wt=rt/pt,lt=-Math.PI/2+n*$*(yt?wt:wt-1),dt=yt?Ot:bt+(at-bt)*wt;zt.push([dt*Math.cos(lt),X+dt*Math.sin(lt),wt*ht,lt,yt?lt:lt-Math.atan2(I/n,dt)])}}let ot=[];if(st&&zt.length){let pt=Math.max(2,Math.ceil(z/xt)),rt=Math.min(13,z/6);for(let wt=0;wt<pt;wt++){let lt=rt+wt*(z-2*rt)/(pt-1),dt=I/n;if(yt){let Wt=lt/z,se=-Math.PI/2+n*$*Wt;ot.push([L*Math.cos(se),L*Math.sin(se),se,Wt*ht]);continue}let At=bt,Pt=at;for(let Wt=0;Wt<30;Wt++){let se=(At+Pt)/2;e(bt,se,dt)<lt?At=se:Pt=se}let Rt=(At+Pt)/2,ie=-Math.PI/2+(Rt-at)/dt;ot.push([Rt*Math.cos(ie),X+Rt*Math.sin(ie),ie-Math.atan2(dt,Rt)])}}let _t=!qt&&($<1.2||I>30||!yt&&at<Kt*.78||yt&&ht<V*.78);return{points:zt,clips:ot,tower:yt,total:Tt,capacity:Gt,turns:t($),pitch:t(I),inner:Ot,outer:at,cy:X,rise:ht,error:qt,sparse:_t,name:yt?"Continuous helix":"Centre-out spiral"}}function r(c,v,L){let C=(U,x)=>[U[0]+Math.cos(U[4])*x,U[1]+Math.sin(U[4])*x];return[...c.map(U=>C(U,L)),...c.slice().reverse().map(U=>C(U,v))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,sideMargin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],sideMargin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},h=["Auto","Spiral","Oval","Serpentine","Cut & Join"],u=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],p=["No wire clips","Press-in clips","Locking covers"],d="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",m=c=>c?.joins?.length?c.runs.map((v,L)=>L+1+" \xB7 "+v.mm+" mm").join("   /   ")+". "+c.joins.length+" two-wire links \xB7 "+c.joins.map(v=>Math.ceil(f(v.path)-(c.join?2*c.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(c.join?2*c.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+p[c.wireHold]+".":"",f=c=>c.slice(1).reduce((v,L,C)=>v+Math.hypot(L[0]-c[C][0],L[1]-c[C][1]),0);function b(c,v){for(let L=1;L<c.length;L++){let C=c[L-1],U=c[L],x=Math.hypot(U[0]-C[0],U[1]-C[1]);if(v<=x&&x>1e-8){let W=Math.atan2(C[0]-U[0],U[1]-C[1]);return[C[0]+(U[0]-C[0])*v/x,C[1]+(U[1]-C[1])*v/x,0,W,W]}v-=x}return c.at(-1)}function _(c,v){let L=[c[0]];for(let C=1;C<c.length;C++){let U=c[C-1],x=c[C],W=Math.hypot(x[0]-U[0],x[1]-U[1]);if(v<W+1e-6){v>1e-4&&L.push(b([U,x],v));break}L.push(x),v-=W}return L}function g(c,v){if(v.error||v.tower)return v;v.runs??=[{points:v.points,mm:v.total}],v.joins??=[],v.plugW=c.plugW,v.plugL=c.plugL,v.join=c.join,v.wireHold=c.wireHold,v.mounts=c.mounts,v.clips=[];for(let L of v.runs){let C=L.mm,U=C<23?1:Math.max(2,Math.ceil(C/c.clipStep)),x=Math.min(13,C/4);if(c.mounts)for(let W=0;W<U;W++){let[j,K,,,X]=b(L.points,U===1?C/2:x+(C-2*x)*W/(U-1));v.clips.push([j,K,X])}}return v.entry=v.runs[0].points[0].slice(0,2),v.lead??=[v.entry,[0,v.entry[1]-c.tape/2-2]],v}function R(c,v,L){let{w:C,h:U,tape:x,bend:W,cut:j,spacing:K,margin:X,length:Q,join:st,plugW:xt,plugL:yt}=c,bt=L?([_t,pt])=>[-pt,_t]:_t=>_t,kt=c.outline?.map(bt),Kt=(L?U:C)/2,Ot=(L?C:U)/2,V=Math.max(x/2+(c.mounts===2?4:c.mounts?2.45:.5),v&&st?xt/2+2:0),ne=V+(L?X:c.sideMargin),Gt=V+(L?c.sideMargin:X),Nt=v?(st?yt:0)+Math.max(8,c.wireD+5+(c.wireHold===2?1.5:0)):0,Tt=2*(Kt-ne-1),qt=Math.max(K,v?Math.max(16,2*V+3):2*W);if(Tt<qt)return;let zt=new Map;function z(_t){if(zt.has(_t))return zt.get(_t);let pt=-Ot,rt=Ot;if(kt){let lt=[];for(let dt=0;dt<kt.length;dt++){let At=kt[dt],Pt=kt[(dt+1)%kt.length];(At[0]<=_t&&_t<Pt[0]||Pt[0]<=_t&&_t<At[0])&&lt.push(At[1]+(Pt[1]-At[1])*(_t-At[0])/(Pt[0]-At[0]))}lt.sort((dt,At)=>dt-At),pt=rt=0;for(let dt=1;dt<lt.length;dt+=2)lt[dt]-lt[dt-1]>rt-pt&&(pt=lt[dt-1],rt=lt[dt])}let wt=[pt+Gt+Nt+(L?0:5),rt-Gt-Nt];return zt.set(_t,wt),wt}function I(_t,pt){let rt=-1/0,wt=1/0;for(let lt=Math.floor(_t-ne);lt<=Math.ceil(pt+ne);lt++){let[dt,At]=z(lt);rt=Math.max(rt,dt),wt=Math.min(wt,At)}return[rt,wt]}let $=(_t,pt,rt=0)=>L?[pt,-_t,0,rt-Math.PI/2,rt-Math.PI/2]:[_t,pt,0,rt,rt],at=Math.min(1e4,Q),ht=!v&&c.turnCount?c.turnCount+1:0,ot=Math.floor(Tt/qt)+1;if(!(ht>ot))for(let _t=ht||ot;_t>=(ht||2);_t--){let pt=Math.min(Tt/(_t-1),qt*1.17),rt=pt/2,wt=Array.from({length:_t},(Mt,tt)=>{let ut=(_t-1-2*tt)*rt,[ft,gt]=I(ut,ut);return{x:ut,lo:ft,hi:gt}}),lt=0,dt=[],At=[],Pt,Rt=!1;if(v){if(st&&c.plugH>c.clearHeight-.5)return;for(let ft=0;ft<_t-1;ft++){let gt=wt[ft],St=wt[ft+1],jt=I(St.x,gt.x);ft%2?gt.lo=St.lo=jt[0]:gt.hi=St.hi=jt[1]}let Mt=Math.floor((at+1e-5)/j);if(Mt<_t)continue;let tt=wt.map(ft=>Math.floor((ft.hi-ft.lo+1e-5)/j));if(tt.some(ft=>ft*j<Math.max(12,st?16:10))||(lt=tt.reduce((ft,gt)=>ft+gt,0)*j,lt>at*1.3&&_t>2))continue;let ut=Mt;for(let ft=0;ft<_t;ft++){let gt=wt[ft],St=Math.min(tt[ft],Math.floor(ut/(_t-ft)));ut-=St;let jt=t(St*j);if(jt<12){Rt=!0;break}let Zt=(gt.hi+gt.lo-jt)/2,$t=[$(gt.x,Zt),$(gt.x,Zt+jt)];if(ft%2){$t.reverse();for(let gn of $t)gn[4]+=Math.PI}if(dt.push({points:$t,mm:jt}),!ft)continue;let Jt=dt[ft-1].points.at(-1),Lt=$t[0],Dt=ft%2?1:-1,nn=(st?yt:0)+5.5,Fe=(gn,Ni)=>[gn[0]+(L?Ni*Dt:0),gn[1]+(L?0:Ni*Dt)],cn=Fe(Jt,nn),Pn=Fe(Lt,nn),as=[(cn[0]+Pn[0])/2,(cn[1]+Pn[1])/2,Math.atan2(Pn[1]-cn[1],Pn[0]-cn[0])-Math.PI/2];At.push({path:[Jt.slice(0,2),cn,Pn,Lt.slice(0,2)],mid:as,sockets:st?[Jt,Lt].map(gn=>[...Fe(gn,yt/2),L?-Math.PI/2:0]):[]})}if(Rt)continue}else{let Mt=[],tt=0;for(let ft=0;ft<_t;ft++){let gt=wt[ft],St=wt[ft+1],jt=ft%2?-1:1,Zt=ft?Mt.at(-1):$(gt.x,gt.lo),$t=jt===1?gt.hi:gt.lo;if(St){let[Jt,Lt]=I(St.x,gt.x);$t=jt===1?Lt-rt:Jt+rt}if(jt*($t-(L?Zt[0]:Zt[1]))<4){Rt=!0;break}if(ft||Mt.push(Zt),Mt.push($(gt.x,$t,ft%2?Math.PI:0)),St)for(let Jt=1;Jt<=96;Jt++){let Lt=Math.PI*Jt/96;Mt.push($(gt.x-rt+rt*Math.cos(Lt),$t+jt*rt*Math.sin(Lt),jt*Lt+(jt===1?0:Math.PI)))}St&&(tt=f(Mt))}if(Rt)continue;lt=f(Mt);let ut=t(Math.floor((Math.min(at,lt)+1e-7)/j)*j);if(ht?ut<tt+4:ut<Math.max(20,lt*.56)||_t>2&&at<lt*.92)continue;dt=[{points:_(Mt,ut),mm:ut}]}let ie=t(dt.reduce((Mt,tt)=>Mt+tt.mm,0)),Wt=dt[0].points[0];Pt=[Wt.slice(0,2)];let se=Math.max(1,Math.ceil(Math.abs(Wt[0])/3));for(let Mt=0;Mt<=se;Mt++){let tt=Wt[0]*(1-Mt/se),ut=-c.h/2;if(c.outline){let ft=1/0;for(let gt=0;gt<c.outline.length;gt++){let St=c.outline[gt],jt=c.outline[(gt+1)%c.outline.length];St[0]!==jt[0]&&(tt-St[0])*(tt-jt[0])<=0&&(ft=Math.min(ft,St[1]+(jt[1]-St[1])*(tt-St[0])/(jt[0]-St[0])))}Number.isFinite(ft)&&(ut=ft)}Pt.push([tt,ut+4.4])}c.outline||(Pt=[Pt[0],Pt[1],Pt.at(-1)]);let q=Math.max(...dt.flatMap(Mt=>Mt.points.map(tt=>Math.max(Math.abs(tt[0]),Math.abs(tt[1])))));return{runs:dt,joins:At,lead:Pt,total:ie,points:dt[0].points,clips:[],capacity:t(lt),outer:q,inner:0,cy:0,turns:v?0:_t-1,pitch:t(pt),horizontal:L,rows:_t,error:"",sparse:pt>45||Tt-(_t-1)*pt>pt||ie<lt*.83,name:v?"Cut & Join":"Serpentine"}}}function S(c){let v={...o,sideMargin:c.margin??4,...c},L=v.bend,C=v.cy||0;if(!Number.isInteger(v.turnCount)||v.turnCount<0||v.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(v.core!=null)return s(v);let U=Math.min(v.sideMargin,v.margin)-4+(v.mounts===2?2:0),x=v.sideMargin+1+v.tape/2+(v.mounts===2?2:0),W=x+v.margin-v.sideMargin,j=v.radius-U;function K(st){let xt=st?Math.max(1.05,Math.max(v.w,v.h)/Math.min(v.w,v.h)):1,yt=Math.min(xt,Math.max(1,(j-3)/(L+1))),bt=v.w>=v.h?yt:1,kt=v.h>v.w?yt:1;if(st&&yt<1.03)return;let Kt=st?(L+1)*yt:L,Ot=Math.min(j,(v.w/2-x)/bt,(v.h/2-W-Math.abs(C))/kt);if(v.outline&&(st||v.sideMargin!==v.margin))for(let[ne,Gt]of v.outline){let Nt=ne/bt,Tt=(Gt-C)/kt,qt=Math.hypot(Nt,Tt);Ot=Math.min(Ot,qt-Math.hypot(x*Nt,W*Tt)/Math.max(.001,qt))}let V=s({...v,bend:Kt,radius:Ot,clear:v.mounts===2?9:5.25,...v.turnCount?{sx:bt,sy:kt}:{}});if(!V.error){if(st&&!v.turnCount){let ne=V.points.map(([Tt,qt])=>[bt*Tt,kt*(qt-C)+C,0,0,0]),Gt=f(ne),Nt=f(V.points);if(V.total=t(Math.floor(Math.min(v.length,1e4,Gt)/v.cut)*v.cut),!V.total||V.total<Gt*.5)return;V.points=_(ne.reverse(),V.total);for(let Tt=0;Tt<V.points.length;Tt++){let qt=V.points[Math.max(0,Tt-1)],zt=V.points[Math.min(Tt+1,V.points.length-1)];V.points[Tt][4]=Math.atan2(qt[0]-zt[0],zt[1]-qt[1])}return V.capacity=Math.floor(V.capacity*Gt/Nt),V.outer=Math.max(...V.points.map(Tt=>Math.hypot(Tt[0],Tt[1]-C))),V.name="Oval",V.turns=t(V.turns*V.total/Gt),V}V.points.reverse();for(let ne of V.points)ne[4]+=Math.PI;if(v.turnCount)for(let ne=0;ne<V.points.length;ne++){let Gt=V.points[Math.max(0,ne-1)],Nt=V.points[Math.min(V.points.length-1,ne+1)];V.points[ne][4]=Math.atan2(Gt[0]-Nt[0],Nt[1]-Gt[1])}return V}}let X=v.kind==="round"?1:v.kind==="oval"?2:3,Q=v.routing?[v.routing]:[...new Set([X,3,1])];for(let st of Q){let xt=v.axis?[v.axis===2]:[v.w>v.h*1.25,v.w<=v.h*1.25];for(let yt of st<3?[!1]:xt){let bt=st<3?K(st===2):R(v,st===4,yt);if(bt)return bt.style=st,g(v,bt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:v.turnCount&&v.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":v.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let w=new WeakMap;function P(c,v,L,C){let U=w.get(c);if(!U){U=[];for(let W of c.runs){let j=Math.ceil(W.mm/3);for(let K=0;K<j;K++)U.push([...b(W.points,(K+.5)*W.mm/j).slice(0,2),W.mm/j])}w.set(c,U)}let x=0;for(let[W,j,K]of U){let X=C+(v-W)**2+(L-j)**2;x+=K/(X*Math.sqrt(X))}return x}function T(c){return c.error||c.puck?c.error||c.name:c.name+" \xB7 "+c.total+" mm"+(c.joins?.length?" \xB7 "+c.runs.length+" sections":" in one piece")+(c.rows?" \xB7 "+c.rows+(c.horizontal?" rows":" columns"):" \xB7 "+c.turns+" turns")+" \xB7 "+c.pitch+" mm pitch"+(c.clips.length?" \xB7 "+c.clips.length+" mounts":" \xB7 adhesive only")}function E(c,v){return(v?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+m(v)+" "+d+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(c.mounts?u[c.mounts]+". Test a sample first. "+(c.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+c.clipLift+" mm headroom and "+c.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function D(c,v,L=1){if(!c.runs?.length)return"";let C=(x,W,j)=>'<polyline points="'+x.map(([K,X])=>t(K)+","+t(-X)).join(" ")+'" fill="none" stroke="'+W+'" stroke-width="'+j+'" stroke-linejoin="round"/>',U=C(c.lead,"#1ea7a4",2.7);for(let x of c.joins){U+=C(x.path,"#1ea7a4",2.8);for(let[W,j,K]of x.sockets)U+='<rect x="'+-c.plugW/2+'" y="'+-c.plugL/2+'" width="'+c.plugW+'" height="'+c.plugL+'" fill="#758ca8" transform="translate('+W+" "+-j+") rotate("+-K*180/Math.PI+')"/>';c.wireHold&&(U+='<circle cx="'+x.mid[0]+'" cy="'+-x.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let x of c.runs)U+=C(x.points,"#efaf50",v)+C(x.points,"#ffde95",v*.55);for(let[x,[W,j,K]]of c.clips.entries())for(let X of c.mounts===3?[x%2?-1:1]:[-1,1]){let Q=[c.mounts===2?0:v/2-.45,v/2+1.6].map(st=>[W+X*st*Math.cos(K),j+X*st*Math.sin(K)]);U+=C(Q,"#7893aa",2.1)}return c.joins.length&&c.runs.forEach((x,W)=>{let j=x.points[0],K=x.points.at(-1),X=Math.min(8,Math.max(4,6/L));U+='<g transform="translate('+(j[0]+K[0])/2+" "+-(j[1]+K[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(W+1)+"</text></g>"}),U}let O="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",y={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function M(c){return c?[[y.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[y.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[y.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[y.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let F="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",H="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function A(c,v,L=.32,C=.38){let U=c/2+.38,x=.1+v+L;return[[U,0],[U,x],[U-.38-C,x+.38+C],[U-.38-C,x+.63+C],[U+.08,x+1.8]].map(([W,j])=>[W,U+1.35,j])}return{flux:P,options:o,limits:a,stripLimits:l,layouts:h,mountNames:u,wireNames:p,details:m,diagram:D,alt:d,flat:S,plan:s,stripPoly:r,label:T,note:O,hardware:y,supplies:M,guide:F,caution:H,tab:A,fitting:E}})();var Fr=["Rounded","Flat","Lotus","Pointed"],_n=Math.PI,us=(n,t,e)=>Math.max(t,Math.min(e,n)),Vc={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};function ds(n){let t=us(Math.round(n.fanBlades??12),10,15),e=us(n.fanAngle??140,120,160)*_n/180,i=us(n.fanR??160,100,230),s=n.lo,r=Math.max(n.hi,s+.25),o=r+.35,a=o-.12,l=Math.min(r,a-.4),h=e/t,u=Math.max(.3*i,46),p=h/2+.6/u,d=Array.from({length:t},(v,L)=>(L-(t-1)/2)*h),m=Math.floor((t-1)/2),f=[m];for(let v=1;f.length<t;v++)m+v<t&&f.push(m+v),m-v>=0&&f.push(m-v);let b=[];f.forEach((v,L)=>b[v]=L);let _=4.5,g=6.5,R=2.25,S=24,w=37,P=Math.min(e/2+.6/u,_n/2),T=i*Math.sin(P),E=u*Math.cos(P),D=2*T,O=i-E,y=t*o,M=v=>Math.max(_,v*Math.tan(p)),F=2*i*Math.tan(p),H=i+g,A=Math.max(64,y+36,.34*(i+30)),c=n.fanStand!==!1;return{n:t,A:e,R:i,lo:s,hi:r,T:o,lugT:a,tStick:l,sigma:h,alpha:p,r0:u,angle:d,order:f,layer:b,c:m,stickHW:_,lugR:g,hole:R,rc:S,ra:w,X:T,yb:E,W:D,H:O,S:y,hw:M,bladeW:F,bladeL:H,depth:A,stand:c,tip:us(Math.round(n.fanTip??0),0,3),width:Math.max(D,c?2*(w+30):0),height:i+(c?16.5:g),thick:c?A:y+8}}function Gc(n){let t=ds(n),e=[];return t.bladeL>250&&e.push("A blade is longer than a 256 mm plate. Reduce the fan radius."),e}function bd(n,t){let e=Math.min(1,Math.abs(t));return n===1?0:n===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(e+.6)**2))):n===3?.8*e:1-Math.sqrt(1-e*e)}function kr(){let n=[],t=[];return{v:n,t,add:(e,i,s)=>(n.push(e,i,s),n.length/3-1),tri:(e,i,s)=>{t.push(e,i,s)},quad(e,i,s,r){t.push(e,i,s,e,s,r)},done(e={}){return wd({v:new Float32Array(n),t:new Uint32Array(t),...e})}}}function Md({v:n,t}){let e=0;for(let i=0;i<t.length;i+=3){let s=3*t[i],r=3*t[i+1],o=3*t[i+2];e+=n[s]*(n[r+1]*n[o+2]-n[r+2]*n[o+1])-n[s+1]*(n[r]*n[o+2]-n[r+2]*n[o])+n[s+2]*(n[r]*n[o+1]-n[r+1]*n[o])}return e/6}function wd(n){if(Md(n)<0)for(let t=0;t<n.t.length;t+=3){let e=n.t[t+1];n.t[t+1]=n.t[t+2],n.t[t+2]=e}return n}function Sd(n,t){let e=new Float32Array(n.v.length);for(let i=0;i<e.length;i+=3){let s=t(n.v[i],n.v[i+1],n.v[i+2]);e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2]}return{...n,v:e}}function Qs(n){let t=0,e=0;for(let l of n)t+=l.v.length,e+=l.t.length;let i=new Float32Array(t),s=new Uint32Array(e),r=n.every(l=>l.th)?new Float32Array(t/3):null,o=0,a=0;for(let l of n){i.set(l.v,o),r&&r.set(l.th,o/3);for(let h=0;h<l.t.length;h++)s[a+h]=l.t[h]+o/3;o+=l.v.length,a+=l.t.length}return r?{v:i,t:s,th:r}:{v:i,t:s}}function Nr(n,t,e,i=(s,r,o)=>[s,r,o]){let s=kr(),r=n.length,o=n.map(([l,h])=>s.add(...i(l,h,t))),a=n.map(([l,h])=>s.add(...i(l,h,e)));for(let l=1;l+1<r;l++)s.tri(o[0],o[l+1],o[l]),s.tri(a[0],a[l],a[l+1]);for(let l=0;l<r;l++){let h=(l+1)%r;s.quad(o[l],o[h],a[h],a[l])}return s.done()}function _i(n,t,e,i,s,r){let o=i-e>2*_n-1e-6,a=Math.max(2,Math.ceil((i-e)/(_n/36))),l=kr(),h=[];for(let p=0;p<=a-(o?1:0);p++){let d=e+(i-e)*p/a,m=Math.sin(d),f=Math.cos(d);h.push([l.add(n*m,n*f,s),l.add(t*m,t*f,s),l.add(t*m,t*f,r),l.add(n*m,n*f,r)])}let u=h.length;for(let p=0;p<(o?u:u-1);p++){let d=h[p],m=h[(p+1)%u];for(let f=0;f<4;f++){let b=(f+1)%4;l.quad(d[f],d[b],m[b],m[f])}}if(!o){let p=h[0],d=h[u-1];l.quad(p[3],p[2],p[1],p[0]),l.quad(d[0],d[1],d[2],d[3])}return l.done()}function Bc(n){let t=kr(),e=n.map(({z:o,pts:a})=>a.map(([l,h])=>t.add(l,h,o))),i=e[0].length;for(let o=0;o+1<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i;t.quad(e[o][a],e[o][l],e[o+1][l],e[o+1][a])}let s=e[0],r=e[e.length-1];for(let o=1;o+1<i;o++)t.tri(s[0],s[o+1],s[o]),t.tri(r[0],r[o],r[o+1]);return t.done()}function Hc(n,t=0,e=40){let r=t*.95,o=[];for(let a=0;a<e;a++){let l=2*_n*(a+.5)/e,h=Math.cos(l),u=Math.sin(l),p=r*h,d=-p+Math.sqrt(Math.max(0,p*p-(r*r-n*n)));Math.abs(u)>1e-9&&(d=Math.min(d,1.6/Math.abs(u))),t&&h*t<-1e-9&&(d=Math.min(d,(r*t-.5)/Math.abs(h))),o.push([r+d*h,d*u])}return o}function Td(n,t,e,i,s=.5){let{R:r,alpha:o,r0:a,lo:l,hi:h,tStick:u,hw:p,W:d,H:m,yb:f}=t,b=3.4,_=r*Math.sin(o),g=Math.tan(o),R=t.angle[e],S=Math.sin(R),w=Math.cos(R),P=Math.max(6,2*Math.round(Math.min(360,2*_/s)/2)),T=Math.max(24,Math.round(Math.min(1800,(r-b)/s))),E=C=>(r-bd(t.tip,C)*_)/Math.sqrt(1+C*C*g*g),D=(C,U)=>{if(!i)return 1;let x=C*w+U*S,W=-C*S+U*w,j=us((x+d/2)/d,0,1)*(i.w-1),K=us(1-(W-f)/m,0,1)*(i.h-1),X=Math.min(i.w-2,j|0),Q=Math.min(i.h-2,K|0),st=j-X,xt=K-Q,yt=Q*i.w+X;return((1-xt)*((1-st)*i.p[yt]+st*i.p[yt+1])+xt*((1-st)*i.p[yt+i.w]+st*i.p[yt+i.w+1]))/255},O=kr(),y=[],M=[],F=(C,U)=>{let x=2*C/P-1,W=b+(E(x)-b)*U/T;return[x*p(W),W]};for(let C=0;C<=T;C++){let U=[];for(let x=0;x<=P;x++){let[W,j]=F(x,C),K=Math.hypot(W,j)<a?u:l+(h-l)*(1-D(W,j));U.push(O.add(W,j,K)),M.push(K)}y.push(U)}for(let C=0;C<T;C++)for(let U=0;U<P;U++)O.quad(y[C][U],y[C][U+1],y[C+1][U+1],y[C+1][U]);let H=new Map,A=(C,U)=>{let x=C+"/"+U,W=H.get(x);if(W===void 0){let[j,K]=F(C,U);W=O.add(j,K,0),M.push(M[U*(P+1)+C]),H.set(x,W)}return W},c=[];for(let C=0;C<P;C++)c.push([C,0]);for(let C=0;C<T;C++)c.push([P,C]);for(let C=P;C>0;C--)c.push([C,T]);for(let C=T;C>0;C--)c.push([0,C]);for(let C=0;C<c.length;C++){let[U,x]=c[C],[W,j]=c[(C+1)%c.length];O.quad(A(U,x),A(W,j),y[j][W],y[x][U])}for(let C=1;C<T-1;C++)O.quad(A(0,C),A(0,C+1),A(P,C+1),A(P,C));for(let C=0;C<P;C++)O.tri(A(0,1),A(C+1,0),A(C,0));O.tri(A(0,1),A(P,1),A(P,0)),O.tri(A(0,T-1),A(P,T),A(P,T-1));for(let C=P-1;C>=0;C--)O.tri(A(0,T-1),A(C,T),A(C+1,T));let v=O.done({th:new Float32Array(M)}),L=_i(t.hole,t.lugR,0,2*_n,0,t.lugT);return L.th=new Float32Array(L.v.length/3).fill(u),Qs([v,L])}var Ed=(n,t,e)=>{let i=Math.sin(t),s=Math.cos(t);return Sd(n,(r,o,a)=>[r*s+o*i,-r*i+o*s,a+e])};function Ad(n){let t=n.S+.4,e=r=>Hc(r),i=(r,o)=>Hc(r,o),s=[Bc([{z:-2.2,pts:e(4.6)},{z:0,pts:e(4.6)},{z:0,pts:e(2)},{z:t-5,pts:e(2)}])];for(let r of[1,-1])s.push(Bc([{z:t-5.3,pts:i(2,r)},{z:t,pts:i(2,r)},{z:t,pts:i(1.6,r)},{z:t+2.3,pts:i(1.6,r)},{z:t+2.3,pts:i(2.1,r)},{z:t+5,pts:i(1.35,r)}]));return Qs(s)}var Cd=n=>_i(1.8,5.2,0,2*_n,n.S+.55,n.S+2.55);function Pd(n){let{n:t,angle:e,layer:i,T:s,tStick:r,rc:o,c:a,sigma:l}=n,h=Math.max(n.alpha,Math.asin(n.stickHW/(o-3.5)))+.5/o,u=7/o,p=o-3.5,d=o+3.5,m=[_i(4.95,8.8,0,2*_n,-2.2,0),_i(8.2,d+.5,e[0]-h-u,e[t-1]+h+u,-2.2,0)];for(let f=0;f<t;f++){let b=(i[f]+1)*s-.3,_=i[f]*s+r;if(f>=a){let g=e[f]+h,R=f===t-1;m.push(_i(p,d,g,R?g+u:g+l,-.2,R?_+1.2:b)),R&&m.push(_i(p,d,g-.9/o,g+.02,_+.2,_+1.2))}if(f<=a){let g=e[f]-h,R=f===0;m.push(_i(p,d,R?g-u:g-l,g,-.2,R?_+1.2:b)),R&&m.push(_i(p,d,g-.02,g+.9/o,_+.2,_+1.2))}}return Qs(m)}function la(n,t,e){let i=n.angle[t],s=Math.sign(i)||1,r=s*n.hw(e),o=Math.sin(i),a=Math.cos(i);return[r*a+e*o,-r*o+e*a]}function Rd(n){let i=[],s=Math.min(2.4,n.T-.5),r=n.S/2;for(let u of[0,n.n-1]){let p=la(n,u,n.ra-5),d=la(n,u,n.ra+5),[m,f]=p[0]<d[0]?[p,d]:[d,p],b=n.layer[u]*n.T-.4,_=n.layer[u]*n.T+n.tStick+.4,g=[[m[0],-12.5-.5],[f[0],-12.5-.5],[f[0],f[1]-.3],[m[0],m[1]-.3]],R=[[m[0],-12.5-.5],[f[0],-12.5-.5],[f[0],f[1]+8],[m[0],m[1]+8]];i.push(Nr(g,b-s,_+s),Nr(R,b-s,b),Nr(R,_,_+s))}let o=Math.max(...[0,n.n-1].map(u=>Math.abs(la(n,u,n.ra+5)[0])))+14,a=n.depth/2,l=10,h=[];for(let[u,p,d]of[[o-l,a-l,0],[-o+l,a-l,_n/2],[-o+l,-a+l,_n],[o-l,-a+l,1.5*_n]])for(let m=0;m<=8;m++){let f=d+_n/2*m/8;h.push([u+l*Math.cos(f),p+l*Math.sin(f)])}return i.push(Nr(h,-12.5-4,-12.5,(u,p,d)=>[u,d,r+p])),Qs(i)}function Wc(n,t,e=4){let i=ds(n),s=[];for(let a=0;a<i.n;a++)s.push({...Ed(Td(n,i,a,t,e),i.angle[a],i.layer[a]*i.T),idx:3});let r=[{...Qs([Ad(i),Cd(i)]),idx:0},{...Pd(i),idx:0}],o=[{name:"Fan blades",zone:"picture",idx:3,pieces:s},{name:"Pin, cap and clip",zone:"rear",idx:0,pieces:r}];return i.stand&&o.push({name:"Fan stand",zone:"foot",idx:0,pieces:[{...Rd(i),idx:0}]}),o}function Xc(n){let t=ds(n);return`LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${t.n} separate blades, radius ${t.R} mm, opening ${Math.round(t.A*180/_n)}\xB0, ${Fr[t.tip].toLowerCase()} blade tips.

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
`}var Jn={globeBase:55,lunaTop:0,lunaPhoto:1,photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:!0},rn=["Halo","Orbit","Luna","Globe","Fan"],wn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],yn=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],Sn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Or=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],tr=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function dn(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?tr[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var Ne=Math.PI,Yc=n=>n*Ne/180,ca=(n,t)=>[n*Math.cos(Yc(t)),n*Math.sin(Yc(t))],ge=n=>+n.toFixed(2),Wn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function Id(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(h,u)=>(2*u+1-a)*l/2)}}function qc(n){return n.shape===3?{...n,frame:!1,fastener:1}:n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}var ki=n=>n.shape===2||n.shape===3;function we(n){if(n.shape===4){let C=ds(n);return{...we({...n,shape:0,kit:1,frame:!0,w:C.W,h:C.H}),fan:C,tea:null,route:{puck:!0,name:"No built-in light",points:[],total:0,error:""},total:0,cutError:"",lightWidth:C.W,lightHeight:C.H}}let t=ki(n),e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=n.shape===3,o=s/2-Math.max(n.hi,n.edge),a=Math.min(.83*o,Math.max(n.kit===1?36.7:n.kit===2?11+(n.teaD+7.8)/2:n.bend+2.6+n.gap+n.ledH,s*(n.globeBase??55)/200-n.edge)),l=r?Ne-Math.asin(a/o):0,h=r?12-o*Math.cos(l):n.tall,u=r?h+s/2:t?n.tall:e?s:n.h,p=r?a+n.edge:s/2,d=p+9,m=r?d:i?Math.max(58,p+(t?9:13)):Math.max(55,p+13),f=i?m:Math.max(56,u/2+13),b=m,_=-12.5,g=i?[53,115,180,245,307].map(C=>ca(m-(t?5.8:6.45),C)):[[-m+16,f-6.5],[m-16,f-6.5],[-m+16,-f+6.5],[m-16,-f+6.5],[-m+6.5,0]],R=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(C=>[...ca(m-5.8,C),C]):[[m-5.8,f-20,0],[m-5.8,-f+20,0],[-m+5.8,f-20,180],[-m+5.8,-f+20,180],[-m*.5,f-5.8,90],[m*.59,-f+5.8,270]];n.fastener||(g=[]);let S=t?n.tape:n.flatW,w=t?n.ledH:n.flatH,P=3.7+(n.kit||t?8:Math.max(8,w))+n.gap,T=P+1,E=T+n.edge+.23,D=E+3.45,O=26+_,y=O+u,M=p-n.edge,F=M-1.6,H=F-1-n.gap-n.ledH,A=()=>0,c=0,v=n.kit===2?Id(n,t?2*M:s,t?2*(M-5):s):null,L=v?{puck:!0,tea:!0,name:v.count+" \xD7 LED tea light"+(v.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:v.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&F-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:u,kind:e?"round":"rect",outline:e?Array.from({length:180},(C,U)=>ca(p,2*U)):null,clearHeight:P-3.6,radius:Math.min(s,u)/2-5-S/2,core:t?H+.21:null,height:h-24,tape:S,thick:w,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{globe:r,orb:o,angle:l,towerH:h,tea:v,latches:R,tape:S,thick:w,lift:_,route:L,w:s,h:u,A:m,B:f,X:b,R:p,capA:d,tube:t,circle:e,round:i,posts:g,dz:P,D:T,C:E,F:D,zi:O,zt:y,ri:M,rd:F,rt:H,total:L.total,cutError:L.error,bulge:A,swell:c,lightWidth:r?2*Ne*o:t?2*Ne*(M+.7*c):s,lightHeight:r?l*o:u}}function yi(n,t=!1){if(n.shape===4){let g=ds(n),R=Math.ceil(Math.max(g.bladeL,g.stand&&!t?2*(g.ra+30):0));return{large:R>256,near:R>244,span:R}}let e=we(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:h}=e,u=!i&&n.vertical,p=i?Math.max(a,l):u?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),d=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),h-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),m=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,f=Math.ceil(Math.max(p,t?0:Math.max(d,m))),b=f>256,_=f>244||n.colour&&l>144&&!s;return{large:b,near:_,span:f}}var er=["Classic","Balanced","Rich"];function nr(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var jc=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function Zc(n){return er[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function zr(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(u,p,d,m){let f=Math.max(u,p,d),b=n.ink,_=r*Math.log((f+l)/(u+l)),g=o*Math.log((f+l)/(p+l)),R=a*Math.log((f+l)/(d+l));_=Math.min(5,_*b*e),g=Math.min(7,g*b*i),R=Math.min(7,R*b*s);let S=7/Math.max(7,_+g+R),w=Math.min(5,Math.floor(_*S+m)),P=Math.max(w,Math.floor((_+g)*S+m)),T=Math.min(7,Math.floor((_+g+R)*S+m));return w+8*(P-w)+64*(T-P)}}var Qn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,fs=n=>Math.round(n*100),xi=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function $c(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function ha(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!Qn(i)||!Array.isArray(e)||!e.length||!e.every((f,b)=>f&&Number.isInteger(f.upToMm)&&f.upToMm>(b?e[b-1].upToMm:79)&&f.upToMm<=350&&Qn(f.printAndAssembly)&&Qn(f.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let f of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[f]=n[f]??null,a[f]!==null&&!Qn(a[f]))return null;let{framePercent:l=30,standPercent:h=15}=n;if(!Qn(l)||!Qn(h)||l+h>100)return null;Object.assign(a,{framePercent:l,standPercent:h});let{discountPercent:u=0,minimumPrice:p=0,roundTo90:d=!1,maxOrderMm:m=230}=n;if(!Qn(m)||!m||!Qn(u)||u>100||!Qn(p)||typeof d!="boolean")return null;if(Object.assign(a,{discountPercent:u,minimumPrice:p,roundTo90:d,maxOrderMm:m}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!$c(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let f=new URL(n.orderEndpoint);(f.protocol==="https:"||f.protocol==="http:"&&f.hostname==="localhost")&&!f.username&&!f.password&&(a.orderEndpoint=f.href)}catch{}}else try{let f=new URL(o);if(f.protocol!=="https:"||f.username||f.password)return null;a.shopUrl=f.href}catch{return null}return a}function Br(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:h,teaCount:u,total:p,problem:d}=t,m=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>m+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+m/10+" cm in any direction. This design is "+t.size.map(O=>+(O/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let f=n.tiers.find(O=>Math.max(e,i)<=O.upToMm);if(d||!f)return{reason:d||"This size needs an individual quote.",total:null,items:[]};let b=[];function _(O,y,M=""){b.push({label:O,value:y,note:M})}let g=fs(f.printAndAssembly),R=Math.round(g*n.standPercent/100),S=o?0:Math.round(g*n.framePercent/100);_(o?"Shade & assembly":"Lithophane & assembly",g-R-S,"Up to "+f.upToMm+" mm"),r&&!o&&_("Printed frame",S,r),s&&_(s+" stand",R),a&&_("Full-colour lithophane",fs(f.colourExtra));let w=b.reduce((O,y)=>O+y.value,0),P=(O,y,M=1,F="")=>_(O,y===null?null:M*fs(y),F);if(l===0){let O=Math.max(1,Math.ceil(p/2e3));P(O+" \xD7 USB strip kit",n.stripAtCost,O,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let y=t.route?.joins?.length||0;y&&(P(y+" \xD7 two-wire link",n.wireLinkAtCost??null,y,"Cut & Join"),t.route.join&&P(2*y+" \xD7 connector end",n.connectorAtCost??null,y*2,"Check compatibility"))}else if(l===1)P("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)P("E"+h+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)P(u+" \xD7 LED tea light"+(u===1?"":"s"),n.teaAtCost,u,n.teaAtCost===null?"":xi(fs(n.teaAtCost))+" each \xB7 flameless");else if(l===3)_("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let T=b.some(O=>O.value===null),E=Math.round(w*(n.discountPercent??0)/100);E&&_("Discount",-E,n.discountPercent+"% off printing and assembly");let D=()=>b.reduce((O,y)=>O+(y.value??0),0);if(!T){let O=fs(n.minimumPrice??0)-D();O>0&&_("Minimum price adjustment",O);let y=n.roundTo90?(90-D()%100+100)%100:0;y&&_("Rounding",y)}return{printing:w,items:b,incomplete:T,total:D(),reason:""}}function Kc(n,t,e,i=!1,s){return e.fan?Br(n,{size:s,w:e.w,h:e.h,power:3,colour:0,stand:e.fan.stand?"Fan":"",frame:"Pin, cap and clip",problem:""}):Br(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?Sn:wn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function Hr(n,t,e){if(t.fan){let u=t.fan,p="Fan \xB7 "+Math.round(u.W)+" \xD7 "+Math.round(u.H)+" mm",d=u.stand?"Fan stand":"";return{title:p,stand:d,colours:[dn(n)[0]],finish:"Frameless",picture:"Monochrome",lines:["Picture \u2013 "+p+", Monochrome",u.n+" separate blades, radius "+u.R+" mm, opening "+Math.round(u.A*180/Math.PI)+"\xB0, "+["rounded","flat","lotus","pointed"][u.tip]+" blade tips.","No frame \u2013 pivot pin, snap-on cap and snap-on clip","Stand \u2013 "+(d||"No stand"),"Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"]}}let i=t.tube?"\xD8 "+t.w+" \xD7 "+ +t.h.toFixed(1):t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=rn[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+er[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?Sn:wn)[n.stand],a=t.tea?[...new Set([...n.frame?[dn(n)[0]]:[],dn(n)[n.matchBase?0:n.standInk]])]:dn(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[yn[n.style]];n.style>=3&&(l.push(Or[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(tr[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let h=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+dn(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&h.splice(1,h.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+dn(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),t.globe&&h.push("Frameless globe \xB7 seat \xD8 "+(2*t.R).toFixed(1)+" mm"),n.shape===2&&!t.tea&&h.push(n.lunaTop?"Top \u2013 white photo disc":"Top \u2013 solid cap"),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:h}}function ua(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":xi(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+xi(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+xi(fs(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function Jc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!$c(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function ir(n){let t=Object.fromEntries(Object.keys(Jn).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var Qc={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var vt=n=>document.getElementById(n),Vr=new URL(document.baseURI).protocol==="file:",Dd="2026-12-28",Ud=25*1024*1024,Nd=Vr?"https://mehregan59.github.io/Luma_Studio/":"../";async function Fd(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=ha(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var kd=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>','<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'];function Od(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${kd[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function da(n,t){let e=vt("quote"),i=Vr?ha(Qc):null,s=!1,r=({p:w,d:P,problem:T,spec:E,size:D})=>E?Br(i,E):Kc(i,w,P,T,D);function o({p:w,d:P,housing:T,design:E=Hr(w,P,T),print:D},O){vt("backPrint").hidden=!D&&!vt("printFiles");let y=ua(E,O,vt("offer").value),M=globalThis.I18n?globalThis.I18n.mail(y):y;vt("quoteText").textContent=M,vt("lampIcon").hidden=!w,w&&(vt("lampIcon").innerHTML=Od(w.shape)),vt("lampIcon").style.color=E.colours[0],vt("orderTitle").textContent=E.title,vt("orderPicture").textContent=E.picture+(E.stand?" \xB7 "+E.stand+" stand":""),vt("orderFinish").textContent=E.finish,vt("inkChips").replaceChildren(...E.colours.map(U=>{let x=document.createElement("i");return x.style.backgroundColor=U,x.title=U,x})),vt("breakdown").hidden=!!O.reason,vt("byRequest").hidden=!O.reason,vt("quoteWhy").textContent=O.reason,vt("byRequest").querySelector("h3").textContent=O.blocked||"Individual quote";for(let U of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))U.hidden=!!O.blocked;if(!O.reason){let U=O.items.map(({label:x,value:W,note:j})=>{let K=document.createElement("div"),X=document.createElement("div"),Q=document.createElement("b");if(K.className="costRow",X.textContent=x,j){let st=document.createElement("small");st.textContent=j,X.append(st)}return Q.textContent=W===null?"On request":xi(W),K.append(X,Q),K});vt("breakdown").replaceChildren(...U,vt("grandTotal").parentElement),vt("estimateTitle").textContent=O.incomplete?"Known subtotal":"Rough estimate",vt("grandTotal").textContent=xi(O.total)}vt("quoteTime").hidden=!i.leadTime,vt("quoteTime").textContent=i.leadTime;let F=vt("makeContact"),H=i.mode==="shop",A=!Vr&&!H&&!!i.orderEndpoint&&!O.blocked;vt("orderForm").hidden=!A||a,vt("orderDone").hidden=!A||!a,e.querySelector(".attachments").hidden=A||!!O.blocked,F.classList.toggle("quiet",A),A&&b();let c=H?i.shopUrl:Jc(i,E,M);F.hidden=!c;let v=!H&&!O.blocked&&(A||!!c),L=!v||d(),C=vt("consentBox");if(C.hidden=!v,v){let U=A?vt("orderSend"):F;C.nextElementSibling!==U&&U.before(C)}vt("consentHint").hidden=L,vt("orderSend").disabled=l||!L,F.setAttribute("aria-disabled",String(!L)),c&&L?F.href=c:F.removeAttribute("href"),H?F.target="_blank":F.removeAttribute("target"),vt("attachmentTitle").textContent=H||!c?"Two files for your custom lamp":"Please attach two files to your email",F.textContent=H?"Visit external shop \u2197":A?"Or use an email draft \u2197":"Request a quote by email \u2197",vt("howTo").textContent=H?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":A?"The email draft opens in your mail program. Add your files yourself.":c?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,h=null,u=!1,p=null,d=()=>vt("agreePrivacy").checked&&vt("agreeTerms").checked;for(let w of e.querySelectorAll("[data-legal]"))w.href=Nd+w.dataset.legal;function m(){vt("orderProjectMark").textContent=p?"\u2713":"+",vt("orderProjectNote").hidden=!!p,vt("orderProjectName").hidden=!p,vt("orderProjectName").textContent=p?p.name+" \xB7 "+(p.size/1048576).toFixed(1)+" MB":"",vt("orderProjectAdd").hidden=!!p,vt("orderProjectRemove").hidden=!p}vt("orderProject").addEventListener("change",w=>{let P=w.target.files[0];if(w.target.value="",!P)return;let T=vt("orderStatus");if(!/\.3mf$/i.test(P.name)){T.textContent="Please choose a .3mf project file.";return}if(P.size>Ud){T.textContent="This file is larger than 25 MB. Please send it by email instead.";return}T.textContent="",p=P,m(),vt("orderProjectRemove").focus()}),vt("orderProjectRemove").addEventListener("click",()=>{p=null,m(),vt("orderProject").focus()});let f=8*1024*1024;async function b(){let w=null;try{w=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}h=w&&w.size<=f?w:null,vt("orderPhotoRow").hidden=!h,h?u||(vt("orderPhoto").checked=!0,u=!0):(vt("orderPhoto").checked=!1,u=!1)}async function _(w){if(w.preventDefault(),l||!i?.orderEndpoint||!d())return;let P=vt("orderStatus"),T=vt("orderName").value.trim(),E=vt("orderEmail").value.trim();if(!T){P.textContent="Please enter your name.",vt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(E)){P.textContent="Please enter a valid email address.",vt("orderEmail").focus();return}let D=n(),O=r(D),y=D.design||Hr(D.p,D.d,D.housing),M=new FormData;M.set("name",T),M.set("email",E),M.set("message",vt("orderMessage").value.trim()),M.set("offer",vt("offer").value.trim()),M.set("language",globalThis.I18n?.lang||"en"),M.set("designTitle",y.title),M.set("summary",ua(y,O,vt("offer").value)),M.set("estimateTotal",O.reason?"":(O.total/100).toFixed(2)),M.set("design",D.spec?D.json():ir(D.p)),M.set("sourceUrl",location.origin+location.pathname),M.set("trap",vt("orderTrap").value),M.set("privacy","yes"),M.set("terms","yes"),M.set("policyVersion",Dd),vt("orderPhoto").checked&&h&&M.set("photo",h,"photo"),p&&M.set("project",p,p.name);let F=new AbortController,H=setTimeout(()=>F.abort(),p?18e4:45e3),A=vt("orderSend");l=!0,A.disabled=!0,A.setAttribute("aria-busy","true"),P.textContent="";try{let c=await fetch(i.orderEndpoint,{method:"POST",body:M,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:F.signal}),v=await c.json().catch(()=>null);if(!c.ok||!v?.ok||typeof v.reference!="string")throw Error("failed");a=!0,vt("orderRef").textContent=v.reference,vt("orderForm").hidden=!0,vt("orderDone").hidden=!1,vt("orderDone").focus()}catch{P.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(H),l=!1,A.disabled=!d(),A.removeAttribute("aria-busy")}}vt("orderForm").addEventListener("submit",_);for(let w of["agreePrivacy","agreeTerms"])vt(w).addEventListener("change",()=>g());function g(){if(vt("maker")&&(vt("maker").hidden=!i||s),vt("miniMaker")&&(vt("miniMaker").hidden=!i||!s),vt("priceButton")&&(vt("priceButton").hidden=!i),vt("printChoice")&&(vt("printChoice").hidden=!i),!i)return;let w=n(),P=r(w),T=P.blocked?P.blocked:P.reason?"Quote":(P.incomplete?"From ":"")+xi(P.total);for(let E of document.querySelectorAll("[data-price]"))E.textContent!==T&&(E.textContent=T);vt("priceButton")?.removeAttribute("aria-label");for(let E of document.querySelectorAll("[data-action-text]"))E.textContent=P.blocked?"See size limit":P.reason?"Individual quote":"View estimate";for(let E of document.querySelectorAll("[data-estimate],#freeFiles"))E.disabled=w.busy;e.open&&o(w,P)}function R(){if(!i||n().busy)return;a=!1,u=!1,vt("orderStatus").textContent="",m();let w=n();o(w,r(w)),vt("fileStatus").textContent="",vt("requestDetails").open=!1,vt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function S(){e.open&&e.close(),n().print?n().print():vt("printFiles").click()}return vt("foldMaker")&&(vt("foldMaker").onclick=()=>{s=!0,g(),vt("miniMaker").focus()}),vt("freeFiles")&&(vt("freeFiles").onclick=S),vt("backPrint").onclick=S,vt("offer").oninput=g,vt("backEdit").onclick=vt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",w=>{w.target.closest("[data-estimate]")&&R()}),vt("exportSettings").onclick=()=>{let{p:w,d:P,housing:T,spec:E,json:D}=n(),O=E?"Luma_Design.json":"Luma_"+Hr(w,P,T).title.split(" ")[0]+"_"+P.w+"x"+P.h+"_Settings.json";t(O,new Blob([E?D():ir(w)],{type:"application/json"})),vt("fileStatus").textContent="Downloaded "+O+". The photo is separate."},vt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(vt("quoteText").textContent),vt("quoteStatus").textContent="Request copied."}catch{vt("requestDetails").open=!0;let w=vt("quoteText"),P=window.getSelection();w.focus(),P.selectAllChildren(w),vt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},vt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([vt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},Vr||Fd().then(w=>{i=w,!i&&w===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),g()}),g}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=S=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[S]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=S=>Number.isInteger(S.i)&&S.i>=0&&S.i<=32,o=S=>S.i===5||S.i>=8&&S.i<=14&&S.i!==9||S.i>=26&&S.i<=31;function a(S,w){for(let[P,[T,E,D]]of Object.entries(s)){let O=Object.hasOwn(S,P)?S[P]:i[P];if(!Number.isFinite(O)||O<T||O>E||P==="look"&&!Number.isInteger(O)||P==="nozzle"&&![.2,.4].includes(O))throw Error("Invalid colour settings.");w[P]=O}for(let P of["strongDots","cluster"]){if(Object.hasOwn(S,P)&&typeof S[P]!="boolean")throw Error("Invalid colour settings.");w[P]=S[P]??!1}w.colour=r(w)&&S.colour===!0}function l(S,{heading:w,segments:P,range:T,checkbox:E,note:D,proof:O,spacing:y}){return w("Bambu CMYK lithophane")+D("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+D("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+P("look",[["Classic",0],["Balanced",1],["Rich",2]])+D(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][S.look])+T("ink","Colour dose")+"<details><summary>Filament balance</summary>"+T("cyan","Cyan")+T("magenta","Magenta")+T("yellow","Yellow")+D("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+E("strongDots","Use wider colour patches")+"</details>"+T("blend","Colour dither")+P("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(y||T("pitch","Image spacing"))+(O||"")+D("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let h=(S,w)=>S.map(P=>Math.round(Math.max(0,Math.min(1,(P/255-.5)*w+.5))*255));function u(S,w){let P=S.findIndex(([E])=>E===w);if(P<0)return"";let T=(E,D,O)=>S[E]?'<button class="'+O+'" data-tab="'+S[E][0]+'">'+D+": "+S[E][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+T(P-1,"Previous","stepBack")+"<small>Step "+(P+1)+" of "+S.length+"</small>"+T(P+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],d="bambu";try{let S=localStorage.getItem("lumaSlicer");p.some(([w])=>w===S)&&(d=S)}catch{}let m={project:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};m.parts=m.project;function f(S){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([w,P])=>'<button data-slicer="'+w+'" aria-pressed="'+(w===d)+'">'+P+"</button>").join("")+'</div><ol class="slicerSteps">'+m[S][d].map(w=>"<li>"+w+"</li>").join("")+"</ol>"+(d==="orca"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let b=S=>'<ul class="readyList" aria-label="Before you download">'+S.map(([w,P])=>'<li class="'+(w?"ok":"todo")+'"><span aria-hidden="true">'+(w?"\u2713":"!")+"</span>"+P+"</li>").join("")+"</ul>",_=(S,w)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+S.map(([P,T])=>"<li><b>"+P+"</b><span>"+(T||"")+"</span></li>").join("")+'</ul><p class="sub">'+w+"</p></section>",g=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>',R=(S,w,P)=>`LUMA    /    COMPLETE DOWNLOAD

Design \u2013 `+S+`

This ZIP holds everything needed to see and print exactly this design.

`+(w?`Print files: the files for your slicer.
`:`Print files: this design has no printable file yet.
`)+`Design: the Luma design file with every setting and your photos.
`+(P?`Photos: your original photos.
`:`Photos: no own photo was added, so the design uses a sample picture.
`)+`
To see exactly the same result, open Luma Studio, choose Open and select the design file from the Design folder.

Luma Studio \xA9 Mehregan Ebrahimi. All rights reserved. Personal, non-commercial use only. Copying, redistribution and commercial use are not permitted.
`;globalThis.LumaSettings={fileList:_,everything:g,everythingNotes:R,exportCentre:f,checklist:b,get slicer(){return d},setSlicer(S){if(p.some(([w])=>w===S)){d=S;try{localStorage.setItem("lumaSlicer",S)}catch{}}},stepNav:u,adjustedRgb:h,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:o,readColour:a,colourControls:l}})();var Gr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function fa(n,t,e=!1){return(e?["Fan","Front",null,null,null,null,"Parts","Relief",null,null]:n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((s,r)=>s?[[r,s]]:[])}function pa(n,t,e,i=!1){return fa(t,e,i).some(([s])=>s===n)?n:0}var Nx=vd(yh(),1);function ar(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,d=>Math.round(d*1e4)/1e4),r=[];for(let d=0;d<n.t.length;d+=3){let m=n.t[d],f=n.t[d+1],b=n.t[d+2];r.push(m,f,b)}for(let d=0;d<12;d++){let m=new Map,f=(g,R)=>g<R?g+":"+R:R+":"+g,b=(g,R)=>{let S=f(g,R);if(m.has(S))return;let w=s[3*g]-s[3*R],P=s[3*g+1]-s[3*R+1];if(Math.hypot(w,P)>e){let T=s.length/3;s.push((s[3*g]+s[3*R])/2,(s[3*g+1]+s[3*R+1])/2,(s[3*g+2]+s[3*R+2])/2),m.set(S,T)}};for(let g=0;g<r.length;g+=3)b(r[g],r[g+1]),b(r[g+1],r[g+2]),b(r[g+2],r[g]);if(!m.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let _=[];for(let g=0;g<r.length;g+=3){let R=r[g],S=r[g+1],w=r[g+2],P=m.get(f(R,S)),T=m.get(f(S,w)),E=m.get(f(w,R)),D=P!==void 0,O=T!==void 0,y=E!==void 0;D&&O&&y?_.push(R,P,E,P,S,T,E,T,w,P,T,E):D&&O?_.push(R,P,w,P,T,w,P,S,T):O&&y?_.push(S,T,R,T,E,R,T,w,E):y&&D?_.push(w,E,S,E,P,S,E,R,P):D?_.push(R,P,w,P,S,w):O?_.push(S,T,R,T,w,R):y?_.push(w,E,S,E,R,S):_.push(R,S,w)}r=_}let o=[],a=new Uint32Array(s.length/3),l=new Map;for(let d=0;d<s.length;d+=3){let m=t(s[d]*(i?1-.02/i:1),s[d+1],s[d+2]),f=m.map(_=>Math.round(_*1e5)).join("/");if(!m.every(Number.isFinite))throw Error("Invalid colour surface.");let b=l.get(f);b===void 0&&(b=o.length/3,l.set(f,b),o.push(...m)),a[d/3]=b}let h=[],u=new Map;for(let d=0;d<r.length;d+=3){let m=a[r[d]],f=a[r[d+1]],b=a[r[d+2]];if(m===f||f===b||m===b)continue;let _=[m,f,b].sort((g,R)=>g-R).join("/");if(u.has(_)){h[u.get(_)]=-1;continue}u.set(_,h.length),h.push(m,f,b)}let p=[];for(let d=0;d<h.length;d+=3)h[d]!==-1&&p.push(h[d],h[d+1],h[d+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(p)}}function ba(n){let t=new Float32Array(n.reduce((r,o)=>r+o.v.length,0)),e=new Uint32Array(n.reduce((r,o)=>r+o.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let o of r.t)e[s++]=o+i/3;i+=r.v.length}return{v:t,t:e}}function Zr(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let h=Math.min(i,a+r),u=n[t+a],p=a+1,d=-1/0,m=1/0;for(let f=p;f<=h;f++){let b=f-a,_=n[t+f]-u,g=_/b;if(g>=d&&g<=m&&(p=f),d=Math.max(d,(_-s)/b),m=Math.min(m,(_+s)/b),d>m)break}o[t+p]=1,l++,a=p}return l}function xh(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),h=new Uint8Array(a*l);for(let p=0;p<l;p++)for(let d=0;d<a;d++){let m=3*(p*i*s+d*e),f=o[m+t];f&&(h[p*a+d]=8*((t?o[m]:0)+(t>1?o[m+1]:0))+f)}let u=null;for(let p=0;p<5;p++){let d=h.slice(),m=[];for(let f=0;f<l;f++)for(let b=0;b<a;b++){let _=f*a+b,g=d[_];if(g===0)continue;let R=1;for(;b+R<a&&d[_+R]===g;)R++;let S=R,w=1,P=R;for(let T=1;f+T<l&&d[_+T*a]===g;T++){let E=1;for(;E<R&&d[_+T*a+E]===g;)E++;if(p===0&&E<R)break;R=E;let D=(T+1)*R;(p===1||D>P||D===P&&p===3)&&(S=R,w=T+1,P=D)}if(p===4){for(S=1;b+S<a&&d[_+S]===g;)S++;for(w=1;f+w<l;){let T=_+w*a;if(b&&d[T-1]===g||b+S<a&&d[T+S]===g)break;let E=0;for(;E<S&&d[T+E]===g;)E++;if(E<S)break;w++}}for(let T=0;T<w;T++)d.fill(0,_+T*a,_+T*a+S);m.push(b*e,b+S===a?s:(b+S)*e,f*i,f+w===l?r:(f+w)*i,g)}(u===null||m.length<u.length)&&(u=m)}return u}function ti(n,t=!1){let e=we(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.lightHeight-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function $r(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function rf(n,t,e,i,s){let r=(p,d)=>{let m=!1;for(let f=0,b=n.length-1;f<n.length;b=f++){let[_,g]=n[f],[R,S]=n[b];g>d!=S>d&&p<(R-_)*(d-g)/(S-g)+_&&(m=!m)}return m};if(![[t,e],[i,e],[i,s],[t,s]].every(([p,d])=>r(p,d)))return!1;let o=1e-8,a=t+o,l=i-o,h=e+o,u=s-o;for(let p=0,d=n.length-1;p<n.length;d=p++){let[m,f]=n[d],[b,_]=n[p];if(Math.max(m,b)<=a||Math.min(m,b)>=l||Math.max(f,_)<=h||Math.min(f,_)>=u)continue;let g=0,R=1;for(let[S,w,P,T]of[[m,b,a,l],[f,_,h,u]]){let E=w-S;if(E===0){if(S<=P||S>=T){R=-1;break}}else{let D=(P-S)/E,O=(T-S)/E;g=Math.max(g,Math.min(D,O)),R=Math.min(R,Math.max(D,O))}}if(g<R)return!1}return!0}function lr(n,t,e=!1,i=null){let s=i||ti(n,e),{m:r,n:o,u:a,v:l}=s,[h,u]=$r(n,s),p=new Uint8Array(r*o*3),d=t.rgb,m=new Float32Array((r+1)*(o+1));if(!d)throw Error("Choose a colour picture.");let f=zr(n),{ox:b=0,oy:_=0,full:g=s}=s,R=(t.w-1)/g.m,S=(t.h-1)/g.n,w=Int32Array.from({length:r+1},(D,O)=>3*Math.round((O+b)*R)),P=Int32Array.from({length:o+1},(D,O)=>3*t.w*Math.round((g.n-O-_)*S));for(let D=0;D<=o;D++)for(let O=0;O<=r;O++){let y=P[D]+w[O],M=d[y],F=d[y+1],H=d[y+2],A=(.72*Math.max(M,F,H)+.28*(.2126*M+.7152*F+.0722*H))/255;m[D*(r+1)+O]=n.lo+(n.hi-n.lo)*(1-A)}let T=n.blend??.78;function E(D,O){D+=b,O+=_;let y=n.cluster?2:1,M=Math.imul(Math.floor(D/(h*y))+4099*Math.floor(O/(u*y))+57,73244475);return M=Math.imul(M^M>>>16,73244475),.5+((M>>>0)/4294967296-.5)*T}for(let D=0,O;D<o;D=O){O=D+2*u>o?o:D+u;let y=n.shape===1?(Math.max(Math.abs(D-o/2),Math.abs(O-o/2))*2/o)**2:0;for(let M=0,F;M<r;M=F){if(F=M+2*h>r?r:M+h,n.colourOutline&&!rf(n.colourOutline,a*(M/r-.5),l*(D/o-.5),a*(F/r-.5),l*(O/o-.5))||n.shape===1&&(Math.max(Math.abs(M-r/2),Math.abs(F-r/2))*2/r)**2+y>1)continue;let H=0,A=0,c=0;for(let W=D;W<=O;W++){let j=W===D||W===O?.5:1;for(let K=M;K<=F;K++){let X=K===M||K===F?j*.5:j,Q=P[W]+w[K];H+=d[Q]*X,A+=d[Q+1]*X,c+=d[Q+2]*X}}let v=1/((F-M)*(O-D));H*=v,A*=v,c*=v;let L=f(H,A,c,E(M,D)),C=L&7,U=L>>3&7,x=L>>6;for(let W=D;W<O;W++)for(let j=M;j<F;j++){let K=(W*r+j)*3;p[K]=C,p[K+1]=U,p[K+2]=x}}}return{m:r,n:o,u:a,v:l,z:m,doses:p}}function Kr(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),h=(l*n.m+a)*3;i[s]=n.doses[h],i[s+1]=n.doses[h+1],i[s+2]=n.doses[h+2];let u=l*(n.m+1)+a,p=r-a,d=o-l,m=n.m+1,f=n.z;return(f[u]*(1-p)+f[u+1]*p)*(1-d)+(f[u+m]*(1-p)+f[u+m+1]*p)*d}function of(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let h of[0,s])r.push(-e+h,-i+h,l,e-h,-i+h,l,e-h,i-h,l,-e+h,i-h,l);function a(l,h,u,p){o.push(l,h,u,u,p,l)}for(let l=0;l<4;l++){let h=(l+1)%4;a(l,h,h+8,l+8),a(l+4,l+12,h+12,h+4),a(l,l+4,h+4,h),a(l+8,h+8,h+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function vh(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,h=t.compact?xh(n,e,...$r(t,n)):[],u=t.shape===1;if(!t.compact){let b=new Map;for(let _=0;_<r;_++){let g=new Map,R=-1,S=-1;for(let w=0;w<=s;w++){let P=(w+_*s)*3,T=0;if(w<s&&l[P+e]&&(!u||((Math.abs(w+.5-s/2)+.5)*2/s)**2+((Math.abs(_+.5-r/2)+.5)*2/r)**2<=1)&&(T=8*((e?l[P]:0)+(e>1?l[P+1]:0))+l[P+e]),S!==T){if(R>=0&&S>0){let E=(R*(s+1)+w)*64+S,D=b.get(E);D!==void 0?h[D+3]=_+1:(D=h.length,h.push(R,w,_,_+1,S)),g.set(E,D)}S=T,R=w}}b=g}}let p=h.length/5;if(!p)return null;let d=new Float32Array(p*24),m=new Uint32Array(p*36),f=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let b=0;b<p;b++){let _=b*5,g=o*(h[_]/s-.5),R=o*(h[_+1]/s-.5),S=a*(h[_+2]/r-.5),w=a*(h[_+3]/r-.5),P=h[_+4],T=i+.2+(P>>3)*.1,E=T+P%8*.1;d.set([g,S,T,R,S,T,R,w,T,g,w,T,g,S,E,R,S,E,R,w,E,g,w,E],24*b);for(let D=0;D<36;D++)m[b*36+D]=8*b+f[D]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:d,t:m}}function Jr(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(of(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>vh(t,n,r,i)})}else{let o=vh(t,n,r,i);o&&s.push(o)}return s}function bh(n,t,e,i,s,{m:r,n:o}){let{orb:a,angle:l,ri:h,R:u,zi:p,towerH:d,lightWidth:m,lightHeight:f}=t,b=p+d,_=n.colour?lr(n,e,i):null,g=[],R=[],S=0;for(let F of[!1,!0]){let H=F?Math.min(o,Math.ceil(f/1.35)):o,A=F?Math.min(r,Math.ceil(m/1.35)):r,c=(L,C,U,x)=>{g.push({v:L,a:C,size:U,z:x,start:S,inside:F}),S+=U},v=L=>Math.max(12,Math.round(A*Math.sin(L)));R.push(g.length),c(0,l,v(l),p),c(0,l,v(l),p+7.5);for(let L=0;L<H;L++){let C=l*(1-L/H);c(L/H,C,v(C))}c(1,0,1)}let w=new Float32Array(S*3),P=new Uint32Array(6*(S-2)),T=_?new Uint8Array(S*3):null,E=0;function D(F,H,A){let c=0,v=0;for(;c<F.size||v<H.size;){let L=F.start+c%F.size,C=H.start+v%H.size,x=(c+1)*H.size<=(v+1)*F.size?F.start+ ++c%F.size:H.start+ ++v%H.size;x===L||x===C||(P[E++]=L,P[E++]=A?C:x,P[E++]=A?x:C)}}for(let[F,H]of g.entries()){let{size:A,start:c,v,a:L,z:C,inside:U}=H;for(let x=0;x<A;x++){let W=x/A,j=2*Math.PI*(W-.5),K=(c+x)*3,X=0;if(!U){let xt=Math.round((1-v)*(e.h-1))*e.w+Math.round(W*(e.w-1)),yt=_?Kr(_,(W-.5)*m/_.u+.5,(v-.5)*f/_.v+.5,T,K):n.hi-(n.hi-n.lo)*e.p[xt]/255,bt=Math.min(v,1-v)*f;X=n.edge+(yt-n.edge)*Math.max(0,Math.min(1,(bt-n.band)/2)),T&&Math.min(bt,Math.min(W,1-W)*m)<n.band&&T.fill(0,K,K+3)}let Q=(a+X)*Math.sin(L),st=C!==void 0?U?h:u:!U&&L>Math.PI/2?Math.max(u,Q):Q;w[K]=st*Math.sin(j),w[K+1]=-st*Math.cos(j),w[K+2]=C??b+(a+X)*Math.cos(L)}F&&F!==R[1]&&D(g[F-1],H,U)}if(D(g[0],g[R[1]],!0),E!==P.length)throw Error("Globe topology mismatch");let O={v:w,t:P,ink:T},y=_&&!i&&s,M=[{idx:y?0:3,name:"White relief",...O}];if(y){let F=(H,A,c)=>{let v=l*(.5-A/f),L=2*Math.PI*H/m,C=(a+c)*Math.sin(v);return[C*Math.sin(L),-C*Math.cos(L),b+(a+c)*Math.cos(v)]};for(let H of Jr({...n,lazy:!1},_,O,0).slice(1))M.push(ar(H,F,{span:2.5}))}return{name:"Lithophane",idx:y?0:3,zone:"picture",orient:"z",mono:O,pieces:M}}function Qr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,h=n.shape===1,u=s+1,p=o/s,d=Math.max(2,Math.floor(.62/p)),m=.006,f=new Uint8Array(l.length),b=new Int32Array(r+1),_=new Int32Array(r+1),g=F=>h?o*.5*Math.sqrt(Math.max(0,1-(2*F/r-1)**2)):o*.5,R=0;for(let F=0;F<=r;F++){let H=g(F),A=F*u;if(b[F]=R,H<1e-5){_[F]=R++;continue}let c=h?Math.floor((.5-H/o)*s+1e-4):0,v=s-c;if(n.compact){let W=h&&v-c>2?1:0;W&&(f[A+c]=f[A+v]=1,R+=2),R+=Zr(l,A,c+W,v-W,.01,Math.max(1,Math.floor(1.6/p)),f),_[F]=R-1;continue}let L=c,C=0,U=-1/0,x=1/0;f[A+c]=1,R++;for(let W=c+1;W<=v;W++){let j=W-L,K=l[A+W]-l[A+L],X=K/j;j>1&&(X<U||X>x||j>d||h&&(W===c+2||W===v))&&(L=W-1,f[A+L]=1,R++,U=-1/0,x=1/0),C=l[A+W]-l[A+L],U=Math.max(U,(C-m)/(W-L)),x=Math.min(x,(C+m)/(W-L))}f[A+v]=1,_[F]=R++}let S=[];for(let F=b[0];F<=_[0];F++)S.push(F);for(let F=1;F<r;F++)S.push(_[F]);for(let F=_[r];F>=b[r];F--)S.push(F);for(let F=r-1;F>0;F--)S.push(b[F]);let w=S.length,P=new Float32Array(3*(R+(i?3:1)*w+1)),T=new Uint32Array(3*(2*R+(i?6:2)*w-2)),E=0,D=0;function O(F,H,A){P[E++]=F,P[E++]=H,P[E++]=e+A}function y(F,H,A){T[D++]=F,T[D++]=H,T[D++]=A}for(let F=0;F<=r;F++){let H=g(F),A=a*(F/r-.5),c=F*u;if(H<1e-5)O(0,A,l[c+(s>>1)]);else for(let x=0;x<=s;x++){if(!f[c+x])continue;let W=Math.max(-H,Math.min(H,(x/s-.5)*o));O(W,A,l[c+x])}if(F===0)continue;let v=b[F-1],L=b[F],C=_[F-1],U=_[F];for(;v<C||L<U;)L===U||v<C&&P[3*(v+1)]-P[3*L]<=P[3*(L+1)]-P[3*v]?(y(v,v+1,L),v++):(y(v,L+1,L),L++)}if(i){let F=0;for(let H of[Math.min(.11,n.band*.25),n.band]){let A=E/3;for(let c=0;c<w;c++){let v=3*S[c];O(P[v]*((o+2*H)/(o+2*F)),P[v+1]*((a+2*H)/(a+2*F)),n.edge)}for(let c=0;c<w;c++){let v=(c+1)%w;y(S[c],A+c,A+v),y(S[c],A+v,S[v])}for(let c=0;c<w;c++)S[c]=A+c;F=H}}let M=E/3;for(let F of S)O(P[3*F],P[3*F+1],0);O(0,0,0);for(let F=0;F<w;F++){let H=(F+1)%w;y(S[F],M+F,M+H),y(S[F],M+H,S[H]),y(M+w,M+H,M+F)}if(E!==P.length||D!==T.length)throw Error("Relief triangulation failed.");return{v:P,t:T}}function Mh(n,t,e,i,s){if(t.tube)return af(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:h}=t,u=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let d=p/i;for(let m=0;m<=e;m++){let f=m/e,b=l?a-Math.hypot((f-.5)*r,(d-.5)*o):Math.min(r*Math.min(f,1-f),o*Math.min(d,1-d));u[p*(e+1)+m]=s(f,d,b)}}return Qr(n,{m:e,n:i,u:r,v:o,z:u},h,!1)}function af(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,h=new Float32Array(e*l),u=new Uint8Array(h.length),p=new Uint32Array(e+1),d=Math.max(2,Math.floor(.82*i/a)),m=.006,f=0;for(let w=0;w<e;w++){let P=w*l;p[w]=f;let T=0,E=-1/0,D=1/0;u[P]=1,f++,h[P]=n.edge;for(let O=1;O<=i;O++){let y=O/i,M=s(w/e,y,a*Math.min(y,1-y)),F=Math.max(0,a*(1-y)-n.band);if(h[P+O]=O===i?n.edge:Math.min(h[P+O-1]+.92*a/i,Math.max(M,n.edge-.92*F)),n.compact)continue;let H=O-T,A=(h[P+O]-h[P+T])/H;H>1&&(A<E||A>D||H>d)&&(T=O-1,u[P+T]=1,f++,E=-1/0,D=1/0);let c=h[P+O]-h[P+T];E=Math.max(E,(c-m)/(O-T)),D=Math.min(D,(c+m)/(O-T))}n.compact?f+=Zr(h,P,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),u)-1:(u[P+i]=1,f++)}p[e]=f;let b=new Float32Array(3*(f+2*e)),_=new Uint32Array(3*(2*f+4*e)),g=0,R=0,S=(w,P,T)=>{_[R++]=w,_[R++]=P,_[R++]=T};for(let w=0;w<e;w++){let P=2*Math.PI*(w/e-.5),T=Math.sin(P),E=-Math.cos(P);for(let D=0;D<=i;D++)if(u[w*l+D]){let O=r+t.bulge(D/i)+h[w*l+D];b[g++]=O*T,b[g++]=O*E,b[g++]=o+a*D/i}for(let D=0;D<2;D++){let O=3*(f+w+e*D);b[O]=r*T,b[O+1]=r*E,b[O+2]=o+D*a}}for(let w=0;w<e;w++){let P=(w+1)%e,T=p[w+1]-1,E=p[P+1]-1,D=f+w,O=f+P,y=p[w],M=p[P];for(S(y,D,O),S(y,O,M),S(E,O+e,D+e),S(E,D+e,T),S(D,D+e,O),S(O,D+e,O+e);y<T||M<E;)M===E||y<T&&b[3*(y+1)+2]-b[3*M+2]<=b[3*(M+1)+2]-b[3*y+2]?(S(y,M,y+1),y++):(S(y,M,M+1),M++)}if(R!==_.length)throw Error("Sleeve triangulation failed.");return{v:b,t:_}}function Dn(n,t=!1){if(n.colour&&!t){let u=ti(n);return{m:u.m,n:u.n,step:u.u/u.m,limited:!1}}let e=we(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),h=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=h=2*Math.floor(l/2)),{m:l,n:h,step:i/l,limited:a>o+5e-6}}function cr(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:h,circle:u,tube:p,bulge:d}=we(n),{m,n:f}=Dn(n,e);if(n.shape===3)return bh(n,we(n),t,e,i,{m,n:f});let b,_,g=0,R=0,S=!!n.colour;if(S&&!e){if(p){let L=we(n),C={...n,shape:0,w:L.lightWidth,h:L.h,vertical:!1,lazy:!1},U=cr(C,t,!1,i),x=we(C).D,W=(K,X,Q)=>{let st=2*Ne*K/L.lightWidth,xt=L.ri+L.bulge(X/L.h+.5)+Q-x;return[xt*Math.sin(st),-xt*Math.cos(st),L.zi+X+L.h/2]},j=U.pieces.map(K=>ar(K,W,{seamWidth:L.lightWidth}));return{...U,orient:"z",pieces:j,mono:ba(j)}}let A=lr(n,t),c=Qr(n,A,l,u||!i),v=i?Jr(n,A,c,l):[{idx:3,...c}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:c,pieces:v}}let w=S?new Uint8Array((m+1)*(f+1)*3):null,P=(A,c)=>Math.max(0,Math.min(t.w-1,Math.round(A*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-c)*(t.h-1)))),T=S?lr(n,t,!0):null;function E(A,c,v){if(v<=n.band+1e-4)return n.edge;if(S)return Kr(T,(A-.5)*(p?we(n).lightWidth:r)/T.u+.5,(c-.5)*s/T.v+.5,w,g);let L=t.p[P(A,c)]/255,C=n.lo+(1-L)*(n.hi-n.lo);return n.edge+(C-n.edge)*Math.min(1,(v-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!S&&!e&&(n.compact||m*f>36e5)){let A=Mh(n,we(n),m,f,E);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:A,pieces:[{idx:3,...A}]}}let D=(A,c,v)=>(b[g++]=A,b[g++]=c,b[g++]=v,g/3-1),O=(A,c,v)=>{_[R++]=A,_[R++]=c,_[R++]=v},y=(A,c,v,L)=>{O(A,v,L),O(A,L,c)},M=[];if(u){let A=Math.ceil(m/2),c=Array.from({length:A},(x,W)=>4*Math.ceil(Ne*(W+1)*.5)),v=c.reduce((x,W)=>x+W,0),L=c[A-1];b=new Float32Array(3*(2+v+L)),_=new Uint32Array(3*(2*v+2*L)),D(0,0,l+E(.5,.5,o));let C=0,U=0;for(let x=0;x<A;x++){let W=g/3,j=o*(x+1)/A,K=c[x];for(let X=0;X<K;X++){let Q=2*Ne*X/K,st=j*Math.cos(Q),xt=j*Math.sin(Q);D(st,xt,l+E(st/r+.5,xt/r+.5,o-j))}if(x){let X=0,Q=0;for(;X<U||Q<K;)(Q+1)*U<=(X+1)*K?(O(C+X%U,W+Q%K,W+(Q+1)%K),Q++):(O(C+X%U,W+Q%K,C+(X+1)%U),X++)}else for(let X=0;X<K;X++)O(0,W+X,W+(X+1)%K);U=K,C=W}for(let x=0;x<L;x++)M.push(C+x)}else{let A=p?new Float64Array(m):null,c=p?m:m+1,v=2*(m+f),L=c*(f+1)+(p?2*m:v+1);b=new Float32Array(L*3),_=new Uint32Array(3*(2*m*f+(p?6*m:3*v)));for(let C=0;C<=f;C++)for(let U=0;U<c;U++){let x=U/m,W=C/f;if(p){let j=E(x,W,s*Math.min(W,1-W)),K=Math.max(0,s*(1-W)-n.band),X=C?Math.min(A[U]+.92*s/f,Math.max(j,n.edge-.92*K)):n.edge;A[U]=X;let Q=2*Ne*(x-.5),st=a+d(W)+X;D(st*Math.sin(Q),-st*Math.cos(Q),h+W*s)}else D((x-.5)*r,(W-.5)*s,l+E(x,W,Math.min(r*Math.min(x,1-x),s*Math.min(W,1-W))));if(C<f&&U<m){let j=C*c+U,K=C*c+(U+1)%c;O(j,K,j+c),O(K,K+c,j+c)}}if(p){let C=g/3;for(let U=0;U<2;U++)for(let x=0;x<m;x++){let W=2*Ne*(x/m-.5);D(a*Math.sin(W),-a*Math.cos(W),h+U*s)}for(let U=0;U<m;U++){let x=(U+1)%m,W=C+U,j=C+x;y(U,x,W,j),y(f*m+x,f*m+U,j+m,W+m),O(W,W+m,j),O(j,W+m,j+m)}}else{for(let C=0;C<m;C++)M.push(C);for(let C=0;C<f;C++)M.push(C*c+m);for(let C=m;C>0;C--)M.push(f*c+C);for(let C=f;C>0;C--)M.push(C*c)}}if(!p){let A=g/3;for(let v of M)D(b[3*v],b[3*v+1],l);let c=D(0,0,l);for(let v=0;v<M.length;v++){let L=(v+1)%M.length;y(M[v],M[L],A+v,A+L),O(c,A+L,A+v)}}if(g!==b.length||R!==_.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:b,t:_,ink:w},pieces:[{idx:3,v:b,t:_}]}}function Ma(n){return{...n,shape:1,d:n.diam-8,edge:1.75,band:3,colour:0,vertical:!1,brace:!1}}function wh(n,t,e=!1){let i=Ma(n),s=cr(i,t,e),r=we(i).D,o=we(n).zt+1.7,{v:a}=s.mono,l=e?new Float32Array(a.length/3):null;for(let h=2;h<a.length;h+=3)l&&(l[(h-2)/3]=a[h]-r),a[h]+=o-r;return l&&(s.mono.th=l),s.name="Top photo",s}function wa(n){let t=Dn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Dn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function to(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...hr(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var ps="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",zi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function hr(n){let t=we(n);return t.tea?[["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],...t.globe?[]:n.shape===2&&n.lunaTop?[["Printed",1,"Photo top ring",yn[n.style]],["Printed",1,"Top photo","White \xB7 relief up"]]:[["Printed",1,t.tube?"Top cap":"Snap bezel",yn[n.style]]],["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?Sn:wn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,zi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Sa(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function Ta(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function ur(n){let t=we(n),e=Dn(n),i=new Map;if(n.colour){let s=ti(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${rn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Wn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${rn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+Zc(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+ge(t.A*2)+" \xD7 "+ge(t.zt+3.75):ge(t.A*2)+" \xD7 "+ge(t.B*2)+" \xD7 "+ge(t.F)} without stand
Pattern   ${yn[n.style]} | ${(t.tube?Sn:wn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+ge(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping edge fully before tightening.
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${yi(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Sa(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${Ta(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.globe?"Print opening down. Use removable supports for the underside and inner crown. Check that they fit through the neck.":t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":zi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${ps}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${t.globe?"Seat the opal diffuser first. Lower the globe onto the outer seat. Lift the lamp by its base.":n.shape===2&&n.lunaTop?"Fit both sleeves and the lift-off ring. Lower the top photo into the recess with its relief facing up. Remove the loose disc before moving the lamp.":n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Sh(n,t,e,i,s){let r=zr(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return nr(o,a,l,s).map(jc)}function fr(n){let t=we(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Wn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.globe?"Seat the opal sleeve. Lower the globe over it into the outer groove.":n.shape===2&&n.lunaTop?"Fit both sleeves. Seat the ring, then lower the top photo in relief up.":t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var dr=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Ea(n,t,e){let i=we(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${rn[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${rn[n.shape]}</h1>${i.tea?"<p>"+Wn+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:zi(i.tube)} \u2197</a><p>${ps}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${fr(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${dr(o)}</b> \xB7 ${dr(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${hr(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${dr(a)}</td><td>${dr(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${dr(t)}</pre></html>`}var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lf=0,Th=1,cf=2;var Tu=1,hf=2,oi=3,Ii=0,en=1,ai=2,Pi=0,Is=1,Eh=2,Ah=3,Ch=4,uf=5,qi=100,df=101,ff=102,pf=103,mf=104,gf=200,_f=201,yf=202,xf=203,sl=204,rl=205,vf=206,bf=207,Mf=208,wf=209,Sf=210,Tf=211,Ef=212,Af=213,Cf=214,ol=0,al=1,ll=2,Ns=3,cl=4,hl=5,ul=6,dl=7,Eu=0,Pf=1,Rf=2,Ri=0,If=1,Lf=2,Df=3,Uf=4,Nf=5,Ff=6,kf=7;var Au=300,Fs=301,ks=302,fl=303,pl=304,Ko=306,ml=1e3,$i=1001,gl=1002,An=1003,Of=1004;var eo=1005;var On=1006,Aa=1007;var Ki=1008;var ui=1009,Cu=1010,Pu=1011,Sr=1012,yc=1013,Ji=1014,li=1015,Ir=1016,xc=1017,vc=1018,Os=1020,Ru=35902,Iu=1021,Lu=1022,zn=1023,Du=1024,Uu=1025,Ls=1026,zs=1027,Nu=1028,bc=1029,Fu=1030,Mc=1031;var wc=1033,So=33776,To=33777,Eo=33778,Ao=33779,_l=35840,yl=35841,xl=35842,vl=35843,bl=36196,Ml=37492,wl=37496,Sl=37808,Tl=37809,El=37810,Al=37811,Cl=37812,Pl=37813,Rl=37814,Il=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Fl=37820,kl=37821,Co=36492,Ol=36494,zl=36495,ku=36283,Bl=36284,Hl=36285,Vl=36286;var Ro=2300,Gl=2301,Ca=2302,Ph=2400,Rh=2401,Ih=2402;var zf=3200,Bf=3201;var Ou=0,Hf=1,qn="",En="srgb",Ui="srgb-linear",Sc="display-p3",Jo="display-p3-linear",Io="linear",Ee="srgb",Lo="rec709",Do="p3";var ms=7680;var Lh=519,Vf=512,Gf=513,Wf=514,zu=515,Xf=516,Yf=517,qf=518,jf=519,Dh=35044;var Uh="300 es",ci=2e3,Uo=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,br=Math.PI/180,Tr=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function Tc(n,t){return(n%t+t)%t}function Zf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $f(n,t,e){return n!==t?(e-n)/(t-n):0}function Mr(n,t,e){return(1-e)*n+e*t}function Kf(n,t,e,i){return Mr(n,t,1-Math.exp(-e*i))}function Jf(n,t=1){return t-Math.abs(Tc(n,t*2)-t)}function Qf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function tp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ep(n,t){return n+Math.floor(Math.random()*(t-n+1))}function np(n,t){return n+Math.random()*(t-n)}function ip(n){return n*(.5-Math.random())}function sp(n){n!==void 0&&(Nh=n);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rp(n){return n*br}function op(n){return n*Tr}function ap(n){return(n&n-1)===0&&n!==0}function lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),u=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*p,l*d,a*h);break;case"YZY":n.set(l*d,a*u,l*p,a*h);break;case"ZXZ":n.set(l*p,l*d,a*u,a*h);break;case"XZX":n.set(a*u,l*f,l*m,a*h);break;case"YXY":n.set(l*m,a*u,l*f,a*h);break;case"ZYZ":n.set(l*f,l*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bu={DEG2RAD:br,RAD2DEG:Tr,generateUUID:Ys,clamp:tn,euclideanModulo:Tc,mapLinear:Zf,inverseLerp:$f,lerp:Mr,damp:Kf,pingpong:Jf,smoothstep:Qf,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:op,isPowerOfTwo:ap,ceilPowerOfTwo:lp,floorPowerOfTwo:cp,setQuaternionFromProperEuler:hp,normalize:on,denormalize:Ps},re=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],p=i[7],d=i[2],m=i[5],f=i[8],b=s[0],_=s[3],g=s[6],R=s[1],S=s[4],w=s[7],P=s[2],T=s[5],E=s[8];return r[0]=o*b+a*R+l*P,r[3]=o*_+a*S+l*T,r[6]=o*g+a*w+l*E,r[1]=h*b+u*R+p*P,r[4]=h*_+u*S+p*T,r[7]=h*g+u*w+p*E,r[2]=d*b+m*R+f*P,r[5]=d*_+m*S+f*T,r[8]=d*g+m*w+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=u*o-a*h,d=a*l-u*r,m=h*r-o*l,f=e*p+i*d+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/f;return t[0]=p*b,t[1]=(s*h-u*i)*b,t[2]=(a*i-s*o)*b,t[3]=d*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=m*b,t[7]=(i*l-h*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new ae;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){let n=No("canvas");return n.style.display="block",n}var Fh={};function Po(n){n in Fh||(Fh[n]=!0,console.warn(n))}function dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function fp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var kh=new ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oh=new ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pr={[Ui]:{transfer:Io,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[En]:{transfer:Ee,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jo]:{transfer:Io,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Oh),fromReference:n=>n.applyMatrix3(kh)},[Sc]:{transfer:Ee,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Oh),fromReference:n=>n.applyMatrix3(kh).convertLinearToSRGB()}},mp=new Set([Ui,Jo]),pe={enabled:!0,_workingColorSpace:Ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=pr[t].toReference,s=pr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return pr[n].primaries},getTransfer:function(n){return n===qn?Io:pr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(pr[t].luminanceCoefficients)}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,Wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=No("canvas")),gs.width=t.width,gs.height=t.height;let i=gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ia(s[o].image)):r.push(Ia(s[o]))}else r=Ia(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,bn=class n extends di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=On,o=Ki,a=zn,l=ui,h=n.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ys(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ml:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ml:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Au;bn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],d=l[1],m=l[5],f=l[9],b=l[2],_=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-b)<.01&&Math.abs(f-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+b)<.1&&Math.abs(f+_)<.1&&Math.abs(h+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,w=(m+1)/2,P=(g+1)/2,T=(u+d)/4,E=(p+b)/4,D=(f+_)/4;return S>w&&S>P?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=E/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=E/r,s=D/r),this.set(i,s,r,e),this}let R=Math.sqrt((_-f)*(_-f)+(p-b)*(p-b)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(_-f)/R,this.y=(p-b)/R,this.z=(d-u)/R,this.w=Math.acos((h+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends di{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ko=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],u=i[s+2],p=i[s+3],d=r[o+0],m=r[o+1],f=r[o+2],b=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=f,t[e+3]=b;return}if(p!==b||l!==d||h!==m||u!==f){let _=1-a,g=l*d+h*m+u*f+p*b,R=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let P=Math.sqrt(S),T=Math.atan2(P,g*R);_=Math.sin(_*T)/P,a=Math.sin(a*T)/P}let w=a*R;if(l=l*_+d*w,h=h*_+m*w,u=u*_+f*w,p=p*_+b*w,_===1-a){let P=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=P,h*=P,u*=P,p*=P}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],p=r[o],d=r[o+1],m=r[o+2],f=r[o+3];return t[e]=a*f+u*p+l*m-h*d,t[e+1]=l*f+u*d+h*p-a*m,t[e+2]=h*f+u*m+a*d-l*p,t[e+3]=u*f-a*p-l*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),p=a(r/2),d=l(i/2),m=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*u*p+h*m*f,this._y=h*m*p-d*u*f,this._z=h*u*f+d*m*p,this._w=h*u*p-d*m*f;break;case"YXZ":this._x=d*u*p+h*m*f,this._y=h*m*p-d*u*f,this._z=h*u*f-d*m*p,this._w=h*u*p+d*m*f;break;case"ZXY":this._x=d*u*p-h*m*f,this._y=h*m*p+d*u*f,this._z=h*u*f+d*m*p,this._w=h*u*p-d*m*f;break;case"ZYX":this._x=d*u*p-h*m*f,this._y=h*m*p+d*u*f,this._z=h*u*f-d*m*p,this._w=h*u*p+d*m*f;break;case"YZX":this._x=d*u*p+h*m*f,this._y=h*m*p+d*u*f,this._z=h*u*f-d*m*p,this._w=h*u*p-d*m*f;break;case"XZY":this._x=d*u*p-h*m*f,this._y=h*m*p-d*u*f,this._z=h*u*f+d*m*p,this._w=h*u*p+d*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],p=e[10],d=i+a+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>p){let m=2*Math.sqrt(1+i-a-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>p){let m=2*Math.sqrt(1+a-i-p);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-s*a,this._w=o*u-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),p=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=o*p+this._w*d,this._x=i*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*h+o*p-a*u,this.y=i+l*u+a*h-r*p,this.z=s+l*p+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new J,zh=new Bn,jn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),io.subVectors(this.max,mr),_s.subVectors(t.a,mr),ys.subVectors(t.b,mr),xs.subVectors(t.c,mr),Mi.subVectors(ys,_s),wi.subVectors(xs,ys),Bi.subVectors(_s,xs);let e=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Bi.y,Bi.x,0];return!Da(e,_s,ys,xs,io)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,_s,ys,xs,io))?!1:(so.crossVectors(Mi,wi),e=[so.x,so.y,so.z],Da(e,_s,ys,xs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new J,new J,new J,new J,new J,new J,new J,new J],Un=new J,no=new jn,_s=new J,ys=new J,xs=new J,Mi=new J,wi=new J,Bi=new J,mr=new J,io=new J,so=new J,Hi=new J;function Da(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hi.fromArray(n,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),h=e.dot(Hi),u=i.dot(Hi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var yp=new jn,gr=new J,Ua=new J,Er=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Ua)),this.expandByPoint(gr.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new J,Na=new J,ro=new J,Si=new J,Fa=new J,oo=new J,ka=new J,Ar=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Na.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Si.dot(this.direction),l=-Si.dot(ro),h=Si.lengthSq(),u=Math.abs(1-o*o),p,d,m,f;if(u>0)if(p=o*l-a,d=o*a-l,f=r*u,p>=0)if(d>=-f)if(d<=f){let b=1/u;p*=b,d*=b,m=p*(p+o*d+2*a)+d*(o*p+d+2*l)+h}else d=r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+h;else d=-r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+h;else d<=-f?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+h):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+h);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Na).addScaledVector(ro,d),m}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){Fa.subVectors(e,t),oo.subVectors(i,t),ka.crossVectors(Fa,oo);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(oo.crossVectors(Si,oo));if(l<0)return null;let h=a*this.direction.dot(Fa.cross(Si));if(h<0||l+h>o)return null;let u=-a*Si.dot(ka);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,s,r,o,a,l,h,u,p,d,m,f,b,_){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,u,p,d,m,f,b,_)}set(t,e,i,s,r,o,a,l,h,u,p,d,m,f,b,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=u,g[10]=p,g[14]=d,g[3]=m,g[7]=f,g[11]=b,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*p,f=a*u,b=a*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=m+f*h,e[5]=d-b*h,e[9]=-a*l,e[2]=b-d*h,e[6]=f+m*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*p,f=h*u,b=h*p;e[0]=d+b*a,e[4]=f*a-m,e[8]=o*h,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=m*a-f,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*p,f=h*u,b=h*p;e[0]=d-b*a,e[4]=-o*p,e[8]=f+m*a,e[1]=m+f*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*p,f=a*u,b=a*p;e[0]=l*u,e[4]=f*h-m,e[8]=d*h+b,e[1]=l*p,e[5]=b*h+d,e[9]=m*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*h,f=a*l,b=a*h;e[0]=l*u,e[4]=b-d*p,e[8]=f*p+m,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=m*p+f,e[10]=d-b*p}else if(t.order==="XZY"){let d=o*l,m=o*h,f=a*l,b=a*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=d*p+b,e[5]=o*u,e[9]=m*p-f,e[2]=f*p-m,e[6]=a*u,e[10]=b*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,vp)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ti.crossVectors(i,xn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ti.crossVectors(i,xn)),Ti.normalize(),ao.crossVectors(xn,Ti),s[0]=Ti.x,s[4]=ao.x,s[8]=xn.x,s[1]=Ti.y,s[5]=ao.y,s[9]=xn.y,s[2]=Ti.z,s[6]=ao.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],p=i[5],d=i[9],m=i[13],f=i[2],b=i[6],_=i[10],g=i[14],R=i[3],S=i[7],w=i[11],P=i[15],T=s[0],E=s[4],D=s[8],O=s[12],y=s[1],M=s[5],F=s[9],H=s[13],A=s[2],c=s[6],v=s[10],L=s[14],C=s[3],U=s[7],x=s[11],W=s[15];return r[0]=o*T+a*y+l*A+h*C,r[4]=o*E+a*M+l*c+h*U,r[8]=o*D+a*F+l*v+h*x,r[12]=o*O+a*H+l*L+h*W,r[1]=u*T+p*y+d*A+m*C,r[5]=u*E+p*M+d*c+m*U,r[9]=u*D+p*F+d*v+m*x,r[13]=u*O+p*H+d*L+m*W,r[2]=f*T+b*y+_*A+g*C,r[6]=f*E+b*M+_*c+g*U,r[10]=f*D+b*F+_*v+g*x,r[14]=f*O+b*H+_*L+g*W,r[3]=R*T+S*y+w*A+P*C,r[7]=R*E+S*M+w*c+P*U,r[11]=R*D+S*F+w*v+P*x,r[15]=R*O+S*H+w*L+P*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],p=t[6],d=t[10],m=t[14],f=t[3],b=t[7],_=t[11],g=t[15];return f*(+r*l*p-s*h*p-r*a*d+i*h*d+s*a*m-i*l*m)+b*(+e*l*m-e*h*d+r*o*d-s*o*m+s*h*u-r*l*u)+_*(+e*h*p-e*a*m-r*o*p+i*o*m+r*a*u-i*h*u)+g*(-s*a*u-e*l*p+e*a*d+s*o*p-i*o*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=t[9],d=t[10],m=t[11],f=t[12],b=t[13],_=t[14],g=t[15],R=p*_*h-b*d*h+b*l*m-a*_*m-p*l*g+a*d*g,S=f*d*h-u*_*h-f*l*m+o*_*m+u*l*g-o*d*g,w=u*b*h-f*p*h+f*a*m-o*b*m-u*a*g+o*p*g,P=f*p*l-u*b*l-f*a*d+o*b*d+u*a*_-o*p*_,T=e*R+i*S+s*w+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=R*E,t[1]=(b*d*r-p*_*r-b*s*m+i*_*m+p*s*g-i*d*g)*E,t[2]=(a*_*r-b*l*r+b*s*h-i*_*h-a*s*g+i*l*g)*E,t[3]=(p*l*r-a*d*r-p*s*h+i*d*h+a*s*m-i*l*m)*E,t[4]=S*E,t[5]=(u*_*r-f*d*r+f*s*m-e*_*m-u*s*g+e*d*g)*E,t[6]=(f*l*r-o*_*r-f*s*h+e*_*h+o*s*g-e*l*g)*E,t[7]=(o*d*r-u*l*r+u*s*h-e*d*h-o*s*m+e*l*m)*E,t[8]=w*E,t[9]=(f*p*r-u*b*r-f*i*m+e*b*m+u*i*g-e*p*g)*E,t[10]=(o*b*r-f*a*r+f*i*h-e*b*h-o*i*g+e*a*g)*E,t[11]=(u*a*r-o*p*r-u*i*h+e*p*h+o*i*m-e*a*m)*E,t[12]=P*E,t[13]=(u*b*s-f*p*s+f*i*d-e*b*d-u*i*_+e*p*_)*E,t[14]=(f*a*s-o*b*s-f*i*l+e*b*l+o*i*_-e*a*_)*E,t[15]=(o*p*s-u*a*s+u*i*l-e*p*l-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,p=a+a,d=r*h,m=r*u,f=r*p,b=o*u,_=o*p,g=a*p,R=l*h,S=l*u,w=l*p,P=i.x,T=i.y,E=i.z;return s[0]=(1-(b+g))*P,s[1]=(m+w)*P,s[2]=(f-S)*P,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(d+g))*T,s[6]=(_+R)*T,s[7]=0,s[8]=(f+S)*E,s[9]=(_-R)*E,s[10]=(1-(d+b))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);let h=1/r,u=1/o,p=1/a;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=p,Nn.elements[9]*=p,Nn.elements[10]*=p,e.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ci){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),m,f;if(a===ci)m=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Uo)m=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ci){let l=this.elements,h=1/(e-t),u=1/(i-s),p=1/(o-r),d=(e+t)*h,m=(i+s)*u,f,b;if(a===ci)f=(o+r)*p,b=-2*p;else if(a===Uo)f=r*p,b=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vs=new J,Nn=new Ae,xp=new J(0,0,0),vp=new J(1,1,1),Ti=new J,ao=new J,xn=new J,Bh=new Ae,Hh=new Bn,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,Vh=new J,bs=new Bn,ii=new Ae,lo=new J,_r=new J,Mp=new J,wp=new Bn,Gh=new J(1,0,0),Wh=new J(0,1,0),Xh=new J(0,0,1),Yh={type:"added"},Sp={type:"removed"},Ms={type:"childadded",child:null},Oa={type:"childremoved",child:null},ln=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new J,e=new Zn,i=new Bn,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ae}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lo.copy(t):lo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(_r,lo,this.up):ii.lookAt(lo,_r,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ii),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),p=o(t.shapes),d=o(t.skeletons),m=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new J(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new J,si=new J,za=new J,ri=new J,ws=new J,Ss=new J,qh=new J,Ba=new J,Ha=new J,Va=new J,Ga=new _e,Wa=new _e,Xa=new _e,ji=class n{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),si.subVectors(i,e),za.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(si),l=Fn.dot(za),h=si.dot(si),u=si.dot(za),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(h*l-a*u)*d,f=(o*u-a*l)*d;return r.set(1-m-f,f,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,i),Xa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ga,r.x),o.addScaledVector(Wa,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),si.subVectors(t,e),Fn.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ss.subVectors(r,i),Ba.subVectors(t,i);let l=ws.dot(Ba),h=Ss.dot(Ba);if(l<=0&&h<=0)return e.copy(i);Ha.subVectors(t,s);let u=ws.dot(Ha),p=Ss.dot(Ha);if(u>=0&&p<=u)return e.copy(s);let d=l*p-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(ws,o);Va.subVectors(t,r);let m=ws.dot(Va),f=Ss.dot(Va);if(f>=0&&m<=f)return e.copy(r);let b=m*h-l*f;if(b<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(i).addScaledVector(Ss,a);let _=u*f-m*p;if(_<=0&&p-u>=0&&m-f>=0)return qh.subVectors(r,s),a=(p-u)/(p-u+(m-f)),e.copy(s).addScaledVector(qh,a);let g=1/(_+b+d);return o=b*g,a=d*g,e.copy(i).addScaledVector(ws,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},co={h:0,s:0,l:0};function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Tc(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return pe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(tn(Qe.r*255,0,255))*65536+Math.round(tn(Qe.g*255,0,255))*256+Math.round(tn(Qe.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let p=o-a;switch(h=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=En){pe.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(co);let i=Mr(Ei.h,co.h,e),s=Mr(Ei.s,co.s,e),r=Mr(Ei.l,co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new le;le.NAMES=Vu;var Tp=0,Qi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Is,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==rl&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new J,ho=new re,je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ps(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}};var zo=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bo=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var hi=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ep=0,Tn=new Ae,qa=new ln,Ts=new J,vn=new jn,yr=new jn,Ye=new J,pi=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Bo:zo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new hi(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(vn.min,yr.min),vn.expandByPoint(Ye),Ye.addVectors(vn.max,yr.max),vn.expandByPoint(Ye)):(vn.expandByPoint(yr.min),vn.expandByPoint(yr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Ye.fromBufferAttribute(a,h),l&&(Ts.fromBufferAttribute(t,h),Ye.add(Ts)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new J,l[D]=new J;let h=new J,u=new J,p=new J,d=new re,m=new re,f=new re,b=new J,_=new J;function g(D,O,y){h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,O),p.fromBufferAttribute(i,y),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,O),f.fromBufferAttribute(r,y),u.sub(h),p.sub(h),m.sub(d),f.sub(d);let M=1/(m.x*f.y-f.x*m.y);isFinite(M)&&(b.copy(u).multiplyScalar(f.y).addScaledVector(p,-m.y).multiplyScalar(M),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(M),a[D].add(b),a[O].add(b),a[y].add(b),l[D].add(_),l[O].add(_),l[y].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let D=0,O=R.length;D<O;++D){let y=R[D],M=y.start,F=y.count;for(let H=M,A=M+F;H<A;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let S=new J,w=new J,P=new J,T=new J;function E(D){P.fromBufferAttribute(s,D),T.copy(P);let O=a[D];S.copy(O),S.sub(P.multiplyScalar(P.dot(O))).normalize(),w.crossVectors(T,O);let M=w.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,M)}for(let D=0,O=R.length;D<O;++D){let y=R[D],M=y.start,F=y.count;for(let H=M,A=M+F;H<A;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,h=new J,u=new J,p=new J;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),b=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,_),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,_),a.add(u),l.add(u),h.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,p=a.normalized,d=new h.constructor(l.length*u),m=0,f=0;for(let b=0,_=l.length;b<_;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*u;for(let g=0;g<u;g++)d[f++]=h[m++]}return new je(d,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,p=h.length;u<p;u++){let d=h[u],m=t(d,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,d=h.length;p<d;p++){let m=h[p];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let d=0,m=p.length;d<m;d++)u.push(p[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Ae,Vi=new Ar,uo=new Er,Zh=new J,fo=new J,po=new J,mo=new J,ja=new J,go=new J,$h=new J,_o=new J,ye=class extends ln{constructor(t=new pi,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],p=r[l];u!==0&&(ja.fromBufferAttribute(p,t),o?go.addScaledVector(ja,u):go.addScaledVector(ja.sub(e),u))}e.add(go)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(uo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(uo,Zh)===null||Vi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,b=d.length;f<b;f++){let _=d[f],g=o[_.materialIndex],R=Math.max(_.start,m.start),S=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let w=R,P=S;w<P;w+=3){let T=a.getX(w),E=a.getX(w+1),D=a.getX(w+2);s=yo(this,g,t,i,h,u,p,T,E,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let _=f,g=b;_<g;_+=3){let R=a.getX(_),S=a.getX(_+1),w=a.getX(_+2);s=yo(this,o,t,i,h,u,p,R,S,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,b=d.length;f<b;f++){let _=d[f],g=o[_.materialIndex],R=Math.max(_.start,m.start),S=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let w=R,P=S;w<P;w+=3){let T=w,E=w+1,D=w+2;s=yo(this,g,t,i,h,u,p,T,E,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let _=f,g=b;_<g;_+=3){let R=_,S=_+1,w=_+2;s=yo(this,o,t,i,h,u,p,R,S,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Ap(n,t,e,i,s,r,o,a){let l;if(t.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(_o);return h<e.near||h>e.far?null:{distance:h,point:_o.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,fo),n.getVertexPosition(l,po),n.getVertexPosition(h,mo);let u=Ap(n,t,e,i,fo,po,mo,$h);if(u){let p=new J;ji.getBarycoord($h,fo,po,mo,p),s&&(u.uv=ji.getInterpolatedAttribute(s,a,l,h,p,new re)),r&&(u.uv1=ji.getInterpolatedAttribute(r,a,l,h,p,new re)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,l,h,p,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new J,materialIndex:0};ji.getNormal(fo,po,mo,d.normal),u.face=d,u.barycoord=p}return u}var ts=class n extends pi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],p=[],d=0,m=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hi(h,3)),this.setAttribute("normal",new hi(u,3)),this.setAttribute("uv",new hi(p,2));function f(b,_,g,R,S,w,P,T,E,D,O){let y=w/E,M=P/D,F=w/2,H=P/2,A=T/2,c=E+1,v=D+1,L=0,C=0,U=new J;for(let x=0;x<v;x++){let W=x*M-H;for(let j=0;j<c;j++){let K=j*y-F;U[b]=K*R,U[_]=W*S,U[g]=A,h.push(U.x,U.y,U.z),U[b]=0,U[_]=0,U[g]=T>0?1:-1,u.push(U.x,U.y,U.z),p.push(j/E),p.push(1-x/D),L+=1}}for(let x=0;x<D;x++)for(let W=0;W<E;W++){let j=d+W+c*x,K=d+W+c*(x+1),X=d+(W+1)+c*(x+1),Q=d+(W+1)+c*x;l.push(j,K,Q),l.push(K,X,Q),C+=6}a.addGroup(m,C,O),m+=C,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Pp={clone:Bs,merge:an},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ho=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new J,Kh=new re,Jh=new re,pn=class extends Ho{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Jh),e.subVectors(Jh,Kh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,ql=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new pn(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new pn(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new pn(Es,As,t,e);a.layers=this.layers,this.add(a);let l=new pn(Es,As,t,e);l.layers=this.layers,this.add(l);let h=new pn(Es,As,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(p,d,m),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Vo=class extends bn{constructor(t,e,i,s,r,o,a,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,i,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jl=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Pi});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=On),new ql(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Za=new J,Lp=new J,Dp=new ae,kn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Za.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Er,xo=new J,Cr=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],u=s[5],p=s[6],d=s[7],m=s[8],f=s[9],b=s[10],_=s[11],g=s[12],R=s[13],S=s[14],w=s[15];if(i[0].setComponents(l-r,d-h,_-m,w-g).normalize(),i[1].setComponents(l+r,d+h,_+m,w+g).normalize(),i[2].setComponents(l+o,d+u,_+f,w+R).normalize(),i[3].setComponents(l-o,d-u,_-f,w-R).normalize(),i[4].setComponents(l-a,d-p,_-b,w-S).normalize(),e===ci)i[5].setComponents(l+a,d+p,_+b,w+S).normalize();else if(e===Uo)i[5].setComponents(a,p,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Up(n){let t=new WeakMap;function e(a,l){let h=a.array,u=a.usage,p=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,h){let u=l.array,p=l.updateRanges;if(n.bindBuffer(h,a),p.length===0)n.bufferSubData(h,0,u);else{p.sort((m,f)=>m.start-f.start);let d=0;for(let m=1;m<p.length;m++){let f=p[d],b=p[m];b.start<=f.start+f.count+1?f.count=Math.max(f.count,b.start+b.count-f.start):(++d,p[d]=b)}p.length=d+1;for(let m=0,f=p.length;m<f;m++){let b=p[m];n.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Hs=class n extends pi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,p=t/a,d=e/l,m=[],f=[],b=[],_=[];for(let g=0;g<u;g++){let R=g*d-o;for(let S=0;S<h;S++){let w=S*p-r;f.push(w,-R,0),b.push(0,0,1),_.push(S/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<a;R++){let S=R+h*g,w=R+h*(g+1),P=R+1+h*(g+1),T=R+1+h*g;m.push(S,w,T),m.push(w,P,T)}this.setIndex(m),this.setAttribute("position",new hi(f,3)),this.setAttribute("normal",new hi(b,3)),this.setAttribute("uv",new hi(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Np=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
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
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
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
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,oe={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:kp,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:Bp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:Yp,bsdfs:qp,iridescence_fragment:jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:bm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:wm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Bm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:qm,morphcolor_vertex:jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Km,normal_fragment_begin:Jm,normal_fragment_maps:Qm,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:yg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:bg,skinning_vertex:Mg,skinnormal_vertex:wg,specularmap_fragment:Sg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Rg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:kg,cube_vert:Og,cube_frag:zg,depth_vert:Bg,depth_frag:Hg,distanceRGBA_vert:Vg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:Yg,linedashed_frag:qg,meshbasic_vert:jg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:Qg,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Ut={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Yn={basic:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:an([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:an([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:an([Ut.points,Ut.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:an([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:an([Ut.common,Ut.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:an([Ut.sprite,Ut.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:an([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:an([Ut.lights,Ut.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Yn.physical={uniforms:an([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var vo={r:0,b:0,g:0},Wi=new Zn,p0=new Ae;function m0(n,t,e,i,s,r,o){let a=new le(0),l=r===!0?0:1,h,u,p=null,d=0,m=null;function f(R){let S=R.isScene===!0?R.background:null;return S&&S.isTexture&&(S=(R.backgroundBlurriness>0?e:t).get(S)),S}function b(R){let S=!1,w=f(R);w===null?g(a,l):w&&w.isColor&&(g(w,1),S=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(R,S){let w=f(S);w&&(w.isCubeTexture||w.mapping===Ko)?(u===void 0&&(u=new ye(new ts(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Bs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(S.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Wi)),u.material.toneMapped=pe.getTransfer(w.colorSpace)!==Ee,(p!==w||d!==w.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=w,d=w.version,m=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new ye(new Hs(2,2),new $n({name:"BackgroundMaterial",uniforms:Bs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=pe.getTransfer(w.colorSpace)!==Ee,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||d!==w.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,p=w,d=w.version,m=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function g(R,S){R.getRGB(vo,Gu(n)),i.buffers.color.setClear(vo.r,vo.g,vo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),l=S,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(a,l)},render:b,addToRenderList:_}}function g0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,M,F,H,A){let c=!1,v=p(H,F,M);r!==v&&(r=v,h(r.object)),c=m(y,H,F,A),c&&f(y,H,F,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(c||o)&&(o=!1,w(y,M,F,H),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return n.createVertexArray()}function h(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function p(y,M,F){let H=F.wireframe===!0,A=i[y.id];A===void 0&&(A={},i[y.id]=A);let c=A[M.id];c===void 0&&(c={},A[M.id]=c);let v=c[H];return v===void 0&&(v=d(l()),c[H]=v),v}function d(y){let M=[],F=[],H=[];for(let A=0;A<e;A++)M[A]=0,F[A]=0,H[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:F,attributeDivisors:H,object:y,attributes:{},index:null}}function m(y,M,F,H){let A=r.attributes,c=M.attributes,v=0,L=F.getAttributes();for(let C in L)if(L[C].location>=0){let x=A[C],W=c[C];if(W===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),x===void 0||x.attribute!==W||W&&x.data!==W.data)return!0;v++}return r.attributesNum!==v||r.index!==H}function f(y,M,F,H){let A={},c=M.attributes,v=0,L=F.getAttributes();for(let C in L)if(L[C].location>=0){let x=c[C];x===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(x=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(x=y.instanceColor));let W={};W.attribute=x,x&&x.data&&(W.data=x.data),A[C]=W,v++}r.attributes=A,r.attributesNum=v,r.index=H}function b(){let y=r.newAttributes;for(let M=0,F=y.length;M<F;M++)y[M]=0}function _(y){g(y,0)}function g(y,M){let F=r.newAttributes,H=r.enabledAttributes,A=r.attributeDivisors;F[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),A[y]!==M&&(n.vertexAttribDivisor(y,M),A[y]=M)}function R(){let y=r.newAttributes,M=r.enabledAttributes;for(let F=0,H=M.length;F<H;F++)M[F]!==y[F]&&(n.disableVertexAttribArray(F),M[F]=0)}function S(y,M,F,H,A,c,v){v===!0?n.vertexAttribIPointer(y,M,F,A,c):n.vertexAttribPointer(y,M,F,H,A,c)}function w(y,M,F,H){b();let A=H.attributes,c=F.getAttributes(),v=M.defaultAttributeValues;for(let L in c){let C=c[L];if(C.location>=0){let U=A[L];if(U===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),U!==void 0){let x=U.normalized,W=U.itemSize,j=t.get(U);if(j===void 0)continue;let K=j.buffer,X=j.type,Q=j.bytesPerElement,st=X===n.INT||X===n.UNSIGNED_INT||U.gpuType===yc;if(U.isInterleavedBufferAttribute){let xt=U.data,yt=xt.stride,bt=U.offset;if(xt.isInstancedInterleavedBuffer){for(let kt=0;kt<C.locationSize;kt++)g(C.location+kt,xt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<C.locationSize;kt++)_(C.location+kt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let kt=0;kt<C.locationSize;kt++)S(C.location+kt,W/C.locationSize,X,x,yt*Q,(bt+W/C.locationSize*kt)*Q,st)}else{if(U.isInstancedBufferAttribute){for(let xt=0;xt<C.locationSize;xt++)g(C.location+xt,U.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let xt=0;xt<C.locationSize;xt++)_(C.location+xt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xt=0;xt<C.locationSize;xt++)S(C.location+xt,W/C.locationSize,X,x,W*Q,W/C.locationSize*xt*Q,st)}}else if(v!==void 0){let x=v[L];if(x!==void 0)switch(x.length){case 2:n.vertexAttrib2fv(C.location,x);break;case 3:n.vertexAttrib3fv(C.location,x);break;case 4:n.vertexAttrib4fv(C.location,x);break;default:n.vertexAttrib1fv(C.location,x)}}}}R()}function P(){D();for(let y in i){let M=i[y];for(let F in M){let H=M[F];for(let A in H)u(H[A].object),delete H[A];delete M[F]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let F in M){let H=M[F];for(let A in H)u(H[A].object),delete H[A];delete M[F]}delete i[y.id]}function E(y){for(let M in i){let F=i[M];if(F[y.id]===void 0)continue;let H=F[y.id];for(let A in H)u(H[A].object),delete H[A];delete F[y.id]}}function D(){O(),o=!0,r!==s&&(r=s,h(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:O,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:_,disableUnusedAttributes:R}}function _0(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function o(h,u,p){p!==0&&(n.drawArraysInstanced(i,h,u,p),e.update(u,i,p))}function a(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,p);let m=0;for(let f=0;f<p;f++)m+=u[f];e.update(m,i,1)}function l(h,u,p,d){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)o(h[f],u[f],d[f]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,p);let f=0;for(let b=0;b<p;b++)f+=u[b];for(let b=0;b<d.length;b++)e.update(f,i,d[b])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let D=E===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!D)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=f>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:f,maxTextureSize:b,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:R,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:P,maxSamples:T}}function x0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||i!==0||s;return s=d,i=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,m){let f=p.clippingPlanes,b=p.clipIntersection,_=p.clipShadows,g=n.get(p);if(!s||f===null||f.length===0||r&&!_)r?u(null):h();else{let R=r?0:i,S=R*4,w=g.clippingState||null;l.value=w,w=u(f,d,S,m);for(let P=0;P!==S;++P)w[P]=e[P];g.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,d,m,f){let b=p!==null?p.length:0,_=null;if(b!==0){if(_=l.value,f!==!0||_===null){let g=m+b*4,R=d.matrixWorldInverse;a.getNormalMatrix(R),(_===null||_.length<g)&&(_=new Float32Array(g));for(let S=0,w=m;S!==b;++S,w+=4)o.copy(p[S]).applyMatrix4(R,a),o.normal.toArray(_,w),_[w+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,_}}function v0(n){let t=new WeakMap;function e(o,a){return a===fl?o.mapping=Fs:a===pl&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fl||a===pl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new jl(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vs=class extends Ho{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,Qh=[.125,.215,.35,.446,.526,.582],Zi=20,$a=new Vs,tu=new le,Ka=null,Ja=0,Qa=0,tl=!1,Yi=(1+Math.sqrt(5))/2,Cs=1/Yi,eu=[new J(-Yi,Cs,0),new J(Yi,Cs,0),new J(-Cs,0,Yi),new J(Cs,0,Yi),new J(0,Yi,-Cs),new J(0,Yi,Cs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Ja,Qa),this._renderer.xr.enabled=tl,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Ir,format:zn,colorSpace:Ui,depthBuffer:!1},s=nu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=M0(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s){let a=new pn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(tu),u.toneMapping=Ri,u.autoClear=!1;let m=new Li({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),f=new ye(new ts,m),b=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,b=!0):(m.color.copy(tu),b=!0);for(let g=0;g<6;g++){let R=g%3;R===0?(a.up.set(0,l[g],0),a.lookAt(h[g],0,0)):R===1?(a.up.set(0,0,l[g]),a.lookAt(0,h[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,h[g]));let S=this._cubeSize;bo(s,R*S,g>2?S:0,S,S),u.setRenderTarget(s),b&&u.render(f,a),u.render(t,a)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,$a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eu[(s-r-1)%eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new ye(this._lodPlanes[s],h),d=h.uniforms,m=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Zi-1),b=r/f,_=isFinite(r)?1+Math.floor(u*b):Zi;_>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Zi}`);let g=[],R=0;for(let E=0;E<Zi;++E){let D=E/b,O=Math.exp(-D*D/2);g.push(O),E===0?R+=O:E<_&&(R+=2*O)}for(let E=0;E<g.length;E++)g[E]=g[E]/R;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=f,d.mipInt.value=S-i;let w=this._sizeLods[s],P=3*w*(s>S-Rs?s-S+Rs:0),T=4*(this._cubeSize-w);bo(e,P,T,3*w,2*w),l.setRenderTarget(e),l.render(p,$a)}};function b0(n){let t=[],e=[],i=[],s=n,r=n-Rs+1+Qh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Rs?l=Qh[o-n+Rs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,p=1+h,d=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,f=6,b=3,_=2,g=1,R=new Float32Array(b*f*m),S=new Float32Array(_*f*m),w=new Float32Array(g*f*m);for(let T=0;T<m;T++){let E=T%3*2/3-1,D=T>2?0:-1,O=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];R.set(O,b*f*T),S.set(d,_*f*T);let y=[T,T,T,T,T,T];w.set(y,g*f*T)}let P=new pi;P.setAttribute("position",new je(R,b)),P.setAttribute("uv",new je(S,_)),P.setAttribute("faceIndex",new je(w,g)),t.push(P),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function nu(n,t,e){let i=new fi(n,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function M0(n,t,e){let i=new Float32Array(Zi),s=new J(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function iu(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function su(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function w0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===fl||l===pl,u=l===Fs||l===ks;if(h||u){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Gs(n)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Gs(n)),p=h?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function S0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function T0(n,t,e,i){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let b=d.morphAttributes[f];for(let _=0,g=b.length;_<g;_++)t.remove(b[_])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER);let m=p.morphAttributes;for(let f in m){let b=m[f];for(let _=0,g=b.length;_<g;_++)t.update(b[_],n.ARRAY_BUFFER)}}function h(p){let d=[],m=p.index,f=p.attributes.position,b=0;if(m!==null){let R=m.array;b=m.version;for(let S=0,w=R.length;S<w;S+=3){let P=R[S+0],T=R[S+1],E=R[S+2];d.push(P,T,T,E,E,P)}}else if(f!==void 0){let R=f.array;b=f.version;for(let S=0,w=R.length/3-1;S<w;S+=3){let P=S+0,T=S+1,E=S+2;d.push(P,T,T,E,E,P)}}else return;let _=new(Hu(d)?Bo:zo)(d,1);_.version=b;let g=r.get(p);g&&t.remove(g),r.set(p,_)}function u(p){let d=r.get(p);if(d){let m=p.index;m!==null&&d.version<m.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function E0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*o),e.update(m,i,1)}function h(d,m,f){f!==0&&(n.drawElementsInstanced(i,m,r,d*o,f),e.update(m,i,f))}function u(d,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=m[g];e.update(_,i,1)}function p(d,m,f,b){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<d.length;g++)h(d[g]/o,m[g],b[g]);else{_.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,b,0,f);let g=0;for(let R=0;R<f;R++)g+=m[R];for(let R=0;R<b.length;R++)e.update(g,i,b[R])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function A0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function C0(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==p){let O=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],S=0;m===!0&&(S=1),f===!0&&(S=2),b===!0&&(S=3);let w=a.attributes.position.count*S,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*P*4*p),E=new ko(T,w,P,p);E.type=li,E.needsUpdate=!0;let D=S*4;for(let y=0;y<p;y++){let M=_[y],F=g[y],H=R[y],A=w*P*4*y;for(let c=0;c<M.count;c++){let v=c*D;m===!0&&(s.fromBufferAttribute(M,c),T[A+v+0]=s.x,T[A+v+1]=s.y,T[A+v+2]=s.z,T[A+v+3]=0),f===!0&&(s.fromBufferAttribute(F,c),T[A+v+4]=s.x,T[A+v+5]=s.y,T[A+v+6]=s.z,T[A+v+7]=0),b===!0&&(s.fromBufferAttribute(H,c),T[A+v+8]=s.x,T[A+v+9]=s.y,T[A+v+10]=s.z,T[A+v+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:E,size:new re(w,P)},i.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let f=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function P0(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return p}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Go=class extends bn{constructor(t,e,i,s,r,o,a,l,h,u=Ls){if(u!==Ls&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ls&&(i=Ji),i===void 0&&u===zs&&(i=Os),super(null,s,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new bn,ru=new Go(1,1),Yu=new ko,qu=new Yl,ju=new Vo,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;hu.set(i),n.uniformMatrix2fv(this.addr,!1,hu),Ge(e,i)}}function N0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;cu.set(i),n.uniformMatrix3fv(this.addr,!1,cu),Ge(e,i)}}function F0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;lu.set(i),n.uniformMatrix4fv(this.addr,!1,lu),Ge(e,i)}}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function H0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function X0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ru.compareFunction=zu,r=ru):r=Xu,e.setTexture2D(t||r,s)}function Y0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qu,s)}function q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ju,s)}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yu,s)}function Z0(n){switch(n){case 5126:return R0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return k0;case 35667:case 35671:return O0;case 35668:case 35672:return z0;case 35669:case 35673:return B0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return j0}}function $0(n,t){n.uniform1fv(this.addr,t)}function K0(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function J0(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function Q0(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function t_(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function e_(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function n_(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function i_(n,t){n.uniform1iv(this.addr,t)}function s_(n,t){n.uniform2iv(this.addr,t)}function r_(n,t){n.uniform3iv(this.addr,t)}function o_(n,t){n.uniform4iv(this.addr,t)}function a_(n,t){n.uniform1uiv(this.addr,t)}function l_(n,t){n.uniform2uiv(this.addr,t)}function c_(n,t){n.uniform3uiv(this.addr,t)}function h_(n,t){n.uniform4uiv(this.addr,t)}function u_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function d_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function f_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ju,r[o])}function p_(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function m_(n){switch(n){case 5126:return $0;case 35664:return K0;case 35665:return J0;case 35666:return Q0;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},$l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},Kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},el=/(\w+)(\])?(\[|\.)?/g;function uu(n,t){n.seq.push(t),n.map[t.id]=t}function g_(n,t,e){let i=n.name,s=i.length;for(el.lastIndex=0;;){let r=el.exec(i),o=el.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){uu(e,h===void 0?new Zl(a,n,t):new $l(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Kl(a),uu(e,p)),e=p}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);g_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function du(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var __=37297,y_=0;function x_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function v_(n){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(n),i;switch(t===e?i="":t===Do&&e===Lo?i="LinearDisplayP3ToLinearSRGB":t===Lo&&e===Do&&(i="LinearSRGBToLinearDisplayP3"),n){case Ui:case Jo:return[i,"LinearTransferOETF"];case En:case Sc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x_(n.getShaderSource(t),o)}else return s}function b_(n,t){let e=v_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function M_(n,t){let e;switch(t){case If:e="Linear";break;case Lf:e="Reinhard";break;case Df:e="Cineon";break;case Uf:e="ACESFilmic";break;case Ff:e="AgX";break;case kf:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new J;function w_(){pe.getLuminanceCoefficients(Mo);let n=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function T_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vr(n){return n!==""}function pu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(A_,P_)}var C_=new Map;function P_(n,t){let e=oe[t];if(e===void 0){let i=C_.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(n){return n.replace(R_,I_)}function I_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function L_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case ks:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function N_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function F_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function k_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L_(e),h=D_(e),u=U_(e),p=N_(e),d=F_(e),m=S_(e),f=T_(r),b=s.createProgram(),_,g,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vr).join(`
`),g.length>0&&(g+=`
`)):(_=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),g=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,b_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=Jl(o),o=pu(o,e),o=mu(o,e),a=Jl(a),a=pu(a,e),a=mu(a,e),o=gu(o),a=gu(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=R+_+o,w=R+g+a,P=du(s,s.VERTEX_SHADER,S),T=du(s,s.FRAGMENT_SHADER,w);s.attachShader(b,P),s.attachShader(b,T),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function E(M){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(b).trim(),H=s.getShaderInfoLog(P).trim(),A=s.getShaderInfoLog(T).trim(),c=!0,v=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(c=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,P,T);else{let L=fu(s,P,"vertex"),C=fu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+L+`
`+C)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||A==="")&&(v=!1);v&&(M.diagnostics={runnable:c,programLog:F,vertexShader:{log:H,prefix:_},fragmentShader:{log:A,prefix:g}})}s.deleteShader(P),s.deleteShader(T),D=new Us(s,b),O=E_(s,b)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,__)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=T,this}var O_=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tc(t),e.set(t,i)),i}},tc=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function z_(n,t,e,i,s,r,o){let a=new Oo,l=new Ql,h=new Set,u=[],p=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,m=s.vertexTextures,f=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,M,F,H,A){let c=H.fog,v=A.geometry,L=y.isMeshStandardMaterial?H.environment:null,C=(y.isMeshStandardMaterial?e:t).get(y.envMap||L),U=C&&C.mapping===Ko?C.image.height:null,x=b[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let W=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,j=W!==void 0?W.length:0,K=0;v.morphAttributes.position!==void 0&&(K=1),v.morphAttributes.normal!==void 0&&(K=2),v.morphAttributes.color!==void 0&&(K=3);let X,Q,st,xt;if(x){let Jt=Yn[x];X=Jt.vertexShader,Q=Jt.fragmentShader}else X=y.vertexShader,Q=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);let yt=n.getRenderTarget(),bt=A.isInstancedMesh===!0,kt=A.isBatchedMesh===!0,Kt=!!y.map,Ot=!!y.matcap,V=!!C,ne=!!y.aoMap,Gt=!!y.lightMap,Nt=!!y.bumpMap,Tt=!!y.normalMap,qt=!!y.displacementMap,zt=!!y.emissiveMap,z=!!y.metalnessMap,I=!!y.roughnessMap,$=y.anisotropy>0,at=y.clearcoat>0,ht=y.dispersion>0,ot=y.iridescence>0,_t=y.sheen>0,pt=y.transmission>0,rt=$&&!!y.anisotropyMap,wt=at&&!!y.clearcoatMap,lt=at&&!!y.clearcoatNormalMap,dt=at&&!!y.clearcoatRoughnessMap,At=ot&&!!y.iridescenceMap,Pt=ot&&!!y.iridescenceThicknessMap,Rt=_t&&!!y.sheenColorMap,ie=_t&&!!y.sheenRoughnessMap,Wt=!!y.specularMap,se=!!y.specularColorMap,q=!!y.specularIntensityMap,Mt=pt&&!!y.transmissionMap,tt=pt&&!!y.thicknessMap,ut=!!y.gradientMap,ft=!!y.alphaMap,gt=y.alphaTest>0,St=!!y.alphaHash,jt=!!y.extensions,Zt=Ri;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let $t={shaderID:x,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:Q,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:kt,batchingColor:kt&&A._colorsTexture!==null,instancing:bt,instancingColor:bt&&A.instanceColor!==null,instancingMorph:bt&&A.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ui,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:Ot,envMap:V,envMapMode:V&&C.mapping,envMapCubeUVHeight:U,aoMap:ne,lightMap:Gt,bumpMap:Nt,normalMap:Tt,displacementMap:m&&qt,emissiveMap:zt,normalMapObjectSpace:Tt&&y.normalMapType===Hf,normalMapTangentSpace:Tt&&y.normalMapType===Ou,metalnessMap:z,roughnessMap:I,anisotropy:$,anisotropyMap:rt,clearcoat:at,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:dt,dispersion:ht,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:Pt,sheen:_t,sheenColorMap:Rt,sheenRoughnessMap:ie,specularMap:Wt,specularColorMap:se,specularIntensityMap:q,transmission:pt,transmissionMap:Mt,thicknessMap:tt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Is&&y.alphaToCoverage===!1,alphaMap:ft,alphaTest:gt,alphaHash:St,combine:y.combine,mapUv:Kt&&_(y.map.channel),aoMapUv:ne&&_(y.aoMap.channel),lightMapUv:Gt&&_(y.lightMap.channel),bumpMapUv:Nt&&_(y.bumpMap.channel),normalMapUv:Tt&&_(y.normalMap.channel),displacementMapUv:qt&&_(y.displacementMap.channel),emissiveMapUv:zt&&_(y.emissiveMap.channel),metalnessMapUv:z&&_(y.metalnessMap.channel),roughnessMapUv:I&&_(y.roughnessMap.channel),anisotropyMapUv:rt&&_(y.anisotropyMap.channel),clearcoatMapUv:wt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(y.sheenRoughnessMap.channel),specularMapUv:Wt&&_(y.specularMap.channel),specularColorMapUv:se&&_(y.specularColorMap.channel),specularIntensityMapUv:q&&_(y.specularIntensityMap.channel),transmissionMapUv:Mt&&_(y.transmissionMap.channel),thicknessMapUv:tt&&_(y.thicknessMap.channel),alphaMapUv:ft&&_(y.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(Tt||$),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!v.attributes.uv&&(Kt||ft),fog:!!c,useFog:y.fog===!0,fogExp2:!!c&&c.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:d,skinning:A.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:jt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&y.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=h.has(1),$t.vertexUv2s=h.has(2),$t.vertexUv3s=h.has(3),h.clear(),$t}function R(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)M.push(F),M.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(S(M,y),w(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function w(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),y.push(a.mask)}function P(y){let M=b[y.type],F;if(M){let H=Yn[M];F=Pp.clone(H.uniforms)}else F=y.uniforms;return F}function T(y,M){let F;for(let H=0,A=u.length;H<A;H++){let c=u[H];if(c.cacheKey===M){F=c,++F.usedTimes;break}}return F===void 0&&(F=new k_(n,M,y,r),u.push(F)),F}function E(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function D(y){l.remove(y)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:R,getUniforms:P,acquireProgram:T,releaseProgram:E,releaseShaderCache:D,programs:u,dispose:O}}function B_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function H_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p,d,m,f,b,_){let g=n[t];return g===void 0?(g={id:p.id,object:p,geometry:d,material:m,groupOrder:f,renderOrder:p.renderOrder,z:b,group:_},n[t]=g):(g.id=p.id,g.object=p,g.geometry=d,g.material=m,g.groupOrder=f,g.renderOrder=p.renderOrder,g.z=b,g.group=_),t++,g}function a(p,d,m,f,b,_){let g=o(p,d,m,f,b,_);m.transmission>0?i.push(g):m.transparent===!0?s.push(g):e.push(g)}function l(p,d,m,f,b,_){let g=o(p,d,m,f,b,_);m.transmission>0?i.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function h(p,d){e.length>1&&e.sort(p||H_),i.length>1&&i.sort(d||yu),s.length>1&&s.sort(d||yu)}function u(){for(let p=t,d=n.length;p<d;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function V_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new xu,n.set(i,[o])):s>=r.length?(o=new xu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new le};break;case"SpotLight":e={position:new J,direction:new J,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function W_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X_=0;function Y_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q_(n){let t=new G_,e=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);let s=new J,r=new Ae,o=new Ae;function a(h){let u=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let m=0,f=0,b=0,_=0,g=0,R=0,S=0,w=0,P=0,T=0,E=0;h.sort(Y_);for(let O=0,y=h.length;O<y;O++){let M=h[O],F=M.color,H=M.intensity,A=M.distance,c=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=F.r*H,p+=F.g*H,d+=F.b*H;else if(M.isLightProbe){for(let v=0;v<9;v++)i.probe[v].addScaledVector(M.sh.coefficients[v],H);E++}else if(M.isDirectionalLight){let v=t.get(M);if(v.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let L=M.shadow,C=e.get(M);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,i.directionalShadow[m]=C,i.directionalShadowMap[m]=c,i.directionalShadowMatrix[m]=M.shadow.matrix,R++}i.directional[m]=v,m++}else if(M.isSpotLight){let v=t.get(M);v.position.setFromMatrixPosition(M.matrixWorld),v.color.copy(F).multiplyScalar(H),v.distance=A,v.coneCos=Math.cos(M.angle),v.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),v.decay=M.decay,i.spot[b]=v;let L=M.shadow;if(M.map&&(i.spotLightMap[P]=M.map,P++,L.updateMatrices(M),M.castShadow&&T++),i.spotLightMatrix[b]=L.matrix,M.castShadow){let C=e.get(M);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,i.spotShadow[b]=C,i.spotShadowMap[b]=c,w++}b++}else if(M.isRectAreaLight){let v=t.get(M);v.color.copy(F).multiplyScalar(H),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),i.rectArea[_]=v,_++}else if(M.isPointLight){let v=t.get(M);if(v.color.copy(M.color).multiplyScalar(M.intensity),v.distance=M.distance,v.decay=M.decay,M.castShadow){let L=M.shadow,C=e.get(M);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,C.shadowCameraNear=L.camera.near,C.shadowCameraFar=L.camera.far,i.pointShadow[f]=C,i.pointShadowMap[f]=c,i.pointShadowMatrix[f]=M.shadow.matrix,S++}i.point[f]=v,f++}else if(M.isHemisphereLight){let v=t.get(M);v.skyColor.copy(M.color).multiplyScalar(H),v.groundColor.copy(M.groundColor).multiplyScalar(H),i.hemi[g]=v,g++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==m||D.pointLength!==f||D.spotLength!==b||D.rectAreaLength!==_||D.hemiLength!==g||D.numDirectionalShadows!==R||D.numPointShadows!==S||D.numSpotShadows!==w||D.numSpotMaps!==P||D.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=_,i.point.length=f,i.hemi.length=g,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,D.directionalLength=m,D.pointLength=f,D.spotLength=b,D.rectAreaLength=_,D.hemiLength=g,D.numDirectionalShadows=R,D.numPointShadows=S,D.numSpotShadows=w,D.numSpotMaps=P,D.numLightProbes=E,i.version=X_++)}function l(h,u){let p=0,d=0,m=0,f=0,b=0,_=u.matrixWorldInverse;for(let g=0,R=h.length;g<R;g++){let S=h[g];if(S.isDirectionalLight){let w=i.directional[p];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),p++}else if(S.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let w=i.rectArea[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let w=i.hemi[b];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),b++}}}return{setup:a,setupView:l,state:i}}function vu(n){let t=new q_(n),e=[],i=[];function s(u){h.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vu(n),t.set(s,[a])):r>=o.length?(a=new vu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ec=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Z_=`void main() {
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
}`;function K_(n,t,e){let i=new Cr,s=new re,r=new re,o=new _e,a=new ec({depthPacking:Bf}),l=new nc,h={},u=e.maxTextureSize,p={[Ii]:en,[en]:Ii,[ai]:ai},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Z_,fragmentShader:$_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new pi;f.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ye(f,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let g=this.type;this.render=function(T,E,D){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;let O=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Pi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==oi&&this.type===oi,A=g===oi&&this.type!==oi;for(let c=0,v=T.length;c<v;c++){let L=T[c],C=L.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let U=C.getFrameExtents();if(s.multiply(U),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,C.mapSize.y=r.y)),C.map===null||H===!0||A===!0){let W=this.type!==oi?{minFilter:An,magFilter:An}:{};C.map!==null&&C.map.dispose(),C.map=new fi(s.x,s.y,W),C.map.texture.name=L.name+".shadowMap",C.camera.updateProjectionMatrix()}n.setRenderTarget(C.map),n.clear();let x=C.getViewportCount();for(let W=0;W<x;W++){let j=C.getViewport(W);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(o),C.updateMatrices(L,W),i=C.getFrustum(),w(E,D,C.camera,L,this.type)}C.isPointLightShadow!==!0&&this.type===oi&&R(C,D),C.needsUpdate=!1}g=this.type,_.needsUpdate=!1,n.setRenderTarget(O,y,M)};function R(T,E){let D=t.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,D,d,b,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,D,m,b,null)}function S(T,E,D,O){let y=null,M=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)y=M;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=y.uuid,H=E.uuid,A=h[F];A===void 0&&(A={},h[F]=A);let c=A[H];c===void 0&&(c=y.clone(),A[H]=c,E.addEventListener("dispose",P)),y=c}if(y.visible=E.visible,y.wireframe=E.wireframe,O===oi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:p[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=n.properties.get(y);F.light=D}return y}function w(T,E,D,O,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===oi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let H=t.update(T),A=T.material;if(Array.isArray(A)){let c=H.groups;for(let v=0,L=c.length;v<L;v++){let C=c[v],U=A[C.materialIndex];if(U&&U.visible){let x=S(T,U,O,y);T.onBeforeShadow(n,T,E,D,H,x,C),n.renderBufferDirect(D,null,H,x,T,C),T.onAfterShadow(n,T,E,D,H,x,C)}}}else if(A.visible){let c=S(T,A,O,y);T.onBeforeShadow(n,T,E,D,H,c,null),n.renderBufferDirect(D,null,H,c,T,null),T.onAfterShadow(n,T,E,D,H,c,null)}}let F=T.children;for(let H=0,A=F.length;H<A;H++)w(F[H],E,D,O,y)}function P(T){T.target.removeEventListener("dispose",P);for(let D in h){let O=h[D],y=T.target.uuid;y in O&&(O[y].dispose(),delete O[y])}}}var J_={[ol]:al,[ll]:ul,[cl]:dl,[Ns]:hl,[al]:ol,[ul]:ll,[dl]:cl,[hl]:Ns};function Q_(n){function t(){let q=!1,Mt=new _e,tt=null,ut=new _e(0,0,0,0);return{setMask:function(ft){tt!==ft&&!q&&(n.colorMask(ft,ft,ft,ft),tt=ft)},setLocked:function(ft){q=ft},setClear:function(ft,gt,St,jt,Zt){Zt===!0&&(ft*=jt,gt*=jt,St*=jt),Mt.set(ft,gt,St,jt),ut.equals(Mt)===!1&&(n.clearColor(ft,gt,St,jt),ut.copy(Mt))},reset:function(){q=!1,tt=null,ut.set(-1,0,0,0)}}}function e(){let q=!1,Mt=!1,tt=null,ut=null,ft=null;return{setReversed:function(gt){Mt=gt},setTest:function(gt){gt?st(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(gt){tt!==gt&&!q&&(n.depthMask(gt),tt=gt)},setFunc:function(gt){if(Mt&&(gt=J_[gt]),ut!==gt){switch(gt){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=gt}},setLocked:function(gt){q=gt},setClear:function(gt){ft!==gt&&(n.clearDepth(gt),ft=gt)},reset:function(){q=!1,tt=null,ut=null,ft=null}}}function i(){let q=!1,Mt=null,tt=null,ut=null,ft=null,gt=null,St=null,jt=null,Zt=null;return{setTest:function($t){q||($t?st(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function($t){Mt!==$t&&!q&&(n.stencilMask($t),Mt=$t)},setFunc:function($t,Jt,Lt){(tt!==$t||ut!==Jt||ft!==Lt)&&(n.stencilFunc($t,Jt,Lt),tt=$t,ut=Jt,ft=Lt)},setOp:function($t,Jt,Lt){(gt!==$t||St!==Jt||jt!==Lt)&&(n.stencilOp($t,Jt,Lt),gt=$t,St=Jt,jt=Lt)},setLocked:function($t){q=$t},setClear:function($t){Zt!==$t&&(n.clearStencil($t),Zt=$t)},reset:function(){q=!1,Mt=null,tt=null,ut=null,ft=null,gt=null,St=null,jt=null,Zt=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,f=!1,b=null,_=null,g=null,R=null,S=null,w=null,P=null,T=new le(0,0,0),E=0,D=!1,O=null,y=null,M=null,F=null,H=null,A=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,v=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(v=parseFloat(/^WebGL (\d)/.exec(L)[1]),c=v>=1):L.indexOf("OpenGL ES")!==-1&&(v=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),c=v>=2);let C=null,U={},x=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),j=new _e().fromArray(x),K=new _e().fromArray(W);function X(q,Mt,tt,ut){let ft=new Uint8Array(4),gt=n.createTexture();n.bindTexture(q,gt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<tt;St++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(Mt+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return gt}let Q={};Q[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),st(n.DEPTH_TEST),r.setFunc(Ns),Gt(!1),Nt(Th),st(n.CULL_FACE),V(Pi);function st(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function xt(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function yt(q,Mt){return u[q]!==Mt?(n.bindFramebuffer(q,Mt),u[q]=Mt,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function bt(q,Mt){let tt=d,ut=!1;if(q){tt=p.get(Mt),tt===void 0&&(tt=[],p.set(Mt,tt));let ft=q.textures;if(tt.length!==ft.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,St=ft.length;gt<St;gt++)tt[gt]=n.COLOR_ATTACHMENT0+gt;tt.length=ft.length,ut=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(tt)}function kt(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let Kt={[qi]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[ff]:n.FUNC_REVERSE_SUBTRACT};Kt[pf]=n.MIN,Kt[mf]=n.MAX;let Ot={[gf]:n.ZERO,[_f]:n.ONE,[yf]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[vf]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[rl]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[bf]:n.ONE_MINUS_DST_ALPHA,[Tf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Cf]:n.ONE_MINUS_CONSTANT_ALPHA};function V(q,Mt,tt,ut,ft,gt,St,jt,Zt,$t){if(q===Pi){f===!0&&(xt(n.BLEND),f=!1);return}if(f===!1&&(st(n.BLEND),f=!0),q!==uf){if(q!==b||$t!==D){if((_!==qi||S!==qi)&&(n.blendEquation(n.FUNC_ADD),_=qi,S=qi),$t)switch(q){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}g=null,R=null,w=null,P=null,T.set(0,0,0),E=0,b=q,D=$t}return}ft=ft||Mt,gt=gt||tt,St=St||ut,(Mt!==_||ft!==S)&&(n.blendEquationSeparate(Kt[Mt],Kt[ft]),_=Mt,S=ft),(tt!==g||ut!==R||gt!==w||St!==P)&&(n.blendFuncSeparate(Ot[tt],Ot[ut],Ot[gt],Ot[St]),g=tt,R=ut,w=gt,P=St),(jt.equals(T)===!1||Zt!==E)&&(n.blendColor(jt.r,jt.g,jt.b,Zt),T.copy(jt),E=Zt),b=q,D=!1}function ne(q,Mt){q.side===ai?xt(n.CULL_FACE):st(n.CULL_FACE);let tt=q.side===en;Mt&&(tt=!tt),Gt(tt),q.blending===Is&&q.transparent===!1?V(Pi):V(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),s.setMask(q.colorWrite);let ut=q.stencilWrite;o.setTest(ut),ut&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(q){O!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),O=q)}function Nt(q){q!==lf?(st(n.CULL_FACE),q!==y&&(q===Th?n.cullFace(n.BACK):q===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),y=q}function Tt(q){q!==M&&(c&&n.lineWidth(q),M=q)}function qt(q,Mt,tt){q?(st(n.POLYGON_OFFSET_FILL),(F!==Mt||H!==tt)&&(n.polygonOffset(Mt,tt),F=Mt,H=tt)):xt(n.POLYGON_OFFSET_FILL)}function zt(q){q?st(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function z(q){q===void 0&&(q=n.TEXTURE0+A-1),C!==q&&(n.activeTexture(q),C=q)}function I(q,Mt,tt){tt===void 0&&(C===null?tt=n.TEXTURE0+A-1:tt=C);let ut=U[tt];ut===void 0&&(ut={type:void 0,texture:void 0},U[tt]=ut),(ut.type!==q||ut.texture!==Mt)&&(C!==tt&&(n.activeTexture(tt),C=tt),n.bindTexture(q,Mt||Q[q]),ut.type=q,ut.texture=Mt)}function $(){let q=U[C];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(q){j.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function Rt(q){K.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function ie(q,Mt){let tt=l.get(Mt);tt===void 0&&(tt=new WeakMap,l.set(Mt,tt));let ut=tt.get(q);ut===void 0&&(ut=n.getUniformBlockIndex(Mt,q.name),tt.set(q,ut))}function Wt(q,Mt){let ut=l.get(Mt).get(q);a.get(Mt)!==ut&&(n.uniformBlockBinding(Mt,ut,q.__bindingPointIndex),a.set(Mt,ut))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},C=null,U={},u={},p=new WeakMap,d=[],m=null,f=!1,b=null,_=null,g=null,R=null,S=null,w=null,P=null,T=new le(0,0,0),E=0,D=!1,O=null,y=null,M=null,F=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:st,disable:xt,bindFramebuffer:yt,drawBuffers:bt,useProgram:kt,setBlending:V,setMaterial:ne,setFlipSided:Gt,setCullFace:Nt,setLineWidth:Tt,setPolygonOffset:qt,setScissorTest:zt,activeTexture:z,bindTexture:I,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:dt,texImage3D:At,updateUBOMapping:ie,uniformBlockBinding:Wt,texStorage2D:wt,texStorage3D:lt,texSubImage2D:ot,texSubImage3D:_t,compressedTexSubImage2D:pt,compressedTexSubImage3D:rt,scissor:Pt,viewport:Rt,reset:se}}function bu(n,t,e,i){let s=ty(i);switch(e){case Iu:return n*t;case Du:return n*t;case Uu:return n*t*2;case Nu:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case Fu:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case Lu:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case wc:return n*t*4/s.components*s.byteLength;case So:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case vl:return Math.max(n,16)*Math.max(t,8)/4;case _l:case xl:return Math.max(n,8)*Math.max(t,8)/2;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Co:case Ol:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ku:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ty(n){switch(n){case ui:case Cu:return{byteLength:1,components:1};case Sr:case Pu:case Ir:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case Ji:case yc:case li:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new re,u=new WeakMap,p,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(z,I){return m?new OffscreenCanvas(z,I):No("canvas")}function b(z,I,$){let at=1,ht=zt(z);if((ht.width>$||ht.height>$)&&(at=$/Math.max(ht.width,ht.height)),at<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ot=Math.floor(at*ht.width),_t=Math.floor(at*ht.height);p===void 0&&(p=f(ot,_t));let pt=I?f(ot,_t):p;return pt.width=ot,pt.height=_t,pt.getContext("2d").drawImage(z,0,0,ot,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ot+"x"+_t+")."),pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),z;return z}function _(z){return z.generateMipmaps&&z.minFilter!==An&&z.minFilter!==On}function g(z){n.generateMipmap(z)}function R(z,I,$,at,ht=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ot=I;if(I===n.RED&&($===n.FLOAT&&(ot=n.R32F),$===n.HALF_FLOAT&&(ot=n.R16F),$===n.UNSIGNED_BYTE&&(ot=n.R8)),I===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ot=n.R8UI),$===n.UNSIGNED_SHORT&&(ot=n.R16UI),$===n.UNSIGNED_INT&&(ot=n.R32UI),$===n.BYTE&&(ot=n.R8I),$===n.SHORT&&(ot=n.R16I),$===n.INT&&(ot=n.R32I)),I===n.RG&&($===n.FLOAT&&(ot=n.RG32F),$===n.HALF_FLOAT&&(ot=n.RG16F),$===n.UNSIGNED_BYTE&&(ot=n.RG8)),I===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ot=n.RG8UI),$===n.UNSIGNED_SHORT&&(ot=n.RG16UI),$===n.UNSIGNED_INT&&(ot=n.RG32UI),$===n.BYTE&&(ot=n.RG8I),$===n.SHORT&&(ot=n.RG16I),$===n.INT&&(ot=n.RG32I)),I===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),$===n.UNSIGNED_INT&&(ot=n.RGB32UI),$===n.BYTE&&(ot=n.RGB8I),$===n.SHORT&&(ot=n.RGB16I),$===n.INT&&(ot=n.RGB32I)),I===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),$===n.UNSIGNED_INT&&(ot=n.RGBA32UI),$===n.BYTE&&(ot=n.RGBA8I),$===n.SHORT&&(ot=n.RGBA16I),$===n.INT&&(ot=n.RGBA32I)),I===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),I===n.RGBA){let _t=ht?Io:pe.getTransfer(at);$===n.FLOAT&&(ot=n.RGBA32F),$===n.HALF_FLOAT&&(ot=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ot=_t===Ee?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function S(z,I){let $;return z?I===null||I===Ji||I===Os?$=n.DEPTH24_STENCIL8:I===li?$=n.DEPTH32F_STENCIL8:I===Sr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ji||I===Os?$=n.DEPTH_COMPONENT24:I===li?$=n.DEPTH_COMPONENT32F:I===Sr&&($=n.DEPTH_COMPONENT16),$}function w(z,I){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==An&&z.minFilter!==On?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function P(z){let I=z.target;I.removeEventListener("dispose",P),E(I),I.isVideoTexture&&u.delete(I)}function T(z){let I=z.target;I.removeEventListener("dispose",T),O(I)}function E(z){let I=i.get(z);if(I.__webglInit===void 0)return;let $=z.source,at=d.get($);if(at){let ht=at[I.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&D(z),Object.keys(at).length===0&&d.delete($)}i.remove(z)}function D(z){let I=i.get(z);n.deleteTexture(I.__webglTexture);let $=z.source,at=d.get($);delete at[I.__cacheKey],o.memory.textures--}function O(z){let I=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(I.__webglFramebuffer[at]))for(let ht=0;ht<I.__webglFramebuffer[at].length;ht++)n.deleteFramebuffer(I.__webglFramebuffer[at][ht]);else n.deleteFramebuffer(I.__webglFramebuffer[at]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[at])}else{if(Array.isArray(I.__webglFramebuffer))for(let at=0;at<I.__webglFramebuffer.length;at++)n.deleteFramebuffer(I.__webglFramebuffer[at]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let at=0;at<I.__webglColorRenderbuffer.length;at++)I.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[at]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $=z.textures;for(let at=0,ht=$.length;at<ht;at++){let ot=i.get($[at]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove($[at])}i.remove(z)}let y=0;function M(){y=0}function F(){let z=y;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),y+=1,z}function H(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function A(z,I){let $=i.get(z);if(z.isVideoTexture&&Tt(z),z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){let at=z.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,z,I);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+I)}function c(z,I){let $=i.get(z);if(z.version>0&&$.__version!==z.version){K($,z,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+I)}function v(z,I){let $=i.get(z);if(z.version>0&&$.__version!==z.version){K($,z,I);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+I)}function L(z,I){let $=i.get(z);if(z.version>0&&$.__version!==z.version){X($,z,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+I)}let C={[ml]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},U={[An]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},x={[Vf]:n.NEVER,[jf]:n.ALWAYS,[Gf]:n.LESS,[zu]:n.LEQUAL,[Wf]:n.EQUAL,[qf]:n.GEQUAL,[Xf]:n.GREATER,[Yf]:n.NOTEQUAL};function W(z,I){if(I.type===li&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===On||I.magFilter===Aa||I.magFilter===eo||I.magFilter===Ki||I.minFilter===On||I.minFilter===Aa||I.minFilter===eo||I.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,C[I.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,C[I.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,C[I.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,x[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===An||I.minFilter!==eo&&I.minFilter!==Ki||I.type===li&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function j(z,I){let $=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",P));let at=I.source,ht=d.get(at);ht===void 0&&(ht={},d.set(at,ht));let ot=H(I);if(ot!==z.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ht[ot].usedTimes++;let _t=ht[z.__cacheKey];_t!==void 0&&(ht[z.__cacheKey].usedTimes--,_t.usedTimes===0&&D(I)),z.__cacheKey=ot,z.__webglTexture=ht[ot].texture}return $}function K(z,I,$){let at=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(at=n.TEXTURE_3D);let ht=j(z,I),ot=I.source;e.bindTexture(at,z.__webglTexture,n.TEXTURE0+$);let _t=i.get(ot);if(ot.version!==_t.__version||ht===!0){e.activeTexture(n.TEXTURE0+$);let pt=pe.getPrimaries(pe.workingColorSpace),rt=I.colorSpace===qn?null:pe.getPrimaries(I.colorSpace),wt=I.colorSpace===qn||pt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let lt=b(I.image,!1,s.maxTextureSize);lt=qt(I,lt);let dt=r.convert(I.format,I.colorSpace),At=r.convert(I.type),Pt=R(I.internalFormat,dt,At,I.colorSpace,I.isVideoTexture);W(at,I);let Rt,ie=I.mipmaps,Wt=I.isVideoTexture!==!0,se=_t.__version===void 0||ht===!0,q=ot.dataReady,Mt=w(I,lt);if(I.isDepthTexture)Pt=S(I.format===zs,I.type),se&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Pt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,dt,At,null));else if(I.isDataTexture)if(ie.length>0){Wt&&se&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,ie[0].width,ie[0].height);for(let tt=0,ut=ie.length;tt<ut;tt++)Rt=ie[tt],Wt?q&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,dt,At,Rt.data):e.texImage2D(n.TEXTURE_2D,tt,Pt,Rt.width,Rt.height,0,dt,At,Rt.data);I.generateMipmaps=!1}else Wt?(se&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,lt.width,lt.height),q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,dt,At,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,dt,At,lt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Wt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,ie[0].width,ie[0].height,lt.depth);for(let tt=0,ut=ie.length;tt<ut;tt++)if(Rt=ie[tt],I.format!==zn)if(dt!==null)if(Wt){if(q)if(I.layerUpdates.size>0){let ft=bu(Rt.width,Rt.height,I.format,I.type);for(let gt of I.layerUpdates){let St=Rt.data.subarray(gt*ft/Rt.data.BYTES_PER_ELEMENT,(gt+1)*ft/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,gt,Rt.width,Rt.height,1,dt,St,0,0)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,lt.depth,dt,Rt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Pt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,lt.depth,dt,At,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Pt,Rt.width,Rt.height,lt.depth,0,dt,At,Rt.data)}else{Wt&&se&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,ie[0].width,ie[0].height);for(let tt=0,ut=ie.length;tt<ut;tt++)Rt=ie[tt],I.format!==zn?dt!==null?Wt?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,dt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Pt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?q&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,dt,At,Rt.data):e.texImage2D(n.TEXTURE_2D,tt,Pt,Rt.width,Rt.height,0,dt,At,Rt.data)}else if(I.isDataArrayTexture)if(Wt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,lt.width,lt.height,lt.depth),q)if(I.layerUpdates.size>0){let tt=bu(lt.width,lt.height,I.format,I.type);for(let ut of I.layerUpdates){let ft=lt.data.subarray(ut*tt/lt.data.BYTES_PER_ELEMENT,(ut+1)*tt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,lt.width,lt.height,1,dt,At,ft)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,At,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,lt.width,lt.height,lt.depth,0,dt,At,lt.data);else if(I.isData3DTexture)Wt?(se&&e.texStorage3D(n.TEXTURE_3D,Mt,Pt,lt.width,lt.height,lt.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,At,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,lt.width,lt.height,lt.depth,0,dt,At,lt.data);else if(I.isFramebufferTexture){if(se)if(Wt)e.texStorage2D(n.TEXTURE_2D,Mt,Pt,lt.width,lt.height);else{let tt=lt.width,ut=lt.height;for(let ft=0;ft<Mt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Pt,tt,ut,0,dt,At,null),tt>>=1,ut>>=1}}else if(ie.length>0){if(Wt&&se){let tt=zt(ie[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Pt,tt.width,tt.height)}for(let tt=0,ut=ie.length;tt<ut;tt++)Rt=ie[tt],Wt?q&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,dt,At,Rt):e.texImage2D(n.TEXTURE_2D,tt,Pt,dt,At,Rt);I.generateMipmaps=!1}else if(Wt){if(se){let tt=zt(lt);e.texStorage2D(n.TEXTURE_2D,Mt,Pt,tt.width,tt.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,At,lt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,dt,At,lt);_(I)&&g(at),_t.__version=ot.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function X(z,I,$){if(I.image.length!==6)return;let at=j(z,I),ht=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+$);let ot=i.get(ht);if(ht.version!==ot.__version||at===!0){e.activeTexture(n.TEXTURE0+$);let _t=pe.getPrimaries(pe.workingColorSpace),pt=I.colorSpace===qn?null:pe.getPrimaries(I.colorSpace),rt=I.colorSpace===qn||_t===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=I.isCompressedTexture||I.image[0].isCompressedTexture,lt=I.image[0]&&I.image[0].isDataTexture,dt=[];for(let ut=0;ut<6;ut++)!wt&&!lt?dt[ut]=b(I.image[ut],!0,s.maxCubemapSize):dt[ut]=lt?I.image[ut].image:I.image[ut],dt[ut]=qt(I,dt[ut]);let At=dt[0],Pt=r.convert(I.format,I.colorSpace),Rt=r.convert(I.type),ie=R(I.internalFormat,Pt,Rt,I.colorSpace),Wt=I.isVideoTexture!==!0,se=ot.__version===void 0||at===!0,q=ht.dataReady,Mt=w(I,At);W(n.TEXTURE_CUBE_MAP,I);let tt;if(wt){Wt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,ie,At.width,At.height);for(let ut=0;ut<6;ut++){tt=dt[ut].mipmaps;for(let ft=0;ft<tt.length;ft++){let gt=tt[ft];I.format!==zn?Pt!==null?Wt?q&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,0,0,gt.width,gt.height,Pt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,ie,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,0,0,gt.width,gt.height,Pt,Rt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,ie,gt.width,gt.height,0,Pt,Rt,gt.data)}}}else{if(tt=I.mipmaps,Wt&&se){tt.length>0&&Mt++;let ut=zt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,ie,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(lt){Wt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,dt[ut].width,dt[ut].height,Pt,Rt,dt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ie,dt[ut].width,dt[ut].height,0,Pt,Rt,dt[ut].data);for(let ft=0;ft<tt.length;ft++){let St=tt[ft].image[ut].image;Wt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,0,0,St.width,St.height,Pt,Rt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,ie,St.width,St.height,0,Pt,Rt,St.data)}}else{Wt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Pt,Rt,dt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ie,Pt,Rt,dt[ut]);for(let ft=0;ft<tt.length;ft++){let gt=tt[ft];Wt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,0,0,Pt,Rt,gt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,ie,Pt,Rt,gt.image[ut])}}}_(I)&&g(n.TEXTURE_CUBE_MAP),ot.__version=ht.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Q(z,I,$,at,ht,ot){let _t=r.convert($.format,$.colorSpace),pt=r.convert($.type),rt=R($.internalFormat,_t,pt,$.colorSpace);if(!i.get(I).__hasExternalTextures){let lt=Math.max(1,I.width>>ot),dt=Math.max(1,I.height>>ot);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,rt,lt,dt,I.depth,0,_t,pt,null):e.texImage2D(ht,ot,rt,lt,dt,0,_t,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ht,i.get($).__webglTexture,0,Gt(I)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ht,i.get($).__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(z,I,$){if(n.bindRenderbuffer(n.RENDERBUFFER,z),I.depthBuffer){let at=I.depthTexture,ht=at&&at.isDepthTexture?at.type:null,ot=S(I.stencilBuffer,ht),_t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Gt(I);Nt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,ot,I.width,I.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,ot,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ot,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,z)}else{let at=I.textures;for(let ht=0;ht<at.length;ht++){let ot=at[ht],_t=r.convert(ot.format,ot.colorSpace),pt=r.convert(ot.type),rt=R(ot.internalFormat,_t,pt,ot.colorSpace),wt=Gt(I);$&&Nt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,rt,I.width,I.height):Nt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,rt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,rt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(z,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),A(I.depthTexture,0);let at=i.get(I.depthTexture).__webglTexture,ht=Gt(I);if(I.depthTexture.format===Ls)Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(I.depthTexture.format===zs)Nt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function yt(z){let I=i.get(z),$=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let at=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),at){let ht=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),I.__depthDisposeCallback=ht}I.__boundDepthTexture=at}if(z.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");xt(I.__webglFramebuffer,z)}else if($){I.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[at]),I.__webglDepthbuffer[at]===void 0)I.__webglDepthbuffer[at]=n.createRenderbuffer(),st(I.__webglDepthbuffer[at],z,!1);else{let ht=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=I.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),st(I.__webglDepthbuffer,z,!1);else{let at=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(z,I,$){let at=i.get(z);I!==void 0&&Q(at.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&yt(z)}function kt(z){let I=z.texture,$=i.get(z),at=i.get(I);z.addEventListener("dispose",T);let ht=z.textures,ot=z.isWebGLCubeRenderTarget===!0,_t=ht.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=I.version,o.memory.textures++),ot){$.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[pt]=[];for(let rt=0;rt<I.mipmaps.length;rt++)$.__webglFramebuffer[pt][rt]=n.createFramebuffer()}else $.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let pt=0;pt<I.mipmaps.length;pt++)$.__webglFramebuffer[pt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(_t)for(let pt=0,rt=ht.length;pt<rt;pt++){let wt=i.get(ht[pt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Nt(z)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pt=0;pt<ht.length;pt++){let rt=ht[pt];$.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[pt]);let wt=r.convert(rt.format,rt.colorSpace),lt=r.convert(rt.type),dt=R(rt.internalFormat,wt,lt,rt.colorSpace,z.isXRRenderTarget===!0),At=Gt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,dt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,$.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),st($.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),W(n.TEXTURE_CUBE_MAP,I);for(let pt=0;pt<6;pt++)if(I.mipmaps&&I.mipmaps.length>0)for(let rt=0;rt<I.mipmaps.length;rt++)Q($.__webglFramebuffer[pt][rt],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,rt);else Q($.__webglFramebuffer[pt],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(I)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let pt=0,rt=ht.length;pt<rt;pt++){let wt=ht[pt],lt=i.get(wt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),W(n.TEXTURE_2D,wt),Q($.__webglFramebuffer,z,wt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),_(wt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,at.__webglTexture),W(pt,I),I.mipmaps&&I.mipmaps.length>0)for(let rt=0;rt<I.mipmaps.length;rt++)Q($.__webglFramebuffer[rt],z,I,n.COLOR_ATTACHMENT0,pt,rt);else Q($.__webglFramebuffer,z,I,n.COLOR_ATTACHMENT0,pt,0);_(I)&&g(pt),e.unbindTexture()}z.depthBuffer&&yt(z)}function Kt(z){let I=z.textures;for(let $=0,at=I.length;$<at;$++){let ht=I[$];if(_(ht)){let ot=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_t=i.get(ht).__webglTexture;e.bindTexture(ot,_t),g(ot),e.unbindTexture()}}}let Ot=[],V=[];function ne(z){if(z.samples>0){if(Nt(z)===!1){let I=z.textures,$=z.width,at=z.height,ht=n.COLOR_BUFFER_BIT,ot=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(z),pt=I.length>1;if(pt)for(let rt=0;rt<I.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let rt=0;rt<I.length;rt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[rt]);let wt=i.get(I[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,$,at,0,0,$,at,ht,n.NEAREST),l===!0&&(Ot.length=0,V.length=0,Ot.push(n.COLOR_ATTACHMENT0+rt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ot.push(ot),V.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let rt=0;rt<I.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[rt]);let wt=i.get(I[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let I=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Gt(z){return Math.min(s.maxSamples,z.samples)}function Nt(z){let I=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Tt(z){let I=o.render.frame;u.get(z)!==I&&(u.set(z,I),z.update())}function qt(z,I){let $=z.colorSpace,at=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||$!==Ui&&$!==qn&&(pe.getTransfer($)===Ee?(at!==zn||ht!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function zt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=M,this.setTexture2D=A,this.setTexture2DArray=c,this.setTexture3D=v,this.setTextureCube=L,this.rebindTextures=bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Nt}function ny(n,t){function e(i,s=qn){let r,o=pe.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.BYTE;if(i===Pu)return n.SHORT;if(i===Sr)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===zn)return n.RGBA;if(i===Du)return n.LUMINANCE;if(i===Uu)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Nu)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Fu)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===wc)return n.RGBA_INTEGER;if(i===So||i===To||i===Eo||i===Ao)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===Ml||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===Ml)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===Tl||i===El||i===Al||i===Cl||i===Pl||i===Rl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Ol||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ku||i===Bl||i===Hl||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ic=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ci=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},iy={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let b of t.hand.values()){let _=e.getJointPose(b,i),g=this._getHandJoint(h,b);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=u.position.distanceTo(p.position),m=.02,f=.005;h.inputState.pinching&&d>m+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sy=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends di{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,p=null,d=null,m=null,f=null,b=new sc,_=e.getContextAttributes(),g=null,R=null,S=[],w=[],P=new re,T=null,E=new pn;E.layers.enable(1),E.viewport=new _e;let D=new pn;D.layers.enable(2),D.viewport=new _e;let O=[E,D],y=new ic;y.layers.enable(1),y.layers.enable(2);let M=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new wr,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new wr,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new wr,S[X]=Q),Q.getHandSpace()};function H(X){let Q=w.indexOf(X.inputSource);if(Q===-1)return;let st=S[Q];st!==void 0&&(st.update(X.inputSource,X.frame,h||o),st.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",c);for(let X=0;X<S.length;X++){let Q=w[X];Q!==null&&(w[X]=null,S[X].disconnect(Q))}M=null,F=null,b.reset(),t.setRenderTarget(g),m=null,d=null,p=null,s=null,R=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",A),s.addEventListener("inputsourceschange",c),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new fi(m.framebufferWidth,m.framebufferHeight,{format:zn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Q=null,st=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?zs:Ls,st=_.stencil?Os:Ji);let yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new fi(d.textureWidth,d.textureHeight,{format:zn,type:ui,depthTexture:new Go(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function c(X){for(let Q=0;Q<X.removed.length;Q++){let st=X.removed[Q],xt=w.indexOf(st);xt>=0&&(w[xt]=null,S[xt].disconnect(st))}for(let Q=0;Q<X.added.length;Q++){let st=X.added[Q],xt=w.indexOf(st);if(xt===-1){for(let bt=0;bt<S.length;bt++)if(bt>=w.length){w.push(st),xt=bt;break}else if(w[bt]===null){w[bt]=st,xt=bt;break}if(xt===-1)break}let yt=S[xt];yt&&yt.connect(st)}}let v=new J,L=new J;function C(X,Q,st){v.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(st.matrixWorld);let xt=v.distanceTo(L),yt=Q.projectionMatrix.elements,bt=st.projectionMatrix.elements,kt=yt[14]/(yt[10]-1),Kt=yt[14]/(yt[10]+1),Ot=(yt[9]+1)/yt[5],V=(yt[9]-1)/yt[5],ne=(yt[8]-1)/yt[0],Gt=(bt[8]+1)/bt[0],Nt=kt*ne,Tt=kt*Gt,qt=xt/(-ne+Gt),zt=qt*-ne;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(qt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),yt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let z=kt+qt,I=Kt+qt,$=Nt-zt,at=Tt+(xt-zt),ht=Ot*Kt/I*z,ot=V*Kt/I*z;X.projectionMatrix.makePerspective($,at,ht,ot,z,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function U(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,st=X.far;b.texture!==null&&(b.depthNear>0&&(Q=b.depthNear),b.depthFar>0&&(st=b.depthFar)),y.near=D.near=E.near=Q,y.far=D.far=E.far=st,(M!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,F=y.far);let xt=X.parent,yt=y.cameras;U(y,xt);for(let bt=0;bt<yt.length;bt++)U(yt[bt],xt);yt.length===2?C(y,E,D):y.projectionMatrix.copy(E.projectionMatrix),x(X,y,xt)};function x(X,Q,st){st===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(st.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let W=null;function j(X,Q){if(u=Q.getViewerPose(h||o),f=Q,u!==null){let st=u.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let xt=!1;st.length!==y.cameras.length&&(y.cameras.length=0,xt=!0);for(let bt=0;bt<st.length;bt++){let kt=st[bt],Kt=null;if(m!==null)Kt=m.getViewport(kt);else{let V=p.getViewSubImage(d,kt);Kt=V.viewport,bt===0&&(t.setRenderTargetTextures(R,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(R))}let Ot=O[bt];Ot===void 0&&(Ot=new pn,Ot.layers.enable(bt),Ot.viewport=new _e,O[bt]=Ot),Ot.matrix.fromArray(kt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(kt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),bt===0&&(y.matrix.copy(Ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),xt===!0&&y.cameras.push(Ot)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let bt=p.getDepthInformation(st[0]);bt&&bt.isValid&&bt.texture&&b.init(t,bt,s.renderState)}}for(let st=0;st<S.length;st++){let xt=w[st],yt=S[st];xt!==null&&yt!==void 0&&yt.update(xt,Q,h||o)}W&&W(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),f=null}let K=new Wu;K.setAnimationLoop(j),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Xi=new Zn,oy=new Ae;function ay(n,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function i(_,g){g.color.getRGB(_.fogColor.value,Gu(n)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,R,S,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(_,g):g.isMeshToonMaterial?(r(_,g),p(_,g)):g.isMeshPhongMaterial?(r(_,g),u(_,g)):g.isMeshStandardMaterial?(r(_,g),d(_,g),g.isMeshPhysicalMaterial&&m(_,g,w)):g.isMeshMatcapMaterial?(r(_,g),f(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),b(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,R,S):g.isSpriteMaterial?h(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===en&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===en&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let R=t.get(g),S=R.envMap,w=R.envMapRotation;S&&(_.envMap.value=S,Xi.copy(w),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),_.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Xi)),_.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,R,S){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*R,_.scale.value=S*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function u(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function p(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function m(_,g,R){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function f(_,g){g.matcap&&(_.matcap.value=g.matcap)}function b(_,g){let R=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,S){let w=S.program;i.uniformBlockBinding(R,w)}function h(R,S){let w=s[R.id];w===void 0&&(f(R),w=u(R),s[R.id]=w,R.addEventListener("dispose",_));let P=S.program;i.updateUBOMapping(R,P);let T=t.render.frame;r[R.id]!==T&&(d(R),r[R.id]=T)}function u(R){let S=p();R.__bindingPointIndex=S;let w=n.createBuffer(),P=R.__size,T=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function p(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let S=s[R.id],w=R.uniforms,P=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,E=w.length;T<E;T++){let D=Array.isArray(w[T])?w[T]:[w[T]];for(let O=0,y=D.length;O<y;O++){let M=D[O];if(m(M,T,O,P)===!0){let F=M.__offset,H=Array.isArray(M.value)?M.value:[M.value],A=0;for(let c=0;c<H.length;c++){let v=H[c],L=b(v);typeof v=="number"||typeof v=="boolean"?(M.__data[0]=v,n.bufferSubData(n.UNIFORM_BUFFER,F+A,M.__data)):v.isMatrix3?(M.__data[0]=v.elements[0],M.__data[1]=v.elements[1],M.__data[2]=v.elements[2],M.__data[3]=0,M.__data[4]=v.elements[3],M.__data[5]=v.elements[4],M.__data[6]=v.elements[5],M.__data[7]=0,M.__data[8]=v.elements[6],M.__data[9]=v.elements[7],M.__data[10]=v.elements[8],M.__data[11]=0):(v.toArray(M.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(R,S,w,P){let T=R.value,E=S+"_"+w;if(P[E]===void 0)return typeof T=="number"||typeof T=="boolean"?P[E]=T:P[E]=T.clone(),!0;{let D=P[E];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return P[E]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function f(R){let S=R.uniforms,w=0,P=16;for(let E=0,D=S.length;E<D;E++){let O=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,M=O.length;y<M;y++){let F=O[y],H=Array.isArray(F.value)?F.value:[F.value];for(let A=0,c=H.length;A<c;A++){let v=H[A],L=b(v),C=w%P,U=C%L.boundary,x=C+U;w+=U,x!==0&&P-x<L.storage&&(w+=P-x),F.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=L.storage}}}let T=w%P;return T>0&&(w+=P-T),R.__size=w,R.__cache={},this}function b(R){let S={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(S.boundary=4,S.storage=4):R.isVector2?(S.boundary=8,S.storage=8):R.isVector3||R.isColor?(S.boundary=16,S.storage=12):R.isVector4?(S.boundary=16,S.storage=16):R.isMatrix3?(S.boundary=48,S.storage=48):R.isMatrix4?(S.boundary=64,S.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),S}function _(R){let S=R.target;S.removeEventListener("dispose",_);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let R in s)n.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:h,dispose:g}}var Wo=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),f=new Int32Array(4),b=null,_=null,g=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Ri,this.toneMappingExposure=1;let S=this,w=!1,P=0,T=0,E=null,D=-1,O=null,y=new _e,M=new _e,F=null,H=new le(0),A=0,c=e.width,v=e.height,L=1,C=null,U=null,x=new _e(0,0,c,v),W=new _e(0,0,c,v),j=!1,K=new Cr,X=!1,Q=!1,st=new Ae,xt=new Ae,yt=new J,bt=new _e,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ot(){return E===null?L:1}let V=i;function ne(k,Z){return e.getContext(k,Z)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",gt,!1),V===null){let Z="webgl2";if(V=ne(Z,k),V===null)throw ne(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Gt,Nt,Tt,qt,zt,z,I,$,at,ht,ot,_t,pt,rt,wt,lt,dt,At,Pt,Rt,ie,Wt,se,q;function Mt(){Gt=new S0(V),Gt.init(),Wt=new ny(V,Gt),Nt=new y0(V,Gt,t,Wt),Tt=new Q_(V),Nt.reverseDepthBuffer&&Tt.buffers.depth.setReversed(!0),qt=new A0(V),zt=new B_,z=new ey(V,Gt,Tt,zt,Nt,Wt,qt),I=new v0(S),$=new w0(S),at=new Up(V),se=new g0(V,at),ht=new T0(V,at,qt,se),ot=new P0(V,ht,at,qt),Pt=new C0(V,Nt,z),lt=new x0(zt),_t=new z_(S,I,$,Gt,Nt,se,lt),pt=new ay(S,zt),rt=new V_,wt=new j_(Gt),At=new m0(S,I,$,Tt,ot,d,l),dt=new K_(S,ot,Nt),q=new ly(V,qt,Nt,Tt),Rt=new _0(V,Gt,qt),ie=new E0(V,Gt,qt),qt.programs=_t.programs,S.capabilities=Nt,S.extensions=Gt,S.properties=zt,S.renderLists=rt,S.shadowMap=dt,S.state=Tt,S.info=qt}Mt();let tt=new rc(S,V);this.xr=tt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let k=Gt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Gt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(k){k!==void 0&&(L=k,this.setSize(c,v,!1))},this.getSize=function(k){return k.set(c,v)},this.setSize=function(k,Z,et=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}c=k,v=Z,e.width=Math.floor(k*L),e.height=Math.floor(Z*L),et===!0&&(e.style.width=k+"px",e.style.height=Z+"px"),this.setViewport(0,0,k,Z)},this.getDrawingBufferSize=function(k){return k.set(c*L,v*L).floor()},this.setDrawingBufferSize=function(k,Z,et){c=k,v=Z,L=et,e.width=Math.floor(k*et),e.height=Math.floor(Z*et),this.setViewport(0,0,k,Z)},this.getCurrentViewport=function(k){return k.copy(y)},this.getViewport=function(k){return k.copy(x)},this.setViewport=function(k,Z,et,nt){k.isVector4?x.set(k.x,k.y,k.z,k.w):x.set(k,Z,et,nt),Tt.viewport(y.copy(x).multiplyScalar(L).round())},this.getScissor=function(k){return k.copy(W)},this.setScissor=function(k,Z,et,nt){k.isVector4?W.set(k.x,k.y,k.z,k.w):W.set(k,Z,et,nt),Tt.scissor(M.copy(W).multiplyScalar(L).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(k){Tt.setScissorTest(j=k)},this.setOpaqueSort=function(k){C=k},this.setTransparentSort=function(k){U=k},this.getClearColor=function(k){return k.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(k=!0,Z=!0,et=!0){let nt=0;if(k){let Y=!1;if(E!==null){let Et=E.texture.format;Y=Et===wc||Et===Mc||Et===bc}if(Y){let Et=E.texture.type,Ft=Et===ui||Et===Ji||Et===Sr||Et===Os||Et===xc||Et===vc,Bt=At.getClearColor(),Ht=At.getClearAlpha(),Qt=Bt.r,te=Bt.g,Xt=Bt.b;Ft?(m[0]=Qt,m[1]=te,m[2]=Xt,m[3]=Ht,V.clearBufferuiv(V.COLOR,0,m)):(f[0]=Qt,f[1]=te,f[2]=Xt,f[3]=Ht,V.clearBufferiv(V.COLOR,0,f))}else nt|=V.COLOR_BUFFER_BIT}Z&&(nt|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),et&&(nt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),rt.dispose(),wt.dispose(),zt.dispose(),I.dispose(),$.dispose(),ot.dispose(),se.dispose(),q.dispose(),_t.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Dt),tt.removeEventListener("sessionend",nn),Fe.stop()};function ut(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let k=qt.autoReset,Z=dt.enabled,et=dt.autoUpdate,nt=dt.needsUpdate,Y=dt.type;Mt(),qt.autoReset=k,dt.enabled=Z,dt.autoUpdate=et,dt.needsUpdate=nt,dt.type=Y}function gt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function St(k){let Z=k.target;Z.removeEventListener("dispose",St),jt(Z)}function jt(k){Zt(k),zt.remove(k)}function Zt(k){let Z=zt.get(k).programs;Z!==void 0&&(Z.forEach(function(et){_t.releaseProgram(et)}),k.isShaderMaterial&&_t.releaseShaderCache(k))}this.renderBufferDirect=function(k,Z,et,nt,Y,Et){Z===null&&(Z=kt);let Ft=Y.isMesh&&Y.matrixWorld.determinant()<0,Bt=sa(k,Z,et,nt,Y);Tt.setMaterial(nt,Ft);let Ht=et.index,Qt=1;if(nt.wireframe===!0){if(Ht=ht.getWireframeAttribute(et),Ht===void 0)return;Qt=2}let te=et.drawRange,Xt=et.attributes.position,de=te.start*Qt,ve=(te.start+te.count)*Qt;Et!==null&&(de=Math.max(de,Et.start*Qt),ve=Math.min(ve,(Et.start+Et.count)*Qt)),Ht!==null?(de=Math.max(de,0),ve=Math.min(ve,Ht.count)):Xt!=null&&(de=Math.max(de,0),ve=Math.min(ve,Xt.count));let Ce=ve-de;if(Ce<0||Ce===1/0)return;se.setup(Y,nt,Bt,et,Ht);let sn,ue=Rt;if(Ht!==null&&(sn=at.get(Ht),ue=ie,ue.setIndex(sn)),Y.isMesh)nt.wireframe===!0?(Tt.setLineWidth(nt.wireframeLinewidth*Ot()),ue.setMode(V.LINES)):ue.setMode(V.TRIANGLES);else if(Y.isLine){let Yt=nt.linewidth;Yt===void 0&&(Yt=1),Tt.setLineWidth(Yt*Ot()),Y.isLineSegments?ue.setMode(V.LINES):Y.isLineLoop?ue.setMode(V.LINE_LOOP):ue.setMode(V.LINE_STRIP)}else Y.isPoints?ue.setMode(V.POINTS):Y.isSprite&&ue.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ue.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Yt=Y._multiDrawStarts,He=Y._multiDrawCounts,he=Y._multiDrawCount,Le=Ht?at.get(Ht).bytesPerElement:1,hn=zt.get(nt).currentProgram.getUniforms();for(let qe=0;qe<he;qe++)hn.setValue(V,"_gl_DrawID",qe),ue.render(Yt[qe]/Le,He[qe])}else if(Y.isInstancedMesh)ue.renderInstances(de,Ce,Y.count);else if(et.isInstancedBufferGeometry){let Yt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,He=Math.min(et.instanceCount,Yt);ue.renderInstances(de,Ce,He)}else ue.render(de,Ce)};function $t(k,Z,et){k.transparent===!0&&k.side===ai&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,ls(k,Z,et),k.side=Ii,k.needsUpdate=!0,ls(k,Z,et),k.side=ai):ls(k,Z,et)}this.compile=function(k,Z,et=null){et===null&&(et=k),_=wt.get(et),_.init(Z),R.push(_),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),k!==et&&k.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights();let nt=new Set;return k.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Bt=Et[Ft];$t(Bt,et,Y),nt.add(Bt)}else $t(Et,et,Y),nt.add(Et)}),R.pop(),_=null,nt},this.compileAsync=function(k,Z,et=null){let nt=this.compile(k,Z,et);return new Promise(Y=>{function Et(){if(nt.forEach(function(Ft){zt.get(Ft).currentProgram.isReady()&&nt.delete(Ft)}),nt.size===0){Y(k);return}setTimeout(Et,10)}Gt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Jt=null;function Lt(k){Jt&&Jt(k)}function Dt(){Fe.stop()}function nn(){Fe.start()}let Fe=new Wu;Fe.setAnimationLoop(Lt),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(k){Jt=k,tt.setAnimationLoop(k),k===null?Fe.stop():Fe.start()},tt.addEventListener("sessionstart",Dt),tt.addEventListener("sessionend",nn),this.render=function(k,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(Z),Z=tt.getCamera()),k.isScene===!0&&k.onBeforeRender(S,k,Z,E),_=wt.get(k,R.length),_.init(Z),R.push(_),xt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K.setFromProjectionMatrix(xt),Q=this.localClippingEnabled,X=lt.init(this.clippingPlanes,Q),b=rt.get(k,g.length),b.init(),g.push(b),tt.enabled===!0&&tt.isPresenting===!0){let Et=S.xr.getDepthSensingMesh();Et!==null&&cn(Et,Z,-1/0,S.sortObjects)}cn(k,Z,0,S.sortObjects),b.finish(),S.sortObjects===!0&&b.sort(C,U),Kt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Kt&&At.addToRenderList(b,k),this.info.render.frame++,X===!0&&lt.beginShadows();let et=_.state.shadowsArray;dt.render(et,k,Z),X===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=b.opaque,Y=b.transmissive;if(_.setupLights(),Z.isArrayCamera){let Et=Z.cameras;if(Y.length>0)for(let Ft=0,Bt=Et.length;Ft<Bt;Ft++){let Ht=Et[Ft];as(nt,Y,k,Ht)}Kt&&At.render(k);for(let Ft=0,Bt=Et.length;Ft<Bt;Ft++){let Ht=Et[Ft];Pn(b,k,Ht,Ht.viewport)}}else Y.length>0&&as(nt,Y,k,Z),Kt&&At.render(k),Pn(b,k,Z);E!==null&&(z.updateMultisampleRenderTarget(E),z.updateRenderTargetMipmap(E)),k.isScene===!0&&k.onAfterRender(S,k,Z),se.resetDefaultState(),D=-1,O=null,R.pop(),R.length>0?(_=R[R.length-1],X===!0&&lt.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?b=g[g.length-1]:b=null};function cn(k,Z,et,nt){if(k.visible===!1)return;if(k.layers.test(Z.layers)){if(k.isGroup)et=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(Z);else if(k.isLight)_.pushLight(k),k.castShadow&&_.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||K.intersectsSprite(k)){nt&&bt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(xt);let Ft=ot.update(k),Bt=k.material;Bt.visible&&b.push(k,Ft,Bt,et,bt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||K.intersectsObject(k))){let Ft=ot.update(k),Bt=k.material;if(nt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),bt.copy(k.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),bt.copy(Ft.boundingSphere.center)),bt.applyMatrix4(k.matrixWorld).applyMatrix4(xt)),Array.isArray(Bt)){let Ht=Ft.groups;for(let Qt=0,te=Ht.length;Qt<te;Qt++){let Xt=Ht[Qt],de=Bt[Xt.materialIndex];de&&de.visible&&b.push(k,Ft,de,et,bt.z,Xt)}}else Bt.visible&&b.push(k,Ft,Bt,et,bt.z,null)}}let Et=k.children;for(let Ft=0,Bt=Et.length;Ft<Bt;Ft++)cn(Et[Ft],Z,et,nt)}function Pn(k,Z,et,nt){let Y=k.opaque,Et=k.transmissive,Ft=k.transparent;_.setupLightsView(et),X===!0&&lt.setGlobalState(S.clippingPlanes,et),nt&&Tt.viewport(y.copy(nt)),Y.length>0&&gn(Y,Z,et),Et.length>0&&gn(Et,Z,et),Ft.length>0&&gn(Ft,Z,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function as(k,Z,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[nt.id]===void 0&&(_.state.transmissionRenderTarget[nt.id]=new fi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ir:ui,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let Et=_.state.transmissionRenderTarget[nt.id],Ft=nt.viewport||y;Et.setSize(Ft.z,Ft.w);let Bt=S.getRenderTarget();S.setRenderTarget(Et),S.getClearColor(H),A=S.getClearAlpha(),A<1&&S.setClearColor(16777215,.5),S.clear(),Kt&&At.render(et);let Ht=S.toneMapping;S.toneMapping=Ri;let Qt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),_.setupLightsView(nt),X===!0&&lt.setGlobalState(S.clippingPlanes,nt),gn(k,et,nt),z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Xt=0,de=Z.length;Xt<de;Xt++){let ve=Z[Xt],Ce=ve.object,sn=ve.geometry,ue=ve.material,Yt=ve.group;if(ue.side===ai&&Ce.layers.test(nt.layers)){let He=ue.side;ue.side=en,ue.needsUpdate=!0,Ni(Ce,et,nt,sn,ue,Yt),ue.side=He,ue.needsUpdate=!0,te=!0}}te===!0&&(z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et))}S.setRenderTarget(Bt),S.setClearColor(H,A),Qt!==void 0&&(nt.viewport=Qt),S.toneMapping=Ht}function gn(k,Z,et){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,Et=k.length;Y<Et;Y++){let Ft=k[Y],Bt=Ft.object,Ht=Ft.geometry,Qt=nt===null?Ft.material:nt,te=Ft.group;Bt.layers.test(et.layers)&&Ni(Bt,Z,et,Ht,Qt,te)}}function Ni(k,Z,et,nt,Y,Et){k.onBeforeRender(S,Z,et,nt,Y,Et),k.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Y.onBeforeRender(S,Z,et,nt,k,Et),Y.transparent===!0&&Y.side===ai&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,S.renderBufferDirect(et,Z,nt,Y,k,Et),Y.side=Ii,Y.needsUpdate=!0,S.renderBufferDirect(et,Z,nt,Y,k,Et),Y.side=ai):S.renderBufferDirect(et,Z,nt,Y,k,Et),k.onAfterRender(S,Z,et,nt,Y,Et)}function ls(k,Z,et){Z.isScene!==!0&&(Z=kt);let nt=zt.get(k),Y=_.state.lights,Et=_.state.shadowsArray,Ft=Y.state.version,Bt=_t.getParameters(k,Y.state,Et,Z,et),Ht=_t.getProgramCacheKey(Bt),Qt=nt.programs;nt.environment=k.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(k.isMeshStandardMaterial?$:I).get(k.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&k.envMap===null?Z.environmentRotation:k.envMapRotation,Qt===void 0&&(k.addEventListener("dispose",St),Qt=new Map,nt.programs=Qt);let te=Qt.get(Ht);if(te!==void 0){if(nt.currentProgram===te&&nt.lightsStateVersion===Ft)return Dr(k,Bt),te}else Bt.uniforms=_t.getUniforms(k),k.onBeforeCompile(Bt,S),te=_t.acquireProgram(Bt,Ht),Qt.set(Ht,te),nt.uniforms=Bt.uniforms;let Xt=nt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Xt.clippingPlanes=lt.uniform),Dr(k,Bt),nt.needsLights=ra(k),nt.lightsStateVersion=Ft,nt.needsLights&&(Xt.ambientLightColor.value=Y.state.ambient,Xt.lightProbe.value=Y.state.probe,Xt.directionalLights.value=Y.state.directional,Xt.directionalLightShadows.value=Y.state.directionalShadow,Xt.spotLights.value=Y.state.spot,Xt.spotLightShadows.value=Y.state.spotShadow,Xt.rectAreaLights.value=Y.state.rectArea,Xt.ltc_1.value=Y.state.rectAreaLTC1,Xt.ltc_2.value=Y.state.rectAreaLTC2,Xt.pointLights.value=Y.state.point,Xt.pointLightShadows.value=Y.state.pointShadow,Xt.hemisphereLights.value=Y.state.hemi,Xt.directionalShadowMap.value=Y.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xt.spotShadowMap.value=Y.state.spotShadowMap,Xt.spotLightMatrix.value=Y.state.spotLightMatrix,Xt.spotLightMap.value=Y.state.spotLightMap,Xt.pointShadowMap.value=Y.state.pointShadowMap,Xt.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=te,nt.uniformsList=null,te}function Zs(k){if(k.uniformsList===null){let Z=k.currentProgram.getUniforms();k.uniformsList=Us.seqWithValue(Z.seq,k.uniforms)}return k.uniformsList}function Dr(k,Z){let et=zt.get(k);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function sa(k,Z,et,nt,Y){Z.isScene!==!0&&(Z=kt),z.resetTextureUnits();let Et=Z.fog,Ft=nt.isMeshStandardMaterial?Z.environment:null,Bt=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ui,Ht=(nt.isMeshStandardMaterial?$:I).get(nt.envMap||Ft),Qt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,te=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!et.morphAttributes.position,de=!!et.morphAttributes.normal,ve=!!et.morphAttributes.color,Ce=Ri;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ce=S.toneMapping);let sn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ue=sn!==void 0?sn.length:0,Yt=zt.get(nt),He=_.state.lights;if(X===!0&&(Q===!0||k!==O)){let ke=k===O&&nt.id===D;lt.setState(nt,k,ke)}let he=!1;nt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==He.state.version||Yt.outputColorSpace!==Bt||Y.isBatchedMesh&&Yt.batching===!1||!Y.isBatchedMesh&&Yt.batching===!0||Y.isBatchedMesh&&Yt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Yt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Yt.instancing===!1||!Y.isInstancedMesh&&Yt.instancing===!0||Y.isSkinnedMesh&&Yt.skinning===!1||!Y.isSkinnedMesh&&Yt.skinning===!0||Y.isInstancedMesh&&Yt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Yt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Yt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Yt.instancingMorph===!1&&Y.morphTexture!==null||Yt.envMap!==Ht||nt.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==lt.numPlanes||Yt.numIntersection!==lt.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==te||Yt.morphTargets!==Xt||Yt.morphNormals!==de||Yt.morphColors!==ve||Yt.toneMapping!==Ce||Yt.morphTargetsCount!==ue)&&(he=!0):(he=!0,Yt.__version=nt.version);let Le=Yt.currentProgram;he===!0&&(Le=ls(nt,Z,Y));let hn=!1,qe=!1,mi=!1,be=Le.getUniforms(),Vn=Yt.uniforms;if(Tt.useProgram(Le.program)&&(hn=!0,qe=!0,mi=!0),nt.id!==D&&(D=nt.id,qe=!0),hn||O!==k){Nt.reverseDepthBuffer?(st.copy(k.projectionMatrix),fp(st),pp(st),be.setValue(V,"projectionMatrix",st)):be.setValue(V,"projectionMatrix",k.projectionMatrix),be.setValue(V,"viewMatrix",k.matrixWorldInverse);let ke=be.map.cameraPosition;ke!==void 0&&ke.setValue(V,yt.setFromMatrixPosition(k.matrixWorld)),Nt.logarithmicDepthBuffer&&be.setValue(V,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&be.setValue(V,"isOrthographic",k.isOrthographicCamera===!0),O!==k&&(O=k,qe=!0,mi=!0)}if(Y.isSkinnedMesh){be.setOptional(V,Y,"bindMatrix"),be.setOptional(V,Y,"bindMatrixInverse");let ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(V,"boneTexture",ke.boneTexture,z))}Y.isBatchedMesh&&(be.setOptional(V,Y,"batchingTexture"),be.setValue(V,"batchingTexture",Y._matricesTexture,z),be.setOptional(V,Y,"batchingIdTexture"),be.setValue(V,"batchingIdTexture",Y._indirectTexture,z),be.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(V,"batchingColorTexture",Y._colorsTexture,z));let gi=et.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Pt.update(Y,et,Le),(qe||Yt.receiveShadow!==Y.receiveShadow)&&(Yt.receiveShadow=Y.receiveShadow,be.setValue(V,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Vn.envMap.value=Ht,Vn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(Vn.envMapIntensity.value=Z.environmentIntensity),qe&&(be.setValue(V,"toneMappingExposure",S.toneMappingExposure),Yt.needsLights&&cs(Vn,mi),Et&&nt.fog===!0&&pt.refreshFogUniforms(Vn,Et),pt.refreshMaterialUniforms(Vn,nt,L,v,_.state.transmissionRenderTarget[k.id]),Us.upload(V,Zs(Yt),Vn,z)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Us.upload(V,Zs(Yt),Vn,z),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&be.setValue(V,"center",Y.center),be.setValue(V,"modelViewMatrix",Y.modelViewMatrix),be.setValue(V,"normalMatrix",Y.normalMatrix),be.setValue(V,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let ke=nt.uniformsGroups;for(let Ze=0,$s=ke.length;Ze<$s;Ze++){let Fi=ke[Ze];q.update(Fi,Le),q.bind(Fi,Le)}}return Le}function cs(k,Z){k.ambientLightColor.needsUpdate=Z,k.lightProbe.needsUpdate=Z,k.directionalLights.needsUpdate=Z,k.directionalLightShadows.needsUpdate=Z,k.pointLights.needsUpdate=Z,k.pointLightShadows.needsUpdate=Z,k.spotLights.needsUpdate=Z,k.spotLightShadows.needsUpdate=Z,k.rectAreaLights.needsUpdate=Z,k.hemisphereLights.needsUpdate=Z}function ra(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(k,Z,et){zt.get(k.texture).__webglTexture=Z,zt.get(k.depthTexture).__webglTexture=et;let nt=zt.get(k);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,Z){let et=zt.get(k);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(k,Z=0,et=0){E=k,P=Z,T=et;let nt=!0,Y=null,Et=!1,Ft=!1;if(k){let Ht=zt.get(k);if(Ht.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(V.FRAMEBUFFER,null),nt=!1;else if(Ht.__webglFramebuffer===void 0)z.setupRenderTarget(k);else if(Ht.__hasExternalTextures)z.rebindTextures(k,zt.get(k.texture).__webglTexture,zt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Xt=k.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&zt.has(Xt)&&(k.width!==Xt.image.width||k.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(k)}}let Qt=k.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ft=!0);let te=zt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(te[Z])?Y=te[Z][et]:Y=te[Z],Et=!0):k.samples>0&&z.useMultisampledRTT(k)===!1?Y=zt.get(k).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[et]:Y=te,y.copy(k.viewport),M.copy(k.scissor),F=k.scissorTest}else y.copy(x).multiplyScalar(L).floor(),M.copy(W).multiplyScalar(L).floor(),F=j;if(Tt.bindFramebuffer(V.FRAMEBUFFER,Y)&&nt&&Tt.drawBuffers(k,Y),Tt.viewport(y),Tt.scissor(M),Tt.setScissorTest(F),Et){let Ht=zt.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ht.__webglTexture,et)}else if(Ft){let Ht=zt.get(k.texture),Qt=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.__webglTexture,et||0,Qt)}D=-1},this.readRenderTargetPixels=function(k,Z,et,nt,Y,Et,Ft){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=zt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){Tt.bindFramebuffer(V.FRAMEBUFFER,Bt);try{let Ht=k.texture,Qt=Ht.format,te=Ht.type;if(!Nt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=k.width-nt&&et>=0&&et<=k.height-Y&&V.readPixels(Z,et,nt,Y,Wt.convert(Qt),Wt.convert(te),Et)}finally{let Ht=E!==null?zt.get(E).__webglFramebuffer:null;Tt.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(k,Z,et,nt,Y,Et,Ft){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=zt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){let Ht=k.texture,Qt=Ht.format,te=Ht.type;if(!Nt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=k.width-nt&&et>=0&&et<=k.height-Y){Tt.bindFramebuffer(V.FRAMEBUFFER,Bt);let Xt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Xt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(Z,et,nt,Y,Wt.convert(Qt),Wt.convert(te),0);let de=E!==null?zt.get(E).__webglFramebuffer:null;Tt.bindFramebuffer(V.FRAMEBUFFER,de);let ve=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await dp(V,ve,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Xt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(Xt),V.deleteSync(ve),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,Z=null,et=0){k.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,k=arguments[1]);let nt=Math.pow(2,-et),Y=Math.floor(k.image.width*nt),Et=Math.floor(k.image.height*nt),Ft=Z!==null?Z.x:0,Bt=Z!==null?Z.y:0;z.setTexture2D(k,0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,Ft,Bt,Y,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(k,Z,et=null,nt=null,Y=0){k.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,k=arguments[1],Z=arguments[2],Y=arguments[3]||0,et=null);let Et,Ft,Bt,Ht,Qt,te;et!==null?(Et=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Bt=et.min.x,Ht=et.min.y):(Et=k.image.width,Ft=k.image.height,Bt=0,Ht=0),nt!==null?(Qt=nt.x,te=nt.y):(Qt=0,te=0);let Xt=Wt.convert(Z.format),de=Wt.convert(Z.type);z.setTexture2D(Z,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let ve=V.getParameter(V.UNPACK_ROW_LENGTH),Ce=V.getParameter(V.UNPACK_IMAGE_HEIGHT),sn=V.getParameter(V.UNPACK_SKIP_PIXELS),ue=V.getParameter(V.UNPACK_SKIP_ROWS),Yt=V.getParameter(V.UNPACK_SKIP_IMAGES),He=k.isCompressedTexture?k.mipmaps[Y]:k.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,He.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,He.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ht),k.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Y,Qt,te,Et,Ft,Xt,de,He.data):k.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Y,Qt,te,He.width,He.height,Xt,He.data):V.texSubImage2D(V.TEXTURE_2D,Y,Qt,te,Et,Ft,Xt,de,He),V.pixelStorei(V.UNPACK_ROW_LENGTH,ve),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce),V.pixelStorei(V.UNPACK_SKIP_PIXELS,sn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Yt),Y===0&&Z.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Tt.unbindTexture()},this.copyTextureToTexture3D=function(k,Z,et=null,nt=null,Y=0){k.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,k=arguments[2],Z=arguments[3],Y=arguments[4]||0);let Et,Ft,Bt,Ht,Qt,te,Xt,de,ve,Ce=k.isCompressedTexture?k.mipmaps[Y]:k.image;et!==null?(Et=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Bt=et.max.z-et.min.z,Ht=et.min.x,Qt=et.min.y,te=et.min.z):(Et=Ce.width,Ft=Ce.height,Bt=Ce.depth,Ht=0,Qt=0,te=0),nt!==null?(Xt=nt.x,de=nt.y,ve=nt.z):(Xt=0,de=0,ve=0);let sn=Wt.convert(Z.format),ue=Wt.convert(Z.type),Yt;if(Z.isData3DTexture)z.setTexture3D(Z,0),Yt=V.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)z.setTexture2DArray(Z,0),Yt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let He=V.getParameter(V.UNPACK_ROW_LENGTH),he=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Le=V.getParameter(V.UNPACK_SKIP_PIXELS),hn=V.getParameter(V.UNPACK_SKIP_ROWS),qe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),V.pixelStorei(V.UNPACK_SKIP_ROWS,Qt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,te),k.isDataTexture||k.isData3DTexture?V.texSubImage3D(Yt,Y,Xt,de,ve,Et,Ft,Bt,sn,ue,Ce.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Yt,Y,Xt,de,ve,Et,Ft,Bt,sn,Ce.data):V.texSubImage3D(Yt,Y,Xt,de,ve,Et,Ft,Bt,sn,ue,Ce),V.pixelStorei(V.UNPACK_ROW_LENGTH,He),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),V.pixelStorei(V.UNPACK_SKIP_ROWS,hn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qe),Y===0&&Z.generateMipmaps&&V.generateMipmap(Yt),Tt.unbindTexture()},this.initRenderTarget=function(k){zt.get(k).__webglFramebuffer===void 0&&z.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?z.setTextureCube(k,0):k.isData3DTexture?z.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?z.setTexture2DArray(k,0):z.setTexture2D(k,0),Tt.unbindTexture()},this.resetState=function(){P=0,T=0,E=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sc?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Jo?"display-p3":"srgb"}};var Ws=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var es=class extends bn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ih:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(i-e)/(s-e),b=f*f,_=b*f,g=-d*_+2*d*b-d*f,R=(1+d)*_+(-1.5-2*d)*b+(-.5+d)*f+1,S=(-1-m)*_+(1.5+m)*b+.5*f,w=m*_-m*b;for(let P=0;P!==a;++P)r[P]=g*o[u+P]+R*o[h+P]+S*o[l+P]+w*o[p+P];return r}},ac=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(i-e)/(s-e),p=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*p+o[l+d]*u;return r}},lc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,m=p+i;for(let f=0;f!==i;++f){let b=e[p+f];if(b!==e[d+f]||b!==e[m+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[p+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Gl;var ns=class extends Hn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ro;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Hn{};cc.prototype.ValueTypeName="color";var hc=class extends Hn{};hc.prototype.ValueTypeName="number";var uc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Bn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Xo=class extends Hn{InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Hn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ro;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Hn{};dc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=h.length;p<d;p+=2){let m=h[p],f=h[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return f}return null}}},hy=new fc,pc=class{constructor(t){this.manager=t!==void 0?t:hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yo=class extends Pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nl=new Ae,Mu=new J,wu=new J,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Su=new Ae,xr=new J,il=new J,mc=class extends qo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),i.position.copy(xr),il.copy(i.position),il.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(il),i.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),Su.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su)}},jo=class extends Pr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gc=class extends qo{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ac="\\[\\]\\.:\\/",uy=new RegExp("["+Ac+"]","g"),Cc="[^"+Ac+"]",dy="[^"+Ac.replace("\\.","")+"]",fy=/((?:WC+[\/:])*)/.source.replace("WC",Cc),py=/(WCOD+)?/.source.replace("WCOD",dy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),_y=new RegExp("^"+fy+py+my+gy+"$"),yy=["material","materials","bones","map"],_c=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uy,"")}static parseTrackName(t){let e=_y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=_c;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Rr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(tn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $o=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function $u(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(u,p){let d=Math.min(1.35,devicePixelRatio||1,1024/Math.max(u,p));e=n.width=Math.max(1,Math.round(d*u)),i=n.height=Math.max(1,Math.round(d*p)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function h(u,p){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let d=s.data;d.fill(0),r.fill(1/0),u.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let m=new Ae().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);u.traverse(f=>{if(!f.isMesh||!f.userData.zone)return;let b=f.geometry,_=f.material,g=b.attributes.position.array,R=b.index.array,S=b.attributes.color?.array,w=b.attributes.uv?.array,P=new Ae().multiplyMatrices(m,f.matrixWorld).elements,T=new Float32Array(g.length),E;if(w&&_.map){let y=_.map.image;a.has(y)||a.set(y,y.getContext("2d").getImageData(0,0,y.width,y.height)),E=a.get(y)}let D=_.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),O=_.userData.flux;for(let y=0;y<g.length;y+=3){let M=g[y],F=g[y+1],H=g[y+2];T[y]=(P[0]*M+P[4]*F+P[8]*H+P[12]+1)*e*.5,T[y+1]=(1-P[1]*M-P[5]*F-P[9]*H-P[13])*i*.5,T[y+2]=(P[2]*M+P[6]*F+P[10]*H+P[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let y=0;y<R.length;y+=3){let M=3*R[y],F=3*R[y+1],H=3*R[y+2],A=T[M],c=T[M+1],v=T[M+2],L=T[F]-A,C=T[F+1]-c,U=T[F+2]-v,x=T[H]-A,W=T[H+1]-c,j=T[H+2]-v,K=L*W-C*x;if(K>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(A,T[F],T[H])-.5)),Q=Math.min(e-1,Math.floor(Math.max(A,T[F],T[H])-.5)),st=Math.max(0,Math.ceil(Math.min(c,T[F+1],T[H+1])-.5)),xt=Math.min(i-1,Math.floor(Math.max(c,T[F+1],T[H+1])-.5));if(X>Q||st>xt)continue;let yt=C*j-U*W,bt=U*x-L*j,kt=Math.sqrt(yt*yt+bt*bt+K*K),Kt=Math.max(0,(-.42*yt-.67*bt-.6*K)/kt),Ot=O?O*(.65-.35*K/kt):.63+.49*Kt,V=D[0]*Ot,ne=D[1]*Ot,Gt=D[2]*Ot;for(let Nt=st;Nt<=xt;Nt++)for(let Tt=X;Tt<=Q;Tt++){let qt=Tt+.5-A,zt=Nt+.5-c,z=(qt*W-zt*x)/K,I=(zt*L-qt*C)/K,$=1-z-I;if(z<-1e-5||I<-1e-5||$<-1e-5)continue;let at=Nt*e+Tt,ht=v+U*z+j*I;if(ht>=r[at])continue;r[at]=ht;let ot=4*at;if(S)for(let _t=0;_t<3;_t++)d[ot+_t]=255*Math.sqrt(Math.max(0,Ot*($*S[M+_t]+z*S[F+_t]+I*S[H+_t])));else if(E){let _t=2*R[y],pt=2*R[y+1],rt=2*R[y+2],wt=Math.min(E.width-1,Math.max(0,Math.floor(E.width*(w[_t]*$+w[pt]*z+w[rt]*I)))),dt=4*(Math.min(E.height-1,Math.max(0,Math.floor(E.height*(1-w[_t+1]*$-w[pt+1]*z-w[rt+1]*I))))*E.width+wt);for(let At=0;At<3;At++)d[ot+At]=Ot*E.data[dt+At]}else d[ot]=V,d[ot+1]=ne,d[ot+2]=Gt;d[ot+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:h,setPixelRatio(){}}}function xy(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let h=0;h<=48;h++)for(let u=0;u<=48;u++){let p=(h/48-.5)*t.h,d=(u/48-.5)*t.w,m=n.kit===2?1/(1+(.25*d*d+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:d*d+p*p)/1600):0;if(t.route.runs)m=globalThis.Wind.flux(t.route,d,p,o);else for(let f=1;f<t.route.points.length;f++){let[b,_,g,R]=t.route.points[f],S=t.route.points[f-1],w=Math.hypot(b-S[0],_-S[1],g-S[2]),P=2*t.rt*Math.sin((Math.PI*2*u/48-1.5*Math.PI-R)*.5),T=9+n.tape*.5+g-h/48*t.h,E=o+P*P+T*T;m+=w/(E*Math.sqrt(E))}a=Math.max(a,m),s[u+49*h]=m}let l=.61/Math.max(1e-5,a);return(h,u,p)=>{let d=t.tube?Math.atan2(h,-u)/(2*Math.PI)+.5:h/t.w+.5,m=t.tube?(p-t.zi)/t.h:u/t.h+.5,f=Math.min(48-1e-5,Math.max(0,d*48)),b=Math.min(48-1e-5,Math.max(0,m*48)),_=f|0,g=b|0,R=49*g+_;return f-=_,b-=g,(.39+l*((1-b)*((1-f)*s[R]+f*s[R+1])+b*((1-f)*s[R+49]+f*s[R+49+1])))*n.exposure}}function Ku(n,t,e,i){let s=new Float32Array(n.v.length);for(let r=0,o=0;r<s.length;r+=3,o++){let a=n.th[o];if(i)s.set(nr(0,0,0,Math.max(.003,.62*t.exposure*Math.exp(-1.55*(a-1)))),r);else{let l=.74+.18*Math.max(0,Math.min(1,(t.hi-a)/(t.hi-t.lo)));s[r]=l*e.r,s[r+1]=l*e.g,s[r+2]=l*e.b}}return s}function Ju(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?xy(t,e):null;for(let l=0;l<r.length;l+=3){let h=r[l],u=r[l+1],p=r[l+2],d=e.globe?Math.hypot(h,u,p-e.zi-e.towerH)-e.orb:e.tube?Math.hypot(h,u)-e.ri-e.bulge((p-e.zi)/e.h):p-e.D,m=n.ink?.[l]||0,f=n.ink?.[l+1]||0,b=n.ink?.[l+2]||0;if(s){let _=Math.max(.2,d-.1*(m+f+b)),g=t.colour?2.16:1.55,R=a(h,u,p)*Math.exp(-g*(_-1)-.132*(m+f+b)),S=Math.max(.003,R),w=nr(m,f,b,S);o.set(w,l)}else{let _=.74+.18*Math.max(0,Math.min(1,(t.hi-d)/(t.hi-t.lo)));o[l]=_*i.r*Math.exp(-.06*m),o[l+1]=_*i.g*Math.exp(-.06*f),o[l+2]=_*i.b*Math.exp(-.06*b)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),h=new Uint16Array(o.length/3),u=n.t;for(let p=0;p<2;p++){l.fill(0),h.fill(0);for(let d=0;d<u.length;d+=3){let m=u[d],f=u[d+1],b=u[d+2];if(!(!e.tube&&(r[3*m+2]<=e.D+.01||r[3*f+2]<=e.D+.01||r[3*b+2]<=e.D+.01))){h[m]+=2,h[f]+=2,h[b]+=2;for(let _=0;_<3;_++){let g=3*m+_,R=3*f+_,S=3*b+_;l[g]+=o[R]+o[S],l[R]+=o[g]+o[S],l[S]+=o[g]+o[R]}}}for(let d=0;d<o.length;d++)h[d/3|0]&&(o[d]+=t.scatter*(l[d]/h[d/3|0]-o[d]))}}return o}var Qu={type:"change"},Rc={type:"start"},ed={type:"end"},ta=new Ar,td=new kn,vy=Math.cos(70*Bu.DEG2RAD),We=new J,mn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pc=1e-6,ea=class extends $o{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Bn,this._lastTargetPosition=new J,this._quat=new Bn().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new J,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new J,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=My.bind(this),this._onPointerDown=by.bind(this),this._onPointerUp=wy.bind(this),this._onContextMenu=Ry.bind(this),this._onMouseWheel=Ey.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Cy.bind(this),this._onTouchMove=Py.bind(this),this._onMouseDown=Sy.bind(this),this._onMouseMove=Ty.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Ly.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qu),this.update(),this.state=xe.NONE}update(t=null){let e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=We.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new J(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<vy?this.object.lookAt(this.target):(td.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(td,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Pc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pc||this._lastTargetPosition.distanceToSquared(this.target)>Pc?(this.dispatchEvent(Qu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;We.copy(s).sub(this.target);let r=We.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new re,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function by(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function My(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function wy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=xe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case ss.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case ss.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Rc)}function Ty(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ey(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ed))}function Ay(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Cy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Rc)}function Py(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function Ry(n){this.enabled!==!1&&n.preventDefault()}function Iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ly(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var na=class extends Ws{constructor(){super();let t=new ts;t.deleteAttribute("uv");let e=new Di({side:en}),i=new Di,s=new jo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ye(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ye(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ye(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new ye(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let u=new ye(t,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new ye(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let d=new ye(t,js(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let m=new ye(t,js(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let f=new ye(t,js(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let b=new ye(t,js(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let _=new ye(t,js(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let g=new ye(t,js(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function js(n){let t=new Li;return t.color.setScalar(n),t}var{sin:Cn,cos:Ic,abs:nd}=Math,Dy=0,Lr=new Float32Array(65536),Lc=1124;for(let n=0;n<65536;n++)Lc=Math.imul(Lc,1664525)+1013904223>>>0,Lr[n]=Lc/2147483648-1;function Ie(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(Lr[s&65535]*(1-n)+Lr[s+1&65535]*n)*(1-t)+(Lr[s+257&65535]*(1-n)+Lr[s+258&65535]*n)*t}var Dc=n=>Math.max(0,Math.min(n,1));function id(n,t){return Ie(n*.065,t*.065)+.47*Ie(.16*n,.16*t)+.21*Ie(n*.36,t*.36)+.1*Ie(n*.86,t*.86)+.05*Ie(n*1.65,t*1.65)+.03*Ie(n*4.9,t*4.9)}function sd(n,t){let e=t+1.39*Ie(n/61,t/13)+.52*Ie(n/24,t/8)+.22*Ie(n/9.6,t/5),i=e+.09*Ie(n/6,e/2)+.55*Cn(n/26+t*.32),s=Ie(n*.039,i*.74),r=Ie(n*.12,i*4.8),o=Ie(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Cn(n*.025))/2.7,h=a*a+l*l,u=.8*Math.exp(-h)*Cn(l*2),p=i*3.47+u*4.6+.43*s+1.7*Ie(n*.015,i*.28),d=Dc(Cn(p)*.5+.5),m=Math.max(0,Ie(n*.2,i*6.48)-.32);return .99+.24*Ie(n/50,e*.28)+.12*s+.115*r+.065*o+.044*Cn(p*4.74)-.19*d**6+.1*Cn(p)-.44*m-.17*Math.exp(-h*3)+.09*Cn(9*h)*Math.exp(-h)}function rd(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*Cn(r*1.92)+.14*Cn(r*4.32+1.3)+.25*Math.pow(Math.max(0,Ic(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,Cn(r*3.25)),8),a=.85+.26*Ic(2*s+.2)+.27*Math.pow(Math.max(0,Ic(4*s-2)),6);return .04+(.076*Ie(n*.013,t*9)+.052*Ie(n*.19,t*13)+.025*Ie(n*.31,t*6))+(Dy===1?.37*o+.63*a:o)}function od(n,t,e){let i=n+.26*t,s=t-.27*n,r=id(i*.38+12,s*.38+5),o=id(i,s)*.62+r*.78,a=nd(Cn((i+.83*s)*.105+o+Ie(n*.027,t*.024+5))),l=nd(Cn((i-.56*s)*.144+o*1.6-.41)),h=Dc(.65+.6*Ie(i*.04,s*.053)),u=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*h,p=Dc(.58+.47*Ie(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-u-.13*p:1+.16*r+.16*o+4.4*u+.7*p}var ia=n=>n.shape<2&&n.vertical;var os=(...n)=>new J(...n),Uy=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function ad(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new Wo({canvas:e,context:s,...i}):$u(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new Ws,a=new Vs(-1,1,1,-1,.1,9e3),l=new Ci,h=new ea(a,e);if(h.enablePan=!1,h.minZoom=.42,h.maxZoom=9,h.zoomSpeed=.8,o.add(l),s){let M=new Gs(r),F=new na;o.environment=M.fromScene(F,.03).texture,o.environmentIntensity=.46,F.dispose(),M.dispose()}o.add(new Yo(16776437,13754592,.91));for(let[M,F,H]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let A=new Zo(H,F);A.position.set(...M),o.add(A)}function u(){let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),H=F.createRadialGradient(128,128,0,128,128,128);for(let[c,v]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])H.addColorStop(c,"rgba(22,39,42,"+v+")");F.fillStyle=H,F.fillRect(0,0,256,256);let A=new ye(new Hs(1,1),new Li({transparent:!0,map:new es(M),depthWrite:!1,opacity:.77}));return o.add(A),A.rotation.x=-Math.PI*.5,A}let p=u(),d=0,m,f,b,_,g=null,R="",S=null;function w(){r.render(o,a)}h.addEventListener("change",w);function P(){let M=[m.style,m.marble,f.w,f.h,f.round,dn(m)[0]].join();if(R===M)return g;g?.dispose(),R=M;let F=document.createElement("canvas"),H=F.width=640,A=F.height=640,c=F.getContext("2d"),v=c.createImageData(H,A),L=new le(dn(m)[0]).convertLinearToSRGB().toArray();for(let C=0;C<A;C++)for(let U=0;U<H;U++){let x=4*(U+C*H),W=f.A*(U/H*2-1),j=f.B*(1-C/A*2),K=W,X=j;f.round?(K=Math.atan2(j,W)*f.A,X=f.A-Math.hypot(W,j)):f.A-Math.abs(W)<f.B-Math.abs(j)?(K=j,X=f.A-Math.abs(W)):X=f.B-Math.abs(j);let Q=m.style===3?sd(K,X):m.style===4?rd(K,X,W,j,0):od(W,j,m.marble);for(let st=0;st<3;st++)v.data[x+st]=255*L[st]*Q;v.data[x+3]=255}return c.putImageData(v,0,0),g=new es(F),g.colorSpace=En,g.anisotropy=4,g}function T(M,F,H,A={}){let c=new pi,v=M.v,L=dn(m);c.setAttribute("position",new je(v,3)),c.setIndex(new je(M.t,1)),c.computeVertexNormals();let C;if(F==="picture"){let x=b&&d!==8,W=M.th?Ku(M,m,new le("#ffffff"),x):Ju(M,m,f,new le("#ffffff"),x);if(x&&m.glow===1)for(let j=0;j<W.length;j+=3)W[j+1]*=.94,W[j+2]*=.8;c.setAttribute("color",new je(W,3)),C=new Di({vertexColors:!0,color:x?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:x?.1:.22}),C.userData.flux=x?.15+.085*m.dimmer:0,C.customProgramCacheKey=()=>String(C.userData.flux),x&&(C.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(m.dimmer||10)).toFixed(3)};`)})}else{let x=!f.tea&&m.style>=3&&M.idx===0&&!m.monoView,W={color:L[M.idx]||8556690,flatShading:F!=="picture",roughness:x&&m.style===4?.36:.57,metalness:x&&m.style===4?.52:.075,...A};if(x){let j=new Float32Array(v.length/3*2);for(let K=0,X=0;K<v.length;K+=3,X+=2)j[X]=.5+.5*v[K]/f.A,j[X+1]=.5+.5*(F==="foot"&&!f.tube?v[K+2]-22:v[K+1])/f.B;c.setAttribute("uv",new je(j,2)),W.map=P(),W.color=16777215}C=new Di(W)}let U=new ye(c,C);return U.userData={zone:F,name:H},l.add(U),U}function E(M){for(let F of[...l.children])(!M||M(F))&&(l.remove(F),F.geometry.dispose(),F.material.dispose())}function D(M,F,H,A,c,v=!0){if(m=M,f=we(m),b=A,d=H,_=F,E(),f.fan){l.rotation.x=0,o.environmentIntensity=d===7&&!b?.19:.46;for(let x of Wc(m,c,d===7?1.6:3.2))if(!(d===7&&x.zone!=="picture"))for(let W of x.pieces){let j=T(W,x.zone,x.name);d===6&&(x.zone==="rear"&&(j.position.z=-46),x.zone==="foot"&&(j.position.y=-34))}let U=new jn().setFromObject(l,!0);S={center:U.getCenter(os()),size:U.getSize(os())},p.visible=d===0||d===1,p.position.set(S.center.x,U.min.y-.4,S.center.z),p.scale.set(S.size.x*1.3,Math.max(S.size.z,60)*1.9,1),v?y():w();return}l.rotation.x=f.tube||d===8&&!ia(m)?-Math.PI/2:0,o.environmentIntensity=d===7&&!b||d===8?.19:.46;let L=[null,null,null,["rear","foot","light"],f.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][d];f.tea&&d===4&&(L=["foot"]);for(let U of F.parts)if(!(U.zone==="locks"||L&&!L.includes(U.zone)))for(let x of U.pieces)T(x,U.zone,U.name);if((!L||L.includes("picture"))&&(T(cr(m,c,!0).mono,"picture","Lithophane"),m.shape===2&&m.lunaTop&&!f.tea&&d!==8)){let U=T(wh(m,c.top,!0).mono,"picture","Top photo");U.userData.top=!0}if(d===8&&ia(m))for(let U of F.ribs||[])T(U,"rib",U.name,{color:14982472,metalness:.1});for(let U of F.refs){let x=U.name==="LED tape";if(U.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(d)&&T(U,"guide",U.name,{color:U.c,emissive:U.c,emissiveIntensity:.31});continue}(d===6||d===3||d===4||U.name==="LED tea light"&&d!==7&&d!==8)&&T(U,x?"strip":"kit",U.name,U.name==="LED tea light"?{color:15985366,...b?{emissive:16756294,emissiveIntensity:.035*m.dimmer}:{}}:{color:U.c,...x&&b?{emissive:16756294,emissiveIntensity:.054*m.dimmer}:{}})}if(d===6)for(let U of l.children){let x=U.userData.zone;f.tube?(U.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[x],x==="diffuser"&&(U.position.x=f.A*2.35),U.userData.top?U.position.z=105:x==="picture"&&(U.position.x=Math.max(f.A*4.64,f.A*3.55+f.w/2))):(U.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[x],x==="foot"&&(U.position.y=-38))}let C=new jn().setFromObject(l,!0);S={center:C.getCenter(os()),size:C.getSize(os())},p.visible=d===9||d===8||d===0||d===1||d===2||d===5,p.position.set(S.center.x,C.min.y-.4,S.center.z),p.scale.set(S.size.x*1.72,S.size.z*1.94,1),v?y():w()}function O(){let M=t.clientWidth,F=t.clientHeight;if(!M||!F||(r.setSize(M,F,!1),!S))return;let{size:H}=S,A=a.position.clone().sub(h.target).normalize(),c=os().crossVectors(a.up,A).normalize(),v=os().crossVectors(A,c);function L(U){return Math.abs(U.x)*H.x+Math.abs(U.y)*H.y+Math.abs(U.z)*H.z}let C=Math.max(L(v)/(.86*F),L(c)/(.86*M))*F/2;a.left=-C*M/F,a.right=C*M/F,a.top=C,a.bottom=-C,a.updateProjectionMatrix(),w()}function y(){if(!S)return;a.zoom=1;let M=d===9?f.tube?[.48,.29,1]:[.42,.39,1]:d===8?ia(m)?[1,.58,.9]:[.6,1,.84]:f.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][d]:Uy[d];h.target.copy(S.center),a.position.copy(S.center).addScaledVector(os(...M).normalize(),1200),h.update(),O()}new ResizeObserver(O).observe(t),n("home").onclick=y;for(let[M,F]of[["plus",1.22],["minus",1/1.22]])n(M).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*F)),a.updateProjectionMatrix(),w()};return{show:D,home:y}}function ld(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let h=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-h*e.width)/2,(o-h*e.height)/2,h*e.width,h*e.height);let u=a.getImageData(0,0,r,o),p=u.data;for(let d=0;d<p.length;d+=4){let m=p[d]*.21+p[d+1]*.72+p[d+2]*.07;p[d]=p[d+1]=p[d+2]=m}a.putImageData(u,0,0)}else{let p=function(O,y,M,F,H,A=1){a.strokeStyle=H,a.lineWidth=A,a.beginPath(),a.moveTo(O,y),a.lineTo(M,F),a.stroke()},d=function(O,y){a.fillStyle=y,a.beginPath();for(let M of O)a.lineTo(...M);a.closePath(),a.fill()},m=function(O,y,M,F){a.fillStyle=F,a.beginPath(),a.arc(O,y,M,0,Math.PI*2),a.fill()},P=function(O,y,M,F){let H=[[O,y-M]];for(let A of[-1,1]){let c=[];for(let v=0;v<16;v++){let L=(v+1)/17;c.push([O+M*A*(.015+.108*L)*(.6+.65*u()),y-M*(1-L)],[O+M*A*(.009+.046*L),y-M*(1-L+.022)])}A>0&&c.reverse(),H.push(...c)}d(H,F),p(O,y-M*.47,O,y+1,F,Math.max(1,M*.019))},T=function(O,y,M,F){let H=O.map(([c,v])=>[c*r,v*o]),A=[];for(let c=1;c<H.length;c++){let[v,L]=H[c-1],[C,U]=H[c];for(let x=v;x<C;x+=1.75){let W=(x-v)/(C-v),j=L+(U-L)*W+o*(.003*Math.sin(.06*x)+.0025*Math.cos(.102*x)+.0035*(u()-.5)+.0045*Math.sin(.031*x))*Math.sin(Math.PI*W);A.push([x,j])}}if(d([...A,[r+2,b],[-2,b]],f(y)),M)for(let[c,v]of A){let L=Math.sin(c*.025)*.018+.019,C=(L+u()*.026)*o,U=C*(.55+.6*Math.sin(c*.033));v<b-.13*o&&d([[c-1,v],[c+2,v],[c+U,v+C]],"rgba(255,255,255,"+(.4*u()+.16)+")")}if(F)for(let[c,v]of A)u()<.7&&P(c,v+5,F*o*(.17+.83*u()**2),f(y))},h=18042,u=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,f=O=>"rgb("+O+","+O+","+O+")",b=.673*o,_=r*.634,g=.3*o,R=.184*Math.min(r,o),S=a.createLinearGradient(0,0,0,b);for(let[O,y]of[[0,131],[.32,213],[.74,251],[1,185]])S.addColorStop(O,f(y));a.fillStyle=S,a.fillRect(0,0,r,o);let w=a.createRadialGradient(_,g,R*.92,_,g,2.1*R);w.addColorStop(0,"#fff7"),w.addColorStop(1,"#fff0"),a.fillStyle=w,a.fillRect(0,0,r,o),m(_,g,R,"white");for(let O=0;O<96;O++){let y=u()*r,M=u()*.22*o;m(y,M,.4+u()*1.6,"#ffffffaa")}for(let O=0;O<16;O++){let y=u()*r-.1*r,M=(.06+.34*u())*o,F=r*(.06+u()*.36);d([[y,M],[y+F*.55,M-o*.0035],[y+F,M+2],[y+F*.38,M+3]],"#ffffff4a")}for(let O=0;O<6;O++){let y=r*(.18+O*.041),M=o*(.205-.028*Math.sin(O*1.25)-O*.008),F=(.007+u()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(y-F,M-.55*F),a.quadraticCurveTo(y-.2*F,M-.4*F,y,M),a.quadraticCurveTo(y+.3*F,M-.55*F,y+F,M-.45*F),a.stroke()}T([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),T([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),T([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),T([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),T([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),T([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let E=document.createElement("canvas");E.width=r,E.height=o,E.getContext("2d").drawImage(i,0,0);for(let O=Math.floor(b);O<o;O+=2){let y=O-b,M=y/(o-b);a.drawImage(E,0,b-y*.86,r,2,(u()-.5)*M*28,O,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*M)+")",a.fillRect(0,O,r,2);for(let H=0;H<7;H++){let A=u()*r;p(A,O,A+u()*r*.14,O,"#ffffff42",1+u())}let F=(.11+.42*M)*r*u()**2;p(_-F*.5+(u()-.5)*r*.08,O,_+F*.47,O,"#ffffffaa",u()*2)}for(let O of[0,1]){let y=O*r,M=O?-1:1,F=O?.94:.87;d([[y,o*F],[y+M*r*.42,o],[y,o]],"#292929");for(let H=0;H<74;H++){let A=u()**2*.42;P(y+M*A*r,o*(F+(1-F)*A/.42)+.026*o,(.1+.36*u()**3)*o*(1-A/.42),f(26+Math.round(u()*22)))}}let D=a.createLinearGradient(0,o*.8,0,o);D.addColorStop(0,"#12121200"),D.addColorStop(1,"#12121299"),a.fillStyle=D,a.fillRect(0,.8*o,r,o*.2)}let l=new es(i);return l.anisotropy=4,l.colorSpace=qn,l}function cd(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(N,B)=>'<button class="secondary" id="'+N+'">'+B+"</button>",o=(N,B)=>'<button class="primary full" id="'+N+'">'+B+"</button>";function a(){let N=wa(c),B=N.optimum.toFixed(2),G=c.pitch===N.optimum,it=N.mb>=1e3?(N.mb/1e3).toFixed(2)+" GB":N.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(N.heavy?"warn":"")+'"><div class="between"><b>'+N.level+"</b>"+(G?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+B+" mm</button>")+"</div><p>"+B+" mm is suggested for this nozzle and picture type. "+(N.ratio>1.01?N.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(N.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+Jt("Dense surface STL",it)+Jt("Working memory scale",N.mem>=1e3?(N.mem/1e3).toFixed(2)+" GB":N.mem+" MB")+Dt("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(x.tea?Wn:ps)+"</p></div>";function h(){let N=fr(c),B=e.filter(Boolean).length;return Lt("Assembly checklist","Exploded \u2197","explode")+Dt("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+B*10+'%"></div></div>'+Jt("Completed",B+" / 10")+'<div class="buildlist">'+N.map(([G,it,mt],ct)=>'<div class="step '+(i===ct?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+ct+'" aria-label="Complete '+G+'" '+(e[ct]?"checked":"")+'><button data-step="'+ct+'"><span>'+String(ct+1).padStart(2,"0")+"</span> "+G+"</button></div>"+(i===ct?"<p>"+mt+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+jt(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+hr(c).map(([,G,it,mt])=>"<p><b>"+G+" \xD7 "+it+"</b><br>"+mt+"</p>").join("")+"</details>"+Jt("Lighting",globalThis.Wind.label(x.route))+l()}function u(N,B,G=!0){clearTimeout(kt);let it=f("task");it.hidden=!1,f("job").textContent=N,f("bar").value=B,f("percentage").textContent=B+"%",f("cancel").hidden=!G,B===100&&(kt=setTimeout(()=>it.hidden=!0,2500))}function p(N,B){Tt(N,B),u("Download ready \xB7 "+(B.size>999999?(B.size/1e6).toFixed(2)+" MB":Math.ceil(B.size/1e3)+" KB"),100,!1)}let d=()=>new Promise(N=>requestAnimationFrame(()=>setTimeout(N,0)));async function m(N){if(yt)return;let B=yt={terminate(){}};wt(),u("Preparing download",10);try{if(await d(),yt!==B)return;let G=rn[c.shape],it,mt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(N){case"getParts":it=[G+"_Parts.csv",mt?mt.table(to(c)):to(c),"text/csv;charset=utf-8"];break;case"getManual":it=[G+"_Build_Guide.html",mt?mt.page(Ea(c,ur(c),e)):Ea(c,ur(c),e),"text/html;charset=utf-8"];break;case"notes2":it=[G+"_Assembly.txt",mt?mt.doc(ur(c)):ur(c),"text/plain;charset=utf-8"];break}if(u("Preparing "+it[0],85),await d(),yt!==B)return;dt(),p(it[0],new Blob([it[1]],{type:it[2]}))}catch(G){dt(),Nt(G.message)}}let f=N=>n.getElementById(N),b=f("panel"),_=(N,B,G)=>Math.max(B,Math.min(N,G)),g=N=>N?" selected":"",R=N=>N?' class="active" aria-pressed="true"':' aria-pressed="false"',S=N=>JSON.parse(JSON.stringify(N)),w=()=>S(Jn),P=!1,T=LumaPhoto.session,E=T.photos,D=T.active;function O(){if(c.photoEdits?.[D]){for(let N of ne)c.photoEdits[D][N]=c[N];T.edits[D]=LumaPhoto.fromDIY(c.photoEdits[D])}T.active=D,T.layout=c.photoLayout}function y(){c.photoEdits?.[D]&&Object.assign(c,c.photoEdits[D])}function M(){E=T.photos,D=Math.min(T.active,Math.max(0,E.length-1)),c.photoLayout=T.layout,c.photoEdits=T.edits.map(LumaPhoto.toDIY),E.length&&(j=E[D].img,K=E[D].src,P=!1,y())}function F(){!E.length||!x||(LumaPhoto.adapt(x.lightWidth,x.lightHeight),c.photoLayout=T.layout,c.photoEdits=T.edits.map(LumaPhoto.toDIY),D=Math.min(T.active,E.length-1),j=E[D].img,K=E[D].src,y())}function H(){return LumaPhoto.layoutControls(E.length,c.photoLayout,D)}function A(N){if(E.length){if(N==="clear"){LumaPhoto.clearSession(),E=T.photos,D=0,c.photoEdits=[],P=!1,K="",Ur(),Y(),rt();return}if(O(),N==="remove")E.splice(D,1),T.edits.splice(D,1),D=Math.min(D,E.length-1);else{let B=D+(N==="earlier"?-1:1);if(B<0||B>=E.length)return;[E[B],E[D]]=[E[D],E[B]],[T.edits[B],T.edits[D]]=[T.edits[D],T.edits[B]],D=B}T.active=D,E.length?(c.photoEdits=T.edits.map(LumaPhoto.toDIY),j=E[D].img,K=E[D].src,y()):(LumaPhoto.clearSession(),D=0,K="",Ur()),Y(),rt()}}let c=w(),v=0,L=0,C=!0,U=null,x,W,j,K="",X={},Q="",st=!1,xt,yt,bt,kt,Kt=0;try{W=ad(f)}catch(N){f("alert").textContent="The 3D preview could not start in this browser. File exports still work.",f("alert").hidden=!1,console.warn(N)}let Ot={globeBase:[35,80,1],...Vc,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,N])=>N.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},V={lunaTop:[0,1],lunaPhoto:[0,1,2,3],glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},ne=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],Gt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Nt(N,B=!1){f("toast").hidden=!N,f("toast").firstElementChild.textContent=N,f("cancel").hidden=!B,B||setTimeout(()=>f("toast").hidden=!0,4700)}function Tt(N,B){let G=document.createElement("a");G.href=URL.createObjectURL(B),G.download=N,document.body.appendChild(G),G.click(),G.remove(),setTimeout(()=>URL.revokeObjectURL(G.href),9e4)}function qt(){if(st||!U?.parts?.length)return null;let N=[1/0,1/0,1/0],B=[-1/0,-1/0,-1/0];for(let G of U.parts)for(let{v:it,t:mt}of G.pieces){let ct=0;for(let It of mt)It>=ct&&(ct=It+1);let Ct=it.length/ct;for(let It=0;It<ct;It++)for(let Vt=0;Vt<3;Vt++){let Me=it[It*Ct+Vt];Me<N[Vt]&&(N[Vt]=Me),Me>B[Vt]&&(B[Vt]=Me)}}if(x.globe){for(let G of[0,1])N[G]=Math.min(N[G],-x.w/2),B[G]=Math.max(B[G],x.w/2);B[2]=Math.max(B[2],x.zt)}return B.map((G,it)=>G-N[it])}let zt=()=>({p:c,d:x,size:x.fan?[x.fan.width,x.fan.height,x.fan.thick]:qt(),housing:tt(),busy:!!yt,problem:!st&&!!(Q||U?.issues?.length)}),z=t?()=>t(zt()):da(zt,Tt);function I(){c=qc(c),E.length>1&&c.lunaPhoto>=E.length&&(c.lunaPhoto=0),c.manualCut&&(c.cut=ge(c.customCut)),c.compact||(c.cluster=!1),ki(c)&&(c.band=Math.max(5,c.band)),ki(c)&&(c.vertical=!0),c.shape===4&&(c.colour=0,c.vertical=!1,c.brace=!1,c.fanBlades=Math.round(c.fanBlades),c.fanAngle=Math.round(c.fanAngle),c.fanR=Math.round(c.fanR)),c.colour&&(c.brace=!1),c.pitch=Math.max(.06,c.pitch),c.colour&&(c.lo=Math.max(c.lo,ki(c)?1.5:1),c.edge=Math.max(c.edge,c.lo),c.hi=Math.max(c.lo+.4,c.hi)),c.hi=Math.max(c.hi,c.lo+.25),x=we(c),L=pa(L,!!x.tea,x.tube,!!x.fan)}function $(N){F();let B=_t(N),G;do G=B.next();while(!G.done);return G.value}let at=new Image;at.onload=()=>{let N=at.naturalWidth/3,B=at.naturalHeight/3;for(let[G,it,mt,ct]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Ct=document.createElement("canvas");Ct.width=Math.round(ct*N)-10,Ct.height=Math.round(B)-10,Ct.getContext("2d").drawImage(at,5+it*N,5+mt*B,Ct.width,Ct.height,0,0,Ct.width,Ct.height),X[G]=Ct}!K&&U&&rt()},at.src="data:image/webp;base64,LUMA_ART_WEBP";function ht(){return c.shape===2&&!!c.lunaTop&&!x.tea}function ot(N){let B=Dn(Ma(c),N).m+1,G=document.createElement("canvas");G.width=G.height=B;let it=G.getContext("2d"),mt=Math.min(c.lunaPhoto,E.length-1),ct=E.length>1?c.photoEdits[mt]:c;it.imageSmoothingQuality="high",it.fillStyle="white",it.fillRect(0,0,B,B),LumaPhoto.draw(it,E[mt]?.img||j,B,B,{zoom:ct.zoom,x:ct.dx,y:ct.dy,rotation:ct.rotation,mirror:ct.mirror});let Ct=it.getImageData(0,0,B,B).data,It=new Uint8Array(B*B);for(let Vt=0,Me=0;Vt<Ct.length;Vt+=4,Me++){let De=(.2126*Ct[Vt]+.7152*Ct[Vt+1]+.0722*Ct[Vt+2])/255;It[Me]=Math.round(255*LumaPhoto.exposure(De,ct))}return{w:B,h:B,p:It}}function*_t(N){let B=E.map((me,Oe)=>Oe).filter(me=>!ht()||E.length===1||me!==c.lunaPhoto),G=B.map(me=>c.photoEdits?.[me]||c),{m:it,n:mt}=c.colour?ti(c,N):Dn(c,N),ct=it+1,Ct=mt+1,It=c.colour?new Uint8Array(3*ct*Ct):null;if(!K){let me=String(c.shape);X[me]||(X[me]=ld(...[[109,153],[165,165],[545,156],[545,156],[320,152]][c.shape],null).image),j=X[me]}let Vt=document.createElement("canvas"),Me=new Uint8Array(ct*Ct),De=N&&v===1&&f("thumb"),fe,Te=N?ct:Math.min(ct,4096),Rn=N?Ct:Math.min(Ct,1024);for(let me=0;me<Ct;me+=Rn)for(let Oe=0;Oe<ct;Oe+=Te){let un=Vt.width=Math.min(ct-Oe,Te),ce=Vt.height=Math.min(Ct-me,Rn),ze=Vt.getContext("2d",{willReadFrequently:!0});ze.imageSmoothingQuality=N?"medium":"high",ze.fillStyle="white",ze.fillRect(0,0,ct,Ct);let In=B.length>1;if(In)LumaPhoto.compose(ze,B.map(Se=>E[Se].img),G,ct,Ct,c.photoLayout,!1,Oe,me);else{let Se=E.length>1?G[0]:c;ze.save(),ze.translate(-Oe,-me),LumaPhoto.draw(ze,E[B[0]]?.img||j,ct,Ct,{zoom:Se.zoom,x:Se.dx,y:Se.dy,rotation:Se.rotation,mirror:Se.mirror}),ze.restore()}fe=ze.getImageData(0,0,un,ce);let ee=fe.data;for(let Se=0,Ue=0;Ue<ce;Ue++)for(let hs=0,Ln=(me+Ue)*ct+Oe;hs<un;hs++,Se+=4,Ln++){let Mn=In?G[LumaPhoto.slotAt(B.length,c.photoLayout,(Oe+hs)/ct,(me+Ue)/Ct)]:E.length>1?G[0]:c,Kn=(.2126*ee[Se]+.7152*ee[Se+1]+.0722*ee[Se+2])/255;if(Kn=LumaPhoto.exposure(Kn,Mn),Me[Ln]=Math.round(255*Kn),It){let ud=Ln/(ct*Ct)<.47,kc=ud?[.53,.81,1]:[.24,.7,.69],dd=_(1.7*Kn-.45,0,1);for(let Gn=0;Gn<3;Gn++){let Js=K?ee[Se+Gn]/255:Kn*(kc[Gn]+(1-kc[Gn])*dd);if(!K&&Kn>.69){let Oc=_((Kn-.69)/.12,0,1);Js=Js*(1-Oc)+Oc*(Kn*[1,.88,.67][Gn]+(Kn-.69)*[0,.25,.49][Gn])}K&&(Js=LumaPhoto.exposure(Js,Mn)),It[3*Ln+Gn]=Math.round(_(Js,0,1)*255),ee[Se+Gn]=It[3*Ln+Gn]}}else De&&(ee[Se]=ee[Se+1]=ee[Se+2]=Me[Ln])}N||(yield(me*ct+ce*(Oe+un))/(Ct*ct))}if(De){let me=ht()&&E.length>1&&D===c.lunaPhoto,Oe=B.length||1,un=LumaPhoto.slots(Oe,c.photoLayout)[B.indexOf(D)]||LumaPhoto.slots(1)[0];De.width=Math.round(ct*un.w),De.height=Math.round(Ct*un.h);let ce=De.getContext("2d");ce.putImageData(fe,-Math.round(un.x*ct),-Math.round(un.y*Ct));let ze=b.querySelector("[data-photo-overview]");if(ze){ze.width=ct,ze.height=Ct,ze.style.cssText="width:100%;max-height:260px;object-fit:contain";let ee=ze.getContext("2d");ee.putImageData(fe,0,0),x.circle&&(ee.globalCompositeOperation="destination-in",ee.beginPath(),ee.arc(ct/2,Ct/2,ct/2,0,2*Ne),ee.fill(),ee.globalCompositeOperation="source-over"),me||LumaPhoto.outlineSelection(ee,ct,Ct,Oe,c.photoLayout,B.indexOf(D))}if(me){let ee=ot(!0);De.width=De.height=ee.w;let Se=ce.createImageData(ee.w,ee.h);for(let Ue=0;Ue<ee.p.length;Ue++)Se.data.set([ee.p[Ue],ee.p[Ue],ee.p[Ue],255],4*Ue);ce.putImageData(Se,0,0),ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Ne),ce.fill(),ce.globalCompositeOperation="source-over"}x.circle&&Oe===1&&(ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(ct/2,Ct/2,ct/2,0,2*Ne),ce.fill());let In=c.colour?1:c.band*ct/x.lightWidth;if(ce.globalCompositeOperation="source-over",ce.strokeStyle="#e6be78",ce.lineWidth=1.6,me){let ee=ot(!0);De.width=De.height=ee.w;let Se=ce.createImageData(ee.w,ee.h);for(let Ue=0;Ue<ee.p.length;Ue++)Se.data.set([ee.p[Ue],ee.p[Ue],ee.p[Ue],255],4*Ue);ce.putImageData(Se,0,0),ce.globalCompositeOperation="destination-in",ce.beginPath(),ce.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Ne),ce.fill(),ce.globalCompositeOperation="source-over"}if(x.circle&&Oe===1?(ce.beginPath(),ce.arc(ct/2,Ct/2,ct/2-In,0,2*Ne),ce.stroke()):Oe===1&&!x.fan&&!me&&ce.strokeRect(x.tube?-4:In,In,x.tube?De.width+8:ct-2*In,Ct-2*In),x.fan){let ee=x.fan,Se=ct/ee.W,Ue=ct/2,hs=Ct*(1+ee.yb/ee.H),Ln=Math.min(ee.A/2+.6/ee.r0,Ne/2);for(let Mn of[ce,ze?.getContext("2d")].filter(Boolean))Mn.save(),Mn.beginPath(),Mn.rect(0,0,ct,Ct),Mn.arc(Ue,hs,ee.R*Se,-Ne/2-Ln,-Ne/2+Ln),Mn.arc(Ue,hs,ee.r0*Se,-Ne/2+Ln,-Ne/2-Ln,!0),Mn.closePath(),Mn.fillStyle="rgba(20,28,38,.62)",Mn.fill("evenodd"),Mn.restore()}}return{w:ct,h:Ct,p:Me,rgb:It,top:ht()?ot(N):null}}let pt=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function rt(N=!1){if(!U||st||Q){v===1&&$(!0);return}let B=$(!0);try{W?.show(c,U,L,C,B,N)}catch(G){console.error(G),Nt("Preview failed. "+G.message)}}function wt(){z(),f("save").disabled=!!yt,f("panel").inert=!!yt,f("tabs").inert=!!yt;for(let G of["reset","load","printFiles","guide","check"])f(G).disabled=!!yt;let N=Q||U?.issues?.join(" \xB7 "),B=x.cutError;f("status").className="status "+(st?"wait":N||B?"error":""),f("sceneWait").hidden=!st,f("status").querySelector("span").textContent=st?"Checking part fit\u2026":N?"Check the layout before printing":B?"Review the light fit":x.fan?"Fan parts ready \xB7 print the fit test first":U.checks+" fit checks \xB7 No overlaps found";for(let G of n.querySelectorAll("[data-dl]"))G.disabled=!!yt||P&&["stl","3mf","picture","photo3mf","proof"].includes(G.dataset.dl)||!!B&&["3mf","frame","stl"].includes(G.dataset.dl)||(st||!!N)&&!["test","picture"].includes(G.dataset.dl);f("checks")&&(f("checks").textContent=st?"Rebuilding geometry\u2026":N||B||(x.fan?x.fan.n+" blades, one pin, one cap and one clip"+(x.fan.stand?", plus the stand. ":". ")+"Print the fit test first: the blades must turn freely and the cap must snap on.":"")||U.parts.length+1+" printable parts. "+U.checks+" pair checks passed. "+(x.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function lt(){if(clearTimeout(Kt),xt?.terminate(),x.fan){xt=null,st=!1,Q=Gc(c).join(" "),U={fan:!0,parts:[],refs:[],ribs:[],issues:[],checks:0},Q?Nt(Q):rt(!0),wt(),z();return}st=!0,Q="",wt(),Kt=setTimeout(()=>{let N=xt=new Worker(pt);function B(G){xt===N&&(N.terminate(),xt=null,st=!1,Q=G.error||"",U=G.data||null,Q?Nt(Q):rt(!0),wt(),z())}N.onmessage=G=>B(G.data),N.onerror=G=>B({error:G.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),N.postMessage({kind:"show",p:c})},95)}function dt(){yt?.terminate(),yt=null,f("task").hidden=!0,wt()}function At(N,B){return new Promise(async(G,it)=>{let mt=yt=new Worker(pt);wt(),mt.onmessage=({data:ct})=>{if(yt===mt){if(ct.status){u(ct.status,ct.progress);return}mt.terminate(),ct.error?it(Error(ct.error)):G(ct)}},mt.onerror=ct=>{yt===mt&&(mt.terminate(),it(Error(ct.message||"Export failed. Try a coarser image spacing.")))};try{if(await d(),yt!==mt)return;if(N==="save"){O(),mt.postMessage({kind:N,p:c,photo:K,photos:E.map(Ct=>Ct.src),checks:e,waitingForPhoto:P});return}if(N==="bundle"){mt.postMessage({kind:N,p:B,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},B.files.map(Ct=>Ct.data));return}let ct=null;if(!["test","frame","standmf","stand","fantest"].includes(N)&&!(N==="3mf"&&c.colour)){let Ct=_t(!1);for(;;){let It=Ct.next();if(It.done){ct=It.value;break}if(u("Sampling image",Math.round(3+9*It.value)),await d(),yt!==mt)return}}!ct&&ht()&&["frame","3mf"].includes(N)&&(ct={top:ot(!1),p:new Uint8Array}),mt.postMessage({p:c,img:ct,kind:N,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},ct?[ct.p.buffer,...ct.rgb?[ct.rgb.buffer]:[]]:[])}catch(ct){yt===mt&&it(ct)}})}async function Pt(N){if(!yt){u(N==="save"?"Collecting settings":"Preparing export",2);try{let B=await At(N);dt(),p(B.name,B.file)}catch(B){dt(),Nt(B.message)}}}async function Rt(){if(!yt){if(P){Nt("Choose the original photo first.");return}if(st||Q||U?.issues?.length||x.cutError){Nt("Check the layout before downloading everything.");return}u("Preparing export",2);try{let N=globalThis.LumaSettings.slicer==="stl",B=x.fan?["fan"]:[N?"stl":"3mf",...c.colour?["photo3mf"]:[]],G=[];for(let Ct of B){let It=await At(Ct);G.push({name:"Print files/"+It.name,data:await It.file.arrayBuffer()})}let it=await At("save");G.push({name:"Design/Luma_"+it.name,data:await it.file.arrayBuffer()});let mt=rn[c.shape],ct=await At("bundle",{files:G,photos:E.map(Ct=>Ct.src),title:mt,readme:globalThis.LumaSettings.everythingNotes(mt+" \xB7 Simple DIY",!0,E.length)});dt(),p(ct.name,ct.file)}catch(N){dt(),Nt(N.message)}}}function ie(){if(!E.length)return"";let N=(c.photoEdits||[]).map((B,G)=>G===D?{zoom:c.zoom,rotation:c.rotation}:B);return LumaPhoto.softNote(E.map(B=>B.img),N,x.lightWidth,x.lightHeight,c.photoLayout,"box warn")}let Wt=()=>'<div id="lowRes">'+ie()+"</div>",se=()=>globalThis.LumaSettings.everything();function q(){let N=globalThis.LumaSettings.slicer==="stl",B=[["Picture",c.colour?"Separate colour file":"Included"],[x.tea?c.frame?"Frame":"No frame":x.globe?"Base and diffuser":"Housing, diffuser and rim",x.tea?"":(U?.parts?.length||"")+" parts"],["Stand",x.tea?"LED tea-light":(x.tube?Sn:wn)[c.stand]]];return ht()&&B.push(["Top photo","White disc \xB7 included"]),globalThis.LumaSettings.fileList(B,N?"ZIP with one STL per part and the build guide":yi(c).large?"ZIP with one 3MF per part":"One ready 3MF project, one plate per part")}function Mt(){f("return").hidden=L===0,f("light").hidden=![0,1,4,6,7].includes(L),f("views").innerHTML=fa(!!x.tea,x.tube,!!x.fan).map(([G,it])=>'<button data-mode="'+G+'"'+R(L===G)+">"+it+"</button>").join(""),f("tabs").innerHTML=Gr.map(([G,it])=>'<button data-tab="'+G+'" aria-pressed="'+(v===G)+'"'+R(v===G)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[Gr.findIndex(([mt])=>mt===G)][0])+"<span>"+it+"</span></button>").join(""),f("eyebrow").textContent="0"+(c.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE","FOLDING FAN"][c.shape],f("family").textContent=rn[c.shape]+"  \xB7  "+(x.fan?Fr[x.fan.tip]:yn[c.style]),f("light").setAttribute("aria-pressed",String(C)),f("light").lastElementChild.textContent=C?"Lamp on":"Lamp off";let N=tt(),B=[["Assembled lamp",x.globe?"One continuous shell rests in the bottom seat. Lift the globe straight up to access the light.":ht()?"The photo disc rests in the top ring. Lift it out before moving the lamp.":x.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",x.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],c.fastener?["Five recessed M3 screws",x.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",x.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(x.route)+" \xB7 "+globalThis.Wind.details(x.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(x.route)+(c.kit?" \xB7 Check the plug and cable bend before fixing the disc.":x.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(x.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",x.globe?"Seat the diffuser over the light, then lower the globe onto its base.":ht()?"Seat the diffuser and cylinder. Fit the top ring and place the disc relief up.":x.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",C?"Simulated backlight through the relief and "+(c.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",x.globe?"Print opening down. Check supports inside the crown and under the lower curve before slicing.":x.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":c.colour&&!c.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":c.vertical?c.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(x.tube?Sn:wn)[c.stand]+(x.tube?" base":" stand"),Pn()+" Drag to rotate. Select Lamp to return."]][L];x.tea&&L!==7&&L!==8&&(B=[L===9?"LED tea-light "+(x.tube?"base":"stand"):c.frame?"Open-frame picture":"Frameless picture",(c.frame?"The open frame sits in its matching tea-light stand.":x.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+x.route.name+". "+Wn]),x.fan&&(B={0:["Folding fan",x.fan.n+" separate blades turn on one pin. No frame. Drag to rotate."],1:["The picture side","Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line."],6:["Fan parts","Blades, pin, snap-on cap, open-angle clip"+(x.fan.stand?" and stand":"")+", laid out beside each other."],7:["Picture relief",C?"Simulated light from behind the blades. Switch off to inspect the surface.":"Dark areas print thicker. Switch on the light to see the picture."]}[L]||["Folding fan",""]),f("viewTitle").textContent=B[0],f("caption").textContent=B[1],f("metric").textContent=x.fan?"R "+x.fan.R+" mm \xB7 "+x.fan.n+" blades":x.tea?ut()+" mm":L===9?"Fits "+N+" mm":(L>=7?ut():N)+" mm"}function tt(){return x.globe?"\xD8 "+ge(Math.max(x.w,2*x.A))+" \xD7 "+ge(x.zt):x.fan?[x.fan.width,x.fan.height,x.fan.thick].map(ge).join(" \xD7 "):(x.round?"\xD8 ":"")+[2*x.A,...x.round?[]:[2*x.B],x.tube?x.zt+3.75:x.F].map(ge).join(" \xD7 ")}function ut(){return(x.round?"\xD8 ":"")+x.w+(x.circle?"":" \xD7 "+x.h)}let ft=(N,B,G)=>'<button data-key="'+N+'" data-val="'+B+'"'+R(c[N]===B)+">"+G+"</button>",gt=(N,B,G=it=>it)=>'<div class="segment">'+B.map(it=>ft(N,it,G(it))).join("")+"</div>";function St(N,B,G="mm"){let[it,mt,ct]=Ot[N];return N==="band"&&x.tube&&(it=5),"<label>"+B+'<div class="num"><input type="number" id="'+N+'" min="'+it+'" max="'+mt+'" step="'+ct+'" value="'+c[N]+'"><span>'+G+"</span></div></label>"}let jt=(...N)=>'<div class="two">'+N.join("")+"</div>",Zt=(N,B)=>'<label class="field"><span>'+B+'</span><input type="range" id="'+N+'" min="'+Ot[N][0]+'" max="'+Ot[N][1]+'" step="'+Ot[N][2]+'" value="'+c[N]+'"><output id="o'+N+'">'+c[N]+"</output></label>",$t=(N,B,G,it=mt=>mt)=>'<label class="field">'+G+'<select id="'+N+'">'+B.map(mt=>'<option value="'+mt+'"'+g(c[N]===mt)+">"+it(mt)+"</option>").join("")+"</select></label>",Jt=(N,B)=>'<div class="result"><span>'+N+"</span><b>"+B+"</b></div>",Lt=(N,B,G)=>'<div class="between"><h3>'+N+"</h3>"+(B?'<button class="link" id="'+G+'">'+B+"</button>":"")+"</div>",Dt=N=>'<p class="note">'+N+"</p>",nn=(N,B,G=!1)=>'<button class="full '+(G?"primary":"secondary")+'" data-dl="'+N+'">'+B+" \u2193</button>",Fe=(N,B)=>'<label class="checkline"><input type="checkbox" id="'+N+'" '+(c[N]?"checked":"")+">"+B+"</label>";function cn(){let N=yi(c);return N.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':N.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function Pn(){return c.stand===11?x.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+ge(x.circle?1.3*x.A:1.97*x.A)+" mm wide \xD7 "+ge(Math.max(x.F+10,(x.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":c.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][c.stand-8]+" Check balance at the chosen dimensions.":(x.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[c.stand]}function as(){let N=x.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return N.push(...x.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(B,G)=>"M"+(7+G*6)+" 9q"+(G<4?5:-5)+" 9 0 17h3q"+(G<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((B,G)=>"M"+(5+5*G)+" 27v-"+B+"h3v"+B+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),N.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),N.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+N.map((B,G)=>ft("stand",G,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+B+'"/></svg>'+(x.tube?Sn:wn)[G])).join("")+"</div>"}function gn(){return globalThis.LumaSettings.colourControls(c,{heading:N=>Lt(N,"Reset","resetColour"),segments:(N,B)=>gt(N,B.map(([,G])=>G),G=>B.find(([,it])=>it===G)[0]),range:(N,B)=>N==="pitch"?$t(N,V.pitch,B,G=>G.toFixed(2)+" mm"):Zt(N,B),checkbox:Fe,note:Dt,proof:'<div class="box"><b>Try all three on one strip</b>'+nn("proof","Colour test strip \xB7 3MF")+"</div>"})}function Ni(){return Lt("Choose picture type","Reference settings","preset")+'<div class="segment">'+ft("colour",0,"Monochrome")+ft("colour",1,"Full colour")+"</div>"+(c.colour&&(x.tube||c.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(c.colour?gn():Dt(x.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function ls(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+Zt("exposure","Intensity")+Zt("scatter","Scattering")+Dt("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function Zs(){return Lt("Picture setup","Print view \u2197","bed")+(x.tube?Dt("Upright on the bottom ring. Check brim and seam placement.")+(c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):c.colour&&!c.vertical?Dt("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):gt("vertical",[!0,!1],N=>N?"Vertical":"Flat")+(c.vertical?Fe("brace","Include four removable braces")+Dt("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Dr(){return Lt("File size")+gt("compact",[!0,!1],N=>N?"Compact":"Original")+Dt(c.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(c.colour&&c.compact?Fe("cluster","Group colour dots for smaller files")+Dt(c.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function sa(){return globalThis.LumaSettings.slicer==="stl"&&!c.colour?"":nn("photo3mf",c.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function cs(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function ra(N){let B=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',N];return Lt("Lamp shape")+'<div class="cards">'+rn.map((G,it)=>ft("shape",it,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+B[it]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+G+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][it]+"</small>")).join("")+"</div><hr>"}function k(){let N=x.fan,B=globalThis.LumaSettings.slicer==="stl";return globalThis.LumaSettings.fileList([["Blades",N.n+" \xB7 numbered"],["Pin, cap and clip","One plate"],["Stand",N.stand?"Fan stand":"No stand"]],B?"ZIP with one STL per plate and the build notes":"One ready 3MF project, one plate per group")}function Z(){return Lt("Light preview")+'<div class="segment" role="group" aria-label="Light preview">'+[["Daylight",0],["Warm white",1],["Off",2]].map(([N,B])=>'<button data-glow="'+B+'"'+R(B===2?!C:C&&c.glow===B)+">"+N+"</button>").join("")+"</div>"+Dt("The preview colour is an estimate. Your lamp or bulb decides the real colour.")}function et(){let N=x.fan,B=globalThis.LumaSettings.slicer;return v===0?Lt("Fan size")+jt(St("fanR","Fan radius"),St("fanBlades","Blades",""))+jt(St("fanAngle","Opening","\xB0"),"<div>"+Dt("10\u201315 blades \xB7 120\u2013160\xB0.")+"</div>")+Lt("Blade tip")+gt("fanTip",[0,1,2,3],G=>Fr[G])+'<div class="box">'+Jt("Open fan",ge(N.W)+" \xD7 "+ge(N.H)+" mm")+Jt("One blade",ge(N.bladeW)+" \xD7 "+ge(N.bladeL)+" mm")+Jt("Stack on the pin",ge(N.S)+" mm")+Jt("Frame","None \xB7 frameless")+"</div>"+Dt("The blades are the picture. They fold together on one pin and open again in the same order.")+cn()+Lt("Stand","Edit stand \u2197","standSettings")+Dt(N.stand?"Two-arm fan stand":"No stand")+"<hr>"+Lt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(K?"Add photos":"Add your own photo")+"</button>":v===2?Lt("Frame")+Dt("The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.")+"<hr>"+Lt("Colours")+'<div class="colors"><label><input id="col3" type="color" value="'+c.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+c.cols[0]+'">Pin, clip and stand</label></div>'+Dt("Use translucent white for the blades."):v===6?Lt("Stand")+gt("fanStand",[!0,!1],G=>G?"Fan stand":"No stand")+Dt(N.stand?"A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base "+ge(2*(N.ra+30))+" \xD7 "+ge(N.depth)+" mm. Check that it stands firmly.":"No stand: lean the open fan safely or hold it against the light."):v===4?Z()+Lt("Lighting")+Dt("The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+Zt("dimmer","Preview brightness"):s?cs()+Lt("Fan assembly")+["Print the fit test first: two plain blades, the pin and the cap.","Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.","Press the cap onto the split end of the pin until it snaps.","Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.",...N.stand?["Lower the open fan into the stand: the two outer blades sit in the two arms."]:[]].map((G,it)=>"<p><b>"+(it+1)+".</b> "+G+"</p>").join("")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes \u2193</button>':cs()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Lt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+k()+cn()+nn("fan",B==="stl"?"Fan STL kit + notes (ZIP)":"Fan kit 3MF",!0)+nn("fantest",B==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF")+se()+Dt("Monochrome \xB7 blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.")+Dt("These parts have not been test printed for your printer. Print the fit test first.")+'<button id="fanNotes" class="link">Save the build notes \u2193</button>'}function nt(N){return Lt("Picture",K||P?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(P?"Choose original photo":K?"Add photos":"Upload a photo")+"</button>"+H()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Dt("The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.")+Wt()+"<hr>"+Lt("Crop","Reset crop","resetCrop")+Zt("zoom","Zoom")+Zt("dx","Horizontal")+Zt("dy","Vertical")+gt("rotation",V.rotation,B=>B+"\xB0")+'<div class="two">'+["mirror","invert"].map((B,G)=>'<button data-key="'+B+'" data-val="'+!c[B]+'"'+R(c[B])+">"+["Mirror","Invert tones"][G]+"</button>").join("")+"</div>"+Lt("Image tones","Reset this photo","resetPhoto")+Zt("brightness","Brightness")+Zt("contrast","Contrast")+Zt("gamma","Gamma")+"<hr>"+Lt("Thickness")+jt(St("lo","Lightest"),St("hi","Darkest"))+Dt("Thinner blades keep the stack on the pin short. Dark pixels print thicker.")+'<button id="review" class="primary full">Review print files \u2192</button>'}function Y(N=!1){F();let B=N?0:b.scrollTop,G=N?[]:[...b.querySelectorAll("details[open] summary")].map(It=>It.textContent);Mt();let it=Dn(c,!1),mt=dn(c),ct="",Ct='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';if(x.fan&&v!==1)ct=(v===0&&!t?ra(Ct):"")+et();else if(x.fan)ct=nt(it);else if(v===0){let It=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',Ct];ct=(t?"":Lt("Lamp shape")+'<div class="cards">'+rn.map((Vt,Me)=>ft("shape",Me,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+It[Me]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Vt+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][Me]+"</small>")).join("")+"</div><hr>")+Lt("Lithophane size",x.round?"":c.lock?"Unlock ratio":"Lock ratio","lock")+(x.globe?St("diam","Globe diameter")+Ht():x.tube?jt(St("diam","Edge diameter"),St("tall","Height")):x.circle?'<div class="two">'+St("d","Diameter")+"<div>"+Dt("The image crops to a circle.")+"</div></div>":jt(St("w","Width"),St("h","Height")))+(c.shape===2&&!x.tea?Qt():"")+(x.cutError?'<div class="box warn">'+x.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+Dt("80\u2013350 mm per picture dimension."+(x.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(x.tea?Jt("Frame",c.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):Jt("Housing, no stand",tt()+" mm"))+Jt("Picture edge",c.edge+" mm")+(x.tube?Jt("Wrap length",ge(x.lightWidth)+" mm"):"")+"</div>"+cn()+(x.tea?"":sn())+Lt("Lighting","Change lighting \u2197","cutEdit")+Dt(globalThis.Wind.label(x.route))+Lt("Stand","Edit stand \u2197","standSettings")+Dt(x.tea?x.tube?"LED tea-light ring base":"LED tea-light stand":(x.tube?Sn:wn)[c.stand])+"<hr>"+Lt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(K?"Add photos":"Add your own photo")+"</button>"+(x.tea?"":"<details><summary>Light and cable fit</summary>"+he()+"</details>")}else if(v===1)ct=Lt("Picture",K||P?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(P?"Choose original photo":K?"Add photos":"Upload a photo")+"</button>"+H()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Wt()+Ni()+ls()+Dt((x.globe?"Keep faces near the equator. The photo narrows towards the crown. ":x.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(c.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+Bt(it)+"<hr>"+Lt("Crop","Reset crop","resetCrop")+Zt("zoom","Zoom")+Zt("dx","Horizontal")+Zt("dy","Vertical")+gt("rotation",V.rotation,It=>It+"\xB0")+'<div class="two">'+["mirror","invert"].map((It,Vt)=>'<button data-key="'+It+'" data-val="'+!c[It]+'"'+R(c[It])+">"+["Mirror","Invert tones"][Vt]+"</button>").join("")+"</div>"+Lt("Image tones","Reset this photo","resetPhoto")+(c.colour?Zt("blend","Colour dither")+Dt("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+Zt("brightness","Brightness")+Zt("contrast","Contrast")+Zt("gamma","Gamma")+"<hr>"+Lt("Thickness and border")+jt(St("lo","Lightest"),St("hi","Darkest"))+jt(St("edge","Edge thickness"),St("band","Flat border"))+Dt(x.tea&&c.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":x.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+Zs(),ct+='<button id="review" class="primary full">Review print files \u2192</button>';else if(v===6)ct=Lt("Stand",L===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(x.tea?'<div class="box"><b>'+(x.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(c.frame?"The stand seat follows the selected open frame.":x.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+Dt("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':as()+Ce()+Dt(Pn()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(v===2&&x.tea){let It=c.matchBase?0:c.standInk;ct=Lt(c.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...c.frame?[0]:[],It,3])].map(Vt=>'<label><input id="col'+Vt+'" type="color" value="'+c.cols[Vt]+'">'+(Vt===3?"Picture":Vt===0&&c.frame?It===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+Dt("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+Dt("Use translucent white for the picture.")}else if(v===2){let It=c.style===1?c.pin:c.style===2?c.tide:1,Vt=["","","","wood","metal","marble"][c.style],Me=[c.cols[0],"linear-gradient(0deg,"+c.cols[0]+" 40%,"+c.cols[1]+" 40% 53%,"+c.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+c.cols[0]+" 42%,"+c.cols[1]+" 44% 64%,"+(c.tide>2?c.cols[2]:c.cols[0])+" 66% 80%,"+c.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],De=fe=>'<div class="grid">'+fe.map(Te=>ft("style",Te,'<i style="background:'+Me[Te]+'"></i>'+yn[Te])).join("")+"</div>";ct=Lt("Colour patterns")+De([0,1,2])+Lt("Material finishes")+De([3,4,5])+"<hr>",It>1&&(ct+=Lt("Frame colours")+gt(c.style===1?"pin":"tide",[2,3,4],fe=>fe+" colours")+Dt(It===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Vt&&(ct+=Lt(yn[c.style]+" texture")+gt("grain",[0,1,2],fe=>Or[c.style-3][fe])+$t("texture",[.65,1,1.35],"Cut depth",fe=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(fe)])+Fe("smoothBack","Smooth rear face \xB7 faster slicing")+(c.shape===2?Fe("smoothCap","Smooth cap face \xB7 faster slicing"):"")+Dt(c.shape===2?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":c.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+Lt(yn[c.style]+" finish")+gt(Vt,[0,1,2],fe=>tr[c.style-3][fe][0])+Fe("monoView","Use a single custom filament colour")+Dt("Custom colour turns off the simulated material and keeps the printed relief.")),Vt||(ct+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+Gt.map(([fe],Te)=>'<option value="'+Te+'">'+fe+"</option>").join("")+"</select></label>"),ct+='<div class="colors">'+[0,1,2,3].filter(fe=>fe===3||(!Vt||c.monoView)&&fe<It).map(fe=>'<label><input id="col'+fe+'" type="color" value="'+c.cols[fe]+'">'+["Body","Accent","Outer band",It===4?"Light + stripe":"Light parts"][fe]+"</label>").join("")+"</div>"+Dt("Use translucent white for the picture and diffuser.")+Fe("matchBase","Match stand to frame")+(c.matchBase?"":$t("standInk",[1,2,3],"Stand filament",fe=>"Slot "+(fe+1)+" \xB7 "+c.cols[fe])+(c.standInk>=It&&c.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+c.standInk+'" value="'+c.cols[c.standInk]+'"></label>':"")+Dt("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+Jt("Distinct filaments",new Set(mt).size+" of 4")+Jt("Frame finish",yn[c.style])+"</div>"}else v===4?ct=Z()+he():v===3&&s?ct=cs()+h():ct=cs()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Lt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+ie()+a()+((x.tube||c.vertical)&&c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+Lt(c.colour?x.tube||c.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+Zs()+Dr()+cn()+q()+(globalThis.LumaSettings.slicer==="stl"?nn("stl","Complete STL kit + guide",!0):nn("3mf",yi(c).large?"Individual 3MFs \xB7 ZIP":x.tea?c.frame?"Frame + stand"+(c.colour?"":" + picture")+" 3MF":c.colour?"Stand 3MF":"Stand + picture 3MF":c.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0))+se()+Lt("Single parts and tests")+sa()+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':c.colour||x.tea?"":nn("frame",yi(c).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+(x.tea?"":nn("test",globalThis.LumaSettings.slicer==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF"))+(!x.tea&&c.style>=3?Dt(c.shape===2?"If slicing is slow, use Finish to smooth the cap or rear face.":c.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(Ta(c)?Dt("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Sa(c)?Dt("The Simple stand uses automatic "+(x.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+Lt("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF \u2193</button>')+Dt("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(yi(c).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(c.colour?Dt("Selected colour profile \xB7 "+er[c.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(x.tube||c.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+Dt(x.tea&&c.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":x.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+Bt(it)+"<hr>"+he()+"<hr>"+Lt("Assembly notes")+(x.tea?"":Dt("Print the 3.6 mm back in opaque filament with solid infill. Align the overlapping edge and keep the cable in the exit."))+Dt(x.tea?(c.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Wn:c.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';P&&[0,1,3].includes(v)&&(ct='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(v===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+ct),v===6&&x.globe&&(ct=Lt("Globe seat")+Ht()+ct),v===2&&x.globe&&(ct=Lt("Frameless globe")+Dt("The shell closes at the crown and lifts out of its base.")+ct),v===2&&!x.fan&&!x.globe&&(ct=Lt("Frame")+gt("frame",[!0,!1],It=>It?"Frame":"Frameless")+Dt(c.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+ct),b.innerHTML=ct+globalThis.LumaSettings.stepNav(Gr,v);for(let It of b.querySelectorAll("details"))G.includes(It.querySelector("summary")?.textContent)&&(It.open=!0);b.scrollTop=B,Ft(),v===1&&($(!0),Et()),(U||st||Q)&&wt()}function Et(){let N=f("thumb");N&&LumaPhoto.bind(N,()=>({zoom:c.zoom,xOffset:c.dx,yOffset:c.dy}),B=>{c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),B.x!==void 0&&(c.dx=_(B.x,-1,1)),B.y!==void 0&&(c.dy=_(B.y,-1,1)),B.zoom!==void 0&&(c.zoom=_(B.zoom,.05,5)),O();for(let G of["zoom","dx","dy"])f(G)&&(f(G).value=c[G]),f("o"+G)&&(f("o"+G).textContent=c[G].toFixed(2));rt()})}function Ft(){let N=f("sourceNote");if(!N)return;let B=Dn(c);if(!K){N.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let G=c.rotation%180!==0?j.height:j.width,it=c.rotation%180!==0?j.width:j.height,mt=Math.max(B.m/G,B.n/it)*c.zoom;N.classList.toggle("short",mt>1.003),N.textContent="Photo after crop \xB7 "+Math.round(B.m/mt)+" \xD7 "+Math.round(B.n/mt)+" px. "+(mt>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function Bt(N){let B=V.pitch,G=Ct=>Ct.toFixed(2)+" mm"+(Ct===.06?" \xB7 Finest":Ct===.08?" \xB7 Very fine":Ct===.1?" \xB7 Fine":c.colour&&Ct===.22?" \xB7 Reference":""),it=N.m*N.n,mt=c.colour?ti(c):null,ct=mt?$r(c,mt)[0]*mt.u/mt.m:0;return Lt("Image resolution")+gt("nozzle",[.4,.2],Ct=>Ct.toFixed(1)+" mm nozzle")+$t("pitch",B,"Sample spacing",G)+'<div class="box hdBox"><div class="result"><span>'+(c.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+N.m+" \xD7 "+N.n+"</span></div>"+Jt("Image samples",(it/1e6).toFixed(2)+" million")+(mt?Jt("Colour patch","\u2248 "+ct.toFixed(2)+" mm"):"")+Jt("Effective spacing","\u2248 "+N.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(c.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(v===1?a():"")+Dt("0.06 mm is the finest image spacing. Layer height is separate."+(c.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(it>35e5?" Large files can take several minutes to build and slice.":""))+(c.nozzle===.2?Fe("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(c.nozzle!==.2||!c.x1?Dt("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Ht(){return Zt("globeBase","Base opening \xB7 % of globe")+Dt("Seat \xD8 "+ge(2*x.R)+" mm \xB7 base \xD8 "+ge(2*(x.tea?x.R+5:x.A))+" mm. The light sets the minimum opening. A wider base improves stability. Use removable supports under the sphere and inside the crown. Check access through the opening.")}function Qt(){return Lt("Cylinder top")+gt("lunaTop",[0,1],N=>N?"Photo disc":"Solid cap")+(c.lunaTop?(E.length>1?gt("lunaPhoto",E.map((N,B)=>B),N=>"Photo "+(N+1)):"")+Dt("The round top prints separately in white. "+(E.length>1?"The selected photo goes on top. The others wrap the side.":"Add a second photo for a different top.")):"")}function te(){return'<div class="segment">'+[0,1,2].map(N=>!x.globe&&c.frame===!1&&N<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][N]+"</button>":ft("kit",N,["USB strip","USB puck","LED tea light"][N])).join("")+"</div>"}function Xt(){return Lt("Lighting")+te()+'<div class="box warn"><b>'+(c.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Wn+"</p></div>"+Dt(c.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(x.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+Lt("LED tea lights")+gt("teaCount",[0,1,2,3,4],N=>N||"Auto")+Dt(x.cutError||x.tea.count+" LED tea light"+(x.tea.count===1?"":"s")+" \xB7 "+x.tea.max+(x.tea.max===1?" fits":" fit")+" by width."+(x.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(x.tube?St("teaD","LED diameter"):jt(St("teaD","LED diameter"),St("teaGap","Rear spacing")))+Dt("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(x.w,x.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+Zt("dimmer","Preview brightness")}function de(){let N=new Map;return'<label class="field">Cut interval<select id="cut">'+V.cut.map(B=>'<option value="'+B+'"'+g(!c.manualCut&&c.cut===B)+">"+B+" mm</option>").join("")+'<option value="custom"'+g(c.manualCut)+">Custom</option></select></label>"+(c.manualCut?St("customCut","Distance between cut marks")+Dt("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+x.route.capacity+" mm."):"")+(x.cutError?'<div class="box warn">'+x.cutError+"</div>":"")}function ve(){return x.route.sparse||!c.kit&&!x.tube&&Math.max(x.w,x.h)>2.8*x.route.outer?Dt("The edges may look dim. Check illumination before printing the final picture."):""}function Ce(){return c.stand<8||c.stand===11?"":'<div class="box">'+(x.tube?Zt("baseWidth","Foot spread \xB7 %"):Zt("baseWidth","Width \xB7 %")+Zt("baseDepth","Foot depth \xB7 mm"))+(c.stand===8?"":Zt("baseRise","Stand height \xB7 mm")+Zt("stem","Stem thickness \xB7 mm")+Zt("lean","Lean \xB7 %")+(c.stand===9?Zt("branch","Branch spread \xB7 %"):""))+"</div>"}function sn(){return Lt("Back attachment")+Dt("M3 screws \xB7 required for LED-lit frames")+Dt("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function ue(){if(x.tube)return"";let N=globalThis.Wind,B=x.route;return Lt("LED layout")+$t("routing",V.routing,"Route",G=>N.layouts[G])+Dt("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(c.routing===0||c.routing>=3?$t("axis",V.axis,"Direction",G=>["Auto","Vertical","Horizontal"][G])+St("spacing","Target row spacing"):"")+St("margin","Top / bottom clearance")+St("sideMargin","Left / right clearance")+(c.routing===4?Lt("Electrical connection")+gt("join",[0,1],G=>G?"Solderless":"Solder wires")+Dt("Unplug and check polarity. "+N.alt)+(c.join?jt(St("plugW","Connector width"),St("plugL","Connector length"))+St("plugH","Connector height"):"")+$t("wireHold",V.wireHold,"Wire retention",G=>N.wireNames[G])+St("wireD","One insulated wire \xD8"):"")+(c.routing===4||c.mounts?St("slack","Print clearance"):"")+(B.error?Dt(B.error):'<div class="box"><b>'+N.label(B)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-x.A,-x.B,2*x.A,2*x.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+N.diagram(B,x.tape)+'<path d="M0 '+-B.lead.at(-1)[1]+"V"+x.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+N.details(B)+"</div>")}function Yt(){return Lt("Strip mounting")+$t("mounts",x.tube?[1,0]:[1,2,3,0],"Retention",N=>globalThis.Wind.mountNames[N])+(c.mounts?Zt("clipStep","Clip spacing \xB7 mm")+Zt("clipLift","Height above strip \xB7 mm")+Zt("grip","Edge grip \xB7 mm")+Dt("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):Dt("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function He(){return!x.tube&&c.routing===4?"":Lt("Turn count")+gt("turnCount",[0,c.turnCount||3],N=>N?"Choose count":"Auto count")+(c.turnCount?St("turnCount","Selected turns",""):"")+Dt("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function he(){return x.tea?Xt():Lt("USB lighting","See inside \u2197","inside")+te()+Dt("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(c.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+Zt("dimmer","Preview brightness")+St("fit","Fit per side")+$t("gap",V.gap,"Light gap",N=>N+" mm"):'<div class="box"><b>'+zi(x.tube)+"</b>"+globalThis.Wind.supplies(x.tube).map(([N,B,G])=>'<p><a class="link" href="'+N+'" target="_blank" rel="noopener noreferrer">'+B+" \u2197</a><br>"+G+"</p>").join("")+"</div>"+Zt("dimmer","Preview level \xB7 1\u201310")+Dt("The slider simulates the light. Use the inline dimmer on the actual strip.")+ve()+jt(St(x.tube?"tape":"flatW","Strip width"),St(x.tube?"ledH":"flatH","Mounted height"))+St("fit","Fit per side")+de()+$t("gap",V.gap,"Minimum light gap",N=>N+" mm")+jt(St("length","Available strip"),St("bend","Min. bend radius"))+ue()+He()+Yt()+nn("test","Print a small fit test")+'<div class="box">'+Jt(x.route.joins?.length?"Total cut length":"One continuous piece",x.cutError?"Check fit":x.total+" mm")+Jt("Full intervals",Math.round(x.total/c.cut))+Jt("Mounts",x.route.clips.length)+Jt("Turns",x.route.turns)+Jt("Pitch",x.route.pitch+" mm")+Jt("Unused",ge(c.length-x.total)+" mm")+(x.tube?"":Jt("Actual clearance to diffuser",ge(x.dz-2.1-x.thick)+" mm"))+"</div>"+Dt(globalThis.Wind.caution+" "+globalThis.Wind.note)+Dt(x.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(c,x.route)))}function Le(N,B){if(N==="turnCount"&&(B=Math.round(B)),(N==="w"||N==="h")&&c.lock){let it=N==="w"?"h":"w",mt=c[it]/c[N],ct=_(B*mt,Ot[it][0],Ot[it][1]);c[it]=Math.round(10*ct)/10,B=Math.round(ct/mt*10)/10}if(N==="kit"&&B<2&&!x.globe&&c.frame===!1)return;let G=c[N];if(c[N]=B,ne.includes(N)&&(c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),O()),N==="frame"&&B===!1&&(c.kit=2),N==="nozzle"&&c.pitch!==.06&&(c.pitch=c.colour?B===.2?.1:.2:B===.2?.12:.2),N==="colour"&&(c.nozzle=.2,c.x1=!0,c.hi=B?2.5:3.2,c.lo=1,c.edge=c.hi,c.pitch=Math.min(c.pitch,B?.1:.12),c.vertical=ki(c)||!B,c.brace=!B,L!==7&&(L=0),C=!0),N==="style"&&(c.grain=0),N==="shape"&&(G===3&&(c.frame=!0),O(),T.active=D,B===4?Object.assign(c,{colour:0,lo:.6,hi:2.2}):G===4&&Object.assign(c,{lo:1,hi:3.2,edge:3.2,vertical:!0,brace:!0})),N==="shape"&&(B===2||B===3)&&c.mounts>1&&(c.mounts=1),N==="routing"&&(L=3),N==="shape"&&B<2&&c.band===5&&(c.band=2),N==="shape"&&c.colour&&(c.lo=1),(N==="wood"||N==="metal"||N==="marble")&&(c.monoView=!1),(N==="shape"||N==="stand"||N==="style")&&(L=L===9?9:0),(N==="shape"||N==="style")&&(C=!0),N==="dimmer"){c.dimmer=Math.round(B),C=!0,Mt(),rt();return}[...ne,"pitch","nozzle","lock","x1","glow"].includes(N)||(e.fill(!1),i=-1),I(),Y(),[...ne,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock","glow"].includes(N)?rt():lt()}let hn=null,qe=1,mi=null,be=null,Vn=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function gi(N){if(!mi)return;let{m:B,n:G,rgba:it,doses:mt,round:ct}=mi,Ct=+f("layer").value,It=Ct-3;for(let Te of["layer","layerNumber","layerLegend"])f(Te).hidden=!N;for(let[Te,Rn]of[["whole",!N],["layerMode",N]])f(Te).setAttribute("aria-pressed",String(Rn)),f(Te).classList.toggle("active",Rn);f("inspectTitle").textContent=(N?"Material map":"Backlit detail")+" \xB7 "+B+" \xD7 "+G,f("layerNumber").textContent="Layer "+Ct+" \xB7 top Z "+(Ct*.1).toFixed(2)+" mm",f("inspectNote").textContent=N?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let Vt=Ze.getContext("2d");if(!N){Vt.putImageData(new ImageData(it,B,G),0,0);return}be||(be=Vt.createImageData(B,G));let Me=be.data,De=[0,0,0,0];for(let Te=0;Te<G;Te++){let Rn=ct?((Math.abs(Te+.5-G/2)+.5)*2/G)**2:0;for(let me=0;me<B;me++){let Oe=3*(Te*B+me),un=4*((G-Te-1)*B+me);if(!it[un+3])continue;let ce=0;if(It>=0&&It<7&&(!ct||((Math.abs(me+.5-B/2)+.5)*2/B)**2+Rn<=1)){let In=mt[Oe],ee=In+mt[Oe+1];ce=It<In?1:It<ee?2:It<ee+mt[Oe+2]?3:0}De[ce]++;let ze=Vn[ce];Me[un]=ze[0],Me[un+1]=ze[1],Me[un+2]=ze[2],Me[un+3]=255}}let fe=De.reduce((Te,Rn)=>Te+Rn,0);f("inspectNote").textContent="Before slicing \xB7 "+De.map((Te,Rn)=>["White","Cyan","Magenta","Yellow"][Rn]+" "+(100*Te/fe).toFixed(1)+"%").join(" \xB7 ")+". "+(Ct<=2?"White foundation.":Ct<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),Vt.putImageData(be,0,0)}f("layer").oninput=()=>gi(!0),f("whole").onclick=()=>gi(!1),f("layerMode").onclick=()=>gi(!0);let ke=f("detailArea"),Ze=f("detailCanvas"),$s=f("inspect");function Fi(N,B=!1){let G=ke,it=Ze,mt=B?.5:(G.scrollLeft+G.clientWidth/2)/Math.max(G.clientWidth,it.offsetWidth),ct=B?.5:(G.scrollTop+G.clientHeight/2)/Math.max(G.clientHeight,it.offsetHeight);qe=N;let Ct=N||Math.min((G.clientWidth-16)/it.width,(G.clientHeight-16)/it.height,1);it.style.width=it.width*Ct+"px",it.style.height=it.height*Ct+"px",it.style.imageRendering=N===2?"pixelated":"auto",G.scrollLeft=mt*it.offsetWidth-G.clientWidth/2,G.scrollTop=ct*it.offsetHeight-G.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((It,Vt)=>{f(It).classList.toggle("active",N===Vt),f(It).setAttribute("aria-pressed",String(N===Vt))})}function hd(){if(!c.colour)return;let N=hn=new Worker(pt);Ze.style.display="none",f("detailStatus").hidden=!1,f("detailStatus").textContent="Building full-resolution preview\u2026",f("inspectTitle").textContent="Backlit detail",ke.setAttribute("aria-busy","true"),f("layer").value="3",f("whole").disabled=f("layerMode").disabled=!0;for(let G of["layer","layerNumber","layerLegend"])f(G).hidden=!0;$s.showModal(),qe=1;function B(G){if(N!==hn)return;if(N.terminate(),hn=null,ke.setAttribute("aria-busy","false"),G.error){f("detailStatus").textContent=G.error;return}f("detailStatus").hidden=!0,Ze.style.display="block";let{m:it,n:mt,rgba:ct}=G;Ze.width=it,Ze.height=mt,mi={...G,round:x.circle},f("whole").disabled=f("layerMode").disabled=!1,gi(!1),Fi(qe,!0)}N.onmessage=G=>B(G.data),N.onerror=G=>B({error:G.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(hn===N)try{let G=_t(!1);for(;;){let it=G.next();if(it.done){let mt=it.value;f("detailStatus").textContent="Simulating the backlight\u2026",N.postMessage({kind:"inspect",p:c,img:mt},[mt.p.buffer,mt.rgb.buffer]);break}if(f("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*it.value)+"%",await d(),hn!==N)return}}catch(G){B({error:G.message})}},0))}$s.addEventListener("close",()=>{hn?.terminate(),hn=null,mi=be=null,Ze.width=Ze.height=1});let Ks=null;Ze.onpointerdown=N=>{N.pointerType!=="touch"&&(Ze.setPointerCapture(N.pointerId),Ks=[N.clientX+ke.scrollLeft,N.clientY+ke.scrollTop])},Ze.onpointermove=N=>{Ks&&(ke.scrollLeft=Ks[0]-N.clientX,ke.scrollTop=Ks[1]-N.clientY)},Ze.onlostpointercapture=()=>Ks=null;let Uc=!0;function Re(N,B){L===0&&N!==0&&(Uc=C),N===7&&(C=B===!0),N===0&&L!==0&&(C=Uc),L=pa(N,!!x.tea,x.tube,!!x.fan),Mt(),rt(!0)}n.addEventListener("keydown",N=>{N.key==="Escape"&&!n.querySelector("dialog[open]")&&L!==0&&Re(0)});function Ur(){for(let N of ne)c[N]=Jn[N]}function Nc(N){return new Promise((B,G)=>{let it=new FileReader;it.onload=()=>B(it.result),it.onerror=G,it.readAsDataURL(N)})}function oa(N){return new Promise((B,G)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(N)){G(Error("Please use PNG, JPG or WebP."));return}let it=new Image;it.onload=()=>B(it),it.onerror=()=>G(Error("Could not decode the picture.")),it.src=N})}async function aa(N,B,G){if(N)try{if(B){let it=Array.isArray(N)?N:[N],mt=P?[]:E,ct=mt.length;LumaPhoto.checkCount(ct+it.length),O();let Ct=[];for(let De of it){let fe=await Nc(De),Te=await oa(fe);Ct.push({src:fe,img:Te})}let It=P,Vt=It&&c.photoEdits?.length?c.photoEdits.map(LumaPhoto.fromDIY):T.edits.slice(0,mt.length);E.splice(0,E.length,...mt,...Ct),T.photos=E,D=ct,T.active=D,j=E[D].img,K=E[D].src;let Me=()=>LumaPhoto.fromDIY({auto:!0});T.edits=It&&Vt.length===E.length?Vt:[...Vt.slice(0,ct),...Ct.map(Me)],c.photoEdits=T.edits.map(LumaPhoto.toDIY),c.photoLayout=T.layout,y(),e.fill(!1),i=-1,P=!1,v=1,L=0,C=!0,Y(!0),rt(!0)}else{let it=JSON.parse(await N.text());if(it.luma!==1||!it.settings)throw Error("Choose a Luma design JSON file.");let mt=w();for(let[It,Vt]of Object.entries(it.settings))It==="margin"&&!Object.hasOwn(it.settings,"sideMargin")&&Number.isFinite(Vt)&&Vt>=2&&Vt<=30&&(mt.sideMargin=Vt),Object.hasOwn(Ot,It)&&Number.isFinite(Vt)&&(mt[It]=_(It==="dimmer"||It==="turnCount"?Math.round(Vt):Vt,Ot[It][0],Ot[It][1])),Object.hasOwn(V,It)&&V[It].includes(Vt)&&(mt[It]=Vt),It==="pitch"&&typeof Vt=="number"&&Vt<.06&&(mt[It]=.06),typeof Jn[It]=="boolean"&&typeof Vt=="boolean"&&(mt[It]=Vt),It==="cols"&&Array.isArray(Vt)&&Vt.length===4&&Vt.every(Me=>typeof Me=="string"&&/^#[a-f0-9]{6}$/i.test(Me))&&(mt.cols=Vt);if(Object.hasOwn(it.settings,"routing")||(mt.routing=1),ki(mt)&&mt.mounts>1&&(mt.mounts=1),Object.hasOwn(it.settings,"frame")||(mt.frame=mt.kit!==2),Object.hasOwn(it.settings,"fastener")||(mt.fastener=1),it.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let ct=it.purpose==="quote";if(G&&!ct)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");mt.photoEdits=LumaPhoto.readEdits(it.settings.photoEdits);let Ct=ct?G?await Nc(G):"":it.photo||"";if(LumaPhoto.clearSession(),E=T.photos,D=0,!ct&&Array.isArray(it.photos)&&it.photos.length){LumaPhoto.checkCount(it.photos.length);for(let It of it.photos)E.push({src:It,img:await oa(It)});j=E[0].img}else Ct&&(j=await oa(Ct),E.push({src:Ct,img:j}));T.photos=E,T.layout=mt.photoLayout??0,T.layoutAuto=!1,T.edits=E.length?mt.photoEdits.length===E.length?mt.photoEdits.map(LumaPhoto.fromDIY):E.map(()=>LumaPhoto.fromDIY({auto:!0})):[],E.length&&mt.photoEdits.length!==E.length&&(mt.photoEdits=E.map(()=>Object.fromEntries(ne.map(It=>[It,mt[It]])))),P=ct&&!Ct,e=Array.from({length:10},(It,Vt)=>!ct&&it.version>=13&&it.checks?.[Vt]===!0),i=-1,K=E[0]?.src||Ct,c=mt,c.photoEdits=T.edits.map(LumaPhoto.toDIY),c.photoLayout=T.layout,y(),v=ct?1:0,L=0,C=!0,I(),Y(!0),lt()}}catch(it){Nt(it.message)}}f("photo").onchange=N=>{aa(Array.from(N.target.files),!0),N.target.value=""},f("project").onchange=N=>{let B=Array.from(N.target.files);N.target.value="";let G=B.filter(it=>/\.json$/i.test(it.name)||it.type==="application/json");if(G.length!==1||B.length>2){Nt("Select one design JSON and optionally its original photo.");return}aa(G[0],!1,B.find(it=>it!==G[0]))};let Fc=0;b.addEventListener("input",N=>{let B=N.target,G=B.id;if(B.type==="range")c[G]=+B.value,G==="zoom"&&f("lowRes")&&(f("lowRes").innerHTML=ie()),ne.includes(G)&&(c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),O()),f("o"+G).textContent=B.value,G==="zoom"&&Ft(),G==="dimmer"&&(C=!0,[0,1,7].includes(L)?Mt():Re(1));else if(B.type==="color")c.cols[+G[3]]=B.value;else return;cancelAnimationFrame(Fc),Fc=requestAnimationFrame(()=>rt())}),b.addEventListener("change",N=>{let B=N.target,G=B.id;if(B.type==="range"&&["globeBase","grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(G)){let it=B.closest("details")?.open;Le(G,+B.value),it&&f(G)?.closest("details")&&(f(G).closest("details").open=!0);return}if(B.dataset.check!==void 0){e[+B.dataset.check]=B.checked,Y();return}if(B.type==="checkbox"){Le(G,B.checked);return}if(B.type==="number"){let[it,mt]=Ot[G],ct=B.valueAsNumber;if(!Number.isFinite(ct)){B.value=c[G];return}if(G==="customCut"&&(ct<it||ct>mt)){B.value=c[G],Nt("Enter a cut interval from 0.01 to 350 mm.");return}let Ct=_(ge(ct),it,mt);G==="customCut"&&ct!==Ct?Nt("Cut interval rounded to "+Ct+" mm."):Ct!==ct&&Nt("Allowed range is "+it+"\u2013"+mt+" mm."),Le(G,Ct)}else if(B.type==="select-one"){if(G==="cut"){c.manualCut=B.value==="custom",Le("cut",c.manualCut?c.customCut:+B.value),c.manualCut&&(f("customCut").focus(),f("customCut").select());return}G==="palette"?+B.value>=0&&(c.cols=Gt[+B.value].slice(1),Y(),rt()):Le(G,+B.value)}else B.type==="color"&&Y()}),n.addEventListener("click",N=>{let B=N.target.closest("button");if(!B||B.disabled)return;let G=B.dataset;if(G.glow!==void 0){let it=+G.glow;it===2?C=!1:(c.glow=it,C=!0),[0,1,7].includes(L)||Re(L===6?6:0),Y(),Mt(),rt();return}if(G.photoLayout!==void 0){c.photoLayout=+G.photoLayout,T.layout=c.photoLayout,T.layoutAuto=!1,Y(),rt();return}if(G.photoAction){A(G.photoAction);return}if(G.photoIndex!==void 0){O(),D=+G.photoIndex,T.active=D,j=E[D].img,K=E[D].src,y(),Y(),rt();return}if(!(G.key==="colour"&&+G.val===c.colour)){if(G.key)return Le(G.key,G.val==="true"?!0:G.val==="false"?!1:+G.val);if(G.tab!==void 0){v=+G.tab,v===6?Re(9):v===4?Re(4):v===3&&s?Re(i<0?6:fr(c)[i][1]):(v===2||v===1&&L!==7)&&Re(0),Y(!0);return}if(G.step!==void 0){i=i===+G.step?-1:+G.step,Re(i<0?6:fr(c)[i][1]),Y();return}if(["getParts","getManual"].includes(B.id))return m(B.id);if(G.mode!==void 0){Re(+G.mode===L?0:+G.mode),f("isolate")&&(f("isolate").textContent=L===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(G.slicer){globalThis.LumaSettings.setSlicer(G.slicer),Y(!0);return}if(G.dl)return Pt(G.dl);if(G.everything!==void 0)return Rt();switch(B.id){case"printDownloads":s=!1,Y(!0);break;case"printAssembly":s=!0,Y(!0);break;case"resetColour":Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),Y(),rt();break;case"explode":Re(6);break;case"recommend":Le("pitch",wa(c).optimum);break;case"isolate":Re(L===9?0:9),Y();break;case"cutEdit":v=4,Re(4),Y(!0);break;case"standSettings":v=6,Re(9),Y(!0);break;case"standFinish":v=2,Re(9),Y(!0);break;case"reset":{let mt=c.shape;P=!1,e.fill(!1),i=-1,c=w(),c.shape=mt,mt===4&&Object.assign(c,{lo:.6,hi:2.2});for(let ct of T.edits)Object.assign(ct,LumaPhoto.fromDIY({auto:!0}));T.layoutAuto=!0,L=0,C=!0,v=0,I(),F(),Y(!0),lt(),Nt(E.length?"Settings reset. Your photos are kept.":"Settings reset.");break}case"resetPhoto":Ur(),T.edits[D]&&Object.assign(T.edits[D],LumaPhoto.fromDIY({auto:!0})),F(),Y(),rt(),Nt(E.length>1?"Photo "+(D+1)+" reset. Your other photos are unchanged.":"Photo edits reset.");break;case"fitWholePhoto":case"fillShapePhoto":let it=LumaPhoto.slots(E.length||1,c.photoLayout)[D]||LumaPhoto.slots(1)[0];c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),c.zoom=B.id==="fillShapePhoto"?1:LumaPhoto.fit(j,x.lightWidth*it.w,x.lightHeight*it.h,c.rotation),c.dx=c.dy=0,O(),Y(),rt();break;case"inspectBtn":hd();break;case"closeImage":$s.close();break;case"fitImage":Fi(0);break;case"actualSize":Fi(1);break;case"twiceSize":Fi(2);break;case"load":f("project").click();break;case"save":Pt("save");break;case"sample":LumaPhoto.clearSession(),E=T.photos,D=0,c.photoEdits=[],P=!1,K&&(K=""),Ur(),Y(),rt();break;case"resetCrop":c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1);for(let mt of["zoom","rotation","dx","dy","mirror"])c[mt]=Jn[mt];O(),Y(),rt();break;case"edit":v=1,Y(!0),Re(0);break;case"review":case"printFiles":case"check":v=3,s=!1,Y(!0),f("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":f("photo").click();break;case"lock":Le("lock",!c.lock);break;case"inside":Re(3);break;case"strips":Re(4);break;case"seeRelief":Re(7);break;case"bed":Re(8);break;case"return":Re(0);break;case"litPhoto":Re(7,!0);break;case"preset":c.shape||(c.w=108,c.h=144),c.band=x.tube?5:2,Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),c.ink=1,c.blend=.78,c.nozzle=.2,c.x1=!0,c.lo=1,c.hi=c.edge=c.colour?2.5:3.2,c.pitch=c.colour?.22:.12,c.vertical=c.brace=!c.colour,I(),Y(),lt();break;case"light":C=!C,Mt(),rt();break;case"guide":case"showGuide":v=3,s=!0,i=-1,Re(6),Y(!0);break;case"close":f("manual").close();break;case"notes":case"notes2":m("notes2");break;case"fanNotes":{let mt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null,ct=Xc(c);Tt("Fan_Build_Notes.txt",new Blob([mt?mt.doc(ct):ct],{type:"text/plain;charset=utf-8"}));break}case"cancel":dt(),Nt("Cancelled");break}}});for(let N of n.querySelectorAll("header .action"))N.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return I(),Y(),lt(),{load:aa,syncPhotos:()=>{M(),I(),Y(!0),rt(!0)},photos:()=>E.map(N=>N.src),saved:()=>JSON.stringify({luma:1,version:14,settings:c,photos:E.map(N=>N.src),photo:K,checks:e}),action:N=>f(N).click(),family:N=>Le("shape",N),state:zt,photo:()=>{if(!K)return"";if(E.length<2)return K;let N=document.createElement("canvas");N.width=1200,N.height=Math.round(1200*x.lightHeight/x.lightWidth);let B=N.getContext("2d");return B.fillStyle="white",B.fillRect(0,0,N.width,N.height),LumaPhoto.compose(B,E.map(G=>G.img),c.photoEdits,N.width,N.height,c.photoLayout),N.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:cd,orderUI:da,designFile:ir,colourSample:Sh}:cd(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
