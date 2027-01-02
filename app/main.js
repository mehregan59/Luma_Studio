(()=>{var Qd=Object.create;var lh=Object.defineProperty;var tf=Object.getOwnPropertyDescriptor;var ef=Object.getOwnPropertyNames;var nf=Object.getPrototypeOf,rf=Object.prototype.hasOwnProperty;var sf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var of=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ef(t))!rf.call(n,r)&&r!==e&&lh(n,r,{get:()=>t[r],enumerable:!(i=tf(t,r))||i.enumerable});return n};var af=(n,t,e)=>(e=n!=null?Qd(nf(n)):{},of(t||!n||!n.__esModule?lh(e,"default",{value:n,enumerable:!0}):e,n));var ru=sf((n_,Oa)=>{"use strict";var Qe=Math.PI*2,$n=(n,t,e)=>Math.max(t,Math.min(n,e)),qe=(n,t,e)=>n+(t-n)*e,za=n=>n-Math.floor(n),Wh=(n,t)=>(n%t+t)%t,Bh=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],Xh=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],Hf=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]],Yh=n=>n>=15&&n<=25,Ci=32,Vf=30,Gf=31,Wf=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],tn=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,gn=n=>tn(n)||n.i===2||n.i===5,oo=n=>tn({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Xf(n){let[,,,t,e,i,r,s,o,a]=Xh[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:r,ribs:s,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(Yh(n)?Hf[n-15]:Bh[n]||Bh[3]).slice(),low:1,high:2.8,photoLayout:0,picture:Wf[n],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:!1,glow:0,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:gn({i:n})?6:8,tapeH:gn({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===Ci?60:80,brightness:100,origin:n,frame:n===Ci?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:qf[0][1].slice()}}var ys=n=>Math.round(n*100)/100;function Ai(n){return tn(n)&&n.frame===2}function Yf(n){Ai(n)&&(n.w=ys(n.recessW-2*n.gap),n.h=ys(n.recessH-2*n.gap))}var qf=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function ao(n){let t=n.teaD+7.8,e=Ai(n)?n.sightW:n.w-2*n.lip,i=Ai(n)?n.sightH:n.h-2*n.lip,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),s=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(r,n.teaCount||s)),a=n.teaCount>r,l=i>105,c=e/o>100,u=(Ai(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,p=l||c||u,d=[];a&&d.push("Reduced to "+o+" to fit this width."),c&&(d.push("The edges may look dark."),r>=s&&d.push("Try "+s+" LED tea lights.")),l&&d.push("The top may look dark even with more lights along the base."),u&&!c&&!l&&d.push("The image may look dark at this distance."),p?d.push(Ai(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):d.push("Allow for a soft glow. Test brightness with your actual LED and print.");let m=d.join(" "),f=o>1?(e-12-t)/(o-1):100,b=Math.max(t,Math.min(100,e/o,f));return{pitch:t,spacing:b,maxCount:r,suggested:s,count:o,tall:l,wide:c,deep:u,clipped:a,dim:p,tip:m}}function Zf(n,t){let e=n.teaD/2+.4,i=e+3.5,r=t.slot/2,s=r+5,o=-s-n.setback-i,a=s+13,l=o-i-12,c=[a,s,-s,o+i,o,o-i,l],u=ao(n),p=u.count,d=u.spacing*(p-1)/2,m=Array.from({length:p},(T,D)=>(2*D+1-p)*u.spacing/2),f=Math.max(d+i+6+(n.spread-38)*.24,t.W*n.spread/200),b=[10,20,20,i+3+d,i+3+d,i+3+d,10],y=(T,D)=>{let S=(T+D)/6,w=n.teaStyle===1?qe(n.plan[T],n.plan[T+1],D):lo({i:14,r:n.plan},S),P=b;return qe(qe(P[T],P[T+1],D),f,w)},g=[],R=[12,10,12,16,16,12],C=0;for(let T=0;T<6;T++)for(let D=0;D<=R[T];D++){if(D===0&&T)continue;let S=D/R[T],w=qe(c[T],c[T+1],S),P=y(T,S);g.push({x:P,d:w,stage:T+S}),C=Math.max(C,2*P)}for(let T of[1,-1]){let D=T*r,S=g.findIndex(x=>x.d<D);if(Math.abs(g[S-1].d-D)<1e-5||Math.abs(g[S].d-D)<1e-5)continue;let{x:w,stage:P}=g[S-1],O=(D-g[S-1].d)/(g[S].d-g[S-1].d);g.splice(S,0,{x:qe(w,g[S].x,O),stage:qe(P,g[S].stage,O),d:D})}return{r:e,A:i,slot:r,lip:s,center:o,front:a,back:l,z:c,max:f,rows:g,maxWidth:C,depth:a-l,half:y,guide:u,count:p,extra:d,limits:b,centres:m}}function ro(n){let t=Ai(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),r=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),s=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:s+n.high+2.35+4*Math.max(...n.mould),l=o+a,c=!!n.stand,u=n.i===Ci?n.w*.5*Math.tan(n.arc*Math.PI/360):n.i===9&&n.power>=2?s:0,p=l-(e?0:u),d=n.arc*Math.PI/360,m=u&&!e?Math.min(8,n.bezel**2*Math.sin(d)/(4*n.w*Math.cos(d)**3)):0,f=(a-(e?0:u)-o-m)/2,b=c&&n.stand===7,y=b?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,g=p+(n.i===Ci?.5/Math.cos(d):e&&n.stand!==3?.5:.8)+m,R=e&&n.stand!==3?9:5,C=b?Math.max(g+(e?26:10),r*([11,27,30].includes(n.i)?.34:.28)):g+n.reach,T=c?n.lift:0,D={W:i,H:r,curve:s,depth:o,front:a,seat:l,width:y,reach:C,slot:g,foot:T,stand:c,lip:R,bare:e,bow:u,mid:f};if(c&&n.stand===3){let S=Zf(n,D);Object.assign(D,{tea:S,reach:S.depth,width:S.maxWidth,foot:n.teaBase})}return D}function xs(n,t=n.power){return t===0?3.6+Math.max(8,n.tapeH)+6+1.5:t===1?3.6+8+6+1.5:5}function ka(n){if(!tn(n))return"";if(Ai(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function Ba(n){if(n.power===4){let i=ao(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:ys(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=so(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var Hh=new WeakMap;function Ha(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let r=Math.min(n.w/2,n.h/2);return[r,r-n.h/2]}if(!tn(n))return[t/2,0];let e=0,i=0;for(let r=-10;r<=10;r++){let s=n.h*r/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[c,u]of[[l,0],[l,1],[0,l],[1,l]]){let p=vs(n,c,u);o=Math.min(o,Math.hypot(p[0],(p[1]-.5)*n.h-s))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(s)<Math.abs(i))&&(e=o,i=s)}return[e,i]}function jf(n){if(tn(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let r=i/120,s=(r-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(Qe*r);t.push([s,-n.h/2+o]),e.unshift([s,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*r-1)**2)):0)])}return t.concat(e)}function so(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(c=>n[c])].join("/"),e=Hh.get(n);if(e&&e.key===t)return e.value;let[i,r]=gn(n)?Ha(n):[0,0],s=gn(n)?null:Math.max(n.bend,$n(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=gn(n)?jf(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(tn(n)?ro(n).depth:xs(n))-3.6,radius:i-5-n.tape/2,cy:r,core:s,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return Hh.set(n,{key:t,value:l}),l}var $f="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function qh(n){let t=Ba(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,r=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,s=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,r),c=lo(n,l);if(c<o&&(o=c,s=l),l===r)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(s*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function Va(n){if(!oo(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===Ci&&(n.frame||n.power!==3))return Zh;if(n.i===27&&n.stand===3)return Kf;if(ka(n))return ka(n);if(tn(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(ao(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=ro(n);return n.teaH-4<(e.H-(Ai(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(tn(n)){if(!n.frame)return jh;let e=ro(n).depth;if(e+1e-6<xs(n))return"This light needs "+ys(xs(n))+" mm behind the insert. Only "+ys(e)+" mm is available."}if(gn(n)&&n.power===1&&Ha(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return $f;let t=Ba(n);if(n.power===0&&so(n).error)return so(n).error;if(!gn(n)){let e=qh(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var Kf="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",Zh="Book uses daylight and a frameless fold. Add a matching folded stand if desired.",jh="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function $h(n,t){let e={...n,power:t};return tn(n)&&t<2&&(e.fastener=1),tn(n)&&t===4?(e.stand=3,e):(tn(n)&&e.stand===3&&(e.stand=7),tn(n)&&t!==3&&n.frame===1&&(t<2&&[26,28].includes(n.i)&&n.bezel===16&&(e.bezel=22),e.depth=Math.max(n.depth,Math.ceil(xs(n,t)))),e)}function Jf(n,t){if(!oo(n.i).includes(t))return"Unavailable for this shape.";if(n.i===Ci&&t!==3)return Zh;if(t===3||t===2)return"";if(tn(n)&&!n.frame&&t<2)return jh;let e=$h(n,t),i=Va(e);return t===0&&gn(e)&&i&&i===so(e).error?"":i}function Kh(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,r=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return $n((i-(e?3:10))/r,0,1)}function Jh(n,t,e){return qe(4,qe(n.high,n.low,e),Kh(n,t))}function Qf(n){let t=Qe/5,e=Wh(n-Math.PI/2,t),i=e<=t/2?e:t-e,r=.55*Math.cos(t/2),s=.55*Math.sin(t/2);return s/(Math.cos(i)*s-Math.sin(i)*(r-1))}function tp(n,t,e){let i=2*t-1,r=2*e-1,s=Math.max(Math.abs(i),Math.abs(r));if(s<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=u=>1.5*u-.5*u*u*u,l=Math.abs(i)>=Math.abs(r)?(i>0?-.1:1.1)*Math.PI+o*a(r/i):r>0?.5*Math.PI-2*o*a(i/r):1.5*Math.PI-o*a(i/r),c=s*Qf(l);return[c*Math.cos(l)/.9510565*n.w/2,(c*Math.sin(l)+.809017)/1.809017,0]}function Qh(n){if(n.i!==Gf)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function vs(n,t,e){let i=2*t-1,r=Math.abs(i),s=Math.min(.99999,r),o=0,a=1,l=0;if(n.i===5&&(a=1-Math.min(.59,n.w/(2*n.h))*(1-Math.sqrt(Math.max(0,1-i*i)))),n.i===2){let u=n.w/(2*Math.sin(.725));return[(t-.5)*n.w,e+.061*Math.sin(Qe*t),Math.sqrt(u*u-(i*n.w*.5)**2)-u*Math.cos(.725)]}if(n.i===14)return[(t-.5)*n.w*lo(n,e),e,0];if(n.i===Vf)return tp(n,t,e);if(n.i===9){let u=n.arc*Math.PI/360,p=n.w/(2*Math.sin(u));l=Math.sqrt(p*p-(i*n.w*.5)**2)-p*Math.cos(u)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*s**1.25,a=.66+.34*Math.sqrt(1-(2*s-1)**2);else if(n.i===12)o=Math.max(0,s-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-s*s),a=1-o;else if(n.i===26){let u=s*.9396926;o=((u<=.3288924?Math.sqrt(.1225-u*u):u/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-u*u)-.119707)/.880293}else if(n.i===27)o=.5*s,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-s*s),a=.5+.5*(1-s)**1.25;else if(n.i===29){let u=s>=.1?.36*Math.sqrt(Math.max(0,1-((s-.55)/.45)**2)):-1;a=Math.max(s<.52?.55+.45*Math.sqrt(1-(s/.52)**2):0,u<0?0:.36+u),o=s>.55?.36-u:0}else n.i===Ci&&(l=r*n.w*.5*Math.tan(n.arc*Math.PI/360));let c=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,qe(o-c,a+c,e),l]}function lo(n,t){let e=$n(6*t,0,6),i=Math.min(5,Math.floor(e)),r=e-i,s=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return qe(s,o,r);let a=(u,p)=>u*p>0?2*u*p/(u+p):0,l=i===0?o-s:a(s-n.r[i-1],o-s),c=i===5?o-s:a(o-s,n.r[i+2]-o);return s+r*(l+r*(3*(o-s)-2*l-c+r*(l+c-2*(o-s))))}function ep(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,$n(n.w*.166,21,35))+2*n.tapeH+12)}function qi(n,t,e){let i=n.sides,r=t-n.twist/360*Qe*(e-.5),s=n.w/2*lo(n,e);if(i>=3){let o=Wh(r+Math.PI/i,Qe/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=qe(1,a,.72)),s*=a}if(n.ribs){let o=n.ribs*(r+(n.i===19?.3*Math.sin(Qe*e):0));s*=n.i===18?1-.2*Math.abs(za(o/Qe)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return(n.power<2||n.power===2)&&(s=qe(ep(n)/2+4,s,Kh(n,e)),n.power<2&&(s+=2*$n((2.3-e*n.h)/.6,0,1))),s}function np(n){let t=0,e=0,i=1/0;for(let r=0;r<=96;r++){let s=qi(n,Qe*r/96,0);for(let o=1;o<=90;o++){let a=qi(n,Qe*r/96,o/90);t=Math.max(t,Math.abs(a-s)*90/n.h),e=Math.max(e,2*a,2*s),i=Math.min(i,a,s),s=a}}return{slope:Math.round(Math.atan(t)*360/Qe),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function Vh(n,t,e,i){let r=n.picture===7&&n.photos?.length>1,s=gn(n)?e:za(.5+(iu(n,e,i)-.5)*(r?1:n.repeats)),o=$n(s,0,1)*(t.w-1),a=(1-$n(i,0,1))*(t.h-1),l=Math.floor(o),c=Math.floor(a),u=(l+c*t.w)*4,p=r||t.edited?1:n.contrast,d=t.rgba,m=R=>d[R]*.2126+d[R+1]*.7152+d[R+2]*.0722,f=l===t.w-1?0:4,b=c===t.h-1?0:4*t.w,y=qe(qe(m(u),m(u+f),o-l),qe(m(u+b),m(u+b+f),o-l),a-c),g=$n((y/255-.5)*p+.5,0,1);return qe(.52,g,Math.min(1,Math.min(s,1-s)*60,Math.min(i,1-i)*n.h/2.5))}function tu(n){let t=gn(n)?n.w:eu(n),i=Math.max(.06,n.pitch??.2);if(gn(n)){let a=4*Math.ceil(n.w/i/4),l=Math.ceil(n.h/i);return{cols:a,rows:l,triangles:4*(a*l+a+l)}}let r=n.sides||6,s=Math.ceil(Math.max(64,t/i)/r)*r,o=Math.ceil(n.h/i);return{cols:s,rows:o,triangles:4*s*(o+1)}}function ip(n,t,e=!1){if(!oo(n.i).includes(n.power)||![14,27].includes(n.holder)||Va(n))throw Error("Review the lighting fit.");let{cols:i,rows:r,triangles:s}=tu(n);if(s>24e6)throw Error("Large print. Increase image spacing or reduce the size. No detail was silently removed.");let o=e?new Float32Array(6*(i+1)*(r+1)):null,a=e?new Uint32Array(3*s):null,l=0,c=0,u=()=>e?{v:o.subarray(0,l*3),t:a}:p,p=new ArrayBuffer(e?84:84+50*s),d=new DataView(p);d.setUint32(80,s,!0);let m=84;function f(T){d.setFloat32(m,T,!0),m+=4}function b(T,D,S){let w=D[0]-T[0],P=D[1]-T[1],O=D[2]-T[2],x=S[0]-T[0],M=S[1]-T[1],U=S[2]-T[2],H=P*U-O*M,E=O*x-w*U,h=w*M-P*x,_=Math.hypot(H,E,h);if(!(_>1e-10))throw Error("Degenerate face. Change the outline.");if(e){for(let I of[T,D,S])I.id===void 0&&(I.id=l++,o.set(I,3*I.id)),a[c++]=I.id;return}f(H/_),f(E/_),f(h/_);for(let I of[T,D,S])f(I[0]),f(I[1]),f(I[2]);m+=2}if(gn(n)){let T=(S,w,P,O)=>{b(S,w,P),b(S,P,O)},D;for(let S=0;S<=r;S++){let w=[];for(let P=0;P<=i;P++){let O=P/i,[x,M,U]=vs(n,O,S/r),H=M*n.h,E=qe(n.high,n.low,Vh(n,t,$n(x/n.w+.5,0,1),M)),h=[x,H,U],_=[x,H,U+E];if(w.push([h,_]),P){let[I,A]=w[P-1];if(S===0&&T(I,h,_,A),S===r&&T(I,A,_,h),S){let[N,v]=D[P-1],[G,q]=D[P];T(v,q,_,A),T(N,I,h,G)}}if(S&&(!P||P===i)){let[I,A]=D[P];P?T(I,h,_,A):T(I,A,_,h)}}D=w}if(e?c!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return u()}function y(T){let D=[],S=[],w=T/r,P=w*n.h;for(let O=0;O<i;O++){let x=O/i,M=Qe*(x-.5),U=qi(n,M,w),H=Math.sin(M),E=-Math.cos(M),h=U-Jh(n,w,Vh(n,t,x,w))-(n.power<2?2*$n((2.3-P)/.6,0,1):0);if(!(h>1))throw Error("Increase the neck diameter.");D.push([H*U,E*U,P]),S.push([H*h,E*h,P])}return[D,S]}function g(T,D){for(let S=0;S<i;S++){let w=(S+1)%i;b(T[S],T[w],D[w]),b(T[S],D[w],D[S])}}let[R,C]=y(0);g(C,R);for(let T=1;T<=r;T++){let[D,S]=y(T);g(R,D),g(S,C),R=D,C=S}if(g(R,C),e?c!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return u()}typeof Oa<"u"&&(Oa.exports={photoWindow:Qh,bedside:Yh,isArt:tn,gallery:Xh,lightCircle:Ha,teaSizing:ao,artSize:ro,frameIssue:ka,withLight:$h,choiceIssue:Jf,minTray:xs,syncInsert:Yf,throat:qh,start:Xf,analyse:np,testSTL:ip,dimensions:tu,hardware:Ba,fitIssue:Va,allowed:oo,tilePoint:vs,radius:qi,wall:Jh});function eu(n){if(gn(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let r=(i/720-.5)*Qe,s=qi(n,r,.5),o=[s*Math.sin(r),-s*Math.cos(r)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function rp(n){let t=[],e=(i,r)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,r*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(r-.5)*n.h+.061*n.h*Math.sin(Qe*i)];let[s,o]=vs(n,i,r);return[s,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let r=0;r<128;r++){let s=r/128;t.push(e(i===0?s:i===1?1:i===2?1-s:0,i===0?0:i===1?s:i===2?1:1-s))}return t}globalThis.LumaGallerySurface={wrapWidth:eu,outline:rp,radius:qi,panel:gn,tilePoint:vs,isArt:tn,photoWindow:Qh,BOOK:Ci};var Gh=new WeakMap;function nu(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=Gh.get(n);if(e?.key===t)return e;let i=[0],r=720,s;for(let l=0;l<=r;l++){let c=(l/r-.5)*Qe,u=qi(n,c,.5),p=[u*Math.sin(c),-u*Math.cos(c)];s&&i.push(i.at(-1)+Math.hypot(p[0]-s[0],p[1]-s[1])),s=p}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return Gh.set(n,a),a}function iu(n,t,e){let i=za(t-n.twist/360*(e-.5))*720,r=Math.floor(i),s=nu(n).lengths;return qe(s[r],s[r+1],i-r)}function sp(n,t,e){let i=nu(n).lengths,r=0,s=720;for(;s-r>1;){let a=r+s>>1;i[a]>t?s=a:r=a}return((r+(t-i[r])/(i[s]-i[r]))/720-.5)*Qe+n.twist/360*Qe*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:iu,photoAngle:sp})});(()=>{let n=(E,h,_)=>Math.max(h,Math.min(E,_));function t(E,h,_,I,{zoom:A=1,x:N=0,y:v=0,rotation:G=0}={}){let q=G%180!==0,$=q?h:E,X=q?E:h,J=Math.max(_/$,I/X)*Math.max(.05,A);return{scale:J,cx:_*(.5+N),cy:I*(.5+v),width:E*J,height:h*J}}function e(E,h,_,I,A={},N=null){let v=N?.w||h.naturalWidth||h.width,G=N?.h||h.naturalHeight||h.height,q=t(v,G,_,I,A);return E.save(),E.translate(q.cx,q.cy),E.rotate((A.rotation||0)*Math.PI/180),E.scale(A.mirror?-q.scale:q.scale,q.scale),N?E.drawImage(h,N.x,N.y,v,G,-v/2,-G/2,v,G):E.drawImage(h,-v/2,-G/2),E.restore(),q}function i(E,h,_,I=0){let A=I%180!==0,N=E.naturalWidth||E.width,v=E.naturalHeight||E.height,G=A?v:N,q=A?N:v;return n(Math.min(h/G,_/q)/Math.max(h/G,_/q),.05,5)}function r(E,h,_){if(E.__lumaCropBound)return;E.__lumaCropBound=!0,E.style.touchAction="none",E.tabIndex=0;let I,A=()=>{let N=E.getBoundingClientRect(),v=Math.min(N.width/E.width,N.height/E.height);return{w:E.width*v,h:E.height*v}};E.onpointerdown=N=>{E.setPointerCapture(N.pointerId),I={x:N.clientX,y:N.clientY,...h()}},E.onpointermove=N=>{if(!I)return;let v=A();_({x:n(I.xOffset+(N.clientX-I.x)/v.w,-1,1),y:n(I.yOffset+(N.clientY-I.y)/v.h,-1,1)})},E.onpointerup=E.onpointercancel=E.onlostpointercapture=()=>I=null,E.onwheel=N=>{N.preventDefault(),_({zoom:n(h().zoom*Math.exp(-N.deltaY*.0015),.05,5)})},E.onkeydown=N=>{let v=h(),G={ArrowLeft:{x:v.xOffset-.02},ArrowRight:{x:v.xOffset+.02},ArrowUp:{y:v.yOffset-.02},ArrowDown:{y:v.yOffset+.02},"+":{zoom:v.zoom+.05},"-":{zoom:v.zoom-.05}}[N.key];G&&(N.preventDefault(),_(G))}}function s(E){if(!Number.isInteger(E)||E<1||E>4)throw Error("Choose up to four photos.");return E}function o(E){return[0,1,2].includes(E)?E:0}function a(E,h=0){return s(E),h=o(h),Array.from({length:E},(_,I)=>h===1?{x:0,y:I/E,w:1,h:1/E}:h===2&&E>2?{x:I===2&&E===3?0:I%2/2,y:Math.floor(I/2)/2,w:I===2&&E===3?1:.5,h:.5}:{x:I/E,y:0,w:1/E,h:1})}function l(E,h,_,I){_=n(_,0,1-Number.EPSILON),I=n(I,0,1-Number.EPSILON);let A=a(E,h);return Math.max(0,A.findIndex(N=>_>=N.x&&_<N.x+N.w&&I>=N.y&&I<N.y+N.h))}function c(E,h,_,I,A,N=0,v=!1,G=0,q=0){let $=a(h.length,N);return $.forEach((X,J)=>{let tt=_[J]||{},vt=X.x*I-G,pt=X.y*A-q,bt=X.w*I,Nt=X.h*A;E.save(),E.beginPath(),E.rect(vt,pt,bt,Nt),E.clip(),E.translate(vt,pt),e(E,h[J],bt,Nt,{zoom:tt.zoom,x:v?(tt.offset||0)/100:tt.dx,y:v?(tt.vertical||0)/100:tt.dy,rotation:tt.rotation,mirror:tt.mirror}),E.restore()}),$}function u(E,h,_,I="segment"){return E?"<p>"+(E>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+I+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:E},(A,N)=>'<button style="min-width:0;white-space:normal" class="'+(N===_?"active":"")+'" data-photo-index="'+N+'" aria-pressed="'+(N===_)+'">Photo '+(N+1)+"</button>").join("")+'</div><div class="'+I+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(E>1?'<h3>Photo layout</h3><div class="'+I+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((A,N)=>'<button style="min-width:0;white-space:normal" class="'+(N===o(h)?"active":"")+'" data-photo-layout="'+N+'" aria-pressed="'+(N===o(h))+'">'+A+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function p(E,h,_,I,A,N){let v=a(I,A)[N];E.save(),E.strokeStyle="#c78024",E.lineWidth=Math.max(2,h/180),E.strokeRect(v.x*h+1,v.y*_+1,v.w*h-2,v.h*_-2),E.restore()}let d="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function m(E,h=!1){if(E===void 0)return[];if(!Array.isArray(E)||E.length>4)throw Error("Invalid photo crops.");return E.map(_=>{let I={};for(let[A,N,v,G]of h?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1],["tone",-.5,.5,0],["gamma",.4,2.6,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let q=_[A]??G;if(!Number.isFinite(q)||q<N||q>v)throw Error("Invalid photo crops.");I[A]=q}return I.rotation=[0,90,180,270].includes(_.rotation)?_.rotation:0,I.mirror=_.mirror===!0,I.invert=_.invert===!0,I.auto=_.auto===!0,I})}let f=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),b=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function y(E={}){return{...b(),zoom:E.zoom??1,x:(E.offset??0)/100,y:(E.vertical??0)/100,rotation:E.rotation??0,mirror:E.mirror===!0,contrast:E.contrast??1,brightness:E.tone??0,gamma:E.gamma??1,invert:E.invert===!0,auto:E.auto===!0}}function g(E={}){return{...b(),zoom:E.zoom??1,x:E.dx??0,y:E.dy??0,rotation:E.rotation??0,mirror:E.mirror===!0,brightness:E.brightness??0,contrast:E.contrast??1,gamma:E.gamma??1,invert:E.invert===!0,auto:E.auto===!0}}function R(E){return{zoom:E.zoom,offset:E.x*100,vertical:E.y*100,contrast:E.contrast,tone:E.brightness??0,gamma:E.gamma??1,invert:E.invert===!0,rotation:E.rotation,mirror:E.mirror,auto:E.auto===!0}}function C(E){return{zoom:E.zoom,dx:E.x,dy:E.y,brightness:E.brightness,contrast:E.contrast,gamma:E.gamma,invert:E.invert,rotation:E.rotation,mirror:E.mirror,auto:E.auto===!0}}function T(){f.photos.splice(0),f.edits=[],f.layout=0,f.active=0,f.layoutAuto=!0}function D(E,h,_){return E.length<2?0:E.length===2?h>=_?0:1:2}function S(E,h){let _=f.photos;if(!_.length)return;f.layoutAuto&&(f.layout=D(_.map(A=>A.img),E,h));let I=a(_.length,f.layout);f.edits=Array.from({length:_.length},(A,N)=>{let v=f.edits[N]||b();return v.auto&&(v.zoom=i(_[N].img,E*I[N].w,h*I[N].h,v.rotation),v.x=v.y=0),v})}let w=E=>!E||!(E.tone||E.invert||(E.gamma??1)!==1);function P(E,h,_,I){let A=typeof I=="function"?null:I;if(A&&w(A))return;let N=E.getImageData(0,0,h,_),v=N.data;for(let G=0;G<_;G++)for(let q=0;q<h;q++){let $=A||I(q/h,G/_);if(w($))continue;let X=4*(G*h+q),J=1/($.gamma??1);for(let tt=0;tt<3;tt++){let vt=n(v[X+tt]/255+($.tone||0),0,1)**J;$.invert&&(vt=1-vt),v[X+tt]=Math.round(255*vt)}}E.putImageData(N,0,0)}let O=3;function x(E,h,_,I,A=0){if(!E.length)return[];let N=a(E.length,A);return E.map((v,G)=>{let q=h[G]||{},$=v.naturalWidth||v.width,X=v.naturalHeight||v.height;return 1/t($,X,_*N[G].w,I*N[G].h,{zoom:q.zoom,rotation:q.rotation}).scale})}function M(E,h,_,I,A=0){return x(E,h,_,I,A).map((N,v)=>N<O?v+1:0).filter(Boolean)}function U(E,h,_,I,A=0,N="note warn"){let v=M(E,h,_,I,A);return v.length?'<p class="'+N+'" data-low-resolution>'+(E.length>1?"Photo "+v.join(", ")+" has too few pixels for this size and may print soft.":"This photo has too few pixels for this size and may print soft.")+" Use a larger original, zoom out or make the design smaller.</p>":""}function H(E,h){let _=n(.5+(E-.5)*(h.contrast??1)+(h.tone??h.brightness??0),0,1)**(1/(h.gamma??1));return h.invert?1-_:_}globalThis.LumaPhoto={exposure:H,tones:P,density:x,softPhotos:M,softNote:U,sharpEnough:O,placement:t,draw:e,fit:i,bind:r,warning:d,readEdits:m,checkCount:s,readLayout:o,slots:a,slotAt:l,compose:c,layoutControls:u,outlineSelection:p,session:f,fromGallery:y,fromDIY:g,toGallery:R,toDIY:C,clearSession:T,adapt:S,autoLayout:D,wrapWidth:E=>globalThis.LumaGallerySurface.wrapWidth(E),outline:E=>globalThis.LumaGallerySurface.outline(E)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=h=>Math.round(h*100)/100,e=(h,_,I)=>{let A=N=>.5*(N*Math.hypot(N,I)+I*I*Math.asinh(N/I));return(A(_)-A(h))/I};function i(h){let{radius:_,core:I,height:A,tape:N,cut:v,bend:G,cy:q=0,mounts:$=1,clipStep:X=40,clear:J=5.25,turnCount:tt,sx:vt=1,sy:pt=1}=h,bt=I!=null,Nt=tt,Yt=bt?I:G+N/2+1,Ft=N+($?bt?5:J:3),V=bt?(A-N)/Nt:(_-Yt)/Nt,Kt=st=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:bt,error:st});if(!Number.isInteger(Nt)||Nt<1||Nt>30)return Kt("Choose a whole turn count from 1 to 30.");if(I!=null&&I<G||V<Ft)return Kt("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let zt=Math.max(256,256*Nt),Ut=st=>Array.from({length:zt+1},(wt,lt)=>{let dt=lt/zt,At=-Math.PI/2+n*Nt*(bt?dt:dt-1),Pt=bt?Yt:Yt+Nt*st*dt;return[vt*Pt*Math.cos(At),q+pt*Pt*Math.sin(At),bt?Nt*st*dt:0,At,bt?At:At-Math.atan2(st/n,Pt)]}),Tt=st=>st.slice(1).reduce((wt,lt,dt)=>wt+Math.hypot(...lt.slice(0,3).map((At,Pt)=>At-st[dt][Pt])),0),qt=Math.min(1e4,h.length),Ot=Tt(Ut(Ft)),z=Tt(Ut(V)),L=t(Math.floor((Math.min(qt,z)+1e-7)/v)*v);if(!Number.isFinite(L)||L<Ot-1e-4)return Kt("Selected turns need at least "+Math.ceil(Ot/v)*v+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let K=Ft,at=V;for(let st=0;st<38;st++){let wt=(K+at)/2;Tt(Ut(wt))<L?K=wt:at=wt}let ht=(K+at)/2,ot=Ut(ht),_t=[],mt=Math.min(13,L/6);if($){let st=Math.max(2,Math.ceil(L/X)),wt=1,lt=0;for(let dt=0;dt<st;dt++){let At=mt+dt*(L-2*mt)/(st-1);for(;wt<ot.length-1&&lt+Math.hypot(...ot[wt].slice(0,3).map((re,Z)=>re-ot[wt-1][Z]))<At;)lt+=Math.hypot(...ot[wt].slice(0,3).map((re,Z)=>re-ot[wt-1][Z])),wt++;let Pt=ot[wt-1],Rt=ot[wt],ne=Math.hypot(...Rt.slice(0,3).map((re,Z)=>re-Pt[Z])),Gt=(At-lt)/ne;_t.push([Pt[0]+Gt*(Rt[0]-Pt[0]),Pt[1]+Gt*(Rt[1]-Pt[1]),Pt[4]+Gt*(Rt[4]-Pt[4]),Pt[2]+Gt*(Rt[2]-Pt[2])])}}return{points:ot,clips:_t,tower:bt,total:L,capacity:Math.floor(z),turns:Nt,pitch:t(ht),inner:Yt,outer:bt?Yt:Yt+Nt*ht,cy:q,rise:bt?Nt*ht:0,error:"",sparse:ht>30,name:bt?"Continuous helix":vt!==1||pt!==1?"Oval":"Centre-out spiral"}}function r(h){if(h.turnCount)return i(h);let{radius:_,core:I,height:A,tape:N,thick:v,length:G=2e3,cut:q=25,bend:$=20,cy:X=0,clear:J=5.25,mounts:tt=1,clipStep:vt=40}=h,pt=I!=null,bt=$+N/2+1,Nt=N+(tt?J:3),Yt=Math.max(0,_||0),Ft=pt?I:bt,V=Math.max(0,A-N),Kt=N+(tt?5:3),zt=Math.max(0,Math.floor(pt?I<$||!V?0:V*Math.hypot(n*Ft,Kt)/Kt:Yt<=bt?0:e(bt,Yt,Nt/n))),Ut=Math.round(100*q),Tt=Ut>0?Math.floor(Math.min(1e4,G,zt)*100/Ut)*Ut/100:0,qt=Tt===0||Tt>zt?"Space for "+zt+" mm. "+(Tt?"A "+Tt+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!pt&&Yt<=bt&&(qt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),pt&&I<$&&(qt="Core radius "+t(I)+" mm is below the selected "+$+" mm minimum. Increase the diameter or change the light."),!qt&&pt&&Tt<n*Ft*.94&&(qt="Too short for one wrap. Choose at least "+Math.ceil(n*Ft)+" mm."),!qt&&!pt&&Tt<Math.PI*bt*1.18&&(qt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Ot=[],z=qt?0:Tt,L=0,K=0,at=0,ht=0;if(z&&pt)ht=Math.min(V,z*.29),K=Math.sqrt(z*z-ht*ht)/(n*Ft),L=ht/K,at=Ft;else if(z){let mt=Nt,st=32;for(let wt=0;wt<28;wt++){let lt=(mt+st)/2;e(bt,Yt,lt/n)>=z?mt=lt:st=lt}L=mt,mt=bt,st=Yt;for(let wt=0;wt<29;wt++){let lt=(mt+st)/2;e(bt,lt,L/n)<z?mt=lt:st=lt}at=(mt+st)/2,K=(at-bt)/L}if(z){let mt=Math.max(96,Math.ceil(K*130),Math.ceil(z/3.2));for(let st=0;st<=mt;st++){let wt=st/mt,lt=-Math.PI/2+n*K*(pt?wt:wt-1),dt=pt?Ft:bt+(at-bt)*wt;Ot.push([dt*Math.cos(lt),X+dt*Math.sin(lt),wt*ht,lt,pt?lt:lt-Math.atan2(L/n,dt)])}}let ot=[];if(tt&&Ot.length){let mt=Math.max(2,Math.ceil(z/vt)),st=Math.min(13,z/6);for(let wt=0;wt<mt;wt++){let lt=st+wt*(z-2*st)/(mt-1),dt=L/n;if(pt){let Gt=lt/z,re=-Math.PI/2+n*K*Gt;ot.push([I*Math.cos(re),I*Math.sin(re),re,Gt*ht]);continue}let At=bt,Pt=at;for(let Gt=0;Gt<30;Gt++){let re=(At+Pt)/2;e(bt,re,dt)<lt?At=re:Pt=re}let Rt=(At+Pt)/2,ne=-Math.PI/2+(Rt-at)/dt;ot.push([Rt*Math.cos(ne),X+Rt*Math.sin(ne),ne-Math.atan2(dt,Rt)])}}let _t=!qt&&(K<1.2||L>30||!pt&&at<Yt*.78||pt&&ht<V*.78);return{points:Ot,clips:ot,tower:pt,total:Tt,capacity:zt,turns:t(K),pitch:t(L),inner:Ft,outer:at,cy:X,rise:ht,error:qt,sparse:_t,name:pt?"Continuous helix":"Centre-out spiral"}}function s(h,_,I){let A=(N,v)=>[N[0]+Math.cos(N[4])*v,N[1]+Math.sin(N[4])*v];return[...h.map(N=>A(N,I)),...h.slice().reverse().map(N=>A(N,_))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,sideMargin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],sideMargin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],u=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],p=["No wire clips","Press-in clips","Locking covers"],d="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",m=h=>h?.joins?.length?h.runs.map((_,I)=>I+1+" \xB7 "+_.mm+" mm").join("   /   ")+". "+h.joins.length+" two-wire links \xB7 "+h.joins.map(_=>Math.ceil(f(_.path)-(h.join?2*h.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(h.join?2*h.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+p[h.wireHold]+".":"",f=h=>h.slice(1).reduce((_,I,A)=>_+Math.hypot(I[0]-h[A][0],I[1]-h[A][1]),0);function b(h,_){for(let I=1;I<h.length;I++){let A=h[I-1],N=h[I],v=Math.hypot(N[0]-A[0],N[1]-A[1]);if(_<=v&&v>1e-8){let G=Math.atan2(A[0]-N[0],N[1]-A[1]);return[A[0]+(N[0]-A[0])*_/v,A[1]+(N[1]-A[1])*_/v,0,G,G]}_-=v}return h.at(-1)}function y(h,_){let I=[h[0]];for(let A=1;A<h.length;A++){let N=h[A-1],v=h[A],G=Math.hypot(v[0]-N[0],v[1]-N[1]);if(_<G+1e-6){_>1e-4&&I.push(b([N,v],_));break}I.push(v),_-=G}return I}function g(h,_){if(_.error||_.tower)return _;_.runs??=[{points:_.points,mm:_.total}],_.joins??=[],_.plugW=h.plugW,_.plugL=h.plugL,_.join=h.join,_.wireHold=h.wireHold,_.mounts=h.mounts,_.clips=[];for(let I of _.runs){let A=I.mm,N=A<23?1:Math.max(2,Math.ceil(A/h.clipStep)),v=Math.min(13,A/4);if(h.mounts)for(let G=0;G<N;G++){let[q,$,,,X]=b(I.points,N===1?A/2:v+(A-2*v)*G/(N-1));_.clips.push([q,$,X])}}return _.entry=_.runs[0].points[0].slice(0,2),_.lead??=[_.entry,[0,_.entry[1]-h.tape/2-2]],_}function R(h,_,I){let{w:A,h:N,tape:v,bend:G,cut:q,spacing:$,margin:X,length:J,join:tt,plugW:vt,plugL:pt}=h,bt=I?([_t,mt])=>[-mt,_t]:_t=>_t,Nt=h.outline?.map(bt),Yt=(I?N:A)/2,Ft=(I?A:N)/2,V=Math.max(v/2+(h.mounts===2?4:h.mounts?2.45:.5),_&&tt?vt/2+2:0),Kt=V+(I?X:h.sideMargin),zt=V+(I?h.sideMargin:X),Ut=_?(tt?pt:0)+Math.max(8,h.wireD+5+(h.wireHold===2?1.5:0)):0,Tt=2*(Yt-Kt-1),qt=Math.max($,_?Math.max(16,2*V+3):2*G);if(Tt<qt)return;let Ot=new Map;function z(_t){if(Ot.has(_t))return Ot.get(_t);let mt=-Ft,st=Ft;if(Nt){let lt=[];for(let dt=0;dt<Nt.length;dt++){let At=Nt[dt],Pt=Nt[(dt+1)%Nt.length];(At[0]<=_t&&_t<Pt[0]||Pt[0]<=_t&&_t<At[0])&&lt.push(At[1]+(Pt[1]-At[1])*(_t-At[0])/(Pt[0]-At[0]))}lt.sort((dt,At)=>dt-At),mt=st=0;for(let dt=1;dt<lt.length;dt+=2)lt[dt]-lt[dt-1]>st-mt&&(mt=lt[dt-1],st=lt[dt])}let wt=[mt+zt+Ut+(I?0:5),st-zt-Ut];return Ot.set(_t,wt),wt}function L(_t,mt){let st=-1/0,wt=1/0;for(let lt=Math.floor(_t-Kt);lt<=Math.ceil(mt+Kt);lt++){let[dt,At]=z(lt);st=Math.max(st,dt),wt=Math.min(wt,At)}return[st,wt]}let K=(_t,mt,st=0)=>I?[mt,-_t,0,st-Math.PI/2,st-Math.PI/2]:[_t,mt,0,st,st],at=Math.min(1e4,J),ht=!_&&h.turnCount?h.turnCount+1:0,ot=Math.floor(Tt/qt)+1;if(!(ht>ot))for(let _t=ht||ot;_t>=(ht||2);_t--){let mt=Math.min(Tt/(_t-1),qt*1.17),st=mt/2,wt=Array.from({length:_t},(Mt,et)=>{let ut=(_t-1-2*et)*st,[ft,yt]=L(ut,ut);return{x:ut,lo:ft,hi:yt}}),lt=0,dt=[],At=[],Pt,Rt=!1;if(_){if(tt&&h.plugH>h.clearHeight-.5)return;for(let ft=0;ft<_t-1;ft++){let yt=wt[ft],St=wt[ft+1],Zt=L(St.x,yt.x);ft%2?yt.lo=St.lo=Zt[0]:yt.hi=St.hi=Zt[1]}let Mt=Math.floor((at+1e-5)/q);if(Mt<_t)continue;let et=wt.map(ft=>Math.floor((ft.hi-ft.lo+1e-5)/q));if(et.some(ft=>ft*q<Math.max(12,tt?16:10))||(lt=et.reduce((ft,yt)=>ft+yt,0)*q,lt>at*1.3&&_t>2))continue;let ut=Mt;for(let ft=0;ft<_t;ft++){let yt=wt[ft],St=Math.min(et[ft],Math.floor(ut/(_t-ft)));ut-=St;let Zt=t(St*q);if(Zt<12){Rt=!0;break}let jt=(yt.hi+yt.lo-Zt)/2,$t=[K(yt.x,jt),K(yt.x,jt+Zt)];if(ft%2){$t.reverse();for(let vn of $t)vn[4]+=Math.PI}if(dt.push({points:$t,mm:Zt}),!ft)continue;let Jt=dt[ft-1].points.at(-1),It=$t[0],Lt=ft%2?1:-1,on=(tt?pt:0)+5.5,ke=(vn,Vi)=>[vn[0]+(I?Vi*Lt:0),vn[1]+(I?0:Vi*Lt)],fn=ke(Jt,on),Dn=ke(It,on),gr=[(fn[0]+Dn[0])/2,(fn[1]+Dn[1])/2,Math.atan2(Dn[1]-fn[1],Dn[0]-fn[0])-Math.PI/2];At.push({path:[Jt.slice(0,2),fn,Dn,It.slice(0,2)],mid:gr,sockets:tt?[Jt,It].map(vn=>[...ke(vn,pt/2),I?-Math.PI/2:0]):[]})}if(Rt)continue}else{let Mt=[],et=0;for(let ft=0;ft<_t;ft++){let yt=wt[ft],St=wt[ft+1],Zt=ft%2?-1:1,jt=ft?Mt.at(-1):K(yt.x,yt.lo),$t=Zt===1?yt.hi:yt.lo;if(St){let[Jt,It]=L(St.x,yt.x);$t=Zt===1?It-st:Jt+st}if(Zt*($t-(I?jt[0]:jt[1]))<4){Rt=!0;break}if(ft||Mt.push(jt),Mt.push(K(yt.x,$t,ft%2?Math.PI:0)),St)for(let Jt=1;Jt<=96;Jt++){let It=Math.PI*Jt/96;Mt.push(K(yt.x-st+st*Math.cos(It),$t+Zt*st*Math.sin(It),Zt*It+(Zt===1?0:Math.PI)))}St&&(et=f(Mt))}if(Rt)continue;lt=f(Mt);let ut=t(Math.floor((Math.min(at,lt)+1e-7)/q)*q);if(ht?ut<et+4:ut<Math.max(20,lt*.56)||_t>2&&at<lt*.92)continue;dt=[{points:y(Mt,ut),mm:ut}]}let ne=t(dt.reduce((Mt,et)=>Mt+et.mm,0)),Gt=dt[0].points[0];Pt=[Gt.slice(0,2)];let re=Math.max(1,Math.ceil(Math.abs(Gt[0])/3));for(let Mt=0;Mt<=re;Mt++){let et=Gt[0]*(1-Mt/re),ut=-h.h/2;if(h.outline){let ft=1/0;for(let yt=0;yt<h.outline.length;yt++){let St=h.outline[yt],Zt=h.outline[(yt+1)%h.outline.length];St[0]!==Zt[0]&&(et-St[0])*(et-Zt[0])<=0&&(ft=Math.min(ft,St[1]+(Zt[1]-St[1])*(et-St[0])/(Zt[0]-St[0])))}Number.isFinite(ft)&&(ut=ft)}Pt.push([et,ut+4.4])}h.outline||(Pt=[Pt[0],Pt[1],Pt.at(-1)]);let Z=Math.max(...dt.flatMap(Mt=>Mt.points.map(et=>Math.max(Math.abs(et[0]),Math.abs(et[1])))));return{runs:dt,joins:At,lead:Pt,total:ne,points:dt[0].points,clips:[],capacity:t(lt),outer:Z,inner:0,cy:0,turns:_?0:_t-1,pitch:t(mt),horizontal:I,rows:_t,error:"",sparse:mt>45||Tt-(_t-1)*mt>mt||ne<lt*.83,name:_?"Cut & Join":"Serpentine"}}}function C(h){let _={...o,sideMargin:h.margin??4,...h},I=_.bend,A=_.cy||0;if(!Number.isInteger(_.turnCount)||_.turnCount<0||_.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(_.core!=null)return r(_);let N=Math.min(_.sideMargin,_.margin)-4+(_.mounts===2?2:0),v=_.sideMargin+1+_.tape/2+(_.mounts===2?2:0),G=v+_.margin-_.sideMargin,q=_.radius-N;function $(tt){let vt=tt?Math.max(1.05,Math.max(_.w,_.h)/Math.min(_.w,_.h)):1,pt=Math.min(vt,Math.max(1,(q-3)/(I+1))),bt=_.w>=_.h?pt:1,Nt=_.h>_.w?pt:1;if(tt&&pt<1.03)return;let Yt=tt?(I+1)*pt:I,Ft=Math.min(q,(_.w/2-v)/bt,(_.h/2-G-Math.abs(A))/Nt);if(_.outline&&(tt||_.sideMargin!==_.margin))for(let[Kt,zt]of _.outline){let Ut=Kt/bt,Tt=(zt-A)/Nt,qt=Math.hypot(Ut,Tt);Ft=Math.min(Ft,qt-Math.hypot(v*Ut,G*Tt)/Math.max(.001,qt))}let V=r({..._,bend:Yt,radius:Ft,clear:_.mounts===2?9:5.25,..._.turnCount?{sx:bt,sy:Nt}:{}});if(!V.error){if(tt&&!_.turnCount){let Kt=V.points.map(([Tt,qt])=>[bt*Tt,Nt*(qt-A)+A,0,0,0]),zt=f(Kt),Ut=f(V.points);if(V.total=t(Math.floor(Math.min(_.length,1e4,zt)/_.cut)*_.cut),!V.total||V.total<zt*.5)return;V.points=y(Kt.reverse(),V.total);for(let Tt=0;Tt<V.points.length;Tt++){let qt=V.points[Math.max(0,Tt-1)],Ot=V.points[Math.min(Tt+1,V.points.length-1)];V.points[Tt][4]=Math.atan2(qt[0]-Ot[0],Ot[1]-qt[1])}return V.capacity=Math.floor(V.capacity*zt/Ut),V.outer=Math.max(...V.points.map(Tt=>Math.hypot(Tt[0],Tt[1]-A))),V.name="Oval",V.turns=t(V.turns*V.total/zt),V}V.points.reverse();for(let Kt of V.points)Kt[4]+=Math.PI;if(_.turnCount)for(let Kt=0;Kt<V.points.length;Kt++){let zt=V.points[Math.max(0,Kt-1)],Ut=V.points[Math.min(V.points.length-1,Kt+1)];V.points[Kt][4]=Math.atan2(zt[0]-Ut[0],Ut[1]-zt[1])}return V}}let X=_.kind==="round"?1:_.kind==="oval"?2:3,J=_.routing?[_.routing]:[...new Set([X,3,1])];for(let tt of J){let vt=_.axis?[_.axis===2]:[_.w>_.h*1.25,_.w<=_.h*1.25];for(let pt of tt<3?[!1]:vt){let bt=tt<3?$(tt===2):R(_,tt===4,pt);if(bt)return bt.style=tt,g(_,bt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:_.turnCount&&_.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":_.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let T=new WeakMap;function D(h,_,I,A){let N=T.get(h);if(!N){N=[];for(let G of h.runs){let q=Math.ceil(G.mm/3);for(let $=0;$<q;$++)N.push([...b(G.points,($+.5)*G.mm/q).slice(0,2),G.mm/q])}T.set(h,N)}let v=0;for(let[G,q,$]of N){let X=A+(_-G)**2+(I-q)**2;v+=$/(X*Math.sqrt(X))}return v}function S(h){return h.error||h.puck?h.error||h.name:h.name+" \xB7 "+h.total+" mm"+(h.joins?.length?" \xB7 "+h.runs.length+" sections":" in one piece")+(h.rows?" \xB7 "+h.rows+(h.horizontal?" rows":" columns"):" \xB7 "+h.turns+" turns")+" \xB7 "+h.pitch+" mm pitch"+(h.clips.length?" \xB7 "+h.clips.length+" mounts":" \xB7 adhesive only")}function w(h,_){return(_?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+m(_)+" "+d+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(h.mounts?u[h.mounts]+". Test a sample first. "+(h.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+h.clipLift+" mm headroom and "+h.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function P(h,_,I=1){if(!h.runs?.length)return"";let A=(v,G,q)=>'<polyline points="'+v.map(([$,X])=>t($)+","+t(-X)).join(" ")+'" fill="none" stroke="'+G+'" stroke-width="'+q+'" stroke-linejoin="round"/>',N=A(h.lead,"#1ea7a4",2.7);for(let v of h.joins){N+=A(v.path,"#1ea7a4",2.8);for(let[G,q,$]of v.sockets)N+='<rect x="'+-h.plugW/2+'" y="'+-h.plugL/2+'" width="'+h.plugW+'" height="'+h.plugL+'" fill="#758ca8" transform="translate('+G+" "+-q+") rotate("+-$*180/Math.PI+')"/>';h.wireHold&&(N+='<circle cx="'+v.mid[0]+'" cy="'+-v.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let v of h.runs)N+=A(v.points,"#efaf50",_)+A(v.points,"#ffde95",_*.55);for(let[v,[G,q,$]]of h.clips.entries())for(let X of h.mounts===3?[v%2?-1:1]:[-1,1]){let J=[h.mounts===2?0:_/2-.45,_/2+1.6].map(tt=>[G+X*tt*Math.cos($),q+X*tt*Math.sin($)]);N+=A(J,"#7893aa",2.1)}return h.joins.length&&h.runs.forEach((v,G)=>{let q=v.points[0],$=v.points.at(-1),X=Math.min(8,Math.max(4,6/I));N+='<g transform="translate('+(q[0]+$[0])/2+" "+-(q[1]+$[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(G+1)+"</text></g>"}),N}let O="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",x={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function M(h){return h?[[x.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[x.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[x.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[x.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let U="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",H="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function E(h,_,I=.32,A=.38){let N=h/2+.38,v=.1+_+I;return[[N,0],[N,v],[N-.38-A,v+.38+A],[N-.38-A,v+.63+A],[N+.08,v+1.8]].map(([G,q])=>[G,N+1.35,q])}return{flux:D,options:o,limits:a,stripLimits:l,layouts:c,mountNames:u,wireNames:p,details:m,diagram:P,alt:d,flat:C,plan:r,stripPoly:s,label:S,note:O,hardware:x,supplies:M,guide:U,caution:H,tab:E,fitting:w}})();var js=["Rounded","Flat","Lotus","Pointed"],_n=Math.PI,_r=(n,t,e)=>Math.max(t,Math.min(e,n)),uh={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};function br(n){let t=_r(Math.round(n.fanBlades??12),10,15),e=_r(n.fanAngle??140,120,160)*_n/180,i=_r(n.fanR??160,100,230),r=n.lo,s=Math.max(n.hi,r+.25),o=s+.35,a=o-.12,l=Math.min(s,a-.4),c=e/t,u=Math.max(.3*i,46),p=c/2+.6/u,d=Array.from({length:t},(_,I)=>(I-(t-1)/2)*c),m=Math.floor((t-1)/2),f=[m];for(let _=1;f.length<t;_++)m+_<t&&f.push(m+_),m-_>=0&&f.push(m-_);let b=[];f.forEach((_,I)=>b[_]=I);let y=4.5,g=6.5,R=2.25,C=24,T=37,D=Math.min(e/2+.6/u,_n/2),S=i*Math.sin(D),w=u*Math.cos(D),P=2*S,O=i-w,x=t*o,M=_=>Math.max(y,_*Math.tan(p)),U=2*i*Math.tan(p),H=i+g,E=Math.max(64,x+36,.34*(i+30)),h=n.fanStand!==!1;return{n:t,A:e,R:i,lo:r,hi:s,T:o,lugT:a,tStick:l,sigma:c,alpha:p,r0:u,angle:d,order:f,layer:b,c:m,stickHW:y,lugR:g,hole:R,rc:C,ra:T,X:S,yb:w,W:P,H:O,S:x,hw:M,bladeW:U,bladeL:H,depth:E,stand:h,tip:_r(Math.round(n.fanTip??0),0,3),width:Math.max(P,h?2*(T+30):0),height:i+(h?16.5:g),thick:h?E:x+8}}function dh(n){let t=br(n),e=[];return t.bladeL>250&&e.push("A blade is longer than a 256 mm plate. Reduce the fan radius."),e}function lf(n,t){let e=Math.min(1,Math.abs(t));return n===1?0:n===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(e+.6)**2))):n===3?.8*e:1-Math.sqrt(1-e*e)}function $s(){let n=[],t=[];return{v:n,t,add:(e,i,r)=>(n.push(e,i,r),n.length/3-1),tri:(e,i,r)=>{t.push(e,i,r)},quad(e,i,r,s){t.push(e,i,r,e,r,s)},done(e={}){return hf({v:new Float32Array(n),t:new Uint32Array(t),...e})}}}function cf({v:n,t}){let e=0;for(let i=0;i<t.length;i+=3){let r=3*t[i],s=3*t[i+1],o=3*t[i+2];e+=n[r]*(n[s+1]*n[o+2]-n[s+2]*n[o+1])-n[r+1]*(n[s]*n[o+2]-n[s+2]*n[o])+n[r+2]*(n[s]*n[o+1]-n[s+1]*n[o])}return e/6}function hf(n){if(cf(n)<0)for(let t=0;t<n.t.length;t+=3){let e=n.t[t+1];n.t[t+1]=n.t[t+2],n.t[t+2]=e}return n}function uf(n,t){let e=new Float32Array(n.v.length);for(let i=0;i<e.length;i+=3){let r=t(n.v[i],n.v[i+1],n.v[i+2]);e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2]}return{...n,v:e}}function cs(n){let t=0,e=0;for(let l of n)t+=l.v.length,e+=l.t.length;let i=new Float32Array(t),r=new Uint32Array(e),s=n.every(l=>l.th)?new Float32Array(t/3):null,o=0,a=0;for(let l of n){i.set(l.v,o),s&&s.set(l.th,o/3);for(let c=0;c<l.t.length;c++)r[a+c]=l.t[c]+o/3;o+=l.v.length,a+=l.t.length}return s?{v:i,t:r,th:s}:{v:i,t:r}}function Zs(n,t,e,i=(r,s,o)=>[r,s,o]){let r=$s(),s=n.length,o=n.map(([l,c])=>r.add(...i(l,c,t))),a=n.map(([l,c])=>r.add(...i(l,c,e)));for(let l=1;l+1<s;l++)r.tri(o[0],o[l+1],o[l]),r.tri(a[0],a[l],a[l+1]);for(let l=0;l<s;l++){let c=(l+1)%s;r.quad(o[l],o[c],a[c],a[l])}return r.done()}function wi(n,t,e,i,r,s){let o=i-e>2*_n-1e-6,a=Math.max(2,Math.ceil((i-e)/(_n/36))),l=$s(),c=[];for(let p=0;p<=a-(o?1:0);p++){let d=e+(i-e)*p/a,m=Math.sin(d),f=Math.cos(d);c.push([l.add(n*m,n*f,r),l.add(t*m,t*f,r),l.add(t*m,t*f,s),l.add(n*m,n*f,s)])}let u=c.length;for(let p=0;p<(o?u:u-1);p++){let d=c[p],m=c[(p+1)%u];for(let f=0;f<4;f++){let b=(f+1)%4;l.quad(d[f],d[b],m[b],m[f])}}if(!o){let p=c[0],d=c[u-1];l.quad(p[3],p[2],p[1],p[0]),l.quad(d[0],d[1],d[2],d[3])}return l.done()}function ch(n){let t=$s(),e=n.map(({z:o,pts:a})=>a.map(([l,c])=>t.add(l,c,o))),i=e[0].length;for(let o=0;o+1<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i;t.quad(e[o][a],e[o][l],e[o+1][l],e[o+1][a])}let r=e[0],s=e[e.length-1];for(let o=1;o+1<i;o++)t.tri(r[0],r[o+1],r[o]),t.tri(s[0],s[o],s[o+1]);return t.done()}function hh(n,t=0,e=40){let s=t*.95,o=[];for(let a=0;a<e;a++){let l=2*_n*(a+.5)/e,c=Math.cos(l),u=Math.sin(l),p=s*c,d=-p+Math.sqrt(Math.max(0,p*p-(s*s-n*n)));Math.abs(u)>1e-9&&(d=Math.min(d,1.6/Math.abs(u))),t&&c*t<-1e-9&&(d=Math.min(d,(s*t-.5)/Math.abs(c))),o.push([s+d*c,d*u])}return o}function df(n,t,e,i,r=.5){let{R:s,alpha:o,r0:a,lo:l,hi:c,tStick:u,hw:p,W:d,H:m,yb:f}=t,b=3.4,y=s*Math.sin(o),g=Math.tan(o),R=t.angle[e],C=Math.sin(R),T=Math.cos(R),D=Math.max(6,2*Math.round(Math.min(360,2*y/r)/2)),S=Math.max(24,Math.round(Math.min(1800,(s-b)/r))),w=A=>(s-lf(t.tip,A)*y)/Math.sqrt(1+A*A*g*g),P=(A,N)=>{if(!i)return 1;let v=A*T+N*C,G=-A*C+N*T,q=_r((v+d/2)/d,0,1)*(i.w-1),$=_r(1-(G-f)/m,0,1)*(i.h-1),X=Math.min(i.w-2,q|0),J=Math.min(i.h-2,$|0),tt=q-X,vt=$-J,pt=J*i.w+X;return((1-vt)*((1-tt)*i.p[pt]+tt*i.p[pt+1])+vt*((1-tt)*i.p[pt+i.w]+tt*i.p[pt+i.w+1]))/255},O=$s(),x=[],M=[],U=(A,N)=>{let v=2*A/D-1,G=b+(w(v)-b)*N/S;return[v*p(G),G]};for(let A=0;A<=S;A++){let N=[];for(let v=0;v<=D;v++){let[G,q]=U(v,A),$=Math.hypot(G,q)<a?u:l+(c-l)*(1-P(G,q));N.push(O.add(G,q,$)),M.push($)}x.push(N)}for(let A=0;A<S;A++)for(let N=0;N<D;N++)O.quad(x[A][N],x[A][N+1],x[A+1][N+1],x[A+1][N]);let H=new Map,E=(A,N)=>{let v=A+"/"+N,G=H.get(v);if(G===void 0){let[q,$]=U(A,N);G=O.add(q,$,0),M.push(M[N*(D+1)+A]),H.set(v,G)}return G},h=[];for(let A=0;A<D;A++)h.push([A,0]);for(let A=0;A<S;A++)h.push([D,A]);for(let A=D;A>0;A--)h.push([A,S]);for(let A=S;A>0;A--)h.push([0,A]);for(let A=0;A<h.length;A++){let[N,v]=h[A],[G,q]=h[(A+1)%h.length];O.quad(E(N,v),E(G,q),x[q][G],x[v][N])}for(let A=1;A<S-1;A++)O.quad(E(0,A),E(0,A+1),E(D,A+1),E(D,A));for(let A=0;A<D;A++)O.tri(E(0,1),E(A+1,0),E(A,0));O.tri(E(0,1),E(D,1),E(D,0)),O.tri(E(0,S-1),E(D,S),E(D,S-1));for(let A=D-1;A>=0;A--)O.tri(E(0,S-1),E(A,S),E(A+1,S));let _=O.done({th:new Float32Array(M)}),I=wi(t.hole,t.lugR,0,2*_n,0,t.lugT);return I.th=new Float32Array(I.v.length/3).fill(u),cs([_,I])}var ff=(n,t,e)=>{let i=Math.sin(t),r=Math.cos(t);return uf(n,(s,o,a)=>[s*r+o*i,-s*i+o*r,a+e])};function pf(n){let t=n.S+.4,e=s=>hh(s),i=(s,o)=>hh(s,o),r=[ch([{z:-2.2,pts:e(4.6)},{z:0,pts:e(4.6)},{z:0,pts:e(2)},{z:t-5,pts:e(2)}])];for(let s of[1,-1])r.push(ch([{z:t-5.3,pts:i(2,s)},{z:t,pts:i(2,s)},{z:t,pts:i(1.6,s)},{z:t+2.3,pts:i(1.6,s)},{z:t+2.3,pts:i(2.1,s)},{z:t+5,pts:i(1.35,s)}]));return cs(r)}var mf=n=>wi(1.8,5.2,0,2*_n,n.S+.55,n.S+2.55);function gf(n){let{n:t,angle:e,layer:i,T:r,tStick:s,rc:o,c:a,sigma:l}=n,c=Math.max(n.alpha,Math.asin(n.stickHW/(o-3.5)))+.5/o,u=7/o,p=o-3.5,d=o+3.5,m=[wi(4.95,8.8,0,2*_n,-2.2,0),wi(8.2,d+.5,e[0]-c-u,e[t-1]+c+u,-2.2,0)];for(let f=0;f<t;f++){let b=(i[f]+1)*r-.3,y=i[f]*r+s;if(f>=a){let g=e[f]+c,R=f===t-1;m.push(wi(p,d,g,R?g+u:g+l,-.2,R?y+1.2:b)),R&&m.push(wi(p,d,g-.9/o,g+.02,y+.2,y+1.2))}if(f<=a){let g=e[f]-c,R=f===0;m.push(wi(p,d,R?g-u:g-l,g,-.2,R?y+1.2:b)),R&&m.push(wi(p,d,g-.02,g+.9/o,y+.2,y+1.2))}}return cs(m)}function ba(n,t,e){let i=n.angle[t],r=Math.sign(i)||1,s=r*n.hw(e),o=Math.sin(i),a=Math.cos(i);return[s*a+e*o,-s*o+e*a]}function yf(n){let i=[],r=Math.min(2.4,n.T-.5),s=n.S/2;for(let u of[0,n.n-1]){let p=ba(n,u,n.ra-5),d=ba(n,u,n.ra+5),[m,f]=p[0]<d[0]?[p,d]:[d,p],b=n.layer[u]*n.T-.4,y=n.layer[u]*n.T+n.tStick+.4,g=[[m[0],-12.5-.5],[f[0],-12.5-.5],[f[0],f[1]-.3],[m[0],m[1]-.3]],R=[[m[0],-12.5-.5],[f[0],-12.5-.5],[f[0],f[1]+8],[m[0],m[1]+8]];i.push(Zs(g,b-r,y+r),Zs(R,b-r,b),Zs(R,y,y+r))}let o=Math.max(...[0,n.n-1].map(u=>Math.abs(ba(n,u,n.ra+5)[0])))+14,a=n.depth/2,l=10,c=[];for(let[u,p,d]of[[o-l,a-l,0],[-o+l,a-l,_n/2],[-o+l,-a+l,_n],[o-l,-a+l,1.5*_n]])for(let m=0;m<=8;m++){let f=d+_n/2*m/8;c.push([u+l*Math.cos(f),p+l*Math.sin(f)])}return i.push(Zs(c,-12.5-4,-12.5,(u,p,d)=>[u,d,s+p])),cs(i)}function fh(n,t,e=4){let i=br(n),r=[];for(let a=0;a<i.n;a++)r.push({...ff(df(n,i,a,t,e),i.angle[a],i.layer[a]*i.T),idx:3});let s=[{...cs([pf(i),mf(i)]),idx:0},{...gf(i),idx:0}],o=[{name:"Fan blades",zone:"picture",idx:3,pieces:r},{name:"Pin, cap and clip",zone:"rear",idx:0,pieces:s}];return i.stand&&o.push({name:"Fan stand",zone:"foot",idx:0,pieces:[{...yf(i),idx:0}]}),o}function ph(n){let t=br(n);return`LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${t.n} separate blades, radius ${t.R} mm, opening ${Math.round(t.A*180/_n)}\xB0, ${js[t.tip].toLowerCase()} blade tips.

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
`}var ii={globeBase:55,lunaTop:0,lunaPhoto:1,photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:!0},ln=["Halo","Orbit","Luna","Globe","Fan"],An=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],bn=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],Cn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Ks=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],hs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function cn(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?hs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var Fe=Math.PI,mh=n=>n*Fe/180,Ma=(n,t)=>[n*Math.cos(mh(t)),n*Math.sin(mh(t))],ve=n=>+n.toFixed(2),Zn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function xf(n,t,e){let i=n.teaD/2+.4,r=n.teaD+7.8,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/r))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(s,n.teaCount||o)),l=a>1?Math.max(r,Math.min(100,t/a,(e-12-r)/(a-1))):0;return{r:i,pitch:r,max:s,count:a,clipped:n.teaCount>s,centres:Array.from({length:a},(c,u)=>(2*u+1-a)*l/2)}}function gh(n){return n.shape===3?{...n,frame:!1,fastener:1}:n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}var Wi=n=>n.shape===2||n.shape===3;function Te(n){if(n.shape===4){let A=br(n);return{...Te({...n,shape:0,kit:1,frame:!0,w:A.W,h:A.H}),fan:A,tea:null,route:{puck:!0,name:"No built-in light",points:[],total:0,error:""},total:0,cutError:"",lightWidth:A.W,lightHeight:A.H}}let t=Wi(n),e=n.shape===1,i=t||e,r=t?n.diam:e?n.d:n.w,s=n.shape===3,o=r/2-Math.max(n.hi,n.edge),a=Math.min(.83*o,Math.max(n.kit===1?36.7:n.kit===2?11+(n.teaD+7.8)/2:n.bend+2.6+n.gap+n.ledH,r*(n.globeBase??55)/200-n.edge)),l=s?Fe-Math.asin(a/o):0,c=s?12-o*Math.cos(l):n.tall,u=s?c+r/2:t?n.tall:e?r:n.h,p=s?a+n.edge:r/2,d=p+9,m=s?d:i?Math.max(58,p+(t?9:13)):Math.max(55,p+13),f=i?m:Math.max(56,u/2+13),b=m,y=-12.5,g=i?[53,115,180,245,307].map(A=>Ma(m-(t?5.8:6.45),A)):[[-m+16,f-6.5],[m-16,f-6.5],[-m+16,-f+6.5],[m-16,-f+6.5],[-m+6.5,0]],R=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(A=>[...Ma(m-5.8,A),A]):[[m-5.8,f-20,0],[m-5.8,-f+20,0],[-m+5.8,f-20,180],[-m+5.8,-f+20,180],[-m*.5,f-5.8,90],[m*.59,-f+5.8,270]];n.fastener||(g=[]);let C=t?n.tape:n.flatW,T=t?n.ledH:n.flatH,D=3.7+(n.kit||t?8:Math.max(8,T))+n.gap,S=D+1,w=S+n.edge+.23,P=w+3.45,O=26+y,x=O+u,M=p-n.edge,U=M-1.6,H=U-1-n.gap-n.ledH,E=()=>0,h=0,_=n.kit===2?xf(n,t?2*M:r,t?2*(M-5):r):null,I=_?{puck:!0,tea:!0,name:_.count+" \xD7 LED tea light"+(_.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:_.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&U-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:r,h:u,kind:e?"round":"rect",outline:e?Array.from({length:180},(A,N)=>Ma(p,2*N)):null,clearHeight:D-3.6,radius:Math.min(r,u)/2-5-C/2,core:t?H+.21:null,height:c-24,tape:C,thick:T,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{globe:s,orb:o,angle:l,towerH:c,tea:_,latches:R,tape:C,thick:T,lift:y,route:I,w:r,h:u,A:m,B:f,X:b,R:p,capA:d,tube:t,circle:e,round:i,posts:g,dz:D,D:S,C:w,F:P,zi:O,zt:x,ri:M,rd:U,rt:H,total:I.total,cutError:I.error,bulge:E,swell:h,lightWidth:s?2*Fe*o:t?2*Fe*(M+.7*h):r,lightHeight:s?l*o:u}}function Si(n,t=!1){if(n.shape===4){let g=br(n),R=Math.ceil(Math.max(g.bladeL,g.stand&&!t?2*(g.ra+30):0));return{large:R>256,near:R>244,span:R}}let e=Te(n),{tube:i,circle:r,A:s,B:o,w:a,h:l,zt:c}=e,u=!i&&n.vertical,p=i?Math.max(a,l):u?Math.max(a,l+(r&&n.brace?3:0)):Math.max(a,l),d=i?Math.max(2*s+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*s+(n.stand===7?r?16:24:0),2*o),m=n.stand>=8&&n.stand!==11?i?2*(s+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,f=Math.ceil(Math.max(p,t?0:Math.max(d,m))),b=f>256,y=f>244||n.colour&&l>144&&!r;return{large:b,near:y,span:f}}var us=["Classic","Balanced","Rich"];function ds(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var yh=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function xh(n){return us[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Js(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,r=n.yellow??1,s=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(u,p,d,m){let f=Math.max(u,p,d),b=n.ink,y=s*Math.log((f+l)/(u+l)),g=o*Math.log((f+l)/(p+l)),R=a*Math.log((f+l)/(d+l));y=Math.min(5,y*b*e),g=Math.min(7,g*b*i),R=Math.min(7,R*b*r);let C=7/Math.max(7,y+g+R),T=Math.min(5,Math.floor(y*C+m)),D=Math.max(T,Math.floor((y+g)*C+m)),S=Math.min(7,Math.floor((y+g+R)*C+m));return T+8*(D-T)+64*(S-D)}}var jn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Xi=n=>Math.round(n*100),Ti=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function vh(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(r=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(r))}function wa(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:r="",leadTime:s="",shopUrl:o=""}=n;if(i!==null&&!jn(i)||!Array.isArray(e)||!e.length||!e.every((f,b)=>f&&Number.isInteger(f.upToMm)&&f.upToMm>(b?e[b-1].upToMm:79)&&f.upToMm<=350&&jn(f.printAndAssembly)&&jn(f.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let f of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[f]=n[f]??null,a[f]!==null&&!jn(a[f]))return null;for(let f of["extraPhoto","photoDisc","extraFinish","joinLabour"])if(a[f]=n[f]===void 0?0:n[f],a[f]!==null&&!jn(a[f]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!jn(l)||!jn(c)||l+c>100)return null;Object.assign(a,{framePercent:l,standPercent:c});let{discountPercent:u=0,minimumPrice:p=0,roundTo90:d=!1,maxOrderMm:m=230}=n;if(!jn(m)||!m||!jn(u)||u>100||!jn(p)||typeof d!="boolean")return null;if(Object.assign(a,{discountPercent:u,minimumPrice:p,roundTo90:d,maxOrderMm:m}),typeof s=="string"&&(a.leadTime=s.trim().slice(0,100)),t==="quote"){if(r!==""&&!vh(r))return null;if(a.contactEmail=r,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let f=new URL(n.orderEndpoint);(f.protocol==="https:"||f.protocol==="http:"&&f.hostname==="localhost")&&!f.username&&!f.password&&(a.orderEndpoint=f.href)}catch{}}else try{let f=new URL(o);if(f.protocol!=="https:"||f.username||f.password)return null;a.shopUrl=f.href}catch{return null}return a}function Qs(n,t){let{w:e,h:i,stand:r,frame:s,shade:o,colour:a,power:l,holder:c,teaCount:u,total:p,problem:d}=t,m=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>m+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+m/10+" cm in any direction. This design is "+t.size.map(x=>+(x/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let f=n.tiers.find(x=>Math.max(e,i)<=x.upToMm);if(d||!f)return{reason:d||"This size needs an individual quote.",total:null,items:[]};let b=[];function y(x,M,U=""){b.push({label:x,value:M,note:U})}let g=Xi(f.printAndAssembly),R=Math.round(g*n.standPercent/100),C=o?0:Math.round(g*n.framePercent/100);y(o?"Shade & assembly":"Lithophane & assembly",g-R-C,"Up to "+f.upToMm+" mm"),s&&!o&&y("Printed frame",C,s),r&&y(r+" stand",R),a&&y("Full-colour lithophane",Xi(f.colourExtra));let T=(x,M,U)=>{U>0&&n[M]!==void 0&&n[M]!==0&&y(U+" \xD7 "+x,n[M]===null?null:U*Xi(n[M]))};T("Additional photo setup","extraPhoto",(t.photoCount??1)-1),T("Luna photo disc","photoDisc",t.disc?1:0),T("Additional finish colour","extraFinish",(t.finishes??1)-1),l===0&&T("LED join assembly","joinLabour",t.route?.joins?.length);let D=b.reduce((x,M)=>x+(M.value??0),0),S=(x,M,U=1,H="")=>y(x,M===null?null:U*Xi(M),H);if(l===0){let x=Math.max(1,Math.ceil(p/2e3));S(x+" \xD7 USB strip kit",n.stripAtCost,x,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let M=t.route?.joins?.length||0;M&&(S(M+" \xD7 two-wire link",n.wireLinkAtCost??null,M,"Cut & Join"),t.route.join&&S(2*M+" \xD7 connector end",n.connectorAtCost??null,M*2,"Check compatibility"))}else if(l===1)S("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)S("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)S(u+" \xD7 LED tea light"+(u===1?"":"s"),n.teaAtCost,u,n.teaAtCost===null?"":Ti(Xi(n.teaAtCost))+" each \xB7 flameless");else if(l===3)y("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let w=b.some(x=>x.value===null),P=Math.round(D*(n.discountPercent??0)/100);P&&y("Discount",-P,n.discountPercent+"% off printing and assembly");let O=()=>b.reduce((x,M)=>x+(M.value??0),0);if(!w){let x=Xi(n.minimumPrice??0)-O();x>0&&y("Minimum price adjustment",x);let M=n.roundTo90?(90-O()%100+100)%100:0;M&&y("Rounding",M)}return{printing:D,items:b,incomplete:w,total:O(),reason:""}}function _h(n,t,e,i=!1,r){let s=t.photoEdits?.length||0;if(e.fan)return Qs(n,{size:r,photoCount:s,w:e.w,h:e.h,power:3,colour:0,stand:e.fan.stand?"Fan":"",frame:"Pin, cap and clip",problem:""});let o=cn(t),a=new Set([...e.tea&&!t.frame?[]:o.slice(0,t.style===1?t.pin:t.style===2?t.tide:1),o[t.matchBase?0:t.standInk]]).size;return Qs(n,{photoCount:s,finishes:a,disc:t.shape===2&&!!t.lunaTop&&!e.tea,size:r,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?Cn:An)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function to(n,t,e){if(t.fan){let u=t.fan,p="Fan \xB7 "+Math.round(u.W)+" \xD7 "+Math.round(u.H)+" mm",d=u.stand?"Fan stand":"";return{title:p,stand:d,colours:[cn(n)[0]],finish:"Frameless",picture:"Monochrome",lines:["Picture \u2013 "+p+", Monochrome",u.n+" separate blades, radius "+u.R+" mm, opening "+Math.round(u.A*180/Math.PI)+"\xB0, "+["rounded","flat","lotus","pointed"][u.tip]+" blade tips.","No frame \u2013 pivot pin, snap-on cap and snap-on clip","Stand \u2013 "+(d||"No stand"),"Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"]}}let i=t.tube?"\xD8 "+t.w+" \xD7 "+ +t.h.toFixed(1):t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,r=ln[n.shape]+" \xB7 "+i+" mm",s=n.colour?"Full colour \xB7 "+us[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?Cn:An)[n.stand],a=t.tea?[...new Set([...n.frame?[cn(n)[0]]:[],cn(n)[n.matchBase?0:n.standInk]])]:cn(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[bn[n.style]];n.style>=3&&(l.push(Ks[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(hs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+r+", "+s,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+cn(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+cn(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),t.globe&&c.push("Frameless globe \xB7 seat \xD8 "+(2*t.R).toFixed(1)+" mm"),n.shape===2&&!t.tea&&c.push(n.lunaTop?"Top \u2013 white photo disc":"Top \u2013 solid cap"),{title:r,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:s,lines:c}}function Sa(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(r=>r.label+" \u2013 "+(r.value===null?"Price on request":Ti(r.value))+(r.note?" ("+r.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+Ti(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+Ti(Xi(Number(e)))+" excluding shipping",""]:[],"Please confirm which files you received (design JSON and any original photos)."].join(`
`)}function bh(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!vh(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Mr(n){let t=Object.fromEntries(Object.keys(ii).map(e=>[e,n[e]]));return n.photoEdits?.length&&(t.photoEdits=n.photoEdits.map(e=>Object.fromEntries(["zoom","dx","dy","brightness","contrast","gamma","invert","rotation","mirror","auto"].filter(i=>typeof e[i]=="boolean"||Number.isFinite(e[i])).map(i=>[i,e[i]])))),JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var $e=Uint8Array,Mn=Uint16Array,Ra=Int32Array,Ia=new $e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),La=new $e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mh=new $e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ch=function(n,t){for(var e=new Mn(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new Ra(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},Ph=Ch(Ia,2),vf=Ph.b,Ea=Ph.r;vf[28]=258,Ea[258]=28;var Rh=Ch(La,0),Xv=Rh.b,wh=Rh.r,Aa=new Mn(32768);for(ge=0;ge<32768;++ge)ri=(ge&43690)>>1|(ge&21845)<<1,ri=(ri&52428)>>2|(ri&13107)<<2,ri=(ri&61680)>>4|(ri&3855)<<4,Aa[ge]=((ri&65280)>>8|(ri&255)<<8)>>1;var ri,ge,ms=(function(n,t,e){for(var i=n.length,r=0,s=new Mn(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new Mn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Mn(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=t-n[r],p=o[n[r]-1]++<<u,d=p|(1<<u)-1;p<=d;++p)a[Aa[p]>>l]=c}else for(a=new Mn(i),r=0;r<i;++r)n[r]&&(a[r]=Aa[o[n[r]-1]++]>>15-n[r]);return a}),Yi=new $e(288);for(ge=0;ge<144;++ge)Yi[ge]=8;var ge;for(ge=144;ge<256;++ge)Yi[ge]=9;var ge;for(ge=256;ge<280;++ge)Yi[ge]=7;var ge;for(ge=280;ge<288;++ge)Yi[ge]=8;var ge,eo=new $e(32);for(ge=0;ge<32;++ge)eo[ge]=5;var ge,_f=ms(Yi,9,0);var bf=ms(eo,5,0);var Ih=function(n){return(n+7)/8|0},Lh=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new $e(n.subarray(t,e))};var Mf=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wr=function(n,t,e){var i=new Error(t||Mf[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,wr),!e)throw i;return i};var si=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},fs=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},Ta=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var r=e.length,s=e.slice();if(r<=1){var o=r&&e[0].s,a=new $e(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(S,w){return S.f-w.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],u=0,p=1,d=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};p!=r-1;)l=e[e[u].f<e[d].f?u++:d++],c=e[u!=p&&e[u].f<e[d].f?u++:d++],e[p++]={s:-1,f:l.f+c.f,l,r:c};for(var m=s[0].s,i=1;i<r;++i)s[i].s>m&&(m=s[i].s);var f=new Mn(m+1),b=Ca(e[p-1],f,0);if(b>t){var i=0,y=0,g=b-t,R=1<<g;for(s.sort(function(w,P){return f[P.s]-f[w.s]||w.f-P.f});i<r;++i){var C=s[i].s;if(f[C]>t)y+=R-(1<<b-f[C]),f[C]=t;else break}for(y>>=g;y>0;){var T=s[i].s;f[T]<t?y-=1<<t-f[T]++-1:++i}for(;i>=0&&y;--i){var D=s[i].s;f[D]==t&&(--f[D],++y)}b=t}return{t:new $e(f),l:b}},Ca=function(n,t,e){return n.s==-1?Math.max(Ca(n.l,t,e+1),Ca(n.r,t,e+1)):t[n.s]=e},Sh=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new Mn(++t),i=0,r=n[0],s=1,o=function(l){e[i++]=l},a=1;a<=t;++a)if(n[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:e.subarray(0,i),n:t}},ps=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},Dh=function(n,t,e){var i=e.length,r=Ih(t+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=e[s];return(r+4+i)*8},Th=function(n,t,e,i,r,s,o,a,l,c,u){si(t,u++,e),++r[256];for(var p=Ta(r,15),d=p.t,m=p.l,f=Ta(s,15),b=f.t,y=f.l,g=Sh(d),R=g.c,C=g.n,T=Sh(b),D=T.c,S=T.n,w=new Mn(19),P=0;P<R.length;++P)++w[R[P]&31];for(var P=0;P<D.length;++P)++w[D[P]&31];for(var O=Ta(w,7),x=O.t,M=O.l,U=19;U>4&&!x[Mh[U-1]];--U);var H=c+5<<3,E=ps(r,Yi)+ps(s,eo)+o,h=ps(r,d)+ps(s,b)+o+14+3*U+ps(w,x)+2*w[16]+3*w[17]+7*w[18];if(l>=0&&H<=E&&H<=h)return Dh(t,u,n.subarray(l,l+c));var _,I,A,N;if(si(t,u,1+(h<E)),u+=2,h<E){_=ms(d,m,0),I=d,A=ms(b,y,0),N=b;var v=ms(x,M,0);si(t,u,C-257),si(t,u+5,S-1),si(t,u+10,U-4),u+=14;for(var P=0;P<U;++P)si(t,u+3*P,x[Mh[P]]);u+=3*U;for(var G=[R,D],q=0;q<2;++q)for(var $=G[q],P=0;P<$.length;++P){var X=$[P]&31;si(t,u,v[X]),u+=x[X],X>15&&(si(t,u,$[P]>>5&127),u+=$[P]>>12)}}else _=_f,I=Yi,A=bf,N=eo;for(var P=0;P<a;++P){var J=i[P];if(J>255){var X=J>>18&31;fs(t,u,_[X+257]),u+=I[X+257],X>7&&(si(t,u,J>>23&31),u+=Ia[X]);var tt=J&31;fs(t,u,A[tt]),u+=N[tt],tt>3&&(fs(t,u,J>>5&8191),u+=La[tt])}else fs(t,u,_[J]),u+=I[J]}return fs(t,u,_[256]),u+I[256]},wf=new Ra([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Sf=new $e(0),Tf=function(n,t,e,i,r,s){var o=s.z==null?n.length:s.z,a=new $e(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7,p=s.w||0;if(t){u&&(l[0]=s.r>>3);for(var d=wf[t-1],m=d>>13,f=d&8191,b=(1<<e)-1,y=s.p||new Mn(32768),g=s.h||new Mn(b+1),R=Math.ceil(e/3),C=2*R,T=function(zt){return(n[zt]^n[zt+1]<<R^n[zt+2]<<C)&b},D=new Ra(25e3),S=new Mn(288),w=new Mn(32),P=0,O=0,x=s.i||0,M=0,U=p;x+2<o;++x){var H=T(x),E=x&32767,h=g[H];if(y[E]=h,g[H]=E,p<=x){var _=o-x;if((P>7e3||M>24576)&&(_>423||!c)){u=Th(n,l,0,D,S,w,O,M,U,x-U,u),M=P=O=0,U=x;for(var I=0;I<286;++I)S[I]=0;for(var I=0;I<30;++I)w[I]=0}var A=2,N=0,v=f,G=E-h&32767;if(_>2&&H==T(x-G))for(var q=Math.min(m,_)-1,$=Math.min(32767,x),X=Math.min(258,_);G<=$&&--v&&E!=h;){if(n[x+A]==n[x+A-G]){for(var J=0;J<X&&n[x+J]==n[x+J-G];++J);if(J>A){if(A=J,N=G,J>q)break;for(var tt=Math.min(G,J-2),vt=0,I=0;I<tt;++I){var pt=x-G+I&32767,bt=y[pt],Nt=pt-bt&32767;Nt>vt&&(vt=Nt,h=pt)}}}E=h,h=y[E],G+=E-h&32767}if(N){D[M++]=268435456|Ea[A]<<18|wh[N];var Yt=Ea[A]&31,Ft=wh[N]&31;O+=Ia[Yt]+La[Ft],++S[257+Yt],++w[Ft],p=x+A,++P}else D[M++]=n[x],++S[n[x]]}}for(x=Math.max(x,p);x<o;++x)D[M++]=n[x],++S[n[x]];u=Th(n,l,c,D,S,w,O,M,U,x-U,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=g,s.p=y,s.i=x)}else{for(var V=Math.max(o,p+c),x=p;x<V;x+=65535){var Kt=x+65535;Kt>=o&&(l[u/8|0]=c,Kt=o),u=Dh(l,u+1,n.subarray(x,Kt))}s.i=o}return Lh(a,0,i+Ih(u)+r)},Ef=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var e=t,i=9;--i;)e=(e&1&&-306674912)^e>>>1;n[t]=e}return n})(),Af=function(){var n=-1;return{p:function(t){for(var e=n,i=0;i<t.length;++i)e=Ef[e&255^t[i]]^e>>>8;n=e},d:function(){return~n}}};var Cf=function(n,t,e,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new $e(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Tf(n,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,r)},Da=function(n,t){var e={};for(var i in n)e[i]=n[i];for(var i in t)e[i]=t[i];return e};var Ge=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8},Ei=function(n,t,e){for(;e;++t)e-=n[t]=e%256,e/=256};function Pf(n,t){return Cf(n,t||{},0,0)}var Uh=function(n,t,e,i){for(var r in n){var s=n[r],o=t+r,a=i;Array.isArray(s)&&(a=Da(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[o]=[s,a]:(e[o+="/"]=[new $e(0),a],Uh(s,o,e,i))}},Eh=typeof TextEncoder<"u"&&new TextEncoder,Rf=typeof TextDecoder<"u"&&new TextDecoder,If=0;try{Rf.decode(Sf,{stream:!0}),If=1}catch{}function gs(n,t){if(t){for(var e=new $e(n.length),i=0;i<n.length;++i)e[i]=n.charCodeAt(i);return e}if(Eh)return Eh.encode(n);for(var r=n.length,s=new $e(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new $e(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Lh(s,0,o)}var Nh=function(n){var t=0;if(n)for(var e in n){var i=n[e].length;t+=i+4}return t>65535&&wr(9),t},Pa=function(n,t,e){return Math.max(n,t,e)>4294967295?e<0?20:28:0},Ah=function(n,t,e,i,r,s,o,a){var l=i.length,c=a&&a.length,u=e.extra,p=e.size;u&&u[1]&&wr(9),Ge(n,t,o>=0?33639248:67324752),t+=4,o>=0&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(s<0&&8),n[t++]=r&&8,n[t++]=e.compression,n[t++]=e.compression>>8;var d=new Date(e.mtime==null?Date.now():e.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&wr(10),Ge(n,t,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var f=Pa(p,s,o);if(f){var b=new $e(f-4);u=Da(u||{},{1:b}),Ei(b,0,p),Ei(b,8,s),o>=0&&(Ei(b,16,o),o=4294967295),p=s=4294967295}Ge(n,t,e.crc),Ge(n,t+4,s),Ge(n,t+8,p)}Ge(n,t+12,l),Ge(n,t+14,Nh(u)),t+=16,o>=0&&(Ge(n,t,c),Ge(n,t+6,e.attrs),Ge(n,t+10,o),t+=14),n.set(i,t),t+=l;for(var y in u){var g=u[y],R=g.length;Ge(n,t,+y),Ge(n,t+2,R),n.set(g,t+4),t+=4+R}return c&&(n.set(a,t),t+=c),t},Lf=function(n,t){return n>65535||t>4294967295?98:22},Df=function(n,t,e,i,r,s){(i>65535||s>4294967295)&&(Ge(n,t,101075792),n[t+4]=44,n[t+12]=n[t+14]=45,Ei(n,t+24,i),Ei(n,t+32,i),Ei(n,t+40,r),Ei(n,t+48,s),Ge(n,t+56,117853008),Ei(n,t+64,t+e),n[t+72]=1,i=65535,r=s=4294967295,t+=76),Ge(n,t,101010256),Ge(n,t+8,i),Ge(n,t+10,i),Ge(n,t+12,r),Ge(n,t+16,s)};function Fh(n,t){t||(t={});var e=Object.create(null),i=[];Uh(n,"",e,t);var r=0,s=0;for(var o in e){var a=e[o],l=a[0],c=a[1],u=c.level==0?0:8,p=gs(o),d=p.length,m=c.comment,f=m&&gs(m),b=f?f.length:0,y=Nh(c.extra);d>65535&&wr(11),b>65535&&wr(15);var g=u?Pf(l,c):l,R=g.length,C=Af();C.p(l),i.push(Da(c,{size:l.length,crc:C.d(),c:g,f:p,m:f,u:d!=o.length||f&&m.length!=b,o:r,compression:u}));var T=30+d+y+Pa(l.length,R,-1)+R;s+=T+46+d+y+Pa(l.length,R,r)+b,r+=T}for(var D=new $e(s+Lf(i.length,r)),S=r,w=s-r,P=0;P<i.length;++P){var p=i[P];D.set(p.c,Ah(D,p.o,p,p.f,p.u,p.c.length,-1)),r=Ah(D,r,p,p.f,p.u,p.c.length,p.o,p.m)}return Df(D,r,0,i.length,w,S),D}function kh(n){return n.map(({src:t,file:e,role:i},r)=>{let s=typeof t=="string"&&/^data:image\/(png|jpeg|webp);base64,/i.exec(t),o=s?"image/"+s[1].toLowerCase():"",a=s?t.slice(s[0].length):"",l=Math.floor(a.length*3/4)-(a.endsWith("==")?2:a.endsWith("=")?1:0),c="Photo_"+(r+1)+"_"+i.replaceAll(" ","").replace("+","-")+"."+(o==="image/jpeg"?"jpg":o.slice(6));return{role:i,name:c,size:l,label:e?.name||c,blob(){if(!s)throw Error("Missing original");if(e instanceof Blob&&e.size===l&&e.type===o)return e;let u=atob(a),p=new Uint8Array(u.length);for(let d=0;d<u.length;d++)p[d]=u.charCodeAt(d);return new Blob([p],{type:o})}}})}async function Oh(n,t,e){let i={},r=t.map(s=>s.name);for(let s of e)i[s.name]=new Uint8Array(await s.blob().arrayBuffer());return i["Luma_Design.json"]=gs(JSON.stringify({...JSON.parse(n),originalSlots:r},null,2)),i["Photos.txt"]=gs(t.map(s=>s.name+" \u2014 "+(e.includes(s)?"included":"not included")).join(`
`)),new Blob([Fh(i,{level:0})],{type:"application/zip"})}var zh={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:.3,connectorAtCost:.5,extraPhoto:1.5,photoDisc:4,extraFinish:1,joinLabour:.5,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var xt=n=>document.getElementById(n),no=new URL(document.baseURI).protocol==="file:",Nf="2026-12-28",Ff=25*1024*1024,kf=no?"https://mehregan59.github.io/Luma_Studio/":"../";async function Of(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",r=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!r.ok)throw Error("Settings unavailable");let s=wa(await r.json());return s&&e.startsWith("/development/studio/")&&s.orderEndpoint&&(s.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),s}catch{return null}finally{clearTimeout(t)}}var zf=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>','<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'];function Bf(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${zf[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function Ua(n,t){let e=xt("quote"),i=no?wa(zh):null,r=!1,s=({p:w,d:P,problem:O,spec:x,size:M})=>x?Qs(i,x):_h(i,w,P,O,M);function o({p:w,d:P,housing:O,design:x=to(w,P,O),print:M},U){xt("backPrint").hidden=!M&&!xt("printFiles");let H=Sa(x,U,xt("offer").value),E=globalThis.I18n?globalThis.I18n.mail(H):H;xt("quoteText").textContent=E,xt("lampIcon").hidden=!w,w&&(xt("lampIcon").innerHTML=Bf(w.shape)),xt("lampIcon").style.color=x.colours[0],xt("orderTitle").textContent=x.title,xt("orderPicture").textContent=x.picture+(x.stand?" \xB7 "+x.stand+" stand":""),xt("orderFinish").textContent=x.finish,xt("inkChips").replaceChildren(...x.colours.map(q=>{let $=document.createElement("i");return $.style.backgroundColor=q,$.title=q,$})),xt("breakdown").hidden=!!U.reason,xt("byRequest").hidden=!U.reason,xt("quoteWhy").textContent=U.reason,xt("byRequest").querySelector("h3").textContent=U.blocked||"Individual quote";for(let q of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))q.hidden=!!U.blocked;if(!U.reason){let q=U.items.map(({label:$,value:X,note:J})=>{let tt=document.createElement("div"),vt=document.createElement("div"),pt=document.createElement("b");if(tt.className="costRow",vt.textContent=$,J){let bt=document.createElement("small");bt.textContent=J,vt.append(bt)}return pt.textContent=X===null?"On request":Ti(X),tt.append(vt,pt),tt});xt("breakdown").replaceChildren(...q,xt("grandTotal").parentElement),xt("estimateTitle").textContent=U.incomplete?"Known subtotal":"Rough estimate",xt("grandTotal").textContent=Ti(U.total)}xt("quoteTime").hidden=!i.leadTime,xt("quoteTime").textContent=i.leadTime;let h=xt("makeContact"),_=i.mode==="shop",I=!no&&!_&&!!i.orderEndpoint&&!U.blocked;xt("orderForm").hidden=!I||a,xt("orderDone").hidden=!I||!a,e.querySelector(".attachments").hidden=I||!!U.blocked,h.classList.toggle("quiet",I),e.open||R(I,_||U.blocked);let A=_?i.shopUrl:bh(i,x,E);h.hidden=!A;let N=!_&&!U.blocked&&(I||!!A),v=!N||u(),G=xt("consentBox");if(G.hidden=!N,N){let q=I?xt("orderSend"):h;G.nextElementSibling!==q&&q.before(G)}xt("consentHint").hidden=v,xt("orderSend").disabled=l||!v||b,h.setAttribute("aria-disabled",String(!v)),A&&v?h.href=A:h.removeAttribute("href"),_?h.target="_blank":h.removeAttribute("target"),xt("attachmentTitle").textContent=_||!A?"Two files for your custom lamp":"Attach the settings and original photos",h.textContent=_?"Visit external shop \u2197":I?"Or use an email draft \u2197":"Request a quote by email \u2197",xt("howTo").textContent=_?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":I?"The email draft opens in your mail program. Add your files yourself.":A?"Opens an email draft to "+i.contactEmail+". Add your files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,c=null,u=()=>xt("agreePrivacy").checked&&xt("agreeTerms").checked;for(let w of e.querySelectorAll("[data-legal]"))w.href=kf+w.dataset.legal;function p(){xt("orderProjectMark").textContent=c?"\u2713":"+",xt("orderProjectNote").hidden=!!c,xt("orderProjectName").hidden=!c,xt("orderProjectName").textContent=c?c.name+" \xB7 "+(c.size/1048576).toFixed(1)+" MB":"",xt("orderProjectAdd").hidden=!!c,xt("orderProjectRemove").hidden=!c}xt("orderProject").addEventListener("change",w=>{let P=w.target.files[0];if(w.target.value="",!P)return;let O=xt("orderStatus");if(!/\.3mf$/i.test(P.name)){O.textContent="Please choose a .3mf project file.";return}if(P.size>Ff){O.textContent="This file is larger than 25 MB. Please send it by email instead.";return}O.textContent="",c=P,p(),xt("orderProjectRemove").focus()}),xt("orderProjectRemove").addEventListener("click",()=>{c=null,p(),xt("orderProject").focus()});let d=8*1024*1024,m=[],f=[],b=!1,y=!1;function g(){f=m.filter((w,P)=>xt("photoList").children[P].querySelector("input").checked),b=f.length>1||f.some(w=>w.size>d),xt("photoZip").disabled=!f.length,xt("photoInstructions").textContent=!y||b?"Download the ZIP and attach it to the email draft. The online form accepts one photo up to 8 MB.":f.length?"The selected original will be sent with your request, including any embedded metadata.":"No photos selected. Choose one to send online or several for an email ZIP.",xt("orderPhotoRow").textContent=b?"Use the email draft below for the selected files. Add any 3MF separately.":f.length?"\u2713 "+f[0].name:"",xt("orderPhotoRow").hidden=!f.length,xt("orderSend").disabled=b||l||!u()}function R(w,P){y=w,m=P?[]:kh(globalThis.LumaDraft?.originals?.()||[]),xt("originals").hidden=!m.length,w?xt("orderPhotoRow").before(xt("originals")):xt("orderForm").before(xt("originals")),xt("photoList").replaceChildren(...m.map((O,x)=>{let M=document.createElement("label"),U=document.createElement("input");U.type="checkbox",U.id=x?"orderPhoto"+(x+1):"orderPhoto",U.onchange=g,U.disabled=!O.size;let H=document.createElement("span");return H.textContent=O.role,M.append(U,H," "+(x+1)+" \xB7 "+O.label+" \xB7 "+(O.size?(O.size/1048576).toFixed(2)+" MB":"Unavailable")),M})),g()}xt("photoZip").onclick=async()=>{let w=n(),P=xt("photoZip");P.disabled=!0;try{let O=await Oh(w.spec?w.json():Mr(w.p),m,f);t("Luma_Originals.zip",O),xt("photoInstructions").textContent="Attach Luma_Originals.zip to your email. Only selected photos are included."}catch{xt("photoInstructions").textContent="Could not pack originals. Attach your files manually."}finally{P.disabled=!f.length}};async function C(w){if(w.preventDefault(),l||b||!i?.orderEndpoint||!u())return;let P=xt("orderStatus"),O=xt("orderName").value.trim(),x=xt("orderEmail").value.trim();if(!O){P.textContent="Please enter your name.",xt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(x)){P.textContent="Please enter a valid email address.",xt("orderEmail").focus();return}let M=n(),U=s(M),H=M.design||to(M.p,M.d,M.housing),E=new FormData;if(E.set("name",O),E.set("email",x),E.set("message",xt("orderMessage").value.trim()),E.set("offer",xt("offer").value.trim()),E.set("language",globalThis.I18n?.lang||"en"),E.set("designTitle",H.title),E.set("summary",Sa(H,U,xt("offer").value)),U.blocked)return;E.set("estimateTotal",U.reason||U.incomplete?"":(U.total/100).toFixed(2)),E.set("design",M.spec?M.json():Mr(M.p)),E.set("sourceUrl",location.origin+location.pathname),E.set("trap",xt("orderTrap").value),E.set("privacy","yes"),E.set("terms","yes"),E.set("policyVersion",Nf),f.length&&E.set("photo",f[0].blob(),f[0].name),c&&E.set("project",c,c.name);let h=new AbortController,_=setTimeout(()=>h.abort(),c?18e4:45e3),I=xt("orderSend");l=!0,I.disabled=!0,I.setAttribute("aria-busy","true"),P.textContent="";try{let A=await fetch(i.orderEndpoint,{method:"POST",body:E,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:h.signal}),N=await A.json().catch(()=>null);if(!A.ok||!N?.ok||typeof N.reference!="string")throw Error("failed");a=!0,xt("orderRef").textContent=N.reference,xt("orderForm").hidden=!0,xt("orderDone").hidden=!1,xt("orderDone").focus()}catch{P.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(_),l=!1,I.disabled=b||!u(),I.removeAttribute("aria-busy")}}xt("orderForm").addEventListener("submit",C);for(let w of["agreePrivacy","agreeTerms"])xt(w).addEventListener("change",()=>T());function T(){if(xt("maker")&&(xt("maker").hidden=!i||r),xt("miniMaker")&&(xt("miniMaker").hidden=!i||!r),xt("priceButton")&&(xt("priceButton").hidden=!i),xt("printChoice")&&(xt("printChoice").hidden=!i),!i)return;let w=n(),P=s(w),O=P.blocked?P.blocked:P.reason?"Quote":(P.incomplete?"From ":"")+Ti(P.total);for(let x of document.querySelectorAll("[data-price]"))x.textContent!==O&&(x.textContent=O);xt("priceButton")?.removeAttribute("aria-label");for(let x of document.querySelectorAll("[data-action-text]"))x.textContent=P.blocked?"See size limit":P.reason?"Individual quote":"View estimate";for(let x of document.querySelectorAll("[data-estimate],#freeFiles"))x.disabled=w.busy;e.open&&o(w,P)}function D(){if(!i||n().busy||l)return;c=null,a=!1;for(let P of["agreePrivacy","agreeTerms"])xt(P).checked=!1;xt("orderStatus").textContent="",p();let w=n();o(w,s(w)),xt("fileStatus").textContent="",xt("requestDetails").open=!1,xt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function S(){e.open&&e.close(),n().print?n().print():xt("printFiles").click()}return xt("foldMaker")&&(xt("foldMaker").onclick=()=>{r=!0,T(),xt("miniMaker").focus()}),xt("freeFiles")&&(xt("freeFiles").onclick=S),xt("backPrint").onclick=S,xt("offer").oninput=T,xt("backEdit").onclick=xt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",w=>{w.target.closest("[data-estimate]")&&D()}),xt("exportSettings").onclick=()=>{let{p:w,d:P,housing:O,spec:x,json:M}=n(),U=x?"Luma_Design.json":"Luma_"+to(w,P,O).title.split(" ")[0]+"_"+P.w+"x"+P.h+"_Settings.json";t(U,new Blob([x?M():Mr(w)],{type:"application/json"})),xt("fileStatus").textContent="Downloaded "+U+". The photo is separate."},xt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(xt("quoteText").textContent),xt("quoteStatus").textContent="Request copied."}catch{xt("requestDetails").open=!0;let w=xt("quoteText"),P=window.getSelection();w.focus(),P.selectAllChildren(w),xt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},xt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([xt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},no||Of().then(w=>{i=w,!i&&w===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),T()}),T}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=T=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[T]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},r={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},s=T=>Number.isInteger(T.i)&&T.i>=0&&T.i<=32,o=T=>T.i===5||T.i>=8&&T.i<=14&&T.i!==9||T.i>=26&&T.i<=31;function a(T,D){for(let[S,[w,P,O]]of Object.entries(r)){let x=Object.hasOwn(T,S)?T[S]:i[S];if(!Number.isFinite(x)||x<w||x>P||S==="look"&&!Number.isInteger(x)||S==="nozzle"&&![.2,.4].includes(x))throw Error("Invalid colour settings.");D[S]=x}for(let S of["strongDots","cluster"]){if(Object.hasOwn(T,S)&&typeof T[S]!="boolean")throw Error("Invalid colour settings.");D[S]=T[S]??!1}D.colour=s(D)&&T.colour===!0}function l(T,{heading:D,segments:S,range:w,checkbox:P,note:O,proof:x,spacing:M}){return D("Bambu CMYK lithophane")+O("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+O("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+S("look",[["Classic",0],["Balanced",1],["Rich",2]])+O(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][T.look])+w("ink","Colour dose")+"<details><summary>Filament balance</summary>"+w("cyan","Cyan")+w("magenta","Magenta")+w("yellow","Yellow")+O("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+P("strongDots","Use wider colour patches")+"</details>"+w("blend","Colour dither")+S("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(M||w("pitch","Image spacing"))+(x||"")+O("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let c=(T,D)=>T.map(S=>Math.round(Math.max(0,Math.min(1,(S/255-.5)*D+.5))*255));function u(T,D){let S=T.findIndex(([P])=>P===D);if(S<0)return"";let w=(P,O,x)=>T[P]?'<button class="'+x+'" data-tab="'+T[P][0]+'">'+O+": "+T[P][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+w(S-1,"Previous","stepBack")+"<small>Step "+(S+1)+" of "+T.length+"</small>"+w(S+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],d="bambu";try{let T=localStorage.getItem("lumaSlicer");p.some(([D])=>D===T)&&(d=T)}catch{}let m={project:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};m.parts=m.project;let f=`<details class="referencePrint"><summary>Print a calibration strip</summary>
 <p>60 \xD7 30 mm \xB7 Print flat with the smooth side down, 100% infill and 0.10 mm layers. Use your lamp\u2019s light and diffuser.</p>
 <div class="stepsChart" aria-hidden="true"></div>
 <p>White steps from left to right in mm</p>
 <div class="stepsValues"><span>1.0</span><span>1.4</span><span>1.8</span><span>2.2</span><span>2.6</span><span>3.0</span></div>
 <p>Find the brightest step with detail and the darkest step that still transmits light. Use these as your minimum and maximum thickness.</p>
 <button type="button" data-calibrate="mono">White steps \xB7 STL \u2193</button>
 <p>The colour test adds cyan, magenta, yellow, brown, green and blue above the steps. Use white, cyan, magenta and yellow in slots 1\u20134. Compare under the same light after changing your colour settings.</p>
 <button type="button" data-calibrate="colour">Colour + white \xB7 3MF \u2193</button>
 <p role="status"></p></details>`;function b(T){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([D,S])=>'<button data-slicer="'+D+'" aria-pressed="'+(D===d)+'">'+S+"</button>").join("")+'</div><ol class="slicerSteps">'+m[T][d].map(D=>"<li>"+D+"</li>").join("")+"</ol>"+(d==="orca"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+f+"</section>"}let y=T=>'<ul class="readyList" aria-label="Before you download">'+T.map(([D,S])=>'<li class="'+(D?"ok":"todo")+'"><span aria-hidden="true">'+(D?"\u2713":"!")+"</span>"+S+"</li>").join("")+"</ul>",g=(T,D)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+T.map(([S,w])=>"<li><b>"+S+"</b><span>"+(w||"")+"</span></li>").join("")+'</ul><p class="sub">'+D+"</p></section>",R=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>',C=(T,D,S)=>`LUMA    /    COMPLETE DOWNLOAD

Design \u2013 `+T+`

This ZIP holds everything needed to see and print exactly this design.

`+(D?`Print files: the files for your slicer.
`:`Print files: this design has no printable file yet.
`)+`Design: the Luma design file with every setting and your photos.
`+(S?`Photos: your original photos.
`:`Photos: no own photo was added, so the design uses a sample picture.
`)+`
To see exactly the same result, open Luma Studio, choose Open and select the design file from the Design folder.

Luma Studio \xA9 Mehregan Ebrahimi. All rights reserved. Personal, non-commercial use only. Copying, redistribution and commercial use are not permitted.
`;globalThis.LumaSettings={fileList:g,everything:R,everythingNotes:C,exportCentre:b,checklist:y,get slicer(){return d},setSlicer(T){if(p.some(([D])=>D===T)){d=T;try{localStorage.setItem("lumaSlicer",T)}catch{}}},stepNav:u,adjustedRgb:c,sections:n,icon:e,colourDefaults:i,colourBounds:r,supportsColour:s,flatColour:o,readColour:a,colourControls:l}})();var io=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function Na(n,t,e=!1){return(e?["Fan","Front",null,null,null,null,"Parts","Relief",null,null]:n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((r,s)=>r?[[s,r]]:[])}function Fa(n,t,e,i=!1){return Na(t,e,i).some(([r])=>r===n)?n:0}var H_=af(ru(),1);function _s(n,t,{span:e=4,seamWidth:i=0}={}){let r=Array.from(n.v,d=>Math.round(d*1e4)/1e4),s=[];for(let d=0;d<n.t.length;d+=3){let m=n.t[d],f=n.t[d+1],b=n.t[d+2];s.push(m,f,b)}for(let d=0;d<12;d++){let m=new Map,f=(g,R)=>g<R?g+":"+R:R+":"+g,b=(g,R)=>{let C=f(g,R);if(m.has(C))return;let T=r[3*g]-r[3*R],D=r[3*g+1]-r[3*R+1];if(Math.hypot(T,D)>e){let S=r.length/3;r.push((r[3*g]+r[3*R])/2,(r[3*g+1]+r[3*R+1])/2,(r[3*g+2]+r[3*R+2])/2),m.set(C,S)}};for(let g=0;g<s.length;g+=3)b(s[g],s[g+1]),b(s[g+1],s[g+2]),b(s[g+2],s[g]);if(!m.size)break;if(r.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let y=[];for(let g=0;g<s.length;g+=3){let R=s[g],C=s[g+1],T=s[g+2],D=m.get(f(R,C)),S=m.get(f(C,T)),w=m.get(f(T,R)),P=D!==void 0,O=S!==void 0,x=w!==void 0;P&&O&&x?y.push(R,D,w,D,C,S,w,S,T,D,S,w):P&&O?y.push(R,D,T,D,S,T,D,C,S):O&&x?y.push(C,S,R,S,w,R,S,T,w):x&&P?y.push(T,w,C,w,D,C,w,R,D):P?y.push(R,D,T,D,C,T):O?y.push(C,S,R,S,T,R):x?y.push(T,w,C,w,R,C):y.push(R,C,T)}s=y}let o=[],a=new Uint32Array(r.length/3),l=new Map;for(let d=0;d<r.length;d+=3){let m=t(r[d]*(i?1-.02/i:1),r[d+1],r[d+2]),f=m.map(y=>Math.round(y*1e5)).join("/");if(!m.every(Number.isFinite))throw Error("Invalid colour surface.");let b=l.get(f);b===void 0&&(b=o.length/3,l.set(f,b),o.push(...m)),a[d/3]=b}let c=[],u=new Map;for(let d=0;d<s.length;d+=3){let m=a[s[d]],f=a[s[d+1]],b=a[s[d+2]];if(m===f||f===b||m===b)continue;let y=[m,f,b].sort((g,R)=>g-R).join("/");if(u.has(y)){c[u.get(y)]=-1;continue}u.set(y,c.length),c.push(m,f,b)}let p=[];for(let d=0;d<c.length;d+=3)c[d]!==-1&&p.push(c[d],c[d+1],c[d+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(p)}}function Ga(n){let t=new Float32Array(n.reduce((s,o)=>s+o.v.length,0)),e=new Uint32Array(n.reduce((s,o)=>s+o.t.length,0)),i=0,r=0;for(let s of n){t.set(s.v,i);for(let o of s.t)e[r++]=o+i/3;i+=s.v.length}return{v:t,t:e}}function co(n,t,e,i,r,s,o){let a=e,l=1;for(o[t+a]=1;a<i;){let c=Math.min(i,a+s),u=n[t+a],p=a+1,d=-1/0,m=1/0;for(let f=p;f<=c;f++){let b=f-a,y=n[t+f]-u,g=y/b;if(g>=d&&g<=m&&(p=f),d=Math.max(d,(y-r)/b),m=Math.min(m,(y+r)/b),d>m)break}o[t+p]=1,l++,a=p}return l}function su(n,t,e,i){let{m:r,n:s,doses:o}=n,a=Math.max(1,Math.floor(r/e)),l=Math.max(1,Math.floor(s/i)),c=new Uint8Array(a*l);for(let p=0;p<l;p++)for(let d=0;d<a;d++){let m=3*(p*i*r+d*e),f=o[m+t];f&&(c[p*a+d]=8*((t?o[m]:0)+(t>1?o[m+1]:0))+f)}let u=null;for(let p=0;p<5;p++){let d=c.slice(),m=[];for(let f=0;f<l;f++)for(let b=0;b<a;b++){let y=f*a+b,g=d[y];if(g===0)continue;let R=1;for(;b+R<a&&d[y+R]===g;)R++;let C=R,T=1,D=R;for(let S=1;f+S<l&&d[y+S*a]===g;S++){let w=1;for(;w<R&&d[y+S*a+w]===g;)w++;if(p===0&&w<R)break;R=w;let P=(S+1)*R;(p===1||P>D||P===D&&p===3)&&(C=R,T=S+1,D=P)}if(p===4){for(C=1;b+C<a&&d[y+C]===g;)C++;for(T=1;f+T<l;){let S=y+T*a;if(b&&d[S-1]===g||b+C<a&&d[S+C]===g)break;let w=0;for(;w<C&&d[S+w]===g;)w++;if(w<C)break;T++}}for(let S=0;S<T;S++)d.fill(0,y+S*a,y+S*a+C);m.push(b*e,b+C===a?r:(b+C)*e,f*i,f+T===l?s:(f+T)*i,g)}(u===null||m.length<u.length)&&(u=m)}return u}function oi(n,t=!1){let e=Te(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,r=e.lightHeight-2*n.band,s=Math.max(.06,n.pitch,t?Math.sqrt(i*r/75e4):0);return{u:i,v:r,m:Math.max(4,2*Math.floor(i/(2*s)+1e-6)),n:Math.max(4,2*Math.floor(r/(2*s)+1e-6))}}function ho(n,t){let e=(i,r)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/r-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function op(n,t,e,i,r){let s=(p,d)=>{let m=!1;for(let f=0,b=n.length-1;f<n.length;b=f++){let[y,g]=n[f],[R,C]=n[b];g>d!=C>d&&p<(R-y)*(d-g)/(C-g)+y&&(m=!m)}return m};if(![[t,e],[i,e],[i,r],[t,r]].every(([p,d])=>s(p,d)))return!1;let o=1e-8,a=t+o,l=i-o,c=e+o,u=r-o;for(let p=0,d=n.length-1;p<n.length;d=p++){let[m,f]=n[d],[b,y]=n[p];if(Math.max(m,b)<=a||Math.min(m,b)>=l||Math.max(f,y)<=c||Math.min(f,y)>=u)continue;let g=0,R=1;for(let[C,T,D,S]of[[m,b,a,l],[f,y,c,u]]){let w=T-C;if(w===0){if(C<=D||C>=S){R=-1;break}}else{let P=(D-C)/w,O=(S-C)/w;g=Math.max(g,Math.min(P,O)),R=Math.min(R,Math.max(P,O))}}if(g<R)return!1}return!0}function bs(n,t,e=!1,i=null){let r=i||oi(n,e),{m:s,n:o,u:a,v:l}=r,[c,u]=ho(n,r),p=new Uint8Array(s*o*3),d=t.rgb,m=new Float32Array((s+1)*(o+1));if(!d)throw Error("Choose a colour picture.");let f=Js(n),{ox:b=0,oy:y=0,full:g=r}=r,R=(t.w-1)/g.m,C=(t.h-1)/g.n,T=Int32Array.from({length:s+1},(P,O)=>3*Math.round((O+b)*R)),D=Int32Array.from({length:o+1},(P,O)=>3*t.w*Math.round((g.n-O-y)*C));for(let P=0;P<=o;P++)for(let O=0;O<=s;O++){let x=D[P]+T[O],M=d[x],U=d[x+1],H=d[x+2],E=(.72*Math.max(M,U,H)+.28*(.2126*M+.7152*U+.0722*H))/255;m[P*(s+1)+O]=n.lo+(n.hi-n.lo)*(1-E)}let S=n.blend??.78;function w(P,O){P+=b,O+=y;let x=n.cluster?2:1,M=Math.imul(Math.floor(P/(c*x))+4099*Math.floor(O/(u*x))+57,73244475);return M=Math.imul(M^M>>>16,73244475),.5+((M>>>0)/4294967296-.5)*S}for(let P=0,O;P<o;P=O){O=P+2*u>o?o:P+u;let x=n.shape===1?(Math.max(Math.abs(P-o/2),Math.abs(O-o/2))*2/o)**2:0;for(let M=0,U;M<s;M=U){if(U=M+2*c>s?s:M+c,n.colourOutline&&!op(n.colourOutline,a*(M/s-.5),l*(P/o-.5),a*(U/s-.5),l*(O/o-.5))||n.shape===1&&(Math.max(Math.abs(M-s/2),Math.abs(U-s/2))*2/s)**2+x>1)continue;let H=0,E=0,h=0;for(let G=P;G<=O;G++){let q=G===P||G===O?.5:1;for(let $=M;$<=U;$++){let X=$===M||$===U?q*.5:q,J=D[G]+T[$];H+=d[J]*X,E+=d[J+1]*X,h+=d[J+2]*X}}let _=1/((U-M)*(O-P));H*=_,E*=_,h*=_;let I=f(H,E,h,w(M,P)),A=I&7,N=I>>3&7,v=I>>6;for(let G=P;G<O;G++)for(let q=M;q<U;q++){let $=(G*s+q)*3;p[$]=A,p[$+1]=N,p[$+2]=v}}}return{m:s,n:o,u:a,v:l,z:m,doses:p}}function uo(n,t,e,i,r){let s=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(s)),l=Math.min(n.n-1,Math.floor(o)),c=(l*n.m+a)*3;i[r]=n.doses[c],i[r+1]=n.doses[c+1],i[r+2]=n.doses[c+2];let u=l*(n.m+1)+a,p=s-a,d=o-l,m=n.m+1,f=n.z;return(f[u]*(1-p)+f[u+1]*p)*(1-d)+(f[u+m]*(1-p)+f[u+m+1]*p)*d}function ap(n,t){let e=n.w/2,i=n.h/2,r=n.band,s=[],o=[];for(let l of[t,t+n.edge])for(let c of[0,r])s.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function a(l,c,u,p){o.push(l,c,u,u,p,l)}for(let l=0;l<4;l++){let c=(l+1)%4;a(l,c,c+8,l+8),a(l+4,l+12,c+12,c+4),a(l,l+4,c+4,c),a(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(s),t:Uint32Array.from(o)}}function ou(n,t,e,i){let{m:r,n:s,u:o,v:a,doses:l}=n,c=t.compact?su(n,e,...ho(t,n)):[],u=t.shape===1;if(!t.compact){let b=new Map;for(let y=0;y<s;y++){let g=new Map,R=-1,C=-1;for(let T=0;T<=r;T++){let D=(T+y*r)*3,S=0;if(T<r&&l[D+e]&&(!u||((Math.abs(T+.5-r/2)+.5)*2/r)**2+((Math.abs(y+.5-s/2)+.5)*2/s)**2<=1)&&(S=8*((e?l[D]:0)+(e>1?l[D+1]:0))+l[D+e]),C!==S){if(R>=0&&C>0){let w=(R*(r+1)+T)*64+C,P=b.get(w);P!==void 0?c[P+3]=y+1:(P=c.length,c.push(R,T,y,y+1,C)),g.set(w,P)}C=S,R=T}}b=g}}let p=c.length/5;if(!p)return null;let d=new Float32Array(p*24),m=new Uint32Array(p*36),f=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let b=0;b<p;b++){let y=b*5,g=o*(c[y]/r-.5),R=o*(c[y+1]/r-.5),C=a*(c[y+2]/s-.5),T=a*(c[y+3]/s-.5),D=c[y+4],S=i+.2+(D>>3)*.1,w=S+D%8*.1;d.set([g,C,S,R,C,S,R,T,S,g,T,S,g,C,w,R,C,w,R,T,w,g,T,w],24*b);for(let P=0;P<36;P++)m[b*36+P]=8*b+f[P]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:d,t:m}}function fo(n,t,e,i){let r=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||r.push(ap(n,i));for(let s=0;s<3;s++)if(n.lazy){let o=s;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&r.push({idx:s+1,make:()=>ou(t,n,s,i)})}else{let o=ou(t,n,s,i);o&&r.push(o)}return r}function au(n,t,e,i,r,{m:s,n:o}){let{orb:a,angle:l,ri:c,R:u,zi:p,towerH:d,lightWidth:m,lightHeight:f}=t,b=p+d,y=n.colour?bs(n,e,i):null,g=[],R=[],C=0;for(let U of[!1,!0]){let H=U?Math.min(o,Math.ceil(f/1.35)):o,E=U?Math.min(s,Math.ceil(m/1.35)):s,h=(I,A,N,v)=>{g.push({v:I,a:A,size:N,z:v,start:C,inside:U}),C+=N},_=I=>Math.max(12,Math.round(E*Math.sin(I)));R.push(g.length),h(0,l,_(l),p),h(0,l,_(l),p+7.5);for(let I=0;I<H;I++){let A=l*(1-I/H);h(I/H,A,_(A))}h(1,0,1)}let T=new Float32Array(C*3),D=new Uint32Array(6*(C-2)),S=y?new Uint8Array(C*3):null,w=0;function P(U,H,E){let h=0,_=0;for(;h<U.size||_<H.size;){let I=U.start+h%U.size,A=H.start+_%H.size,v=(h+1)*H.size<=(_+1)*U.size?U.start+ ++h%U.size:H.start+ ++_%H.size;v===I||v===A||(D[w++]=I,D[w++]=E?A:v,D[w++]=E?v:A)}}for(let[U,H]of g.entries()){let{size:E,start:h,v:_,a:I,z:A,inside:N}=H;for(let v=0;v<E;v++){let G=v/E,q=2*Math.PI*(G-.5),$=(h+v)*3,X=0;if(!N){let vt=Math.round((1-_)*(e.h-1))*e.w+Math.round(G*(e.w-1)),pt=y?uo(y,(G-.5)*m/y.u+.5,(_-.5)*f/y.v+.5,S,$):n.hi-(n.hi-n.lo)*e.p[vt]/255,bt=Math.min(_,1-_)*f;X=n.edge+(pt-n.edge)*Math.max(0,Math.min(1,(bt-n.band)/2)),S&&Math.min(bt,Math.min(G,1-G)*m)<n.band&&S.fill(0,$,$+3)}let J=(a+X)*Math.sin(I),tt=A!==void 0?N?c:u:!N&&I>Math.PI/2?Math.max(u,J):J;T[$]=tt*Math.sin(q),T[$+1]=-tt*Math.cos(q),T[$+2]=A??b+(a+X)*Math.cos(I)}U&&U!==R[1]&&P(g[U-1],H,N)}if(P(g[0],g[R[1]],!0),w!==D.length)throw Error("Globe topology mismatch");let O={v:T,t:D,ink:S},x=y&&!i&&r,M=[{idx:x?0:3,name:"White relief",...O}];if(x){let U=(H,E,h)=>{let _=l*(.5-E/f),I=2*Math.PI*H/m,A=(a+h)*Math.sin(_);return[A*Math.sin(I),-A*Math.cos(I),b+(a+h)*Math.cos(_)]};for(let H of fo({...n,lazy:!1},y,O,0).slice(1))M.push(_s(H,U,{span:2.5}))}return{name:"Lithophane",idx:x?0:3,zone:"picture",orient:"z",mono:O,pieces:M}}function po(n,t,e,i){let{m:r,n:s,u:o,v:a,z:l}=t,c=n.shape===1,u=r+1,p=o/r,d=Math.max(2,Math.floor(.62/p)),m=.006,f=new Uint8Array(l.length),b=new Int32Array(s+1),y=new Int32Array(s+1),g=U=>c?o*.5*Math.sqrt(Math.max(0,1-(2*U/s-1)**2)):o*.5,R=0;for(let U=0;U<=s;U++){let H=g(U),E=U*u;if(b[U]=R,H<1e-5){y[U]=R++;continue}let h=c?Math.floor((.5-H/o)*r+1e-4):0,_=r-h;if(n.compact){let G=c&&_-h>2?1:0;G&&(f[E+h]=f[E+_]=1,R+=2),R+=co(l,E,h+G,_-G,.01,Math.max(1,Math.floor(1.6/p)),f),y[U]=R-1;continue}let I=h,A=0,N=-1/0,v=1/0;f[E+h]=1,R++;for(let G=h+1;G<=_;G++){let q=G-I,$=l[E+G]-l[E+I],X=$/q;q>1&&(X<N||X>v||q>d||c&&(G===h+2||G===_))&&(I=G-1,f[E+I]=1,R++,N=-1/0,v=1/0),A=l[E+G]-l[E+I],N=Math.max(N,(A-m)/(G-I)),v=Math.min(v,(A+m)/(G-I))}f[E+_]=1,y[U]=R++}let C=[];for(let U=b[0];U<=y[0];U++)C.push(U);for(let U=1;U<s;U++)C.push(y[U]);for(let U=y[s];U>=b[s];U--)C.push(U);for(let U=s-1;U>0;U--)C.push(b[U]);let T=C.length,D=new Float32Array(3*(R+(i?3:1)*T+1)),S=new Uint32Array(3*(2*R+(i?6:2)*T-2)),w=0,P=0;function O(U,H,E){D[w++]=U,D[w++]=H,D[w++]=e+E}function x(U,H,E){S[P++]=U,S[P++]=H,S[P++]=E}for(let U=0;U<=s;U++){let H=g(U),E=a*(U/s-.5),h=U*u;if(H<1e-5)O(0,E,l[h+(r>>1)]);else for(let v=0;v<=r;v++){if(!f[h+v])continue;let G=Math.max(-H,Math.min(H,(v/r-.5)*o));O(G,E,l[h+v])}if(U===0)continue;let _=b[U-1],I=b[U],A=y[U-1],N=y[U];for(;_<A||I<N;)I===N||_<A&&D[3*(_+1)]-D[3*I]<=D[3*(I+1)]-D[3*_]?(x(_,_+1,I),_++):(x(_,I+1,I),I++)}if(i){let U=0;for(let H of[Math.min(.11,n.band*.25),n.band]){let E=w/3;for(let h=0;h<T;h++){let _=3*C[h];O(D[_]*((o+2*H)/(o+2*U)),D[_+1]*((a+2*H)/(a+2*U)),n.edge)}for(let h=0;h<T;h++){let _=(h+1)%T;x(C[h],E+h,E+_),x(C[h],E+_,C[_])}for(let h=0;h<T;h++)C[h]=E+h;U=H}}let M=w/3;for(let U of C)O(D[3*U],D[3*U+1],0);O(0,0,0);for(let U=0;U<T;U++){let H=(U+1)%T;x(C[U],M+U,M+H),x(C[U],M+H,C[H]),x(M+T,M+H,M+U)}if(w!==D.length||P!==S.length)throw Error("Relief triangulation failed.");return{v:D,t:S}}function lu(n,t,e,i,r){if(t.tube)return lp(n,t,e,i,r);let{w:s,h:o,R:a,circle:l,D:c}=t,u=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let d=p/i;for(let m=0;m<=e;m++){let f=m/e,b=l?a-Math.hypot((f-.5)*s,(d-.5)*o):Math.min(s*Math.min(f,1-f),o*Math.min(d,1-d));u[p*(e+1)+m]=r(f,d,b)}}return po(n,{m:e,n:i,u:s,v:o,z:u},c,!1)}function lp(n,t,e,i,r){let{ri:s,zi:o,h:a}=t,l=i+1,c=new Float32Array(e*l),u=new Uint8Array(c.length),p=new Uint32Array(e+1),d=Math.max(2,Math.floor(.82*i/a)),m=.006,f=0;for(let T=0;T<e;T++){let D=T*l;p[T]=f;let S=0,w=-1/0,P=1/0;u[D]=1,f++,c[D]=n.edge;for(let O=1;O<=i;O++){let x=O/i,M=r(T/e,x,a*Math.min(x,1-x)),U=Math.max(0,a*(1-x)-n.band);if(c[D+O]=O===i?n.edge:Math.min(c[D+O-1]+.92*a/i,Math.max(M,n.edge-.92*U)),n.compact)continue;let H=O-S,E=(c[D+O]-c[D+S])/H;H>1&&(E<w||E>P||H>d)&&(S=O-1,u[D+S]=1,f++,w=-1/0,P=1/0);let h=c[D+O]-c[D+S];w=Math.max(w,(h-m)/(O-S)),P=Math.min(P,(h+m)/(O-S))}n.compact?f+=co(c,D,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),u)-1:(u[D+i]=1,f++)}p[e]=f;let b=new Float32Array(3*(f+2*e)),y=new Uint32Array(3*(2*f+4*e)),g=0,R=0,C=(T,D,S)=>{y[R++]=T,y[R++]=D,y[R++]=S};for(let T=0;T<e;T++){let D=2*Math.PI*(T/e-.5),S=Math.sin(D),w=-Math.cos(D);for(let P=0;P<=i;P++)if(u[T*l+P]){let O=s+t.bulge(P/i)+c[T*l+P];b[g++]=O*S,b[g++]=O*w,b[g++]=o+a*P/i}for(let P=0;P<2;P++){let O=3*(f+T+e*P);b[O]=s*S,b[O+1]=s*w,b[O+2]=o+P*a}}for(let T=0;T<e;T++){let D=(T+1)%e,S=p[T+1]-1,w=p[D+1]-1,P=f+T,O=f+D,x=p[T],M=p[D];for(C(x,P,O),C(x,O,M),C(w,O+e,P+e),C(w,P+e,S),C(P,P+e,O),C(O,P+e,O+e);x<S||M<w;)M===w||x<S&&b[3*(x+1)+2]-b[3*M+2]<=b[3*(M+1)+2]-b[3*x+2]?(C(x,M,x+1),x++):(C(x,M,M+1),M++)}if(R!==y.length)throw Error("Sleeve triangulation failed.");return{v:b,t:y}}function kn(n,t=!1){if(n.colour&&!t){let u=oi(n);return{m:u.m,n:u.n,step:u.u/u.m,limited:!1}}let e=Te(n),i=e.lightWidth,r=e.lightHeight,s=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*r*(e.circle?.8:1)/s)),l=Math.max(16,Math.floor(i/a)),c=Math.max(16,Math.floor(r/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:a>o+5e-6}}function Ms(n,t,e=!1,i=!0){let{h:r,w:s,R:o,ri:a,D:l,zi:c,circle:u,tube:p,bulge:d}=Te(n),{m,n:f}=kn(n,e);if(n.shape===3)return au(n,Te(n),t,e,i,{m,n:f});let b,y,g=0,R=0,C=!!n.colour;if(C&&!e){if(p){let I=Te(n),A={...n,shape:0,w:I.lightWidth,h:I.h,vertical:!1,lazy:!1},N=Ms(A,t,!1,i),v=Te(A).D,G=($,X,J)=>{let tt=2*Fe*$/I.lightWidth,vt=I.ri+I.bulge(X/I.h+.5)+J-v;return[vt*Math.sin(tt),-vt*Math.cos(tt),I.zi+X+I.h/2]},q=N.pieces.map($=>_s($,G,{seamWidth:I.lightWidth}));return{...N,orient:"z",pieces:q,mono:Ga(q)}}let E=bs(n,t),h=po(n,E,l,u||!i),_=i?fo(n,E,h,l):[{idx:3,...h}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:h,pieces:_}}let T=C?new Uint8Array((m+1)*(f+1)*3):null,D=(E,h)=>Math.max(0,Math.min(t.w-1,Math.round(E*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-h)*(t.h-1)))),S=C?bs(n,t,!0):null;function w(E,h,_){if(_<=n.band+1e-4)return n.edge;if(C)return uo(S,(E-.5)*(p?Te(n).lightWidth:s)/S.u+.5,(h-.5)*r/S.v+.5,T,g);let I=t.p[D(E,h)]/255,A=n.lo+(1-I)*(n.hi-n.lo);return n.edge+(A-n.edge)*Math.min(1,(_-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!C&&!e&&(n.compact||m*f>36e5)){let E=lu(n,Te(n),m,f,w);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:E,pieces:[{idx:3,...E}]}}let P=(E,h,_)=>(b[g++]=E,b[g++]=h,b[g++]=_,g/3-1),O=(E,h,_)=>{y[R++]=E,y[R++]=h,y[R++]=_},x=(E,h,_,I)=>{O(E,_,I),O(E,I,h)},M=[];if(u){let E=Math.ceil(m/2),h=Array.from({length:E},(v,G)=>4*Math.ceil(Fe*(G+1)*.5)),_=h.reduce((v,G)=>v+G,0),I=h[E-1];b=new Float32Array(3*(2+_+I)),y=new Uint32Array(3*(2*_+2*I)),P(0,0,l+w(.5,.5,o));let A=0,N=0;for(let v=0;v<E;v++){let G=g/3,q=o*(v+1)/E,$=h[v];for(let X=0;X<$;X++){let J=2*Fe*X/$,tt=q*Math.cos(J),vt=q*Math.sin(J);P(tt,vt,l+w(tt/s+.5,vt/s+.5,o-q))}if(v){let X=0,J=0;for(;X<N||J<$;)(J+1)*N<=(X+1)*$?(O(A+X%N,G+J%$,G+(J+1)%$),J++):(O(A+X%N,G+J%$,A+(X+1)%N),X++)}else for(let X=0;X<$;X++)O(0,G+X,G+(X+1)%$);N=$,A=G}for(let v=0;v<I;v++)M.push(A+v)}else{let E=p?new Float64Array(m):null,h=p?m:m+1,_=2*(m+f),I=h*(f+1)+(p?2*m:_+1);b=new Float32Array(I*3),y=new Uint32Array(3*(2*m*f+(p?6*m:3*_)));for(let A=0;A<=f;A++)for(let N=0;N<h;N++){let v=N/m,G=A/f;if(p){let q=w(v,G,r*Math.min(G,1-G)),$=Math.max(0,r*(1-G)-n.band),X=A?Math.min(E[N]+.92*r/f,Math.max(q,n.edge-.92*$)):n.edge;E[N]=X;let J=2*Fe*(v-.5),tt=a+d(G)+X;P(tt*Math.sin(J),-tt*Math.cos(J),c+G*r)}else P((v-.5)*s,(G-.5)*r,l+w(v,G,Math.min(s*Math.min(v,1-v),r*Math.min(G,1-G))));if(A<f&&N<m){let q=A*h+N,$=A*h+(N+1)%h;O(q,$,q+h),O($,$+h,q+h)}}if(p){let A=g/3;for(let N=0;N<2;N++)for(let v=0;v<m;v++){let G=2*Fe*(v/m-.5);P(a*Math.sin(G),-a*Math.cos(G),c+N*r)}for(let N=0;N<m;N++){let v=(N+1)%m,G=A+N,q=A+v;x(N,v,G,q),x(f*m+v,f*m+N,q+m,G+m),O(G,G+m,q),O(q,G+m,q+m)}}else{for(let A=0;A<m;A++)M.push(A);for(let A=0;A<f;A++)M.push(A*h+m);for(let A=m;A>0;A--)M.push(f*h+A);for(let A=f;A>0;A--)M.push(A*h)}}if(!p){let E=g/3;for(let _ of M)P(b[3*_],b[3*_+1],l);let h=P(0,0,l);for(let _=0;_<M.length;_++){let I=(_+1)%M.length;x(M[_],M[I],E+_,E+I),O(h,E+I,E+_)}}if(g!==b.length||R!==y.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:b,t:y,ink:T},pieces:[{idx:3,v:b,t:y}]}}function Wa(n){return{...n,shape:1,d:n.diam-8,edge:1.75,band:3,colour:0,vertical:!1,brace:!1}}function cu(n,t,e=!1){let i=Wa(n),r=Ms(i,t,e),s=Te(i).D,o=Te(n).zt+1.7,{v:a}=r.mono,l=e?new Float32Array(a.length/3):null;for(let c=2;c<a.length;c+=3)l&&(l[(c-2)/3]=a[c]-s),a[c]+=o-s;return l&&(r.mono.th=l),r.name="Top photo",r}function Xa(n){let t=kn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,r=kn({...n,pitch:i}),s=e*(n.shape===1?Math.PI/4:1)*2,o=e/(r.m*r.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:s*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function mo(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...ws(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Sr="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Zi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function ws(n){let t=Te(n);return t.tea?[["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],...t.globe?[]:n.shape===2&&n.lunaTop?[["Printed",1,"Photo top ring",bn[n.style]],["Printed",1,"Top photo","White \xB7 relief up"]]:[["Printed",1,t.tube?"Top cap":"Snap bezel",bn[n.style]]],["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?Cn:An)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Zi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,r])=>["Reference","",i,r+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Ya(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function qa(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function Ss(n){let t=Te(n),e=kn(n),i=new Map;if(n.colour){let r=oi(n);e.m=r.m,e.n=r.n,e.step=r.u/r.m}return t.tea?`LUMA    /    ${ln[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Zn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${ln[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+xh(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+ve(t.A*2)+" \xD7 "+ve(t.zt+3.75):ve(t.A*2)+" \xD7 "+ve(t.B*2)+" \xD7 "+ve(t.F)} without stand
Pattern   ${bn[n.style]} | ${(t.tube?Cn:An)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+ve(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping edge fully before tightening.
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${Si(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Ya(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${qa(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.globe?"Print opening down. Use removable supports for the underside and inner crown. Check that they fit through the neck.":t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Zi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([r,s])=>s+" "+r).join(`
`)}
${Sr}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${t.globe?"Seat the opal diffuser first. Lower the globe onto the outer seat. Lift the lamp by its base.":n.shape===2&&n.lunaTop?"Fit both sleeves and the lift-off ring. Lower the top photo into the recess with its relief facing up. Remove the loose disc before moving the lamp.":n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function hu(n,t,e,i,r){let s=Js(n)(t,e,i,.5),o=s&7,a=s>>3&7,l=s>>6;return ds(o,a,l,r).map(yh)}function Es(n){let t=Te(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Zn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.globe?"Seat the opal sleeve. Lower the globe over it into the outer groove.":n.shape===2&&n.lunaTop?"Fit both sleeves. Seat the ring, then lower the top photo in relief up.":t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var Ts=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Za(n,t,e){let i=Te(n),r=i.route,s=Math.max(34,r.outer||0,r.tower?0:i.B,r.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${ln[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${ln[n.shape]}</h1>${i.tea?"<p>"+Zn+"</p><aside>"+r.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?r.name:Zi(i.tube)} \u2197</a><p>${Sr}</p>
 <aside>${globalThis.Wind.label(r)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${r.runs?.length?'<svg width="340" viewBox="'+[-s,-s,2*s,2*s].join(" ")+'">'+globalThis.Wind.diagram(r,i.tape)+'<path d="M0 '+-r.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-s} ${-s} ${2*s} ${2*s}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+r.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?s*.8-l*1.6*s/r.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:r.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*s:r.outer}V${s}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${Es(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${Ts(o)}</b> \xB7 ${Ts(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${ws(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${Ts(a)}</td><td>${Ts(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${Ts(t)}</pre></html>`}var fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cp=0,uu=1,hp=2;var ud=1,up=2,di=3,Oi=0,sn=1,fi=2,Fi=0,Hr=1,du=2,fu=3,pu=4,dp=5,nr=100,fp=101,pp=102,mp=103,gp=104,yp=200,xp=201,vp=202,_p=203,El=204,Al=205,bp=206,Mp=207,wp=208,Sp=209,Tp=210,Ep=211,Ap=212,Cp=213,Pp=214,Cl=0,Pl=1,Rl=2,Xr=3,Il=4,Ll=5,Dl=6,Ul=7,dd=0,Rp=1,Ip=2,ki=0,Lp=1,Dp=2,Up=3,Np=4,Fp=5,kp=6,Op=7;var fd=300,Yr=301,qr=302,Nl=303,Fl=304,ua=306,kl=1e3,sr=1001,Ol=1002,In=1003,zp=1004;var go=1005;var Vn=1006,ja=1007;var or=1008;var yi=1009,pd=1010,md=1011,ks=1012,Bc=1013,ar=1014,pi=1015,Ws=1016,Hc=1017,Vc=1018,Zr=1020,gd=35902,yd=1021,xd=1022,Gn=1023,vd=1024,_d=1025,Vr=1026,jr=1027,bd=1028,Gc=1029,Md=1030,Wc=1031;var Xc=1033,Oo=33776,zo=33777,Bo=33778,Ho=33779,zl=35840,Bl=35841,Hl=35842,Vl=35843,Gl=36196,Wl=37492,Xl=37496,Yl=37808,ql=37809,Zl=37810,jl=37811,$l=37812,Kl=37813,Jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,rc=37820,sc=37821,Vo=36492,oc=36494,ac=36495,wd=36283,lc=36284,cc=36285,hc=36286;var Wo=2300,uc=2301,$a=2302,mu=2400,gu=2401,yu=2402;var Bp=3200,Hp=3201;var Sd=0,Vp=1,Jn="",Rn="srgb",Hi="srgb-linear",Yc="display-p3",da="display-p3-linear",Xo="linear",Ce="srgb",Yo="rec709",qo="p3";var Tr=7680;var xu=519,Gp=512,Wp=513,Xp=514,Td=515,Yp=516,qp=517,Zp=518,jp=519,vu=35044;var _u="300 es",mi=2e3,Zo=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Us=Math.PI/180,Os=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function rn(n,t,e){return Math.max(t,Math.min(e,n))}function qc(n,t){return(n%t+t)%t}function $p(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Kp(n,t,e){return n!==t?(e-n)/(t-n):0}function Ns(n,t,e){return(1-e)*n+e*t}function Jp(n,t,e,i){return Ns(n,t,1-Math.exp(-e*i))}function Qp(n,t=1){return t-Math.abs(qc(n,t*2)-t)}function tm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function im(n,t){return n+Math.random()*(t-n)}function rm(n){return n*(.5-Math.random())}function sm(n){n!==void 0&&(bu=n);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(n){return n*Us}function am(n){return n*Os}function lm(n){return(n&n-1)===0&&n!==0}function cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function um(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),p=s((t-i)/2),d=o((t-i)/2),m=s((i-t)/2),f=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*p,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*p,a*c);break;case"ZXZ":n.set(l*p,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*f,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*f,a*c);break;case"ZYZ":n.set(l*f,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ed={DEG2RAD:Us,RAD2DEG:Os,generateUUID:ns,clamp:rn,euclideanModulo:qc,mapLinear:$p,inverseLerp:Kp,lerp:Ns,damp:Jp,pingpong:Qp,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:rm,seededRandom:sm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:hm,setQuaternionFromProperEuler:um,normalize:hn,denormalize:zr},oe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],p=i[7],d=i[2],m=i[5],f=i[8],b=r[0],y=r[3],g=r[6],R=r[1],C=r[4],T=r[7],D=r[2],S=r[5],w=r[8];return s[0]=o*b+a*R+l*D,s[3]=o*y+a*C+l*S,s[6]=o*g+a*T+l*w,s[1]=c*b+u*R+p*D,s[4]=c*y+u*C+p*S,s[7]=c*g+u*T+p*w,s[2]=d*b+m*R+f*D,s[5]=d*y+m*C+f*S,s[8]=d*g+m*T+f*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,d=a*l-u*s,m=c*s-o*l,f=e*p+i*d+r*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/f;return t[0]=p*b,t[1]=(r*c-u*i)*b,t[2]=(a*i-r*o)*b,t[3]=d*b,t[4]=(u*e-r*l)*b,t[5]=(r*s-a*e)*b,t[6]=m*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*s)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ce;function Ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=jo("canvas");return n.style.display="block",n}var Mu={};function Go(n){n in Mu||(Mu[n]=!0,console.warn(n))}function fm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function pm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wu=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Su=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),As={[Hi]:{transfer:Xo,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Rn]:{transfer:Ce,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[da]:{transfer:Xo,primaries:qo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Su),fromReference:n=>n.applyMatrix3(wu)},[Yc]:{transfer:Ce,primaries:qo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Su),fromReference:n=>n.applyMatrix3(wu).convertLinearToSRGB()}},gm=new Set([Hi,da]),ye={enabled:!0,_workingColorSpace:Hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=As[t].toReference,r=As[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return As[n].primaries},getTransfer:function(n){return n===Jn?Xo:As[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(As[t].luminanceCoefficients)}};function Gr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ja(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Er,dc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Er===void 0&&(Er=jo("canvas")),Er.width=t.width,Er.height=t.height;let i=Er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gr(e[i]/255)*255):e[i]=Gr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qa(r[o].image)):s.push(Qa(r[o]))}else s=Qa(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xm=0,Tn=class n extends xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=sr,r=sr,s=Vn,o=or,a=Gn,l=yi,c=n.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ns(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kl:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kl:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=fd;Tn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],p=l[8],d=l[1],m=l[5],f=l[9],b=l[2],y=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-b)<.01&&Math.abs(f-y)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+b)<.1&&Math.abs(f+y)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,T=(m+1)/2,D=(g+1)/2,S=(u+d)/4,w=(p+b)/4,P=(f+y)/4;return C>T&&C>D?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=S/i,s=w/i):T>D?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=S/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=w/s,r=P/s),this.set(i,r,s,e),this}let R=Math.sqrt((y-f)*(y-f)+(p-b)*(p-b)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(y-f)/R,this.y=(p-b)/R,this.z=(d-u)/R,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ko=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],p=i[r+3],d=s[o+0],m=s[o+1],f=s[o+2],b=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=f,t[e+3]=b;return}if(p!==b||l!==d||c!==m||u!==f){let y=1-a,g=l*d+c*m+u*f+p*b,R=g>=0?1:-1,C=1-g*g;if(C>Number.EPSILON){let D=Math.sqrt(C),S=Math.atan2(D,g*R);y=Math.sin(y*S)/D,a=Math.sin(a*S)/D}let T=a*R;if(l=l*y+d*T,c=c*y+m*T,u=u*y+f*T,p=p*y+b*T,y===1-a){let D=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=D,c*=D,u*=D,p*=D}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],p=s[o],d=s[o+1],m=s[o+2],f=s[o+3];return t[e]=a*f+u*p+l*m-c*d,t[e+1]=l*f+u*d+c*p-a*m,t[e+2]=c*f+u*m+a*d-l*p,t[e+3]=u*f-a*p-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),p=a(s/2),d=l(i/2),m=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=d*u*p+c*m*f,this._y=c*m*p-d*u*f,this._z=c*u*f+d*m*p,this._w=c*u*p-d*m*f;break;case"YXZ":this._x=d*u*p+c*m*f,this._y=c*m*p-d*u*f,this._z=c*u*f-d*m*p,this._w=c*u*p+d*m*f;break;case"ZXY":this._x=d*u*p-c*m*f,this._y=c*m*p+d*u*f,this._z=c*u*f+d*m*p,this._w=c*u*p-d*m*f;break;case"ZYX":this._x=d*u*p-c*m*f,this._y=c*m*p+d*u*f,this._z=c*u*f-d*m*p,this._w=c*u*p+d*m*f;break;case"YZX":this._x=d*u*p+c*m*f,this._y=c*m*p+d*u*f,this._z=c*u*f-d*m*p,this._w=c*u*p-d*m*f;break;case"XZY":this._x=d*u*p-c*m*f,this._y=c*m*p-d*u*f,this._z=c*u*f+d*m*p,this._w=c*u*p+d*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],d=i+a+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>p){let m=2*Math.sqrt(1+i-a-p);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>p){let m=2*Math.sqrt(1+a-i-p);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),p=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*p+this._w*d,this._x=i*p+this._x*d,this._y=r*p+this._y*d,this._z=s*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),p=2*(s*i-o*e);return this.x=e+l*c+o*p-a*u,this.y=i+l*u+a*c-s*p,this.z=r+l*p+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new Q,Tu=new Wn,Qn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),xo.subVectors(this.max,Cs),Ar.subVectors(t.a,Cs),Cr.subVectors(t.b,Cs),Pr.subVectors(t.c,Cs),Pi.subVectors(Cr,Ar),Ri.subVectors(Pr,Cr),ji.subVectors(Ar,Pr);let e=[0,-Pi.z,Pi.y,0,-Ri.z,Ri.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Ri.z,0,-Ri.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Ri.y,Ri.x,0,-ji.y,ji.x,0];return!el(e,Ar,Cr,Pr,xo)||(e=[1,0,0,0,1,0,0,0,1],!el(e,Ar,Cr,Pr,xo))?!1:(vo.crossVectors(Pi,Ri),e=[vo.x,vo.y,vo.z],el(e,Ar,Cr,Pr,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],On=new Q,yo=new Qn,Ar=new Q,Cr=new Q,Pr=new Q,Pi=new Q,Ri=new Q,ji=new Q,Cs=new Q,xo=new Q,vo=new Q,$i=new Q;function el(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$i.fromArray(n,s);let a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),u=i.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vm=new Qn,Ps=new Q,nl=new Q,zs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ps,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(nl)),this.expandByPoint(Ps.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new Q,il=new Q,_o=new Q,Ii=new Q,rl=new Q,bo=new Q,sl=new Q,Bs=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){il.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(il);let s=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=Ii.dot(this.direction),l=-Ii.dot(_o),c=Ii.lengthSq(),u=Math.abs(1-o*o),p,d,m,f;if(u>0)if(p=o*l-a,d=o*a-l,f=s*u,p>=0)if(d>=-f)if(d<=f){let b=1/u;p*=b,d*=b,m=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=s,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-o*s+a)),d=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(p=Math.max(0,-(o*s+a)),d=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c);else d=o>0?-s:s,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(il).addScaledVector(_o,d),m}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),r=li.dot(li)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,r,s){rl.subVectors(e,t),bo.subVectors(i,t),sl.crossVectors(rl,bo);let o=this.direction.dot(sl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(Ii,bo));if(l<0)return null;let c=a*this.direction.dot(rl.cross(Ii));if(c<0||l+c>o)return null;let u=-a*Ii.dot(sl);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(t,e,i,r,s,o,a,l,c,u,p,d,m,f,b,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,p,d,m,f,b,y)}set(t,e,i,r,s,o,a,l,c,u,p,d,m,f,b,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=m,g[7]=f,g[11]=b,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Rr.setFromMatrixColumn(t,0).length(),s=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let d=o*u,m=o*p,f=a*u,b=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=m+f*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=f+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*p,f=c*u,b=c*p;e[0]=d+b*a,e[4]=f*a-m,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=m*a-f,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*p,f=c*u,b=c*p;e[0]=d-b*a,e[4]=-o*p,e[8]=f+m*a,e[1]=m+f*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*p,f=a*u,b=a*p;e[0]=l*u,e[4]=f*c-m,e[8]=d*c+b,e[1]=l*p,e[5]=b*c+d,e[9]=m*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,f=a*l,b=a*c;e[0]=l*u,e[4]=b-d*p,e[8]=f*p+m,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*p+f,e[10]=d-b*p}else if(t.order==="XZY"){let d=o*l,m=o*c,f=a*l,b=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=d*p+b,e[5]=o*u,e[9]=m*p-f,e[2]=f*p-m,e[6]=a*u,e[10]=b*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,bm)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(i,wn),Li.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(i,wn)),Li.normalize(),Mo.crossVectors(wn,Li),r[0]=Li.x,r[4]=Mo.x,r[8]=wn.x,r[1]=Li.y,r[5]=Mo.y,r[9]=wn.y,r[2]=Li.z,r[6]=Mo.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],p=i[5],d=i[9],m=i[13],f=i[2],b=i[6],y=i[10],g=i[14],R=i[3],C=i[7],T=i[11],D=i[15],S=r[0],w=r[4],P=r[8],O=r[12],x=r[1],M=r[5],U=r[9],H=r[13],E=r[2],h=r[6],_=r[10],I=r[14],A=r[3],N=r[7],v=r[11],G=r[15];return s[0]=o*S+a*x+l*E+c*A,s[4]=o*w+a*M+l*h+c*N,s[8]=o*P+a*U+l*_+c*v,s[12]=o*O+a*H+l*I+c*G,s[1]=u*S+p*x+d*E+m*A,s[5]=u*w+p*M+d*h+m*N,s[9]=u*P+p*U+d*_+m*v,s[13]=u*O+p*H+d*I+m*G,s[2]=f*S+b*x+y*E+g*A,s[6]=f*w+b*M+y*h+g*N,s[10]=f*P+b*U+y*_+g*v,s[14]=f*O+b*H+y*I+g*G,s[3]=R*S+C*x+T*E+D*A,s[7]=R*w+C*M+T*h+D*N,s[11]=R*P+C*U+T*_+D*v,s[15]=R*O+C*H+T*I+D*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],d=t[10],m=t[14],f=t[3],b=t[7],y=t[11],g=t[15];return f*(+s*l*p-r*c*p-s*a*d+i*c*d+r*a*m-i*l*m)+b*(+e*l*m-e*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+y*(+e*c*p-e*a*m-s*o*p+i*o*m+s*a*u-i*c*u)+g*(-r*a*u-e*l*p+e*a*d+r*o*p-i*o*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],d=t[10],m=t[11],f=t[12],b=t[13],y=t[14],g=t[15],R=p*y*c-b*d*c+b*l*m-a*y*m-p*l*g+a*d*g,C=f*d*c-u*y*c-f*l*m+o*y*m+u*l*g-o*d*g,T=u*b*c-f*p*c+f*a*m-o*b*m-u*a*g+o*p*g,D=f*p*l-u*b*l-f*a*d+o*b*d+u*a*y-o*p*y,S=e*R+i*C+r*T+s*D;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=R*w,t[1]=(b*d*s-p*y*s-b*r*m+i*y*m+p*r*g-i*d*g)*w,t[2]=(a*y*s-b*l*s+b*r*c-i*y*c-a*r*g+i*l*g)*w,t[3]=(p*l*s-a*d*s-p*r*c+i*d*c+a*r*m-i*l*m)*w,t[4]=C*w,t[5]=(u*y*s-f*d*s+f*r*m-e*y*m-u*r*g+e*d*g)*w,t[6]=(f*l*s-o*y*s-f*r*c+e*y*c+o*r*g-e*l*g)*w,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*m+e*l*m)*w,t[8]=T*w,t[9]=(f*p*s-u*b*s-f*i*m+e*b*m+u*i*g-e*p*g)*w,t[10]=(o*b*s-f*a*s+f*i*c-e*b*c-o*i*g+e*a*g)*w,t[11]=(u*a*s-o*p*s-u*i*c+e*p*c+o*i*m-e*a*m)*w,t[12]=D*w,t[13]=(u*b*r-f*p*r+f*i*d-e*b*d-u*i*y+e*p*y)*w,t[14]=(f*a*r-o*b*r-f*i*l+e*b*l+o*i*y-e*a*y)*w,t[15]=(o*p*r-u*a*r+u*i*l-e*p*l-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,p=a+a,d=s*c,m=s*u,f=s*p,b=o*u,y=o*p,g=a*p,R=l*c,C=l*u,T=l*p,D=i.x,S=i.y,w=i.z;return r[0]=(1-(b+g))*D,r[1]=(m+T)*D,r[2]=(f-C)*D,r[3]=0,r[4]=(m-T)*S,r[5]=(1-(d+g))*S,r[6]=(y+R)*S,r[7]=0,r[8]=(f+C)*w,r[9]=(y-R)*w,r[10]=(1-(d+b))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Rr.set(r[0],r[1],r[2]).length(),o=Rr.set(r[4],r[5],r[6]).length(),a=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],zn.copy(this);let c=1/s,u=1/o,p=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=p,zn.elements[9]*=p,zn.elements[10]*=p,e.setFromRotationMatrix(zn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=mi){let l=this.elements,c=2*s/(e-t),u=2*s/(i-r),p=(e+t)/(e-t),d=(i+r)/(i-r),m,f;if(a===mi)m=-(o+s)/(o-s),f=-2*o*s/(o-s);else if(a===Zo)m=-o/(o-s),f=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=mi){let l=this.elements,c=1/(e-t),u=1/(i-r),p=1/(o-s),d=(e+t)*c,m=(i+r)*u,f,b;if(a===mi)f=(o+s)*p,b=-2*p;else if(a===Zo)f=s*p,b=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new Q,zn=new Pe,_m=new Q(0,0,0),bm=new Q(1,1,1),Li=new Q,Mo=new Q,wn=new Q,Eu=new Pe,Au=new Wn,ti=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],p=r[2],d=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,Cu=new Q,Ir=new Wn,ci=new Pe,wo=new Q,Rs=new Q,wm=new Q,Sm=new Wn,Pu=new Q(1,0,0),Ru=new Q(0,1,0),Iu=new Q(0,0,1),Lu={type:"added"},Tm={type:"removed"},Lr={type:"childadded",child:null},ol={type:"childremoved",child:null},dn=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new ti,i=new Wn,r=new Q(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ce}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Rs,wo,this.up):ci.lookAt(wo,Rs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(ci),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),d=o(t.skeletons),m=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};dn.DEFAULT_UP=new Q(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new Q,hi=new Q,al=new Q,ui=new Q,Dr=new Q,Ur=new Q,Du=new Q,ll=new Q,cl=new Q,hl=new Q,ul=new _e,dl=new _e,fl=new _e,ir=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Bn.subVectors(t,e),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Bn.subVectors(r,e),hi.subVectors(i,e),al.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(hi),l=Bn.dot(al),c=hi.dot(hi),u=hi.dot(al),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;let d=1/p,m=(c*l-a*u)*d,f=(o*u-a*l)*d;return s.set(1-m-f,f,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,i),fl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(t,e,i,r){return Bn.subVectors(i,e),hi.subVectors(t,e),Bn.cross(hi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Dr.subVectors(r,i),Ur.subVectors(s,i),ll.subVectors(t,i);let l=Dr.dot(ll),c=Ur.dot(ll);if(l<=0&&c<=0)return e.copy(i);cl.subVectors(t,r);let u=Dr.dot(cl),p=Ur.dot(cl);if(u>=0&&p<=u)return e.copy(r);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Dr,o);hl.subVectors(t,s);let m=Dr.dot(hl),f=Ur.dot(hl);if(f>=0&&m<=f)return e.copy(s);let b=m*c-l*f;if(b<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(Ur,a);let y=u*f-m*p;if(y<=0&&p-u>=0&&m-f>=0)return Du.subVectors(s,r),a=(p-u)/(p-u+(m-f)),e.copy(r).addScaledVector(Du,a);let g=1/(y+b+d);return o=b*g,a=d*g,e.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},So={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ye.workingColorSpace){if(t=qc(t,1),e=rn(e,0,1),i=rn(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=pl(o,s,t+1/3),this.g=pl(o,s,t),this.b=pl(o,s,t-1/3)}return ye.toWorkingColorSpace(this,r),this}setStyle(t,e=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}copyLinearToSRGB(t){return this.r=Ja(t.r),this.g=Ja(t.g),this.b=Ja(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return ye.fromWorkingColorSpace(nn.copy(this),t),Math.round(rn(nn.r*255,0,255))*65536+Math.round(rn(nn.g*255,0,255))*256+Math.round(rn(nn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Rn){ye.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,r=nn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(So);let i=Ns(Di.h,So.h,e),r=Ns(Di.s,So.s,e),s=Ns(Di.l,So.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new he;he.NAMES=Cd;var Em=0,lr=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Hr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zi=class extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new Q,To=new oe,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),r=hn(r,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}};var Qo=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gi=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Am=0,Pn=new Pe,ml=new dn,Nr=new Q,Sn=new Qn,Is=new Qn,Ze=new Q,_i=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?ta:Qo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new gi(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Sn.min,Is.min),Sn.expandByPoint(Ze),Ze.addVectors(Sn.max,Is.max),Sn.expandByPoint(Ze)):(Sn.expandByPoint(Is.min),Sn.expandByPoint(Is.max))}Sn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ze.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ze));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ze.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(t,c),Ze.add(Nr)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new Q,l[P]=new Q;let c=new Q,u=new Q,p=new Q,d=new oe,m=new oe,f=new oe,b=new Q,y=new Q;function g(P,O,x){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,O),p.fromBufferAttribute(i,x),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,O),f.fromBufferAttribute(s,x),u.sub(c),p.sub(c),m.sub(d),f.sub(d);let M=1/(m.x*f.y-f.x*m.y);isFinite(M)&&(b.copy(u).multiplyScalar(f.y).addScaledVector(p,-m.y).multiplyScalar(M),y.copy(p).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(M),a[P].add(b),a[O].add(b),a[x].add(b),l[P].add(y),l[O].add(y),l[x].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let P=0,O=R.length;P<O;++P){let x=R[P],M=x.start,U=x.count;for(let H=M,E=M+U;H<E;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let C=new Q,T=new Q,D=new Q,S=new Q;function w(P){D.fromBufferAttribute(r,P),S.copy(D);let O=a[P];C.copy(O),C.sub(D.multiplyScalar(D.dot(O))).normalize(),T.crossVectors(S,O);let M=T.dot(l[P])<0?-1:1;o.setXYZW(P,C.x,C.y,C.z,M)}for(let P=0,O=R.length;P<O;++P){let x=R[P],M=x.start,U=x.count;for(let H=M,E=M+U;H<E;H+=3)w(t.getX(H+0)),w(t.getX(H+1)),w(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new Q,s=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,p=new Q;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),b=t.getX(d+1),y=t.getX(d+2);r.fromBufferAttribute(e,f),s.fromBufferAttribute(e,b),o.fromBufferAttribute(e,y),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,y),a.add(u),l.add(u),c.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,d=new c.constructor(l.length*u),m=0,f=0;for(let b=0,y=l.length;b<y;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*u;for(let g=0;g<u;g++)d[f++]=c[m++]}return new Ke(d,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,p=c.length;u<p;u++){let d=c[u],m=t(d,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],p=s[c];for(let d=0,m=p.length;d<m;d++)u.push(p[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new Pe,Ki=new Bs,Eo=new zs,Nu=new Q,Ao=new Q,Co=new Q,Po=new Q,gl=new Q,Ro=new Q,Fu=new Q,Io=new Q,be=class extends dn{constructor(t=new _i,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],p=s[l];u!==0&&(gl.fromBufferAttribute(p,t),o?Ro.addScaledVector(gl,u):Ro.addScaledVector(gl.sub(e),u))}e.add(Ro)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Ki.copy(t.ray).recast(t.near),!(Eo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Eo,Nu)===null||Ki.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Uu.copy(s).invert(),Ki.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,b=d.length;f<b;f++){let y=d[f],g=o[y.materialIndex],R=Math.max(y.start,m.start),C=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let T=R,D=C;T<D;T+=3){let S=a.getX(T),w=a.getX(T+1),P=a.getX(T+2);r=Lo(this,g,t,i,c,u,p,S,w,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let f=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let y=f,g=b;y<g;y+=3){let R=a.getX(y),C=a.getX(y+1),T=a.getX(y+2);r=Lo(this,o,t,i,c,u,p,R,C,T),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,b=d.length;f<b;f++){let y=d[f],g=o[y.materialIndex],R=Math.max(y.start,m.start),C=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let T=R,D=C;T<D;T+=3){let S=T,w=T+1,P=T+2;r=Lo(this,g,t,i,c,u,p,S,w,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let f=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let y=f,g=b;y<g;y+=3){let R=y,C=y+1,T=y+2;r=Lo(this,o,t,i,c,u,p,R,C,T),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}};function Cm(n,t,e,i,r,s,o,a){let l;if(t.side===sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Oi,a),l===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Lo(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ao),n.getVertexPosition(l,Co),n.getVertexPosition(c,Po);let u=Cm(n,t,e,i,Ao,Co,Po,Fu);if(u){let p=new Q;ir.getBarycoord(Fu,Ao,Co,Po,p),r&&(u.uv=ir.getInterpolatedAttribute(r,a,l,c,p,new oe)),s&&(u.uv1=ir.getInterpolatedAttribute(s,a,l,c,p,new oe)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,l,c,p,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Q,materialIndex:0};ir.getNormal(Ao,Co,Po,d.normal),u.face=d,u.barycoord=p}return u}var cr=class n extends _i{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],p=[],d=0,m=0;f("z","y","x",-1,-1,i,e,t,o,s,0),f("z","y","x",1,-1,i,e,-t,o,s,1),f("x","z","y",1,1,t,i,e,r,o,2),f("x","z","y",1,-1,t,i,-e,r,o,3),f("x","y","z",1,-1,t,e,i,r,s,4),f("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gi(c,3)),this.setAttribute("normal",new gi(u,3)),this.setAttribute("uv",new gi(p,2));function f(b,y,g,R,C,T,D,S,w,P,O){let x=T/w,M=D/P,U=T/2,H=D/2,E=S/2,h=w+1,_=P+1,I=0,A=0,N=new Q;for(let v=0;v<_;v++){let G=v*M-H;for(let q=0;q<h;q++){let $=q*x-U;N[b]=$*R,N[y]=G*C,N[g]=E,c.push(N.x,N.y,N.z),N[b]=0,N[y]=0,N[g]=S>0?1:-1,u.push(N.x,N.y,N.z),p.push(q/w),p.push(1-v/P),I+=1}}for(let v=0;v<P;v++)for(let G=0;G<w;G++){let q=d+G+h*v,$=d+G+h*(v+1),X=d+(G+1)+h*(v+1),J=d+(G+1)+h*v;l.push(q,$,J),l.push($,X,J),A+=6}a.addGroup(m,A,O),m+=A,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $r(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=$r(n[e]);for(let r in i)t[r]=i[r]}return t}function Pm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Rm={clone:$r,merge:un},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new Q,ku=new oe,Ou=new oe,yn=class extends ea{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Ou),e.subVectors(Ou,ku)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Us*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,kr=1,mc=class extends dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Fr,kr,t,e);r.layers=this.layers,this.add(r);let s=new yn(Fr,kr,t,e);s.layers=this.layers,this.add(s);let o=new yn(Fr,kr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Fr,kr,t,e);a.layers=this.layers,this.add(a);let l=new yn(Fr,kr,t,e);l.layers=this.layers,this.add(l);let c=new yn(Fr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(p,d,m),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},na=class extends Tn{constructor(t,e,i,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Yr,super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new na(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cr(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Fi});s.uniforms.tEquirect.value=e;let o=new be(r,s),a=e.minFilter;return e.minFilter===or&&(e.minFilter=Vn),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},yl=new Q,Dm=new Q,Um=new ce,Hn=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=yl.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Um.getNormalMatrix(t),r=this.coplanarPoint(yl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new zs,Do=new Q,Hs=class{constructor(t=new Hn,e=new Hn,i=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],p=r[6],d=r[7],m=r[8],f=r[9],b=r[10],y=r[11],g=r[12],R=r[13],C=r[14],T=r[15];if(i[0].setComponents(l-s,d-c,y-m,T-g).normalize(),i[1].setComponents(l+s,d+c,y+m,T+g).normalize(),i[2].setComponents(l+o,d+u,y+f,T+R).normalize(),i[3].setComponents(l-o,d-u,y-f,T-R).normalize(),i[4].setComponents(l-a,d-p,y-b,T-C).normalize(),e===mi)i[5].setComponents(l+a,d+p,y+b,T+C).normalize();else if(e===Zo)i[5].setComponents(a,p,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Do.x=r.normal.x>0?t.max.x:t.min.x,Do.y=r.normal.y>0?t.max.y:t.min.y,Do.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Nm(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,u);else{p.sort((m,f)=>m.start-f.start);let d=0;for(let m=1;m<p.length;m++){let f=p[d],b=p[m];b.start<=f.start+f.count+1?f.count=Math.max(f.count,b.start+b.count-f.start):(++d,p[d]=b)}p.length=d+1;for(let m=0,f=p.length;m<f;m++){let b=p[m];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Kr=class n extends _i{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,p=t/a,d=e/l,m=[],f=[],b=[],y=[];for(let g=0;g<u;g++){let R=g*d-o;for(let C=0;C<c;C++){let T=C*p-s;f.push(T,-R,0),b.push(0,0,1),y.push(C/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<a;R++){let C=R+c*g,T=R+c*(g+1),D=R+1+c*(g+1),S=R+1+c*g;m.push(C,T,S),m.push(T,D,S)}this.setIndex(m),this.setAttribute("position",new gi(f,3)),this.setAttribute("normal",new gi(b,3)),this.setAttribute("uv",new gi(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`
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
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ug=`struct PhysicalMaterial {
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
}`,Ng=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ay=`#define TOON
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Fm,alphahash_pars_fragment:km,alphamap_fragment:Om,alphamap_pars_fragment:zm,alphatest_fragment:Bm,alphatest_pars_fragment:Hm,aomap_fragment:Vm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:Ym,beginnormal_vertex:qm,bsdfs:Zm,iridescence_fragment:jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:rg,common:sg,cube_uv_reflection_fragment:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:_g,fog_fragment:bg,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Ag,lights_toon_fragment:Pg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Ng,lights_fragment_maps:Fg,lights_fragment_end:kg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:Hg,map_fragment:Vg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Zg,morphcolor_vertex:jg,morphnormal_vertex:$g,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:x0,shadowmap_vertex:v0,shadowmask_pars_fragment:_0,skinbase_vertex:b0,skinning_pars_vertex:M0,skinning_vertex:w0,skinnormal_vertex:S0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:R0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:k0,backgroundCube_frag:O0,cube_vert:z0,cube_frag:B0,depth_vert:H0,depth_frag:V0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:q0,linedashed_frag:Z0,meshbasic_vert:j0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:Q0,meshmatcap_frag:ty,meshnormal_vert:ey,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:ry,meshphysical_vert:sy,meshphysical_frag:oy,meshtoon_vert:ay,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},Dt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Kn={basic:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:un([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:un([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:un([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:un([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:un([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:un([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:un([Dt.common,Dt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:un([Dt.lights,Dt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Kn.physical={uniforms:un([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Uo={r:0,b:0,g:0},Qi=new ti,my=new Pe;function gy(n,t,e,i,r,s,o){let a=new he(0),l=s===!0?0:1,c,u,p=null,d=0,m=null;function f(R){let C=R.isScene===!0?R.background:null;return C&&C.isTexture&&(C=(R.backgroundBlurriness>0?e:t).get(C)),C}function b(R){let C=!1,T=f(R);T===null?g(a,l):T&&T.isColor&&(g(T,1),C=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,C){let T=f(C);T&&(T.isCubeTexture||T.mapping===ua)?(u===void 0&&(u=new be(new cr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:$r(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qi.copy(C.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(Qi)),u.material.toneMapped=ye.getTransfer(T.colorSpace)!==Ce,(p!==T||d!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=T,d=T.version,m=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new be(new Kr(2,2),new ei({name:"BackgroundMaterial",uniforms:$r(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ye.getTransfer(T.colorSpace)!==Ce,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||d!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,p=T,d=T.version,m=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function g(R,C){R.getRGB(Uo,Pd(n)),i.buffers.color.setClear(Uo.r,Uo.g,Uo.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(R,C=1){a.set(R),l=C,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(a,l)},render:b,addToRenderList:y}}function yy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(x,M,U,H,E){let h=!1,_=p(H,U,M);s!==_&&(s=_,c(s.object)),h=m(x,H,U,E),h&&f(x,H,U,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(h||o)&&(o=!1,T(x,M,U,H),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function p(x,M,U){let H=U.wireframe===!0,E=i[x.id];E===void 0&&(E={},i[x.id]=E);let h=E[M.id];h===void 0&&(h={},E[M.id]=h);let _=h[H];return _===void 0&&(_=d(l()),h[H]=_),_}function d(x){let M=[],U=[],H=[];for(let E=0;E<e;E++)M[E]=0,U[E]=0,H[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:U,attributeDivisors:H,object:x,attributes:{},index:null}}function m(x,M,U,H){let E=s.attributes,h=M.attributes,_=0,I=U.getAttributes();for(let A in I)if(I[A].location>=0){let v=E[A],G=h[A];if(G===void 0&&(A==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),A==="instanceColor"&&x.instanceColor&&(G=x.instanceColor)),v===void 0||v.attribute!==G||G&&v.data!==G.data)return!0;_++}return s.attributesNum!==_||s.index!==H}function f(x,M,U,H){let E={},h=M.attributes,_=0,I=U.getAttributes();for(let A in I)if(I[A].location>=0){let v=h[A];v===void 0&&(A==="instanceMatrix"&&x.instanceMatrix&&(v=x.instanceMatrix),A==="instanceColor"&&x.instanceColor&&(v=x.instanceColor));let G={};G.attribute=v,v&&v.data&&(G.data=v.data),E[A]=G,_++}s.attributes=E,s.attributesNum=_,s.index=H}function b(){let x=s.newAttributes;for(let M=0,U=x.length;M<U;M++)x[M]=0}function y(x){g(x,0)}function g(x,M){let U=s.newAttributes,H=s.enabledAttributes,E=s.attributeDivisors;U[x]=1,H[x]===0&&(n.enableVertexAttribArray(x),H[x]=1),E[x]!==M&&(n.vertexAttribDivisor(x,M),E[x]=M)}function R(){let x=s.newAttributes,M=s.enabledAttributes;for(let U=0,H=M.length;U<H;U++)M[U]!==x[U]&&(n.disableVertexAttribArray(U),M[U]=0)}function C(x,M,U,H,E,h,_){_===!0?n.vertexAttribIPointer(x,M,U,E,h):n.vertexAttribPointer(x,M,U,H,E,h)}function T(x,M,U,H){b();let E=H.attributes,h=U.getAttributes(),_=M.defaultAttributeValues;for(let I in h){let A=h[I];if(A.location>=0){let N=E[I];if(N===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(N=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(N=x.instanceColor)),N!==void 0){let v=N.normalized,G=N.itemSize,q=t.get(N);if(q===void 0)continue;let $=q.buffer,X=q.type,J=q.bytesPerElement,tt=X===n.INT||X===n.UNSIGNED_INT||N.gpuType===Bc;if(N.isInterleavedBufferAttribute){let vt=N.data,pt=vt.stride,bt=N.offset;if(vt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<A.locationSize;Nt++)g(A.location+Nt,vt.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Nt=0;Nt<A.locationSize;Nt++)y(A.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Nt=0;Nt<A.locationSize;Nt++)C(A.location+Nt,G/A.locationSize,X,v,pt*J,(bt+G/A.locationSize*Nt)*J,tt)}else{if(N.isInstancedBufferAttribute){for(let vt=0;vt<A.locationSize;vt++)g(A.location+vt,N.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let vt=0;vt<A.locationSize;vt++)y(A.location+vt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let vt=0;vt<A.locationSize;vt++)C(A.location+vt,G/A.locationSize,X,v,G*J,G/A.locationSize*vt*J,tt)}}else if(_!==void 0){let v=_[I];if(v!==void 0)switch(v.length){case 2:n.vertexAttrib2fv(A.location,v);break;case 3:n.vertexAttrib3fv(A.location,v);break;case 4:n.vertexAttrib4fv(A.location,v);break;default:n.vertexAttrib1fv(A.location,v)}}}}R()}function D(){P();for(let x in i){let M=i[x];for(let U in M){let H=M[U];for(let E in H)u(H[E].object),delete H[E];delete M[U]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;let M=i[x.id];for(let U in M){let H=M[U];for(let E in H)u(H[E].object),delete H[E];delete M[U]}delete i[x.id]}function w(x){for(let M in i){let U=i[M];if(U[x.id]===void 0)continue;let H=U[x.id];for(let E in H)u(H[E].object),delete H[E];delete U[x.id]}}function P(){O(),o=!0,s!==r&&(s=r,c(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:O,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:y,disableUnusedAttributes:R}}function xy(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,p){p!==0&&(n.drawArraysInstanced(i,c,u,p),e.update(u,i,p))}function a(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,p);let m=0;for(let f=0;f<p;f++)m+=u[f];e.update(m,i,1)}function l(c,u,p,d){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<c.length;f++)o(c[f],u[f],d[f]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,p);let f=0;for(let b=0;b<p;b++)f+=u[b];for(let b=0;b<d.length;b++)e.update(f,i,d[b])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vy(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Gn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let P=w===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==yi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pi&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=f>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:f,maxTextureSize:b,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:D,maxSamples:S}}function _y(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Hn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||i!==0||r;return r=d,i=p.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,m){let f=p.clippingPlanes,b=p.clipIntersection,y=p.clipShadows,g=n.get(p);if(!r||f===null||f.length===0||s&&!y)s?u(null):c();else{let R=s?0:i,C=R*4,T=g.clippingState||null;l.value=T,T=u(f,d,C,m);for(let D=0;D!==C;++D)T[D]=e[D];g.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,d,m,f){let b=p!==null?p.length:0,y=null;if(b!==0){if(y=l.value,f!==!0||y===null){let g=m+b*4,R=d.matrixWorldInverse;a.getNormalMatrix(R),(y===null||y.length<g)&&(y=new Float32Array(g));for(let C=0,T=m;C!==b;++C,T+=4)o.copy(p[C]).applyMatrix4(R,a),o.normal.toArray(y,T),y[T+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function by(n){let t=new WeakMap;function e(o,a){return a===Nl?o.mapping=Yr:a===Fl&&(o.mapping=qr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nl||a===Fl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Jr=class extends ea{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Br=4,zu=[.125,.215,.35,.446,.526,.582],rr=20,xl=new Jr,Bu=new he,vl=null,_l=0,bl=0,Ml=!1,er=(1+Math.sqrt(5))/2,Or=1/er,Hu=[new Q(-er,Or,0),new Q(er,Or,0),new Q(-Or,0,er),new Q(Or,0,er),new Q(0,er,-Or),new Q(0,er,Or),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,_l,bl),this._renderer.xr.enabled=Ml,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yr||t.mapping===qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ws,format:Gn,colorSpace:Hi,depthBuffer:!1},r=Vu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(s)),this._blurMaterial=wy(s,t,e)}return r}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,i,r){let a=new yn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Bu),u.toneMapping=ki,u.autoClear=!1;let m=new zi({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),f=new be(new cr,m),b=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,b=!0):(m.color.copy(Bu),b=!0);for(let g=0;g<6;g++){let R=g%3;R===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):R===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let C=this._cubeSize;No(r,R*C,g>2?C:0,C,C),u.setRenderTarget(r),b&&u.render(f,a),u.render(t,a)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Yr||t.mapping===qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,xl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hu[(r-s-1)%Hu.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new be(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*rr-1),b=s/f,y=isFinite(s)?1+Math.floor(u*b):rr;y>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${rr}`);let g=[],R=0;for(let w=0;w<rr;++w){let P=w/b,O=Math.exp(-P*P/2);g.push(O),w===0?R+=O:w<y&&(R+=2*O)}for(let w=0;w<g.length;w++)g[w]=g[w]/R;d.envMap.value=t.texture,d.samples.value=y,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:C}=this;d.dTheta.value=f,d.mipInt.value=C-i;let T=this._sizeLods[r],D=3*T*(r>C-Br?r-C+Br:0),S=4*(this._cubeSize-T);No(e,D,S,3*T,2*T),l.setRenderTarget(e),l.render(p,xl)}};function My(n){let t=[],e=[],i=[],r=n,s=n-Br+1+zu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Br?l=zu[o-n+Br-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,p=1+c,d=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,f=6,b=3,y=2,g=1,R=new Float32Array(b*f*m),C=new Float32Array(y*f*m),T=new Float32Array(g*f*m);for(let S=0;S<m;S++){let w=S%3*2/3-1,P=S>2?0:-1,O=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];R.set(O,b*f*S),C.set(d,y*f*S);let x=[S,S,S,S,S,S];T.set(x,g*f*S)}let D=new _i;D.setAttribute("position",new Ke(R,b)),D.setAttribute("uv",new Ke(C,y)),D.setAttribute("faceIndex",new Ke(T,g)),t.push(D),r>Br&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vu(n,t,e){let i=new vi(n,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function wy(n,t,e){let i=new Float32Array(rr),r=new Q(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Gu(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Wu(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Sy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nl||l===Fl,u=l===Yr||l===qr;if(c||u){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Qr(n)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new Qr(n)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",s),p.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ty(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Go("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ey(n,t,e,i){let r={},s=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let b=d.morphAttributes[f];for(let y=0,g=b.length;y<g;y++)t.remove(b[y])}d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(t.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER);let m=p.morphAttributes;for(let f in m){let b=m[f];for(let y=0,g=b.length;y<g;y++)t.update(b[y],n.ARRAY_BUFFER)}}function c(p){let d=[],m=p.index,f=p.attributes.position,b=0;if(m!==null){let R=m.array;b=m.version;for(let C=0,T=R.length;C<T;C+=3){let D=R[C+0],S=R[C+1],w=R[C+2];d.push(D,S,S,w,w,D)}}else if(f!==void 0){let R=f.array;b=f.version;for(let C=0,T=R.length/3-1;C<T;C+=3){let D=C+0,S=C+1,w=C+2;d.push(D,S,S,w,w,D)}}else return;let y=new(Ad(d)?ta:Qo)(d,1);y.version=b;let g=s.get(p);g&&t.remove(g),s.set(p,y)}function u(p){let d=s.get(p);if(d){let m=p.index;m!==null&&d.version<m.version&&c(p)}else c(p);return s.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function Ay(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*o),e.update(m,i,1)}function c(d,m,f){f!==0&&(n.drawElementsInstanced(i,m,s,d*o,f),e.update(m,i,f))}function u(d,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,f);let y=0;for(let g=0;g<f;g++)y+=m[g];e.update(y,i,1)}function p(d,m,f,b){if(f===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<d.length;g++)c(d[g]/o,m[g],b[g]);else{y.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,b,0,f);let g=0;for(let R=0;R<f;R++)g+=m[R];for(let R=0;R<b.length;R++)e.update(g,i,b[R])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function Cy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Py(n,t,e){let i=new WeakMap,r=new _e;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==p){let O=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],C=0;m===!0&&(C=1),f===!0&&(C=2),b===!0&&(C=3);let T=a.attributes.position.count*C,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*D*4*p),w=new Ko(S,T,D,p);w.type=pi,w.needsUpdate=!0;let P=C*4;for(let x=0;x<p;x++){let M=y[x],U=g[x],H=R[x],E=T*D*4*x;for(let h=0;h<M.count;h++){let _=h*P;m===!0&&(r.fromBufferAttribute(M,h),S[E+_+0]=r.x,S[E+_+1]=r.y,S[E+_+2]=r.z,S[E+_+3]=0),f===!0&&(r.fromBufferAttribute(U,h),S[E+_+4]=r.x,S[E+_+5]=r.y,S[E+_+6]=r.z,S[E+_+7]=0),b===!0&&(r.fromBufferAttribute(H,h),S[E+_+8]=r.x,S[E+_+9]=r.y,S[E+_+10]=r.z,S[E+_+11]=H.itemSize===4?r.w:1)}}d={count:p,texture:w,size:new oe(T,D)},i.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let f=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Ry(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,p=t.get(l,u);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return p}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ia=class extends Tn{constructor(t,e,i,r,s,o,a,l,c,u=Vr){if(u!==Vr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vr&&(i=ar),i===void 0&&u===jr&&(i=Zr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new Tn,Xu=new ia(1,1),Ld=new Ko,Dd=new pc,Ud=new na,Yu=[],qu=[],Zu=new Float32Array(16),ju=new Float32Array(9),$u=new Float32Array(4);function is(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fa(n,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function Ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),Xe(e,i)}}function Fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;ju.set(i),n.uniformMatrix3fv(this.addr,!1,ju),Xe(e,i)}}function ky(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Zu.set(i),n.uniformMatrix4fv(this.addr,!1,Zu),Xe(e,i)}}function Oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function Vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Yy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xu.compareFunction=Td,s=Xu):s=Id,e.setTexture2D(t||s,r)}function qy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Dd,r)}function Zy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Ud,r)}function jy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ld,r)}function $y(n){switch(n){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return Ny;case 35675:return Fy;case 35676:return ky;case 5124:case 35670:return Oy;case 35667:case 35671:return zy;case 35668:case 35672:return By;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return jy}}function Ky(n,t){n.uniform1fv(this.addr,t)}function Jy(n,t){let e=is(t,this.size,2);n.uniform2fv(this.addr,e)}function Qy(n,t){let e=is(t,this.size,3);n.uniform3fv(this.addr,e)}function tx(n,t){let e=is(t,this.size,4);n.uniform4fv(this.addr,e)}function ex(n,t){let e=is(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nx(n,t){let e=is(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ix(n,t){let e=is(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rx(n,t){n.uniform1iv(this.addr,t)}function sx(n,t){n.uniform2iv(this.addr,t)}function ox(n,t){n.uniform3iv(this.addr,t)}function ax(n,t){n.uniform4iv(this.addr,t)}function lx(n,t){n.uniform1uiv(this.addr,t)}function cx(n,t){n.uniform2uiv(this.addr,t)}function hx(n,t){n.uniform3uiv(this.addr,t)}function ux(n,t){n.uniform4uiv(this.addr,t)}function dx(n,t,e){let i=this.cache,r=t.length,s=fa(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Id,s[o])}function fx(n,t,e){let i=this.cache,r=t.length,s=fa(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Dd,s[o])}function px(n,t,e){let i=this.cache,r=t.length,s=fa(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ud,s[o])}function mx(n,t,e){let i=this.cache,r=t.length,s=fa(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ld,s[o])}function gx(n){switch(n){case 5126:return Ky;case 35664:return Jy;case 35665:return Qy;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$y(e.type)}},xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function yx(n,t,e){let i=n.name,r=i.length;for(wl.lastIndex=0;;){let s=wl.exec(i),o=wl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ku(e,c===void 0?new yc(a,n,t):new xc(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new vc(a),Ku(e,p)),e=p}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);yx(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xx=37297,vx=0;function _x(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function bx(n){let t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(n),i;switch(t===e?i="":t===qo&&e===Yo?i="LinearDisplayP3ToLinearSRGB":t===Yo&&e===qo&&(i="LinearSRGBToLinearDisplayP3"),n){case Hi:case da:return[i,"LinearTransferOETF"];case Rn:case Yc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+_x(n.getShaderSource(t),o)}else return r}function Mx(n,t){let e=bx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wx(n,t){let e;switch(t){case Lp:e="Linear";break;case Dp:e="Reinhard";break;case Up:e="Cineon";break;case Np:e="ACESFilmic";break;case kp:e="AgX";break;case Op:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new Q;function Sx(){ye.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Ex(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ax(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ds(n){return n!==""}function td(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(Cx,Rx)}var Px=new Map;function Rx(n,t){let e=le[t];if(e===void 0){let i=Px.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(Ix,Lx)}function Lx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function id(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Dx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===up?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case qr:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qr&&(t="ENVMAP_MODE_REFRACTION"),t}function Fx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Ip:t="ENVMAP_BLENDING_ADD";break}return t}function kx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ox(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Dx(e),c=Ux(e),u=Nx(e),p=Fx(e),d=kx(e),m=Tx(e),f=Ex(s),b=r.createProgram(),y,g,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ds).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ds).join(`
`),g.length>0&&(g+=`
`)):(y=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?le.tonemapping_pars_fragment:"",e.toneMapping!==ki?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=_c(o),o=td(o,e),o=ed(o,e),a=_c(a),a=td(a,e),a=ed(a,e),o=nd(o),a=nd(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let C=R+y+o,T=R+g+a,D=Ju(r,r.VERTEX_SHADER,C),S=Ju(r,r.FRAGMENT_SHADER,T);r.attachShader(b,D),r.attachShader(b,S),e.index0AttributeName!==void 0?r.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(M){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(b).trim(),H=r.getShaderInfoLog(D).trim(),E=r.getShaderInfoLog(S).trim(),h=!0,_=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(h=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,D,S);else{let I=Qu(r,D,"vertex"),A=Qu(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+I+`
`+A)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||E==="")&&(_=!1);_&&(M.diagnostics={runnable:h,programLog:U,vertexShader:{log:H,prefix:y},fragmentShader:{log:E,prefix:g}})}r.deleteShader(D),r.deleteShader(S),P=new Wr(r,b),O=Ax(r,b)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let O;this.getAttributes=function(){return O===void 0&&w(this),O};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(b,xx)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=S,this}var zx=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Bx(n,t,e,i,r,s,o){let a=new Jo,l=new bc,c=new Set,u=[],p=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,m=r.vertexTextures,f=r.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,U,H,E){let h=H.fog,_=E.geometry,I=x.isMeshStandardMaterial?H.environment:null,A=(x.isMeshStandardMaterial?e:t).get(x.envMap||I),N=A&&A.mapping===ua?A.image.height:null,v=b[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let G=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,q=G!==void 0?G.length:0,$=0;_.morphAttributes.position!==void 0&&($=1),_.morphAttributes.normal!==void 0&&($=2),_.morphAttributes.color!==void 0&&($=3);let X,J,tt,vt;if(v){let Jt=Kn[v];X=Jt.vertexShader,J=Jt.fragmentShader}else X=x.vertexShader,J=x.fragmentShader,l.update(x),tt=l.getVertexShaderID(x),vt=l.getFragmentShaderID(x);let pt=n.getRenderTarget(),bt=E.isInstancedMesh===!0,Nt=E.isBatchedMesh===!0,Yt=!!x.map,Ft=!!x.matcap,V=!!A,Kt=!!x.aoMap,zt=!!x.lightMap,Ut=!!x.bumpMap,Tt=!!x.normalMap,qt=!!x.displacementMap,Ot=!!x.emissiveMap,z=!!x.metalnessMap,L=!!x.roughnessMap,K=x.anisotropy>0,at=x.clearcoat>0,ht=x.dispersion>0,ot=x.iridescence>0,_t=x.sheen>0,mt=x.transmission>0,st=K&&!!x.anisotropyMap,wt=at&&!!x.clearcoatMap,lt=at&&!!x.clearcoatNormalMap,dt=at&&!!x.clearcoatRoughnessMap,At=ot&&!!x.iridescenceMap,Pt=ot&&!!x.iridescenceThicknessMap,Rt=_t&&!!x.sheenColorMap,ne=_t&&!!x.sheenRoughnessMap,Gt=!!x.specularMap,re=!!x.specularColorMap,Z=!!x.specularIntensityMap,Mt=mt&&!!x.transmissionMap,et=mt&&!!x.thicknessMap,ut=!!x.gradientMap,ft=!!x.alphaMap,yt=x.alphaTest>0,St=!!x.alphaHash,Zt=!!x.extensions,jt=ki;x.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(jt=n.toneMapping);let $t={shaderID:v,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:J,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&E._colorsTexture!==null,instancing:bt,instancingColor:bt&&E.instanceColor!==null,instancingMorph:bt&&E.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Hi,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:Ft,envMap:V,envMapMode:V&&A.mapping,envMapCubeUVHeight:N,aoMap:Kt,lightMap:zt,bumpMap:Ut,normalMap:Tt,displacementMap:m&&qt,emissiveMap:Ot,normalMapObjectSpace:Tt&&x.normalMapType===Vp,normalMapTangentSpace:Tt&&x.normalMapType===Sd,metalnessMap:z,roughnessMap:L,anisotropy:K,anisotropyMap:st,clearcoat:at,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:dt,dispersion:ht,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:Pt,sheen:_t,sheenColorMap:Rt,sheenRoughnessMap:ne,specularMap:Gt,specularColorMap:re,specularIntensityMap:Z,transmission:mt,transmissionMap:Mt,thicknessMap:et,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Hr&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:St,combine:x.combine,mapUv:Yt&&y(x.map.channel),aoMapUv:Kt&&y(x.aoMap.channel),lightMapUv:zt&&y(x.lightMap.channel),bumpMapUv:Ut&&y(x.bumpMap.channel),normalMapUv:Tt&&y(x.normalMap.channel),displacementMapUv:qt&&y(x.displacementMap.channel),emissiveMapUv:Ot&&y(x.emissiveMap.channel),metalnessMapUv:z&&y(x.metalnessMap.channel),roughnessMapUv:L&&y(x.roughnessMap.channel),anisotropyMapUv:st&&y(x.anisotropyMap.channel),clearcoatMapUv:wt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:lt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&y(x.sheenRoughnessMap.channel),specularMapUv:Gt&&y(x.specularMap.channel),specularColorMapUv:re&&y(x.specularColorMap.channel),specularIntensityMapUv:Z&&y(x.specularIntensityMap.channel),transmissionMapUv:Mt&&y(x.transmissionMap.channel),thicknessMapUv:et&&y(x.thicknessMap.channel),alphaMapUv:ft&&y(x.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(Tt||K),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!_.attributes.uv&&(Yt||ft),fog:!!h,useFog:x.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:d,skinning:E.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function R(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)M.push(U),M.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(C(M,x),T(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function C(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function T(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),x.push(a.mask)}function D(x){let M=b[x.type],U;if(M){let H=Kn[M];U=Rm.clone(H.uniforms)}else U=x.uniforms;return U}function S(x,M){let U;for(let H=0,E=u.length;H<E;H++){let h=u[H];if(h.cacheKey===M){U=h,++U.usedTimes;break}}return U===void 0&&(U=new Ox(n,M,x,s),u.push(U)),U}function w(x){if(--x.usedTimes===0){let M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),x.destroy()}}function P(x){l.remove(x)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:R,getUniforms:D,acquireProgram:S,releaseProgram:w,releaseShaderCache:P,programs:u,dispose:O}}function Hx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Vx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(p,d,m,f,b,y){let g=n[t];return g===void 0?(g={id:p.id,object:p,geometry:d,material:m,groupOrder:f,renderOrder:p.renderOrder,z:b,group:y},n[t]=g):(g.id=p.id,g.object=p,g.geometry=d,g.material=m,g.groupOrder=f,g.renderOrder=p.renderOrder,g.z=b,g.group=y),t++,g}function a(p,d,m,f,b,y){let g=o(p,d,m,f,b,y);m.transmission>0?i.push(g):m.transparent===!0?r.push(g):e.push(g)}function l(p,d,m,f,b,y){let g=o(p,d,m,f,b,y);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):e.unshift(g)}function c(p,d){e.length>1&&e.sort(p||Vx),i.length>1&&i.sort(d||rd),r.length>1&&r.sort(d||rd)}function u(){for(let p=t,d=n.length;p<d;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Gx(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new sd,n.set(i,[o])):r>=s.length?(o=new sd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new he};break;case"SpotLight":e={position:new Q,direction:new Q,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function Xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Yx=0;function qx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zx(n){let t=new Wx,e=Xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let r=new Q,s=new Pe,o=new Pe;function a(c){let u=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let m=0,f=0,b=0,y=0,g=0,R=0,C=0,T=0,D=0,S=0,w=0;c.sort(qx);for(let O=0,x=c.length;O<x;O++){let M=c[O],U=M.color,H=M.intensity,E=M.distance,h=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=U.r*H,p+=U.g*H,d+=U.b*H;else if(M.isLightProbe){for(let _=0;_<9;_++)i.probe[_].addScaledVector(M.sh.coefficients[_],H);w++}else if(M.isDirectionalLight){let _=t.get(M);if(_.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let I=M.shadow,A=e.get(M);A.shadowIntensity=I.intensity,A.shadowBias=I.bias,A.shadowNormalBias=I.normalBias,A.shadowRadius=I.radius,A.shadowMapSize=I.mapSize,i.directionalShadow[m]=A,i.directionalShadowMap[m]=h,i.directionalShadowMatrix[m]=M.shadow.matrix,R++}i.directional[m]=_,m++}else if(M.isSpotLight){let _=t.get(M);_.position.setFromMatrixPosition(M.matrixWorld),_.color.copy(U).multiplyScalar(H),_.distance=E,_.coneCos=Math.cos(M.angle),_.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),_.decay=M.decay,i.spot[b]=_;let I=M.shadow;if(M.map&&(i.spotLightMap[D]=M.map,D++,I.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[b]=I.matrix,M.castShadow){let A=e.get(M);A.shadowIntensity=I.intensity,A.shadowBias=I.bias,A.shadowNormalBias=I.normalBias,A.shadowRadius=I.radius,A.shadowMapSize=I.mapSize,i.spotShadow[b]=A,i.spotShadowMap[b]=h,T++}b++}else if(M.isRectAreaLight){let _=t.get(M);_.color.copy(U).multiplyScalar(H),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),i.rectArea[y]=_,y++}else if(M.isPointLight){let _=t.get(M);if(_.color.copy(M.color).multiplyScalar(M.intensity),_.distance=M.distance,_.decay=M.decay,M.castShadow){let I=M.shadow,A=e.get(M);A.shadowIntensity=I.intensity,A.shadowBias=I.bias,A.shadowNormalBias=I.normalBias,A.shadowRadius=I.radius,A.shadowMapSize=I.mapSize,A.shadowCameraNear=I.camera.near,A.shadowCameraFar=I.camera.far,i.pointShadow[f]=A,i.pointShadowMap[f]=h,i.pointShadowMatrix[f]=M.shadow.matrix,C++}i.point[f]=_,f++}else if(M.isHemisphereLight){let _=t.get(M);_.skyColor.copy(M.color).multiplyScalar(H),_.groundColor.copy(M.groundColor).multiplyScalar(H),i.hemi[g]=_,g++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==m||P.pointLength!==f||P.spotLength!==b||P.rectAreaLength!==y||P.hemiLength!==g||P.numDirectionalShadows!==R||P.numPointShadows!==C||P.numSpotShadows!==T||P.numSpotMaps!==D||P.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=f,i.hemi.length=g,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=T+D-S,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,P.directionalLength=m,P.pointLength=f,P.spotLength=b,P.rectAreaLength=y,P.hemiLength=g,P.numDirectionalShadows=R,P.numPointShadows=C,P.numSpotShadows=T,P.numSpotMaps=D,P.numLightProbes=w,i.version=Yx++)}function l(c,u){let p=0,d=0,m=0,f=0,b=0,y=u.matrixWorldInverse;for(let g=0,R=c.length;g<R;g++){let C=c[g];if(C.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),p++}else if(C.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),m++}else if(C.isRectAreaLight){let T=i.rectArea[f];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(y),o.identity(),s.copy(C.matrixWorld),s.premultiply(y),o.extractRotation(s),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),f++}else if(C.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(y),d++}else if(C.isHemisphereLight){let T=i.hemi[b];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(y),b++}}}return{setup:a,setupView:l,state:i}}function od(n){let t=new Zx(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function jx(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new od(n),t.set(r,[a])):s>=o.length?(a=new od(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wc=class extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function Jx(n,t,e){let i=new Hs,r=new oe,s=new oe,o=new _e,a=new wc({depthPacking:Hp}),l=new Sc,c={},u=e.maxTextureSize,p={[Oi]:sn,[sn]:Oi,[fi]:fi},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:$x,fragmentShader:Kx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new _i;f.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new be(f,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let g=this.type;this.render=function(S,w,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||S.length===0)return;let O=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Fi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==di&&this.type===di,E=g===di&&this.type!==di;for(let h=0,_=S.length;h<_;h++){let I=S[h],A=I.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;r.copy(A.mapSize);let N=A.getFrameExtents();if(r.multiply(N),s.copy(A.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,A.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,A.mapSize.y=s.y)),A.map===null||H===!0||E===!0){let G=this.type!==di?{minFilter:In,magFilter:In}:{};A.map!==null&&A.map.dispose(),A.map=new vi(r.x,r.y,G),A.map.texture.name=I.name+".shadowMap",A.camera.updateProjectionMatrix()}n.setRenderTarget(A.map),n.clear();let v=A.getViewportCount();for(let G=0;G<v;G++){let q=A.getViewport(G);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(o),A.updateMatrices(I,G),i=A.getFrustum(),T(w,P,A.camera,I,this.type)}A.isPointLightShadow!==!0&&this.type===di&&R(A,P),A.needsUpdate=!1}g=this.type,y.needsUpdate=!1,n.setRenderTarget(O,x,M)};function R(S,w){let P=t.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vi(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,b,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,P,m,b,null)}function C(S,w,P,O){let x=null,M=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)x=M;else if(x=P.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=x.uuid,H=w.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let h=E[H];h===void 0&&(h=x.clone(),E[H]=h,w.addEventListener("dispose",D)),x=h}if(x.visible=w.visible,x.wireframe=w.wireframe,O===di?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:p[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=n.properties.get(x);U.light=P}return x}function T(S,w,P,O,x){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===di)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let H=t.update(S),E=S.material;if(Array.isArray(E)){let h=H.groups;for(let _=0,I=h.length;_<I;_++){let A=h[_],N=E[A.materialIndex];if(N&&N.visible){let v=C(S,N,O,x);S.onBeforeShadow(n,S,w,P,H,v,A),n.renderBufferDirect(P,null,H,v,S,A),S.onAfterShadow(n,S,w,P,H,v,A)}}}else if(E.visible){let h=C(S,E,O,x);S.onBeforeShadow(n,S,w,P,H,h,null),n.renderBufferDirect(P,null,H,h,S,null),S.onAfterShadow(n,S,w,P,H,h,null)}}let U=S.children;for(let H=0,E=U.length;H<E;H++)T(U[H],w,P,O,x)}function D(S){S.target.removeEventListener("dispose",D);for(let P in c){let O=c[P],x=S.target.uuid;x in O&&(O[x].dispose(),delete O[x])}}}var Qx={[Cl]:Pl,[Rl]:Dl,[Il]:Ul,[Xr]:Ll,[Pl]:Cl,[Dl]:Rl,[Ul]:Il,[Ll]:Xr};function tv(n){function t(){let Z=!1,Mt=new _e,et=null,ut=new _e(0,0,0,0);return{setMask:function(ft){et!==ft&&!Z&&(n.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){Z=ft},setClear:function(ft,yt,St,Zt,jt){jt===!0&&(ft*=Zt,yt*=Zt,St*=Zt),Mt.set(ft,yt,St,Zt),ut.equals(Mt)===!1&&(n.clearColor(ft,yt,St,Zt),ut.copy(Mt))},reset:function(){Z=!1,et=null,ut.set(-1,0,0,0)}}}function e(){let Z=!1,Mt=!1,et=null,ut=null,ft=null;return{setReversed:function(yt){Mt=yt},setTest:function(yt){yt?tt(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(yt){et!==yt&&!Z&&(n.depthMask(yt),et=yt)},setFunc:function(yt){if(Mt&&(yt=Qx[yt]),ut!==yt){switch(yt){case Cl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=yt}},setLocked:function(yt){Z=yt},setClear:function(yt){ft!==yt&&(n.clearDepth(yt),ft=yt)},reset:function(){Z=!1,et=null,ut=null,ft=null}}}function i(){let Z=!1,Mt=null,et=null,ut=null,ft=null,yt=null,St=null,Zt=null,jt=null;return{setTest:function($t){Z||($t?tt(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function($t){Mt!==$t&&!Z&&(n.stencilMask($t),Mt=$t)},setFunc:function($t,Jt,It){(et!==$t||ut!==Jt||ft!==It)&&(n.stencilFunc($t,Jt,It),et=$t,ut=Jt,ft=It)},setOp:function($t,Jt,It){(yt!==$t||St!==Jt||Zt!==It)&&(n.stencilOp($t,Jt,It),yt=$t,St=Jt,Zt=It)},setLocked:function($t){Z=$t},setClear:function($t){jt!==$t&&(n.clearStencil($t),jt=$t)},reset:function(){Z=!1,Mt=null,et=null,ut=null,ft=null,yt=null,St=null,Zt=null,jt=null}}}let r=new t,s=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},p=new WeakMap,d=[],m=null,f=!1,b=null,y=null,g=null,R=null,C=null,T=null,D=null,S=new he(0,0,0),w=0,P=!1,O=null,x=null,M=null,U=null,H=null,E=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,_=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(_=parseFloat(/^WebGL (\d)/.exec(I)[1]),h=_>=1):I.indexOf("OpenGL ES")!==-1&&(_=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),h=_>=2);let A=null,N={},v=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),q=new _e().fromArray(v),$=new _e().fromArray(G);function X(Z,Mt,et,ut){let ft=new Uint8Array(4),yt=n.createTexture();n.bindTexture(Z,yt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<et;St++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(Mt+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return yt}let J={};J[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),s.setFunc(Xr),zt(!1),Ut(uu),tt(n.CULL_FACE),V(Fi);function tt(Z){c[Z]!==!0&&(n.enable(Z),c[Z]=!0)}function vt(Z){c[Z]!==!1&&(n.disable(Z),c[Z]=!1)}function pt(Z,Mt){return u[Z]!==Mt?(n.bindFramebuffer(Z,Mt),u[Z]=Mt,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function bt(Z,Mt){let et=d,ut=!1;if(Z){et=p.get(Mt),et===void 0&&(et=[],p.set(Mt,et));let ft=Z.textures;if(et.length!==ft.length||et[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,St=ft.length;yt<St;yt++)et[yt]=n.COLOR_ATTACHMENT0+yt;et.length=ft.length,ut=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ut=!0);ut&&n.drawBuffers(et)}function Nt(Z){return m!==Z?(n.useProgram(Z),m=Z,!0):!1}let Yt={[nr]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};Yt[mp]=n.MIN,Yt[gp]=n.MAX;let Ft={[yp]:n.ZERO,[xp]:n.ONE,[vp]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function V(Z,Mt,et,ut,ft,yt,St,Zt,jt,$t){if(Z===Fi){f===!0&&(vt(n.BLEND),f=!1);return}if(f===!1&&(tt(n.BLEND),f=!0),Z!==dp){if(Z!==b||$t!==P){if((y!==nr||C!==nr)&&(n.blendEquation(n.FUNC_ADD),y=nr,C=nr),$t)switch(Z){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}g=null,R=null,T=null,D=null,S.set(0,0,0),w=0,b=Z,P=$t}return}ft=ft||Mt,yt=yt||et,St=St||ut,(Mt!==y||ft!==C)&&(n.blendEquationSeparate(Yt[Mt],Yt[ft]),y=Mt,C=ft),(et!==g||ut!==R||yt!==T||St!==D)&&(n.blendFuncSeparate(Ft[et],Ft[ut],Ft[yt],Ft[St]),g=et,R=ut,T=yt,D=St),(Zt.equals(S)===!1||jt!==w)&&(n.blendColor(Zt.r,Zt.g,Zt.b,jt),S.copy(Zt),w=jt),b=Z,P=!1}function Kt(Z,Mt){Z.side===fi?vt(n.CULL_FACE):tt(n.CULL_FACE);let et=Z.side===sn;Mt&&(et=!et),zt(et),Z.blending===Hr&&Z.transparent===!1?V(Fi):V(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),s.setFunc(Z.depthFunc),s.setTest(Z.depthTest),s.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ut=Z.stencilWrite;o.setTest(ut),ut&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),qt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(Z){O!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),O=Z)}function Ut(Z){Z!==cp?(tt(n.CULL_FACE),Z!==x&&(Z===uu?n.cullFace(n.BACK):Z===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),x=Z}function Tt(Z){Z!==M&&(h&&n.lineWidth(Z),M=Z)}function qt(Z,Mt,et){Z?(tt(n.POLYGON_OFFSET_FILL),(U!==Mt||H!==et)&&(n.polygonOffset(Mt,et),U=Mt,H=et)):vt(n.POLYGON_OFFSET_FILL)}function Ot(Z){Z?tt(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function z(Z){Z===void 0&&(Z=n.TEXTURE0+E-1),A!==Z&&(n.activeTexture(Z),A=Z)}function L(Z,Mt,et){et===void 0&&(A===null?et=n.TEXTURE0+E-1:et=A);let ut=N[et];ut===void 0&&(ut={type:void 0,texture:void 0},N[et]=ut),(ut.type!==Z||ut.texture!==Mt)&&(A!==et&&(n.activeTexture(et),A=et),n.bindTexture(Z,Mt||J[Z]),ut.type=Z,ut.texture=Mt)}function K(){let Z=N[A];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function st(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pt(Z){q.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),q.copy(Z))}function Rt(Z){$.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),$.copy(Z))}function ne(Z,Mt){let et=l.get(Mt);et===void 0&&(et=new WeakMap,l.set(Mt,et));let ut=et.get(Z);ut===void 0&&(ut=n.getUniformBlockIndex(Mt,Z.name),et.set(Z,ut))}function Gt(Z,Mt){let ut=l.get(Mt).get(Z);a.get(Mt)!==ut&&(n.uniformBlockBinding(Mt,ut,Z.__bindingPointIndex),a.set(Mt,ut))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},A=null,N={},u={},p=new WeakMap,d=[],m=null,f=!1,b=null,y=null,g=null,R=null,C=null,T=null,D=null,S=new he(0,0,0),w=0,P=!1,O=null,x=null,M=null,U=null,H=null,q.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:tt,disable:vt,bindFramebuffer:pt,drawBuffers:bt,useProgram:Nt,setBlending:V,setMaterial:Kt,setFlipSided:zt,setCullFace:Ut,setLineWidth:Tt,setPolygonOffset:qt,setScissorTest:Ot,activeTexture:z,bindTexture:L,unbindTexture:K,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:dt,texImage3D:At,updateUBOMapping:ne,uniformBlockBinding:Gt,texStorage2D:wt,texStorage3D:lt,texSubImage2D:ot,texSubImage3D:_t,compressedTexSubImage2D:mt,compressedTexSubImage3D:st,scissor:Pt,viewport:Rt,reset:re}}function ad(n,t,e,i){let r=ev(i);switch(e){case yd:return n*t;case vd:return n*t;case _d:return n*t*2;case bd:return n*t/r.components*r.byteLength;case Gc:return n*t/r.components*r.byteLength;case Md:return n*t*2/r.components*r.byteLength;case Wc:return n*t*2/r.components*r.byteLength;case xd:return n*t*3/r.components*r.byteLength;case Gn:return n*t*4/r.components*r.byteLength;case Xc:return n*t*4/r.components*r.byteLength;case Oo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Hl:return Math.max(n,8)*Math.max(t,8)/2;case Gl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vo:case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wd:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(n){switch(n){case yi:case pd:return{byteLength:1,components:1};case ks:case md:case Ws:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case ar:case Bc:case pi:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function nv(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,p,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(z,L){return m?new OffscreenCanvas(z,L):jo("canvas")}function b(z,L,K){let at=1,ht=Ot(z);if((ht.width>K||ht.height>K)&&(at=K/Math.max(ht.width,ht.height)),at<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ot=Math.floor(at*ht.width),_t=Math.floor(at*ht.height);p===void 0&&(p=f(ot,_t));let mt=L?f(ot,_t):p;return mt.width=ot,mt.height=_t,mt.getContext("2d").drawImage(z,0,0,ot,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ot+"x"+_t+")."),mt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),z;return z}function y(z){return z.generateMipmaps&&z.minFilter!==In&&z.minFilter!==Vn}function g(z){n.generateMipmap(z)}function R(z,L,K,at,ht=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ot=L;if(L===n.RED&&(K===n.FLOAT&&(ot=n.R32F),K===n.HALF_FLOAT&&(ot=n.R16F),K===n.UNSIGNED_BYTE&&(ot=n.R8)),L===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.R8UI),K===n.UNSIGNED_SHORT&&(ot=n.R16UI),K===n.UNSIGNED_INT&&(ot=n.R32UI),K===n.BYTE&&(ot=n.R8I),K===n.SHORT&&(ot=n.R16I),K===n.INT&&(ot=n.R32I)),L===n.RG&&(K===n.FLOAT&&(ot=n.RG32F),K===n.HALF_FLOAT&&(ot=n.RG16F),K===n.UNSIGNED_BYTE&&(ot=n.RG8)),L===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RG8UI),K===n.UNSIGNED_SHORT&&(ot=n.RG16UI),K===n.UNSIGNED_INT&&(ot=n.RG32UI),K===n.BYTE&&(ot=n.RG8I),K===n.SHORT&&(ot=n.RG16I),K===n.INT&&(ot=n.RG32I)),L===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),K===n.UNSIGNED_INT&&(ot=n.RGB32UI),K===n.BYTE&&(ot=n.RGB8I),K===n.SHORT&&(ot=n.RGB16I),K===n.INT&&(ot=n.RGB32I)),L===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),K===n.UNSIGNED_INT&&(ot=n.RGBA32UI),K===n.BYTE&&(ot=n.RGBA8I),K===n.SHORT&&(ot=n.RGBA16I),K===n.INT&&(ot=n.RGBA32I)),L===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),L===n.RGBA){let _t=ht?Xo:ye.getTransfer(at);K===n.FLOAT&&(ot=n.RGBA32F),K===n.HALF_FLOAT&&(ot=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ot=_t===Ce?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function C(z,L){let K;return z?L===null||L===ar||L===Zr?K=n.DEPTH24_STENCIL8:L===pi?K=n.DEPTH32F_STENCIL8:L===ks&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ar||L===Zr?K=n.DEPTH_COMPONENT24:L===pi?K=n.DEPTH_COMPONENT32F:L===ks&&(K=n.DEPTH_COMPONENT16),K}function T(z,L){return y(z)===!0||z.isFramebufferTexture&&z.minFilter!==In&&z.minFilter!==Vn?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function D(z){let L=z.target;L.removeEventListener("dispose",D),w(L),L.isVideoTexture&&u.delete(L)}function S(z){let L=z.target;L.removeEventListener("dispose",S),O(L)}function w(z){let L=i.get(z);if(L.__webglInit===void 0)return;let K=z.source,at=d.get(K);if(at){let ht=at[L.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&P(z),Object.keys(at).length===0&&d.delete(K)}i.remove(z)}function P(z){let L=i.get(z);n.deleteTexture(L.__webglTexture);let K=z.source,at=d.get(K);delete at[L.__cacheKey],o.memory.textures--}function O(z){let L=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(L.__webglFramebuffer[at]))for(let ht=0;ht<L.__webglFramebuffer[at].length;ht++)n.deleteFramebuffer(L.__webglFramebuffer[at][ht]);else n.deleteFramebuffer(L.__webglFramebuffer[at]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[at])}else{if(Array.isArray(L.__webglFramebuffer))for(let at=0;at<L.__webglFramebuffer.length;at++)n.deleteFramebuffer(L.__webglFramebuffer[at]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let at=0;at<L.__webglColorRenderbuffer.length;at++)L.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[at]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let K=z.textures;for(let at=0,ht=K.length;at<ht;at++){let ot=i.get(K[at]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(K[at])}i.remove(z)}let x=0;function M(){x=0}function U(){let z=x;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),x+=1,z}function H(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function E(z,L){let K=i.get(z);if(z.isVideoTexture&&Tt(z),z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){let at=z.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,z,L);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+L)}function h(z,L){let K=i.get(z);if(z.version>0&&K.__version!==z.version){$(K,z,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+L)}function _(z,L){let K=i.get(z);if(z.version>0&&K.__version!==z.version){$(K,z,L);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+L)}function I(z,L){let K=i.get(z);if(z.version>0&&K.__version!==z.version){X(K,z,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+L)}let A={[kl]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},N={[In]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},v={[Gp]:n.NEVER,[jp]:n.ALWAYS,[Wp]:n.LESS,[Td]:n.LEQUAL,[Xp]:n.EQUAL,[Zp]:n.GEQUAL,[Yp]:n.GREATER,[qp]:n.NOTEQUAL};function G(z,L){if(L.type===pi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Vn||L.magFilter===ja||L.magFilter===go||L.magFilter===or||L.minFilter===Vn||L.minFilter===ja||L.minFilter===go||L.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,A[L.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,A[L.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,A[L.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,N[L.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,N[L.minFilter]),L.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,v[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===In||L.minFilter!==go&&L.minFilter!==or||L.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function q(z,L){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",D));let at=L.source,ht=d.get(at);ht===void 0&&(ht={},d.set(at,ht));let ot=H(L);if(ot!==z.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ht[ot].usedTimes++;let _t=ht[z.__cacheKey];_t!==void 0&&(ht[z.__cacheKey].usedTimes--,_t.usedTimes===0&&P(L)),z.__cacheKey=ot,z.__webglTexture=ht[ot].texture}return K}function $(z,L,K){let at=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(at=n.TEXTURE_3D);let ht=q(z,L),ot=L.source;e.bindTexture(at,z.__webglTexture,n.TEXTURE0+K);let _t=i.get(ot);if(ot.version!==_t.__version||ht===!0){e.activeTexture(n.TEXTURE0+K);let mt=ye.getPrimaries(ye.workingColorSpace),st=L.colorSpace===Jn?null:ye.getPrimaries(L.colorSpace),wt=L.colorSpace===Jn||mt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let lt=b(L.image,!1,r.maxTextureSize);lt=qt(L,lt);let dt=s.convert(L.format,L.colorSpace),At=s.convert(L.type),Pt=R(L.internalFormat,dt,At,L.colorSpace,L.isVideoTexture);G(at,L);let Rt,ne=L.mipmaps,Gt=L.isVideoTexture!==!0,re=_t.__version===void 0||ht===!0,Z=ot.dataReady,Mt=T(L,lt);if(L.isDepthTexture)Pt=C(L.format===jr,L.type),re&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Pt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,dt,At,null));else if(L.isDataTexture)if(ne.length>0){Gt&&re&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,ne[0].width,ne[0].height);for(let et=0,ut=ne.length;et<ut;et++)Rt=ne[et],Gt?Z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Rt.width,Rt.height,dt,At,Rt.data):e.texImage2D(n.TEXTURE_2D,et,Pt,Rt.width,Rt.height,0,dt,At,Rt.data);L.generateMipmaps=!1}else Gt?(re&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,lt.width,lt.height),Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,dt,At,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,dt,At,lt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Gt&&re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,ne[0].width,ne[0].height,lt.depth);for(let et=0,ut=ne.length;et<ut;et++)if(Rt=ne[et],L.format!==Gn)if(dt!==null)if(Gt){if(Z)if(L.layerUpdates.size>0){let ft=ad(Rt.width,Rt.height,L.format,L.type);for(let yt of L.layerUpdates){let St=Rt.data.subarray(yt*ft/Rt.data.BYTES_PER_ELEMENT,(yt+1)*ft/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,yt,Rt.width,Rt.height,1,dt,St,0,0)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Rt.width,Rt.height,lt.depth,dt,Rt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Pt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Rt.width,Rt.height,lt.depth,dt,At,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Pt,Rt.width,Rt.height,lt.depth,0,dt,At,Rt.data)}else{Gt&&re&&e.texStorage2D(n.TEXTURE_2D,Mt,Pt,ne[0].width,ne[0].height);for(let et=0,ut=ne.length;et<ut;et++)Rt=ne[et],L.format!==Gn?dt!==null?Gt?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Rt.width,Rt.height,dt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Pt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Rt.width,Rt.height,dt,At,Rt.data):e.texImage2D(n.TEXTURE_2D,et,Pt,Rt.width,Rt.height,0,dt,At,Rt.data)}else if(L.isDataArrayTexture)if(Gt){if(re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,lt.width,lt.height,lt.depth),Z)if(L.layerUpdates.size>0){let et=ad(lt.width,lt.height,L.format,L.type);for(let ut of L.layerUpdates){let ft=lt.data.subarray(ut*et/lt.data.BYTES_PER_ELEMENT,(ut+1)*et/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,lt.width,lt.height,1,dt,At,ft)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,At,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,lt.width,lt.height,lt.depth,0,dt,At,lt.data);else if(L.isData3DTexture)Gt?(re&&e.texStorage3D(n.TEXTURE_3D,Mt,Pt,lt.width,lt.height,lt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,At,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,lt.width,lt.height,lt.depth,0,dt,At,lt.data);else if(L.isFramebufferTexture){if(re)if(Gt)e.texStorage2D(n.TEXTURE_2D,Mt,Pt,lt.width,lt.height);else{let et=lt.width,ut=lt.height;for(let ft=0;ft<Mt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Pt,et,ut,0,dt,At,null),et>>=1,ut>>=1}}else if(ne.length>0){if(Gt&&re){let et=Ot(ne[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Pt,et.width,et.height)}for(let et=0,ut=ne.length;et<ut;et++)Rt=ne[et],Gt?Z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,At,Rt):e.texImage2D(n.TEXTURE_2D,et,Pt,dt,At,Rt);L.generateMipmaps=!1}else if(Gt){if(re){let et=Ot(lt);e.texStorage2D(n.TEXTURE_2D,Mt,Pt,et.width,et.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,At,lt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,dt,At,lt);y(L)&&g(at),_t.__version=ot.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function X(z,L,K){if(L.image.length!==6)return;let at=q(z,L),ht=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+K);let ot=i.get(ht);if(ht.version!==ot.__version||at===!0){e.activeTexture(n.TEXTURE0+K);let _t=ye.getPrimaries(ye.workingColorSpace),mt=L.colorSpace===Jn?null:ye.getPrimaries(L.colorSpace),st=L.colorSpace===Jn||_t===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let wt=L.isCompressedTexture||L.image[0].isCompressedTexture,lt=L.image[0]&&L.image[0].isDataTexture,dt=[];for(let ut=0;ut<6;ut++)!wt&&!lt?dt[ut]=b(L.image[ut],!0,r.maxCubemapSize):dt[ut]=lt?L.image[ut].image:L.image[ut],dt[ut]=qt(L,dt[ut]);let At=dt[0],Pt=s.convert(L.format,L.colorSpace),Rt=s.convert(L.type),ne=R(L.internalFormat,Pt,Rt,L.colorSpace),Gt=L.isVideoTexture!==!0,re=ot.__version===void 0||at===!0,Z=ht.dataReady,Mt=T(L,At);G(n.TEXTURE_CUBE_MAP,L);let et;if(wt){Gt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,ne,At.width,At.height);for(let ut=0;ut<6;ut++){et=dt[ut].mipmaps;for(let ft=0;ft<et.length;ft++){let yt=et[ft];L.format!==Gn?Pt!==null?Gt?Z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,0,0,yt.width,yt.height,Pt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,ne,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,0,0,yt.width,yt.height,Pt,Rt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft,ne,yt.width,yt.height,0,Pt,Rt,yt.data)}}}else{if(et=L.mipmaps,Gt&&re){et.length>0&&Mt++;let ut=Ot(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,ne,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(lt){Gt?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,dt[ut].width,dt[ut].height,Pt,Rt,dt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ne,dt[ut].width,dt[ut].height,0,Pt,Rt,dt[ut].data);for(let ft=0;ft<et.length;ft++){let St=et[ft].image[ut].image;Gt?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,0,0,St.width,St.height,Pt,Rt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,ne,St.width,St.height,0,Pt,Rt,St.data)}}else{Gt?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Pt,Rt,dt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ne,Pt,Rt,dt[ut]);for(let ft=0;ft<et.length;ft++){let yt=et[ft];Gt?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,0,0,Pt,Rt,yt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft+1,ne,Pt,Rt,yt.image[ut])}}}y(L)&&g(n.TEXTURE_CUBE_MAP),ot.__version=ht.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function J(z,L,K,at,ht,ot){let _t=s.convert(K.format,K.colorSpace),mt=s.convert(K.type),st=R(K.internalFormat,_t,mt,K.colorSpace);if(!i.get(L).__hasExternalTextures){let lt=Math.max(1,L.width>>ot),dt=Math.max(1,L.height>>ot);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,st,lt,dt,L.depth,0,_t,mt,null):e.texImage2D(ht,ot,st,lt,dt,0,_t,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Ut(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ht,i.get(K).__webglTexture,0,zt(L)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ht,i.get(K).__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(z,L,K){if(n.bindRenderbuffer(n.RENDERBUFFER,z),L.depthBuffer){let at=L.depthTexture,ht=at&&at.isDepthTexture?at.type:null,ot=C(L.stencilBuffer,ht),_t=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=zt(L);Ut(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,ot,L.width,L.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,ot,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ot,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,z)}else{let at=L.textures;for(let ht=0;ht<at.length;ht++){let ot=at[ht],_t=s.convert(ot.format,ot.colorSpace),mt=s.convert(ot.type),st=R(ot.internalFormat,_t,mt,ot.colorSpace),wt=zt(L);K&&Ut(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,st,L.width,L.height):Ut(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,st,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,st,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),E(L.depthTexture,0);let at=i.get(L.depthTexture).__webglTexture,ht=zt(L);if(L.depthTexture.format===Vr)Ut(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(L.depthTexture.format===jr)Ut(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function pt(z){let L=i.get(z),K=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let at=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),at){let ht=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),L.__depthDisposeCallback=ht}L.__boundDepthTexture=at}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");vt(L.__webglFramebuffer,z)}else if(K){L.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[at]),L.__webglDepthbuffer[at]===void 0)L.__webglDepthbuffer[at]=n.createRenderbuffer(),tt(L.__webglDepthbuffer[at],z,!1);else{let ht=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=L.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),tt(L.__webglDepthbuffer,z,!1);else{let at=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(z,L,K){let at=i.get(z);L!==void 0&&J(at.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&pt(z)}function Nt(z){let L=z.texture,K=i.get(z),at=i.get(L);z.addEventListener("dispose",S);let ht=z.textures,ot=z.isWebGLCubeRenderTarget===!0,_t=ht.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=L.version,o.memory.textures++),ot){K.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer[mt]=[];for(let st=0;st<L.mipmaps.length;st++)K.__webglFramebuffer[mt][st]=n.createFramebuffer()}else K.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer=[];for(let mt=0;mt<L.mipmaps.length;mt++)K.__webglFramebuffer[mt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(_t)for(let mt=0,st=ht.length;mt<st;mt++){let wt=i.get(ht[mt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Ut(z)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let mt=0;mt<ht.length;mt++){let st=ht[mt];K.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[mt]);let wt=s.convert(st.format,st.colorSpace),lt=s.convert(st.type),dt=R(st.internalFormat,wt,lt,st.colorSpace,z.isXRRenderTarget===!0),At=zt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,dt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,K.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),G(n.TEXTURE_CUBE_MAP,L);for(let mt=0;mt<6;mt++)if(L.mipmaps&&L.mipmaps.length>0)for(let st=0;st<L.mipmaps.length;st++)J(K.__webglFramebuffer[mt][st],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,st);else J(K.__webglFramebuffer[mt],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);y(L)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let mt=0,st=ht.length;mt<st;mt++){let wt=ht[mt],lt=i.get(wt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),G(n.TEXTURE_2D,wt),J(K.__webglFramebuffer,z,wt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),y(wt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(mt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,at.__webglTexture),G(mt,L),L.mipmaps&&L.mipmaps.length>0)for(let st=0;st<L.mipmaps.length;st++)J(K.__webglFramebuffer[st],z,L,n.COLOR_ATTACHMENT0,mt,st);else J(K.__webglFramebuffer,z,L,n.COLOR_ATTACHMENT0,mt,0);y(L)&&g(mt),e.unbindTexture()}z.depthBuffer&&pt(z)}function Yt(z){let L=z.textures;for(let K=0,at=L.length;K<at;K++){let ht=L[K];if(y(ht)){let ot=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_t=i.get(ht).__webglTexture;e.bindTexture(ot,_t),g(ot),e.unbindTexture()}}}let Ft=[],V=[];function Kt(z){if(z.samples>0){if(Ut(z)===!1){let L=z.textures,K=z.width,at=z.height,ht=n.COLOR_BUFFER_BIT,ot=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(z),mt=L.length>1;if(mt)for(let st=0;st<L.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let st=0;st<L.length;st++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[st]);let wt=i.get(L[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,K,at,0,0,K,at,ht,n.NEAREST),l===!0&&(Ft.length=0,V.length=0,Ft.push(n.COLOR_ATTACHMENT0+st),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ft.push(ot),V.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let st=0;st<L.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,_t.__webglColorRenderbuffer[st]);let wt=i.get(L[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let L=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function zt(z){return Math.min(r.maxSamples,z.samples)}function Ut(z){let L=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Tt(z){let L=o.render.frame;u.get(z)!==L&&(u.set(z,L),z.update())}function qt(z,L){let K=z.colorSpace,at=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Hi&&K!==Jn&&(ye.getTransfer(K)===Ce?(at!==Gn||ht!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),L}function Ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=M,this.setTexture2D=E,this.setTexture2DArray=h,this.setTexture3D=_,this.setTextureCube=I,this.rebindTextures=bt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ut}function iv(n,t){function e(i,r=Jn){let s,o=ye.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===yd)return n.ALPHA;if(i===xd)return n.RGB;if(i===Gn)return n.RGBA;if(i===vd)return n.LUMINANCE;if(i===_d)return n.LUMINANCE_ALPHA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===bd)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===Md)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===Oo||i===zo||i===Bo||i===Ho)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Bl||i===Hl||i===Vl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gl||i===Wl||i===Xl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gl||i===Wl)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yl||i===ql||i===Zl||i===jl||i===$l||i===Kl||i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===oc||i===ac)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Vo)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wd||i===lc||i===cc||i===hc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ni=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),g=this._getHandJoint(c,b);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Tn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ei({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Kr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends xi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,d=null,m=null,f=null,b=new Ec,y=e.getContextAttributes(),g=null,R=null,C=[],T=[],D=new oe,S=null,w=new yn;w.layers.enable(1),w.viewport=new _e;let P=new yn;P.layers.enable(2),P.viewport=new _e;let O=[w,P],x=new Tc;x.layers.enable(1),x.layers.enable(2);let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=C[X];return J===void 0&&(J=new Fs,C[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=C[X];return J===void 0&&(J=new Fs,C[X]=J),J.getGripSpace()},this.getHand=function(X){let J=C[X];return J===void 0&&(J=new Fs,C[X]=J),J.getHandSpace()};function H(X){let J=T.indexOf(X.inputSource);if(J===-1)return;let tt=C[J];tt!==void 0&&(tt.update(X.inputSource,X.frame,c||o),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function E(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",h);for(let X=0;X<C.length;X++){let J=T[X];J!==null&&(T[X]=null,C[X].disconnect(J))}M=null,U=null,b.reset(),t.setRenderTarget(g),m=null,d=null,p=null,r=null,R=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",E),r.addEventListener("inputsourceschange",h),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0){let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new vi(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let J=null,tt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?jr:Vr,tt=y.stencil?Zr:ar);let pt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};p=new XRWebGLBinding(r,e),d=p.createProjectionLayer(pt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new vi(d.textureWidth,d.textureHeight,{format:Gn,type:yi,depthTexture:new ia(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function h(X){for(let J=0;J<X.removed.length;J++){let tt=X.removed[J],vt=T.indexOf(tt);vt>=0&&(T[vt]=null,C[vt].disconnect(tt))}for(let J=0;J<X.added.length;J++){let tt=X.added[J],vt=T.indexOf(tt);if(vt===-1){for(let bt=0;bt<C.length;bt++)if(bt>=T.length){T.push(tt),vt=bt;break}else if(T[bt]===null){T[bt]=tt,vt=bt;break}if(vt===-1)break}let pt=C[vt];pt&&pt.connect(tt)}}let _=new Q,I=new Q;function A(X,J,tt){_.setFromMatrixPosition(J.matrixWorld),I.setFromMatrixPosition(tt.matrixWorld);let vt=_.distanceTo(I),pt=J.projectionMatrix.elements,bt=tt.projectionMatrix.elements,Nt=pt[14]/(pt[10]-1),Yt=pt[14]/(pt[10]+1),Ft=(pt[9]+1)/pt[5],V=(pt[9]-1)/pt[5],Kt=(pt[8]-1)/pt[0],zt=(bt[8]+1)/bt[0],Ut=Nt*Kt,Tt=Nt*zt,qt=vt/(-Kt+zt),Ot=qt*-Kt;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ot),X.translateZ(qt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pt[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let z=Nt+qt,L=Yt+qt,K=Ut-Ot,at=Tt+(vt-Ot),ht=Ft*Yt/L*z,ot=V*Yt/L*z;X.projectionMatrix.makePerspective(K,at,ht,ot,z,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function N(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let J=X.near,tt=X.far;b.texture!==null&&(b.depthNear>0&&(J=b.depthNear),b.depthFar>0&&(tt=b.depthFar)),x.near=P.near=w.near=J,x.far=P.far=w.far=tt,(M!==x.near||U!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),M=x.near,U=x.far);let vt=X.parent,pt=x.cameras;N(x,vt);for(let bt=0;bt<pt.length;bt++)N(pt[bt],vt);pt.length===2?A(x,w,P):x.projectionMatrix.copy(w.projectionMatrix),v(X,x,vt)};function v(X,J,tt){tt===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(x)};let G=null;function q(X,J){if(u=J.getViewerPose(c||o),f=J,u!==null){let tt=u.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let vt=!1;tt.length!==x.cameras.length&&(x.cameras.length=0,vt=!0);for(let bt=0;bt<tt.length;bt++){let Nt=tt[bt],Yt=null;if(m!==null)Yt=m.getViewport(Nt);else{let V=p.getViewSubImage(d,Nt);Yt=V.viewport,bt===0&&(t.setRenderTargetTextures(R,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(R))}let Ft=O[bt];Ft===void 0&&(Ft=new yn,Ft.layers.enable(bt),Ft.viewport=new _e,O[bt]=Ft),Ft.matrix.fromArray(Nt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Nt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),bt===0&&(x.matrix.copy(Ft.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),vt===!0&&x.cameras.push(Ft)}let pt=r.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let bt=p.getDepthInformation(tt[0]);bt&&bt.isValid&&bt.texture&&b.init(t,bt,r.renderState)}}for(let tt=0;tt<C.length;tt++){let vt=T[tt],pt=C[tt];vt!==null&&pt!==void 0&&pt.update(vt,J,c||o)}G&&G(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),f=null}let $=new Rd;$.setAnimationLoop(q),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},tr=new ti,av=new Pe;function lv(n,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function i(y,g){g.color.getRGB(y.fogColor.value,Pd(n)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,R,C,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),p(y,g)):g.isMeshPhongMaterial?(s(y,g),u(y,g)):g.isMeshStandardMaterial?(s(y,g),d(y,g),g.isMeshPhysicalMaterial&&m(y,g,T)):g.isMeshMatcapMaterial?(s(y,g),f(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),b(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,R,C):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===sn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===sn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let R=t.get(g),C=R.envMap,T=R.envMapRotation;C&&(y.envMap.value=C,tr.copy(T),tr.x*=-1,tr.y*=-1,tr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),y.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(tr)),y.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,R,C){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*R,y.scale.value=C*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function u(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function p(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function d(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function m(y,g,R){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function f(y,g){g.matcap&&(y.matcap.value=g.matcap)}function b(y,g){let R=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cv(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,C){let T=C.program;i.uniformBlockBinding(R,T)}function c(R,C){let T=r[R.id];T===void 0&&(f(R),T=u(R),r[R.id]=T,R.addEventListener("dispose",y));let D=C.program;i.updateUBOMapping(R,D);let S=t.render.frame;s[R.id]!==S&&(d(R),s[R.id]=S)}function u(R){let C=p();R.__bindingPointIndex=C;let T=n.createBuffer(),D=R.__size,S=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,D,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,T),T}function p(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let C=r[R.id],T=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let S=0,w=T.length;S<w;S++){let P=Array.isArray(T[S])?T[S]:[T[S]];for(let O=0,x=P.length;O<x;O++){let M=P[O];if(m(M,S,O,D)===!0){let U=M.__offset,H=Array.isArray(M.value)?M.value:[M.value],E=0;for(let h=0;h<H.length;h++){let _=H[h],I=b(_);typeof _=="number"||typeof _=="boolean"?(M.__data[0]=_,n.bufferSubData(n.UNIFORM_BUFFER,U+E,M.__data)):_.isMatrix3?(M.__data[0]=_.elements[0],M.__data[1]=_.elements[1],M.__data[2]=_.elements[2],M.__data[3]=0,M.__data[4]=_.elements[3],M.__data[5]=_.elements[4],M.__data[6]=_.elements[5],M.__data[7]=0,M.__data[8]=_.elements[6],M.__data[9]=_.elements[7],M.__data[10]=_.elements[8],M.__data[11]=0):(_.toArray(M.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(R,C,T,D){let S=R.value,w=C+"_"+T;if(D[w]===void 0)return typeof S=="number"||typeof S=="boolean"?D[w]=S:D[w]=S.clone(),!0;{let P=D[w];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return D[w]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function f(R){let C=R.uniforms,T=0,D=16;for(let w=0,P=C.length;w<P;w++){let O=Array.isArray(C[w])?C[w]:[C[w]];for(let x=0,M=O.length;x<M;x++){let U=O[x],H=Array.isArray(U.value)?U.value:[U.value];for(let E=0,h=H.length;E<h;E++){let _=H[E],I=b(_),A=T%D,N=A%I.boundary,v=A+N;T+=N,v!==0&&D-v<I.storage&&(T+=D-v),U.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=I.storage}}}let S=T%D;return S>0&&(T+=D-S),R.__size=T,R.__cache={},this}function b(R){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function y(R){let C=R.target;C.removeEventListener("dispose",y);let T=o.indexOf(C.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let R in r)n.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var ra=class{constructor(t={}){let{canvas:e=dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),f=new Int32Array(4),b=null,y=null,g=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=ki,this.toneMappingExposure=1;let C=this,T=!1,D=0,S=0,w=null,P=-1,O=null,x=new _e,M=new _e,U=null,H=new he(0),E=0,h=e.width,_=e.height,I=1,A=null,N=null,v=new _e(0,0,h,_),G=new _e(0,0,h,_),q=!1,$=new Hs,X=!1,J=!1,tt=new Pe,vt=new Pe,pt=new Q,bt=new _e,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Ft(){return w===null?I:1}let V=i;function Kt(k,j){return e.getContext(k,j)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",yt,!1),V===null){let j="webgl2";if(V=Kt(j,k),V===null)throw Kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let zt,Ut,Tt,qt,Ot,z,L,K,at,ht,ot,_t,mt,st,wt,lt,dt,At,Pt,Rt,ne,Gt,re,Z;function Mt(){zt=new Ty(V),zt.init(),Gt=new iv(V,zt),Ut=new vy(V,zt,t,Gt),Tt=new tv(V),Ut.reverseDepthBuffer&&Tt.buffers.depth.setReversed(!0),qt=new Cy(V),Ot=new Hx,z=new nv(V,zt,Tt,Ot,Ut,Gt,qt),L=new by(C),K=new Sy(C),at=new Nm(V),re=new yy(V,at),ht=new Ey(V,at,qt,re),ot=new Ry(V,ht,at,qt),Pt=new Py(V,Ut,z),lt=new _y(Ot),_t=new Bx(C,L,K,zt,Ut,re,lt),mt=new lv(C,Ot),st=new Gx,wt=new jx(zt),At=new gy(C,L,K,Tt,ot,d,l),dt=new Jx(C,ot,Ut),Z=new cv(V,qt,Ut,Tt),Rt=new xy(V,zt,qt),ne=new Ay(V,zt,qt),qt.programs=_t.programs,C.capabilities=Ut,C.extensions=zt,C.properties=Ot,C.renderLists=st,C.shadowMap=dt,C.state=Tt,C.info=qt}Mt();let et=new Ac(C,V);this.xr=et,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let k=zt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=zt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(k){k!==void 0&&(I=k,this.setSize(h,_,!1))},this.getSize=function(k){return k.set(h,_)},this.setSize=function(k,j,nt=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}h=k,_=j,e.width=Math.floor(k*I),e.height=Math.floor(j*I),nt===!0&&(e.style.width=k+"px",e.style.height=j+"px"),this.setViewport(0,0,k,j)},this.getDrawingBufferSize=function(k){return k.set(h*I,_*I).floor()},this.setDrawingBufferSize=function(k,j,nt){h=k,_=j,I=nt,e.width=Math.floor(k*nt),e.height=Math.floor(j*nt),this.setViewport(0,0,k,j)},this.getCurrentViewport=function(k){return k.copy(x)},this.getViewport=function(k){return k.copy(v)},this.setViewport=function(k,j,nt,it){k.isVector4?v.set(k.x,k.y,k.z,k.w):v.set(k,j,nt,it),Tt.viewport(x.copy(v).multiplyScalar(I).round())},this.getScissor=function(k){return k.copy(G)},this.setScissor=function(k,j,nt,it){k.isVector4?G.set(k.x,k.y,k.z,k.w):G.set(k,j,nt,it),Tt.scissor(M.copy(G).multiplyScalar(I).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(k){Tt.setScissorTest(q=k)},this.setOpaqueSort=function(k){A=k},this.setTransparentSort=function(k){N=k},this.getClearColor=function(k){return k.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(k=!0,j=!0,nt=!0){let it=0;if(k){let Y=!1;if(w!==null){let Et=w.texture.format;Y=Et===Xc||Et===Wc||Et===Gc}if(Y){let Et=w.texture.type,kt=Et===yi||Et===ar||Et===ks||Et===Zr||Et===Hc||Et===Vc,Bt=At.getClearColor(),Vt=At.getClearAlpha(),Qt=Bt.r,te=Bt.g,Wt=Bt.b;kt?(m[0]=Qt,m[1]=te,m[2]=Wt,m[3]=Vt,V.clearBufferuiv(V.COLOR,0,m)):(f[0]=Qt,f[1]=te,f[2]=Wt,f[3]=Vt,V.clearBufferiv(V.COLOR,0,f))}else it|=V.COLOR_BUFFER_BIT}j&&(it|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),nt&&(it|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),st.dispose(),wt.dispose(),Ot.dispose(),L.dispose(),K.dispose(),ot.dispose(),re.dispose(),Z.dispose(),_t.dispose(),et.dispose(),et.removeEventListener("sessionstart",Lt),et.removeEventListener("sessionend",on),ke.stop()};function ut(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let k=qt.autoReset,j=dt.enabled,nt=dt.autoUpdate,it=dt.needsUpdate,Y=dt.type;Mt(),qt.autoReset=k,dt.enabled=j,dt.autoUpdate=nt,dt.needsUpdate=it,dt.type=Y}function yt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function St(k){let j=k.target;j.removeEventListener("dispose",St),Zt(j)}function Zt(k){jt(k),Ot.remove(k)}function jt(k){let j=Ot.get(k).programs;j!==void 0&&(j.forEach(function(nt){_t.releaseProgram(nt)}),k.isShaderMaterial&&_t.releaseShaderCache(k))}this.renderBufferDirect=function(k,j,nt,it,Y,Et){j===null&&(j=Nt);let kt=Y.isMesh&&Y.matrixWorld.determinant()<0,Bt=xa(k,j,nt,it,Y);Tt.setMaterial(it,kt);let Vt=nt.index,Qt=1;if(it.wireframe===!0){if(Vt=ht.getWireframeAttribute(nt),Vt===void 0)return;Qt=2}let te=nt.drawRange,Wt=nt.attributes.position,me=te.start*Qt,we=(te.start+te.count)*Qt;Et!==null&&(me=Math.max(me,Et.start*Qt),we=Math.min(we,(Et.start+Et.count)*Qt)),Vt!==null?(me=Math.max(me,0),we=Math.min(we,Vt.count)):Wt!=null&&(me=Math.max(me,0),we=Math.min(we,Wt.count));let Re=we-me;if(Re<0||Re===1/0)return;re.setup(Y,it,Bt,nt,Vt);let an,pe=Rt;if(Vt!==null&&(an=at.get(Vt),pe=ne,pe.setIndex(an)),Y.isMesh)it.wireframe===!0?(Tt.setLineWidth(it.wireframeLinewidth*Ft()),pe.setMode(V.LINES)):pe.setMode(V.TRIANGLES);else if(Y.isLine){let Xt=it.linewidth;Xt===void 0&&(Xt=1),Tt.setLineWidth(Xt*Ft()),Y.isLineSegments?pe.setMode(V.LINES):Y.isLineLoop?pe.setMode(V.LINE_LOOP):pe.setMode(V.LINE_STRIP)}else Y.isPoints?pe.setMode(V.POINTS):Y.isSprite&&pe.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)pe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xt=Y._multiDrawStarts,Ve=Y._multiDrawCounts,de=Y._multiDrawCount,Ue=Vt?at.get(Vt).bytesPerElement:1,pn=Ot.get(it).currentProgram.getUniforms();for(let je=0;je<de;je++)pn.setValue(V,"_gl_DrawID",je),pe.render(Xt[je]/Ue,Ve[je])}else if(Y.isInstancedMesh)pe.renderInstances(me,Re,Y.count);else if(nt.isInstancedBufferGeometry){let Xt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ve=Math.min(nt.instanceCount,Xt);pe.renderInstances(me,Re,Ve)}else pe.render(me,Re)};function $t(k,j,nt){k.transparent===!0&&k.side===fi&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,yr(k,j,nt),k.side=Oi,k.needsUpdate=!0,yr(k,j,nt),k.side=fi):yr(k,j,nt)}this.compile=function(k,j,nt=null){nt===null&&(nt=k),y=wt.get(nt),y.init(j),R.push(y),nt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),k!==nt&&k.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights();let it=new Set;return k.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let kt=0;kt<Et.length;kt++){let Bt=Et[kt];$t(Bt,nt,Y),it.add(Bt)}else $t(Et,nt,Y),it.add(Et)}),R.pop(),y=null,it},this.compileAsync=function(k,j,nt=null){let it=this.compile(k,j,nt);return new Promise(Y=>{function Et(){if(it.forEach(function(kt){Ot.get(kt).currentProgram.isReady()&&it.delete(kt)}),it.size===0){Y(k);return}setTimeout(Et,10)}zt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Jt=null;function It(k){Jt&&Jt(k)}function Lt(){ke.stop()}function on(){ke.start()}let ke=new Rd;ke.setAnimationLoop(It),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(k){Jt=k,et.setAnimationLoop(k),k===null?ke.stop():ke.start()},et.addEventListener("sessionstart",Lt),et.addEventListener("sessionend",on),this.render=function(k,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(j),j=et.getCamera()),k.isScene===!0&&k.onBeforeRender(C,k,j,w),y=wt.get(k,R.length),y.init(j),R.push(y),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(vt),J=this.localClippingEnabled,X=lt.init(this.clippingPlanes,J),b=st.get(k,g.length),b.init(),g.push(b),et.enabled===!0&&et.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&fn(Et,j,-1/0,C.sortObjects)}fn(k,j,0,C.sortObjects),b.finish(),C.sortObjects===!0&&b.sort(A,N),Yt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Yt&&At.addToRenderList(b,k),this.info.render.frame++,X===!0&&lt.beginShadows();let nt=y.state.shadowsArray;dt.render(nt,k,j),X===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=b.opaque,Y=b.transmissive;if(y.setupLights(),j.isArrayCamera){let Et=j.cameras;if(Y.length>0)for(let kt=0,Bt=Et.length;kt<Bt;kt++){let Vt=Et[kt];gr(it,Y,k,Vt)}Yt&&At.render(k);for(let kt=0,Bt=Et.length;kt<Bt;kt++){let Vt=Et[kt];Dn(b,k,Vt,Vt.viewport)}}else Y.length>0&&gr(it,Y,k,j),Yt&&At.render(k),Dn(b,k,j);w!==null&&(z.updateMultisampleRenderTarget(w),z.updateRenderTargetMipmap(w)),k.isScene===!0&&k.onAfterRender(C,k,j),re.resetDefaultState(),P=-1,O=null,R.pop(),R.length>0?(y=R[R.length-1],X===!0&&lt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?b=g[g.length-1]:b=null};function fn(k,j,nt,it){if(k.visible===!1)return;if(k.layers.test(j.layers)){if(k.isGroup)nt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(j);else if(k.isLight)y.pushLight(k),k.castShadow&&y.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||$.intersectsSprite(k)){it&&bt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(vt);let kt=ot.update(k),Bt=k.material;Bt.visible&&b.push(k,kt,Bt,nt,bt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||$.intersectsObject(k))){let kt=ot.update(k),Bt=k.material;if(it&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),bt.copy(k.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),bt.copy(kt.boundingSphere.center)),bt.applyMatrix4(k.matrixWorld).applyMatrix4(vt)),Array.isArray(Bt)){let Vt=kt.groups;for(let Qt=0,te=Vt.length;Qt<te;Qt++){let Wt=Vt[Qt],me=Bt[Wt.materialIndex];me&&me.visible&&b.push(k,kt,me,nt,bt.z,Wt)}}else Bt.visible&&b.push(k,kt,Bt,nt,bt.z,null)}}let Et=k.children;for(let kt=0,Bt=Et.length;kt<Bt;kt++)fn(Et[kt],j,nt,it)}function Dn(k,j,nt,it){let Y=k.opaque,Et=k.transmissive,kt=k.transparent;y.setupLightsView(nt),X===!0&&lt.setGlobalState(C.clippingPlanes,nt),it&&Tt.viewport(x.copy(it)),Y.length>0&&vn(Y,j,nt),Et.length>0&&vn(Et,j,nt),kt.length>0&&vn(kt,j,nt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function gr(k,j,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[it.id]===void 0&&(y.state.transmissionRenderTarget[it.id]=new vi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Ws:yi,minFilter:or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let Et=y.state.transmissionRenderTarget[it.id],kt=it.viewport||x;Et.setSize(kt.z,kt.w);let Bt=C.getRenderTarget();C.setRenderTarget(Et),C.getClearColor(H),E=C.getClearAlpha(),E<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&At.render(nt);let Vt=C.toneMapping;C.toneMapping=ki;let Qt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),y.setupLightsView(it),X===!0&&lt.setGlobalState(C.clippingPlanes,it),vn(k,nt,it),z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Wt=0,me=j.length;Wt<me;Wt++){let we=j[Wt],Re=we.object,an=we.geometry,pe=we.material,Xt=we.group;if(pe.side===fi&&Re.layers.test(it.layers)){let Ve=pe.side;pe.side=sn,pe.needsUpdate=!0,Vi(Re,nt,it,an,pe,Xt),pe.side=Ve,pe.needsUpdate=!0,te=!0}}te===!0&&(z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et))}C.setRenderTarget(Bt),C.setClearColor(H,E),Qt!==void 0&&(it.viewport=Qt),C.toneMapping=Vt}function vn(k,j,nt){let it=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Et=k.length;Y<Et;Y++){let kt=k[Y],Bt=kt.object,Vt=kt.geometry,Qt=it===null?kt.material:it,te=kt.group;Bt.layers.test(nt.layers)&&Vi(Bt,j,nt,Vt,Qt,te)}}function Vi(k,j,nt,it,Y,Et){k.onBeforeRender(C,j,nt,it,Y,Et),k.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Y.onBeforeRender(C,j,nt,it,k,Et),Y.transparent===!0&&Y.side===fi&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,C.renderBufferDirect(nt,j,it,Y,k,Et),Y.side=Oi,Y.needsUpdate=!0,C.renderBufferDirect(nt,j,it,Y,k,Et),Y.side=fi):C.renderBufferDirect(nt,j,it,Y,k,Et),k.onAfterRender(C,j,nt,it,Y,Et)}function yr(k,j,nt){j.isScene!==!0&&(j=Nt);let it=Ot.get(k),Y=y.state.lights,Et=y.state.shadowsArray,kt=Y.state.version,Bt=_t.getParameters(k,Y.state,Et,j,nt),Vt=_t.getProgramCacheKey(Bt),Qt=it.programs;it.environment=k.isMeshStandardMaterial?j.environment:null,it.fog=j.fog,it.envMap=(k.isMeshStandardMaterial?K:L).get(k.envMap||it.environment),it.envMapRotation=it.environment!==null&&k.envMap===null?j.environmentRotation:k.envMapRotation,Qt===void 0&&(k.addEventListener("dispose",St),Qt=new Map,it.programs=Qt);let te=Qt.get(Vt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===kt)return Ys(k,Bt),te}else Bt.uniforms=_t.getUniforms(k),k.onBeforeCompile(Bt,C),te=_t.acquireProgram(Bt,Vt),Qt.set(Vt,te),it.uniforms=Bt.uniforms;let Wt=it.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Wt.clippingPlanes=lt.uniform),Ys(k,Bt),it.needsLights=va(k),it.lightsStateVersion=kt,it.needsLights&&(Wt.ambientLightColor.value=Y.state.ambient,Wt.lightProbe.value=Y.state.probe,Wt.directionalLights.value=Y.state.directional,Wt.directionalLightShadows.value=Y.state.directionalShadow,Wt.spotLights.value=Y.state.spot,Wt.spotLightShadows.value=Y.state.spotShadow,Wt.rectAreaLights.value=Y.state.rectArea,Wt.ltc_1.value=Y.state.rectAreaLTC1,Wt.ltc_2.value=Y.state.rectAreaLTC2,Wt.pointLights.value=Y.state.point,Wt.pointLightShadows.value=Y.state.pointShadow,Wt.hemisphereLights.value=Y.state.hemi,Wt.directionalShadowMap.value=Y.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Wt.spotShadowMap.value=Y.state.spotShadowMap,Wt.spotLightMatrix.value=Y.state.spotLightMatrix,Wt.spotLightMap.value=Y.state.spotLightMap,Wt.pointShadowMap.value=Y.state.pointShadowMap,Wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function ss(k){if(k.uniformsList===null){let j=k.currentProgram.getUniforms();k.uniformsList=Wr.seqWithValue(j.seq,k.uniforms)}return k.uniformsList}function Ys(k,j){let nt=Ot.get(k);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.batchingColor=j.batchingColor,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.instancingMorph=j.instancingMorph,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function xa(k,j,nt,it,Y){j.isScene!==!0&&(j=Nt),z.resetTextureUnits();let Et=j.fog,kt=it.isMeshStandardMaterial?j.environment:null,Bt=w===null?C.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Hi,Vt=(it.isMeshStandardMaterial?K:L).get(it.envMap||kt),Qt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,we=!!nt.morphAttributes.color,Re=ki;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Re=C.toneMapping);let an=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,pe=an!==void 0?an.length:0,Xt=Ot.get(it),Ve=y.state.lights;if(X===!0&&(J===!0||k!==O)){let Oe=k===O&&it.id===P;lt.setState(it,k,Oe)}let de=!1;it.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ve.state.version||Xt.outputColorSpace!==Bt||Y.isBatchedMesh&&Xt.batching===!1||!Y.isBatchedMesh&&Xt.batching===!0||Y.isBatchedMesh&&Xt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xt.instancing===!1||!Y.isInstancedMesh&&Xt.instancing===!0||Y.isSkinnedMesh&&Xt.skinning===!1||!Y.isSkinnedMesh&&Xt.skinning===!0||Y.isInstancedMesh&&Xt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xt.instancingMorph===!1&&Y.morphTexture!==null||Xt.envMap!==Vt||it.fog===!0&&Xt.fog!==Et||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==Qt||Xt.vertexTangents!==te||Xt.morphTargets!==Wt||Xt.morphNormals!==me||Xt.morphColors!==we||Xt.toneMapping!==Re||Xt.morphTargetsCount!==pe)&&(de=!0):(de=!0,Xt.__version=it.version);let Ue=Xt.currentProgram;de===!0&&(Ue=yr(it,j,Y));let pn=!1,je=!1,bi=!1,Se=Ue.getUniforms(),Yn=Xt.uniforms;if(Tt.useProgram(Ue.program)&&(pn=!0,je=!0,bi=!0),it.id!==P&&(P=it.id,je=!0),pn||O!==k){Ut.reverseDepthBuffer?(tt.copy(k.projectionMatrix),pm(tt),mm(tt),Se.setValue(V,"projectionMatrix",tt)):Se.setValue(V,"projectionMatrix",k.projectionMatrix),Se.setValue(V,"viewMatrix",k.matrixWorldInverse);let Oe=Se.map.cameraPosition;Oe!==void 0&&Oe.setValue(V,pt.setFromMatrixPosition(k.matrixWorld)),Ut.logarithmicDepthBuffer&&Se.setValue(V,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Se.setValue(V,"isOrthographic",k.isOrthographicCamera===!0),O!==k&&(O=k,je=!0,bi=!0)}if(Y.isSkinnedMesh){Se.setOptional(V,Y,"bindMatrix"),Se.setOptional(V,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Se.setValue(V,"boneTexture",Oe.boneTexture,z))}Y.isBatchedMesh&&(Se.setOptional(V,Y,"batchingTexture"),Se.setValue(V,"batchingTexture",Y._matricesTexture,z),Se.setOptional(V,Y,"batchingIdTexture"),Se.setValue(V,"batchingIdTexture",Y._indirectTexture,z),Se.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Se.setValue(V,"batchingColorTexture",Y._colorsTexture,z));let Mi=nt.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Pt.update(Y,nt,Ue),(je||Xt.receiveShadow!==Y.receiveShadow)&&(Xt.receiveShadow=Y.receiveShadow,Se.setValue(V,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Yn.envMap.value=Vt,Yn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&j.environment!==null&&(Yn.envMapIntensity.value=j.environmentIntensity),je&&(Se.setValue(V,"toneMappingExposure",C.toneMappingExposure),Xt.needsLights&&xr(Yn,bi),Et&&it.fog===!0&&mt.refreshFogUniforms(Yn,Et),mt.refreshMaterialUniforms(Yn,it,I,_,y.state.transmissionRenderTarget[k.id]),Wr.upload(V,ss(Xt),Yn,z)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Wr.upload(V,ss(Xt),Yn,z),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Se.setValue(V,"center",Y.center),Se.setValue(V,"modelViewMatrix",Y.modelViewMatrix),Se.setValue(V,"normalMatrix",Y.normalMatrix),Se.setValue(V,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Oe=it.uniformsGroups;for(let Je=0,os=Oe.length;Je<os;Je++){let Gi=Oe[Je];Z.update(Gi,Ue),Z.bind(Gi,Ue)}}return Ue}function xr(k,j){k.ambientLightColor.needsUpdate=j,k.lightProbe.needsUpdate=j,k.directionalLights.needsUpdate=j,k.directionalLightShadows.needsUpdate=j,k.pointLights.needsUpdate=j,k.pointLightShadows.needsUpdate=j,k.spotLights.needsUpdate=j,k.spotLightShadows.needsUpdate=j,k.rectAreaLights.needsUpdate=j,k.hemisphereLights.needsUpdate=j}function va(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(k,j,nt){Ot.get(k.texture).__webglTexture=j,Ot.get(k.depthTexture).__webglTexture=nt;let it=Ot.get(k);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,j){let nt=Ot.get(k);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(k,j=0,nt=0){w=k,D=j,S=nt;let it=!0,Y=null,Et=!1,kt=!1;if(k){let Vt=Ot.get(k);if(Vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(V.FRAMEBUFFER,null),it=!1;else if(Vt.__webglFramebuffer===void 0)z.setupRenderTarget(k);else if(Vt.__hasExternalTextures)z.rebindTextures(k,Ot.get(k.texture).__webglTexture,Ot.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Wt=k.depthTexture;if(Vt.__boundDepthTexture!==Wt){if(Wt!==null&&Ot.has(Wt)&&(k.width!==Wt.image.width||k.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(k)}}let Qt=k.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(kt=!0);let te=Ot.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(te[j])?Y=te[j][nt]:Y=te[j],Et=!0):k.samples>0&&z.useMultisampledRTT(k)===!1?Y=Ot.get(k).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[nt]:Y=te,x.copy(k.viewport),M.copy(k.scissor),U=k.scissorTest}else x.copy(v).multiplyScalar(I).floor(),M.copy(G).multiplyScalar(I).floor(),U=q;if(Tt.bindFramebuffer(V.FRAMEBUFFER,Y)&&it&&Tt.drawBuffers(k,Y),Tt.viewport(x),Tt.scissor(M),Tt.setScissorTest(U),Et){let Vt=Ot.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Vt.__webglTexture,nt)}else if(kt){let Vt=Ot.get(k.texture),Qt=j||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.__webglTexture,nt||0,Qt)}P=-1},this.readRenderTargetPixels=function(k,j,nt,it,Y,Et,kt){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ot.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt]),Bt){Tt.bindFramebuffer(V.FRAMEBUFFER,Bt);try{let Vt=k.texture,Qt=Vt.format,te=Vt.type;if(!Ut.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=k.width-it&&nt>=0&&nt<=k.height-Y&&V.readPixels(j,nt,it,Y,Gt.convert(Qt),Gt.convert(te),Et)}finally{let Vt=w!==null?Ot.get(w).__webglFramebuffer:null;Tt.bindFramebuffer(V.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(k,j,nt,it,Y,Et,kt){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ot.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt]),Bt){let Vt=k.texture,Qt=Vt.format,te=Vt.type;if(!Ut.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=k.width-it&&nt>=0&&nt<=k.height-Y){Tt.bindFramebuffer(V.FRAMEBUFFER,Bt);let Wt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Wt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(j,nt,it,Y,Gt.convert(Qt),Gt.convert(te),0);let me=w!==null?Ot.get(w).__webglFramebuffer:null;Tt.bindFramebuffer(V.FRAMEBUFFER,me);let we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fm(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Wt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(Wt),V.deleteSync(we),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,j=null,nt=0){k.isTexture!==!0&&(Go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,k=arguments[1]);let it=Math.pow(2,-nt),Y=Math.floor(k.image.width*it),Et=Math.floor(k.image.height*it),kt=j!==null?j.x:0,Bt=j!==null?j.y:0;z.setTexture2D(k,0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,kt,Bt,Y,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(k,j,nt=null,it=null,Y=0){k.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,k=arguments[1],j=arguments[2],Y=arguments[3]||0,nt=null);let Et,kt,Bt,Vt,Qt,te;nt!==null?(Et=nt.max.x-nt.min.x,kt=nt.max.y-nt.min.y,Bt=nt.min.x,Vt=nt.min.y):(Et=k.image.width,kt=k.image.height,Bt=0,Vt=0),it!==null?(Qt=it.x,te=it.y):(Qt=0,te=0);let Wt=Gt.convert(j.format),me=Gt.convert(j.type);z.setTexture2D(j,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let we=V.getParameter(V.UNPACK_ROW_LENGTH),Re=V.getParameter(V.UNPACK_IMAGE_HEIGHT),an=V.getParameter(V.UNPACK_SKIP_PIXELS),pe=V.getParameter(V.UNPACK_SKIP_ROWS),Xt=V.getParameter(V.UNPACK_SKIP_IMAGES),Ve=k.isCompressedTexture?k.mipmaps[Y]:k.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Vt),k.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Y,Qt,te,Et,kt,Wt,me,Ve.data):k.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Y,Qt,te,Ve.width,Ve.height,Wt,Ve.data):V.texSubImage2D(V.TEXTURE_2D,Y,Qt,te,Et,kt,Wt,me,Ve),V.pixelStorei(V.UNPACK_ROW_LENGTH,we),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re),V.pixelStorei(V.UNPACK_SKIP_PIXELS,an),V.pixelStorei(V.UNPACK_SKIP_ROWS,pe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xt),Y===0&&j.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Tt.unbindTexture()},this.copyTextureToTexture3D=function(k,j,nt=null,it=null,Y=0){k.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,k=arguments[2],j=arguments[3],Y=arguments[4]||0);let Et,kt,Bt,Vt,Qt,te,Wt,me,we,Re=k.isCompressedTexture?k.mipmaps[Y]:k.image;nt!==null?(Et=nt.max.x-nt.min.x,kt=nt.max.y-nt.min.y,Bt=nt.max.z-nt.min.z,Vt=nt.min.x,Qt=nt.min.y,te=nt.min.z):(Et=Re.width,kt=Re.height,Bt=Re.depth,Vt=0,Qt=0,te=0),it!==null?(Wt=it.x,me=it.y,we=it.z):(Wt=0,me=0,we=0);let an=Gt.convert(j.format),pe=Gt.convert(j.type),Xt;if(j.isData3DTexture)z.setTexture3D(j,0),Xt=V.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)z.setTexture2DArray(j,0),Xt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let Ve=V.getParameter(V.UNPACK_ROW_LENGTH),de=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ue=V.getParameter(V.UNPACK_SKIP_PIXELS),pn=V.getParameter(V.UNPACK_SKIP_ROWS),je=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Qt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,te),k.isDataTexture||k.isData3DTexture?V.texSubImage3D(Xt,Y,Wt,me,we,Et,kt,Bt,an,pe,Re.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Xt,Y,Wt,me,we,Et,kt,Bt,an,Re.data):V.texSubImage3D(Xt,Y,Wt,me,we,Et,kt,Bt,an,pe,Re),V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,de),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ue),V.pixelStorei(V.UNPACK_SKIP_ROWS,pn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,je),Y===0&&j.generateMipmaps&&V.generateMipmap(Xt),Tt.unbindTexture()},this.initRenderTarget=function(k){Ot.get(k).__webglFramebuffer===void 0&&z.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?z.setTextureCube(k,0):k.isData3DTexture?z.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?z.setTexture2DArray(k,0):z.setTexture2D(k,0),Tt.unbindTexture()},this.resetState=function(){D=0,S=0,w=null,Tt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yc?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===da?"display-p3":"srgb"}};var ts=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hr=class extends Tn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ko(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var es=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends es{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:s=t,a=2*e-i;break;case yu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=t,l=2*i-e;break;case yu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(i-e)/(r-e),b=f*f,y=b*f,g=-d*y+2*d*b-d*f,R=(1+d)*y+(-1.5-2*d)*b+(-.5+d)*f+1,C=(-1-m)*y+(1.5+m)*b+.5*f,T=m*y-m*b;for(let D=0;D!==a;++D)s[D]=g*o[u+D]+R*o[c+D]+C*o[l+D]+T*o[p+D];return s}},Pc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),p=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*p+o[l+d]*u;return s}},Rc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&hv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===$a,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let p=a*i,d=p-i,m=p+i;for(let f=0;f!==i;++f){let b=e[p+f];if(b!==e[d+f]||b!==e[m+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[p+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=uc;var ur=class extends Xn{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Wo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Xn{};Ic.prototype.ValueTypeName="color";var Lc=class extends Xn{};Lc.prototype.ValueTypeName="number";var Dc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)Wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},sa=class extends Xn{InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Xn{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Wo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Xn{};Uc.prototype.ValueTypeName="vector";var Nc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],f=c[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return f}return null}}},uv=new Nc,Fc=class{constructor(t){this.manager=t!==void 0?t:uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends Vs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new Pe,ld=new Q,cd=new Q,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hd=new Pe,Ls=new Q,Tl=new Q,kc=class extends aa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ls),Tl.copy(i.position),Tl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tl),i.updateMatrixWorld(),r.makeTranslation(-Ls.x,-Ls.y,-Ls.z),hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd)}},la=class extends Vs{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Oc=class extends aa{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc="\\[\\]\\.:\\/",dv=new RegExp("["+jc+"]","g"),$c="[^"+jc+"]",fv="[^"+jc.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",$c),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),xv=new RegExp("^"+pv+mv+gv+yv+"$"),vv=["material","materials","bones","map"],zc=class{constructor(t,e,i){let r=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(t){let e=xv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);vv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=zc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Gs=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(rn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ha=class extends xi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Fd(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,r,s,o=0,a=new WeakMap;function l(u,p){let d=Math.min(1.35,devicePixelRatio||1,1024/Math.max(u,p));e=n.width=Math.max(1,Math.round(d*u)),i=n.height=Math.max(1,Math.round(d*p)),r=t.createImageData(e,i),s=new Float32Array(e*i)}function c(u,p){o||(o=requestAnimationFrame(()=>{if(o=0,!r)return;let d=r.data;d.fill(0),s.fill(1/0),u.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let m=new Pe().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);u.traverse(f=>{if(!f.isMesh||!f.userData.zone)return;let b=f.geometry,y=f.material,g=b.attributes.position.array,R=b.index.array,C=b.attributes.color?.array,T=b.attributes.uv?.array,D=new Pe().multiplyMatrices(m,f.matrixWorld).elements,S=new Float32Array(g.length),w;if(T&&y.map){let x=y.map.image;a.has(x)||a.set(x,x.getContext("2d").getImageData(0,0,x.width,x.height)),w=a.get(x)}let P=y.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),O=y.userData.flux;for(let x=0;x<g.length;x+=3){let M=g[x],U=g[x+1],H=g[x+2];S[x]=(D[0]*M+D[4]*U+D[8]*H+D[12]+1)*e*.5,S[x+1]=(1-D[1]*M-D[5]*U-D[9]*H-D[13])*i*.5,S[x+2]=(D[2]*M+D[6]*U+D[10]*H+D[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let x=0;x<R.length;x+=3){let M=3*R[x],U=3*R[x+1],H=3*R[x+2],E=S[M],h=S[M+1],_=S[M+2],I=S[U]-E,A=S[U+1]-h,N=S[U+2]-_,v=S[H]-E,G=S[H+1]-h,q=S[H+2]-_,$=I*G-A*v;if($>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(E,S[U],S[H])-.5)),J=Math.min(e-1,Math.floor(Math.max(E,S[U],S[H])-.5)),tt=Math.max(0,Math.ceil(Math.min(h,S[U+1],S[H+1])-.5)),vt=Math.min(i-1,Math.floor(Math.max(h,S[U+1],S[H+1])-.5));if(X>J||tt>vt)continue;let pt=A*q-N*G,bt=N*v-I*q,Nt=Math.sqrt(pt*pt+bt*bt+$*$),Yt=Math.max(0,(-.42*pt-.67*bt-.6*$)/Nt),Ft=O?O*(.65-.35*$/Nt):.63+.49*Yt,V=P[0]*Ft,Kt=P[1]*Ft,zt=P[2]*Ft;for(let Ut=tt;Ut<=vt;Ut++)for(let Tt=X;Tt<=J;Tt++){let qt=Tt+.5-E,Ot=Ut+.5-h,z=(qt*G-Ot*v)/$,L=(Ot*I-qt*A)/$,K=1-z-L;if(z<-1e-5||L<-1e-5||K<-1e-5)continue;let at=Ut*e+Tt,ht=_+N*z+q*L;if(ht>=s[at])continue;s[at]=ht;let ot=4*at;if(C)for(let _t=0;_t<3;_t++)d[ot+_t]=255*Math.sqrt(Math.max(0,Ft*(K*C[M+_t]+z*C[U+_t]+L*C[H+_t])));else if(w){let _t=2*R[x],mt=2*R[x+1],st=2*R[x+2],wt=Math.min(w.width-1,Math.max(0,Math.floor(w.width*(T[_t]*K+T[mt]*z+T[st]*L)))),dt=4*(Math.min(w.height-1,Math.max(0,Math.floor(w.height*(1-T[_t+1]*K-T[mt+1]*z-T[st+1]*L))))*w.width+wt);for(let At=0;At<3;At++)d[ot+At]=Ft*w.data[dt+At]}else d[ot]=V,d[ot+1]=Kt,d[ot+2]=zt;d[ot+3]=255}}}),t.putImageData(r,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function _v(n,t){let r=new Float32Array(2401),s=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=s*s,a=0;for(let c=0;c<=48;c++)for(let u=0;u<=48;u++){let p=(c/48-.5)*t.h,d=(u/48-.5)*t.w,m=n.kit===2?1/(1+(.25*d*d+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:d*d+p*p)/1600):0;if(t.route.runs)m=globalThis.Wind.flux(t.route,d,p,o);else for(let f=1;f<t.route.points.length;f++){let[b,y,g,R]=t.route.points[f],C=t.route.points[f-1],T=Math.hypot(b-C[0],y-C[1],g-C[2]),D=2*t.rt*Math.sin((Math.PI*2*u/48-1.5*Math.PI-R)*.5),S=9+n.tape*.5+g-c/48*t.h,w=o+D*D+S*S;m+=T/(w*Math.sqrt(w))}a=Math.max(a,m),r[u+49*c]=m}let l=.61/Math.max(1e-5,a);return(c,u,p)=>{let d=t.tube?Math.atan2(c,-u)/(2*Math.PI)+.5:c/t.w+.5,m=t.tube?(p-t.zi)/t.h:u/t.h+.5,f=Math.min(48-1e-5,Math.max(0,d*48)),b=Math.min(48-1e-5,Math.max(0,m*48)),y=f|0,g=b|0,R=49*g+y;return f-=y,b-=g,(.39+l*((1-b)*((1-f)*r[R]+f*r[R+1])+b*((1-f)*r[R+49]+f*r[R+49+1])))*n.exposure}}function kd(n,t,e,i){let r=new Float32Array(n.v.length);for(let s=0,o=0;s<r.length;s+=3,o++){let a=n.th[o];if(i)r.set(ds(0,0,0,Math.max(.003,.62*t.exposure*Math.exp(-1.55*(a-1)))),s);else{let l=.74+.18*Math.max(0,Math.min(1,(t.hi-a)/(t.hi-t.lo)));r[s]=l*e.r,r[s+1]=l*e.g,r[s+2]=l*e.b}}return r}function Od(n,t,e,i,r){let s=n.v,o=new Float32Array(s.length),a=r?_v(t,e):null;for(let l=0;l<s.length;l+=3){let c=s[l],u=s[l+1],p=s[l+2],d=e.globe?Math.hypot(c,u,p-e.zi-e.towerH)-e.orb:e.tube?Math.hypot(c,u)-e.ri-e.bulge((p-e.zi)/e.h):p-e.D,m=n.ink?.[l]||0,f=n.ink?.[l+1]||0,b=n.ink?.[l+2]||0;if(r){let y=Math.max(.2,d-.1*(m+f+b)),g=t.colour?2.16:1.55,R=a(c,u,p)*Math.exp(-g*(y-1)-.132*(m+f+b)),C=Math.max(.003,R),T=ds(m,f,b,C);o.set(T,l)}else{let y=.74+.18*Math.max(0,Math.min(1,(t.hi-d)/(t.hi-t.lo)));o[l]=y*i.r*Math.exp(-.06*m),o[l+1]=y*i.g*Math.exp(-.06*f),o[l+2]=y*i.b*Math.exp(-.06*b)}}if(r&&t.scatter>0){let l=new Float32Array(o.length),c=new Uint16Array(o.length/3),u=n.t;for(let p=0;p<2;p++){l.fill(0),c.fill(0);for(let d=0;d<u.length;d+=3){let m=u[d],f=u[d+1],b=u[d+2];if(!(!e.tube&&(s[3*m+2]<=e.D+.01||s[3*f+2]<=e.D+.01||s[3*b+2]<=e.D+.01))){c[m]+=2,c[f]+=2,c[b]+=2;for(let y=0;y<3;y++){let g=3*m+y,R=3*f+y,C=3*b+y;l[g]+=o[R]+o[C],l[R]+=o[g]+o[C],l[C]+=o[g]+o[R]}}}for(let d=0;d<o.length;d++)c[d/3|0]&&(o[d]+=t.scatter*(l[d]/c[d/3|0]-o[d]))}}return o}var zd={type:"change"},Jc={type:"start"},Hd={type:"end"},pa=new Bs,Bd=new Hn,bv=Math.cos(70*Ed.DEG2RAD),Ye=new Q,xn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kc=1e-6,ma=class extends ha{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fr.ROTATE,MIDDLE:fr.DOLLY,RIGHT:fr.PAN},this.touches={ONE:pr.ROTATE,TWO:pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Wn,this._lastTargetPosition=new Q,this._quat=new Wn().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gs,this._sphericalDelta=new Gs,this._scale=1,this._panOffset=new Q,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new Q,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Iv.bind(this),this._onMouseWheel=Av.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Tv.bind(this),this._onMouseMove=Ev.bind(this),this._interceptControlDown=Lv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zd),this.update(),this.state=Me.NONE}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),r<-Math.PI?r+=xn:r>Math.PI&&(r-=xn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pa.origin.copy(this.object.position),pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pa.direction))<bv?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),pa.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kc||this._lastTargetPosition.distanceToSquared(this.target)>Kc?(this.dispatchEvent(zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ye.copy(r).sub(this.target);let s=Ye.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new oe,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Mv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function wv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Sv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=Me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Tv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case fr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case fr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jc)}function Ev(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Av(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(Jc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hd))}function Cv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Pv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case pr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case pr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jc)}function Rv(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function Iv(n){this.enabled!==!1&&n.preventDefault()}function Lv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ga=class extends ts{constructor(){super();let t=new cr;t.deleteAttribute("uv");let e=new Bi({side:sn}),i=new Bi,r=new la(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new be(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new be(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new be(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new be(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new be(t,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new be(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let d=new be(t,rs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let m=new be(t,rs(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let f=new be(t,rs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let b=new be(t,rs(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let y=new be(t,rs(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let g=new be(t,rs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rs(n){let t=new zi;return t.color.setScalar(n),t}var{sin:Ln,cos:Qc,abs:Vd}=Math,Uv=0,Xs=new Float32Array(65536),th=1124;for(let n=0;n<65536;n++)th=Math.imul(th,1664525)+1013904223>>>0,Xs[n]=th/2147483648-1;function De(n,t){let e=Math.floor(n),i=Math.floor(t),r=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(Xs[r&65535]*(1-n)+Xs[r+1&65535]*n)*(1-t)+(Xs[r+257&65535]*(1-n)+Xs[r+258&65535]*n)*t}var eh=n=>Math.max(0,Math.min(n,1));function Gd(n,t){return De(n*.065,t*.065)+.47*De(.16*n,.16*t)+.21*De(n*.36,t*.36)+.1*De(n*.86,t*.86)+.05*De(n*1.65,t*1.65)+.03*De(n*4.9,t*4.9)}function Wd(n,t){let e=t+1.39*De(n/61,t/13)+.52*De(n/24,t/8)+.22*De(n/9.6,t/5),i=e+.09*De(n/6,e/2)+.55*Ln(n/26+t*.32),r=De(n*.039,i*.74),s=De(n*.12,i*4.8),o=De(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Ln(n*.025))/2.7,c=a*a+l*l,u=.8*Math.exp(-c)*Ln(l*2),p=i*3.47+u*4.6+.43*r+1.7*De(n*.015,i*.28),d=eh(Ln(p)*.5+.5),m=Math.max(0,De(n*.2,i*6.48)-.32);return .99+.24*De(n/50,e*.28)+.12*r+.115*s+.065*o+.044*Ln(p*4.74)-.19*d**6+.1*Ln(p)-.44*m-.17*Math.exp(-c*3)+.09*Ln(9*c)*Math.exp(-c)}function Xd(n,t,e,i,r){let s=e*.034+i*.021,o=.86+.19*Ln(s*1.92)+.14*Ln(s*4.32+1.3)+.25*Math.pow(Math.max(0,Qc(s*2.15+.32)),12)-.21*Math.pow(Math.max(0,Ln(s*3.25)),8),a=.85+.26*Qc(2*r+.2)+.27*Math.pow(Math.max(0,Qc(4*r-2)),6);return .04+(.076*De(n*.013,t*9)+.052*De(n*.19,t*13)+.025*De(n*.31,t*6))+(Uv===1?.37*o+.63*a:o)}function Yd(n,t,e){let i=n+.26*t,r=t-.27*n,s=Gd(i*.38+12,r*.38+5),o=Gd(i,r)*.62+s*.78,a=Vd(Ln((i+.83*r)*.105+o+De(n*.027,t*.024+5))),l=Vd(Ln((i-.56*r)*.144+o*1.6-.41)),c=eh(.65+.6*De(i*.04,r*.053)),u=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*c,p=eh(.58+.47*De(i*.026,r*.031+62))*Math.exp(-a*4);return e===0?1+.047*s+.055*o-u-.13*p:1+.16*s+.16*o+4.4*u+.7*p}var ya=n=>n.shape<2&&n.vertical;var mr=(...n)=>new Q(...n),Nv=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function qd(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},r=e.getContext("webgl2",i),s=r?new ra({canvas:e,context:r,...i}):Fd(e);s.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new ts,a=new Jr(-1,1,1,-1,.1,9e3),l=new Ni,c=new ma(a,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,o.add(l),r){let M=new Qr(s),U=new ga;o.environment=M.fromScene(U,.03).texture,o.environmentIntensity=.46,U.dispose(),M.dispose()}o.add(new oa(16776437,13754592,.91));for(let[M,U,H]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let E=new ca(H,U);E.position.set(...M),o.add(E)}function u(){let M=document.createElement("canvas");M.width=M.height=256;let U=M.getContext("2d"),H=U.createRadialGradient(128,128,0,128,128,128);for(let[h,_]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])H.addColorStop(h,"rgba(22,39,42,"+_+")");U.fillStyle=H,U.fillRect(0,0,256,256);let E=new be(new Kr(1,1),new zi({transparent:!0,map:new hr(M),depthWrite:!1,opacity:.77}));return o.add(E),E.rotation.x=-Math.PI*.5,E}let p=u(),d=0,m,f,b,y,g=null,R="",C=null;function T(){s.render(o,a)}c.addEventListener("change",T);function D(){let M=[m.style,m.marble,f.w,f.h,f.round,cn(m)[0]].join();if(R===M)return g;g?.dispose(),R=M;let U=document.createElement("canvas"),H=U.width=640,E=U.height=640,h=U.getContext("2d"),_=h.createImageData(H,E),I=new he(cn(m)[0]).convertLinearToSRGB().toArray();for(let A=0;A<E;A++)for(let N=0;N<H;N++){let v=4*(N+A*H),G=f.A*(N/H*2-1),q=f.B*(1-A/E*2),$=G,X=q;f.round?($=Math.atan2(q,G)*f.A,X=f.A-Math.hypot(G,q)):f.A-Math.abs(G)<f.B-Math.abs(q)?($=q,X=f.A-Math.abs(G)):X=f.B-Math.abs(q);let J=m.style===3?Wd($,X):m.style===4?Xd($,X,G,q,0):Yd(G,q,m.marble);for(let tt=0;tt<3;tt++)_.data[v+tt]=255*I[tt]*J;_.data[v+3]=255}return h.putImageData(_,0,0),g=new hr(U),g.colorSpace=Rn,g.anisotropy=4,g}function S(M,U,H,E={}){let h=new _i,_=M.v,I=cn(m);h.setAttribute("position",new Ke(_,3)),h.setIndex(new Ke(M.t,1)),h.computeVertexNormals();let A;if(U==="picture"){let v=b&&d!==8,G=M.th?kd(M,m,new he("#ffffff"),v):Od(M,m,f,new he("#ffffff"),v);if(v&&m.glow===1)for(let q=0;q<G.length;q+=3)G[q+1]*=.94,G[q+2]*=.8;h.setAttribute("color",new Ke(G,3)),A=new Bi({vertexColors:!0,color:v?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:v?.1:.22}),A.userData.flux=v?.15+.085*m.dimmer:0,A.customProgramCacheKey=()=>String(A.userData.flux),v&&(A.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(m.dimmer||10)).toFixed(3)};`)})}else{let v=!f.tea&&m.style>=3&&M.idx===0&&!m.monoView,G={color:I[M.idx]||8556690,flatShading:U!=="picture",roughness:v&&m.style===4?.36:.57,metalness:v&&m.style===4?.52:.075,...E};if(v){let q=new Float32Array(_.length/3*2);for(let $=0,X=0;$<_.length;$+=3,X+=2)q[X]=.5+.5*_[$]/f.A,q[X+1]=.5+.5*(U==="foot"&&!f.tube?_[$+2]-22:_[$+1])/f.B;h.setAttribute("uv",new Ke(q,2)),G.map=D(),G.color=16777215}A=new Bi(G)}let N=new be(h,A);return N.userData={zone:U,name:H},l.add(N),N}function w(M){for(let U of[...l.children])(!M||M(U))&&(l.remove(U),U.geometry.dispose(),U.material.dispose())}function P(M,U,H,E,h,_=!0){if(m=M,f=Te(m),b=E,d=H,y=U,w(),f.fan){l.rotation.x=0,o.environmentIntensity=d===7&&!b?.19:.46;for(let v of fh(m,h,d===7?1.6:3.2))if(!(d===7&&v.zone!=="picture"))for(let G of v.pieces){let q=S(G,v.zone,v.name);d===6&&(v.zone==="rear"&&(q.position.z=-46),v.zone==="foot"&&(q.position.y=-34))}let N=new Qn().setFromObject(l,!0);C={center:N.getCenter(mr()),size:N.getSize(mr())},p.visible=d===0||d===1,p.position.set(C.center.x,N.min.y-.4,C.center.z),p.scale.set(C.size.x*1.3,Math.max(C.size.z,60)*1.9,1),_?x():T();return}l.rotation.x=f.tube||d===8&&!ya(m)?-Math.PI/2:0,o.environmentIntensity=d===7&&!b||d===8?.19:.46;let I=[null,null,null,["rear","foot","light"],f.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][d];f.tea&&d===4&&(I=["foot"]);for(let N of U.parts)if(!(N.zone==="locks"||I&&!I.includes(N.zone)))for(let v of N.pieces)S(v,N.zone,N.name);if((!I||I.includes("picture"))&&(S(Ms(m,h,!0).mono,"picture","Lithophane"),m.shape===2&&m.lunaTop&&!f.tea&&d!==8)){let N=S(cu(m,h.top,!0).mono,"picture","Top photo");N.userData.top=!0}if(d===8&&ya(m))for(let N of U.ribs||[])S(N,"rib",N.name,{color:14982472,metalness:.1});for(let N of U.refs){let v=N.name==="LED tape";if(N.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(d)&&S(N,"guide",N.name,{color:N.c,emissive:N.c,emissiveIntensity:.31});continue}(d===6||d===3||d===4||N.name==="LED tea light"&&d!==7&&d!==8)&&S(N,v?"strip":"kit",N.name,N.name==="LED tea light"?{color:15985366,...b?{emissive:16756294,emissiveIntensity:.035*m.dimmer}:{}}:{color:N.c,...v&&b?{emissive:16756294,emissiveIntensity:.054*m.dimmer}:{}})}if(d===6)for(let N of l.children){let v=N.userData.zone;f.tube?(N.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[v],v==="diffuser"&&(N.position.x=f.A*2.35),N.userData.top?N.position.z=105:v==="picture"&&(N.position.x=Math.max(f.A*4.64,f.A*3.55+f.w/2))):(N.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[v],v==="foot"&&(N.position.y=-38))}let A=new Qn().setFromObject(l,!0);C={center:A.getCenter(mr()),size:A.getSize(mr())},p.visible=d===9||d===8||d===0||d===1||d===2||d===5,p.position.set(C.center.x,A.min.y-.4,C.center.z),p.scale.set(C.size.x*1.72,C.size.z*1.94,1),_?x():T()}function O(){let M=t.clientWidth,U=t.clientHeight;if(!M||!U||(s.setSize(M,U,!1),!C))return;let{size:H}=C,E=a.position.clone().sub(c.target).normalize(),h=mr().crossVectors(a.up,E).normalize(),_=mr().crossVectors(E,h);function I(N){return Math.abs(N.x)*H.x+Math.abs(N.y)*H.y+Math.abs(N.z)*H.z}let A=Math.max(I(_)/(.86*U),I(h)/(.86*M))*U/2;a.left=-A*M/U,a.right=A*M/U,a.top=A,a.bottom=-A,a.updateProjectionMatrix(),T()}function x(){if(!C)return;a.zoom=1;let M=d===9?f.tube?[.48,.29,1]:[.42,.39,1]:d===8?ya(m)?[1,.58,.9]:[.6,1,.84]:f.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][d]:Nv[d];c.target.copy(C.center),a.position.copy(C.center).addScaledVector(mr(...M).normalize(),1200),c.update(),O()}new ResizeObserver(O).observe(t),n("home").onclick=x;for(let[M,U]of[["plus",1.22],["minus",1/1.22]])n(M).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*U)),a.updateProjectionMatrix(),T()};return{show:P,home:x}}function Zd(n,t,e){let i=document.createElement("canvas"),r=1480/Math.max(n,t),s=i.width=Math.round(n*r),o=i.height=Math.round(t*r),a=i.getContext("2d",{willReadFrequently:!0});if(e){let c=Math.max(s/e.width,o/e.height);a.drawImage(e,(s-c*e.width)/2,(o-c*e.height)/2,c*e.width,c*e.height);let u=a.getImageData(0,0,s,o),p=u.data;for(let d=0;d<p.length;d+=4){let m=p[d]*.21+p[d+1]*.72+p[d+2]*.07;p[d]=p[d+1]=p[d+2]=m}a.putImageData(u,0,0)}else{let p=function(O,x,M,U,H,E=1){a.strokeStyle=H,a.lineWidth=E,a.beginPath(),a.moveTo(O,x),a.lineTo(M,U),a.stroke()},d=function(O,x){a.fillStyle=x,a.beginPath();for(let M of O)a.lineTo(...M);a.closePath(),a.fill()},m=function(O,x,M,U){a.fillStyle=U,a.beginPath(),a.arc(O,x,M,0,Math.PI*2),a.fill()},D=function(O,x,M,U){let H=[[O,x-M]];for(let E of[-1,1]){let h=[];for(let _=0;_<16;_++){let I=(_+1)/17;h.push([O+M*E*(.015+.108*I)*(.6+.65*u()),x-M*(1-I)],[O+M*E*(.009+.046*I),x-M*(1-I+.022)])}E>0&&h.reverse(),H.push(...h)}d(H,U),p(O,x-M*.47,O,x+1,U,Math.max(1,M*.019))},S=function(O,x,M,U){let H=O.map(([h,_])=>[h*s,_*o]),E=[];for(let h=1;h<H.length;h++){let[_,I]=H[h-1],[A,N]=H[h];for(let v=_;v<A;v+=1.75){let G=(v-_)/(A-_),q=I+(N-I)*G+o*(.003*Math.sin(.06*v)+.0025*Math.cos(.102*v)+.0035*(u()-.5)+.0045*Math.sin(.031*v))*Math.sin(Math.PI*G);E.push([v,q])}}if(d([...E,[s+2,b],[-2,b]],f(x)),M)for(let[h,_]of E){let I=Math.sin(h*.025)*.018+.019,A=(I+u()*.026)*o,N=A*(.55+.6*Math.sin(h*.033));_<b-.13*o&&d([[h-1,_],[h+2,_],[h+N,_+A]],"rgba(255,255,255,"+(.4*u()+.16)+")")}if(U)for(let[h,_]of E)u()<.7&&D(h,_+5,U*o*(.17+.83*u()**2),f(x))},c=18042,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=O=>"rgb("+O+","+O+","+O+")",b=.673*o,y=s*.634,g=.3*o,R=.184*Math.min(s,o),C=a.createLinearGradient(0,0,0,b);for(let[O,x]of[[0,131],[.32,213],[.74,251],[1,185]])C.addColorStop(O,f(x));a.fillStyle=C,a.fillRect(0,0,s,o);let T=a.createRadialGradient(y,g,R*.92,y,g,2.1*R);T.addColorStop(0,"#fff7"),T.addColorStop(1,"#fff0"),a.fillStyle=T,a.fillRect(0,0,s,o),m(y,g,R,"white");for(let O=0;O<96;O++){let x=u()*s,M=u()*.22*o;m(x,M,.4+u()*1.6,"#ffffffaa")}for(let O=0;O<16;O++){let x=u()*s-.1*s,M=(.06+.34*u())*o,U=s*(.06+u()*.36);d([[x,M],[x+U*.55,M-o*.0035],[x+U,M+2],[x+U*.38,M+3]],"#ffffff4a")}for(let O=0;O<6;O++){let x=s*(.18+O*.041),M=o*(.205-.028*Math.sin(O*1.25)-O*.008),U=(.007+u()*.006)*s;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(x-U,M-.55*U),a.quadraticCurveTo(x-.2*U,M-.4*U,x,M),a.quadraticCurveTo(x+.3*U,M-.55*U,x+U,M-.45*U),a.stroke()}S([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),S([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),S([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),S([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),S([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),S([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let w=document.createElement("canvas");w.width=s,w.height=o,w.getContext("2d").drawImage(i,0,0);for(let O=Math.floor(b);O<o;O+=2){let x=O-b,M=x/(o-b);a.drawImage(w,0,b-x*.86,s,2,(u()-.5)*M*28,O,s,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*M)+")",a.fillRect(0,O,s,2);for(let H=0;H<7;H++){let E=u()*s;p(E,O,E+u()*s*.14,O,"#ffffff42",1+u())}let U=(.11+.42*M)*s*u()**2;p(y-U*.5+(u()-.5)*s*.08,O,y+U*.47,O,"#ffffffaa",u()*2)}for(let O of[0,1]){let x=O*s,M=O?-1:1,U=O?.94:.87;d([[x,o*U],[x+M*s*.42,o],[x,o]],"#292929");for(let H=0;H<74;H++){let E=u()**2*.42;D(x+M*E*s,o*(U+(1-U)*E/.42)+.026*o,(.1+.36*u()**3)*o*(1-E/.42),f(26+Math.round(u()*22)))}}let P=a.createLinearGradient(0,o*.8,0,o);P.addColorStop(0,"#12121200"),P.addColorStop(1,"#12121299"),a.fillStyle=P,a.fillRect(0,.8*o,s,o*.2)}let l=new hr(i);return l.anisotropy=4,l.colorSpace=Jn,l}function jd(n,t){let e=Array(10).fill(!1),i=-1,r=!1,s=(F,B)=>'<button class="secondary" id="'+F+'">'+B+"</button>",o=(F,B)=>'<button class="primary full" id="'+F+'">'+B+"</button>";function a(){let F=Xa(h),B=F.optimum.toFixed(2),W=h.pitch===F.optimum,rt=F.mb>=1e3?(F.mb/1e3).toFixed(2)+" GB":F.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(F.heavy?"warn":"")+'"><div class="between"><b>'+F.level+"</b>"+(W?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+B+" mm</button>")+"</div><p>"+B+" mm is suggested for this nozzle and picture type. "+(F.ratio>1.01?F.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(F.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+Jt("Dense surface STL",rt)+Jt("Working memory scale",F.mem>=1e3?(F.mem/1e3).toFixed(2)+" GB":F.mem+" MB")+Lt("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(v.tea?Zn:Sr)+"</p></div>";function c(){let F=Es(h),B=e.filter(Boolean).length;return It("Assembly checklist","Exploded \u2197","explode")+Lt("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+B*10+'%"></div></div>'+Jt("Completed",B+" / 10")+'<div class="buildlist">'+F.map(([W,rt,gt],ct)=>'<div class="step '+(i===ct?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+ct+'" aria-label="Complete '+W+'" '+(e[ct]?"checked":"")+'><button data-step="'+ct+'"><span>'+String(ct+1).padStart(2,"0")+"</span> "+W+"</button></div>"+(i===ct?"<p>"+gt+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+Zt(s("getParts","Parts CSV \u2193"),s("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+ws(h).map(([,W,rt,gt])=>"<p><b>"+W+" \xD7 "+rt+"</b><br>"+gt+"</p>").join("")+"</details>"+Jt("Lighting",globalThis.Wind.label(v.route))+l()}function u(F,B,W=!0){clearTimeout(Nt);let rt=f("task");rt.hidden=!1,f("job").textContent=F,f("bar").value=B,f("percentage").textContent=B+"%",f("cancel").hidden=!W,B===100&&(Nt=setTimeout(()=>rt.hidden=!0,2500))}function p(F,B){Tt(F,B),u("Download ready \xB7 "+(B.size>999999?(B.size/1e6).toFixed(2)+" MB":Math.ceil(B.size/1e3)+" KB"),100,!1)}let d=()=>new Promise(F=>requestAnimationFrame(()=>setTimeout(F,0)));async function m(F){if(pt)return;let B=pt={terminate(){}};wt(),u("Preparing download",10);try{if(await d(),pt!==B)return;let W=ln[h.shape],rt,gt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(F){case"getParts":rt=[W+"_Parts.csv",gt?gt.table(mo(h)):mo(h),"text/csv;charset=utf-8"];break;case"getManual":rt=[W+"_Build_Guide.html",gt?gt.page(Za(h,Ss(h),e)):Za(h,Ss(h),e),"text/html;charset=utf-8"];break;case"notes2":rt=[W+"_Assembly.txt",gt?gt.doc(Ss(h)):Ss(h),"text/plain;charset=utf-8"];break}if(u("Preparing "+rt[0],85),await d(),pt!==B)return;dt(),p(rt[0],new Blob([rt[1]],{type:rt[2]}))}catch(W){dt(),Ut(W.message)}}let f=F=>n.getElementById(F),b=f("panel"),y=(F,B,W)=>Math.max(B,Math.min(F,W)),g=F=>F?" selected":"",R=F=>F?' class="active" aria-pressed="true"':' aria-pressed="false"',C=F=>JSON.parse(JSON.stringify(F)),T=()=>C(ii),D=!1,S=LumaPhoto.session,w=S.photos,P=S.active;function O(){if(h.photoEdits?.[P]){for(let F of Kt)h.photoEdits[P][F]=h[F];S.edits[P]=LumaPhoto.fromDIY(h.photoEdits[P])}S.active=P,S.layout=h.photoLayout}function x(){h.photoEdits?.[P]&&Object.assign(h,h.photoEdits[P])}function M(){w=S.photos,P=Math.min(S.active,Math.max(0,w.length-1)),h.photoLayout=S.layout,h.photoEdits=S.edits.map(LumaPhoto.toDIY),w.length&&(q=w[P].img,$=w[P].src,D=!1,x())}function U(){!w.length||!v||(LumaPhoto.adapt(v.lightWidth,v.lightHeight),h.photoLayout=S.layout,h.photoEdits=S.edits.map(LumaPhoto.toDIY),P=Math.min(S.active,w.length-1),q=w[P].img,$=w[P].src,x())}function H(){return LumaPhoto.layoutControls(w.length,h.photoLayout,P)}function E(F){if(w.length){if(F==="clear"){LumaPhoto.clearSession(),w=S.photos,P=0,h.photoEdits=[],D=!1,$="",qs(),Y(),st();return}if(O(),F==="remove")w.splice(P,1),S.edits.splice(P,1),P=Math.min(P,w.length-1);else{let B=P+(F==="earlier"?-1:1);if(B<0||B>=w.length)return;[w[B],w[P]]=[w[P],w[B]],[S.edits[B],S.edits[P]]=[S.edits[P],S.edits[B]],P=B}S.active=P,w.length?(h.photoEdits=S.edits.map(LumaPhoto.toDIY),q=w[P].img,$=w[P].src,x()):(LumaPhoto.clearSession(),P=0,$="",qs()),Y(),st()}}let h=T(),_=0,I=0,A=!0,N=null,v,G,q,$="",X={},J="",tt=!1,vt,pt,bt,Nt,Yt=0;try{G=qd(f)}catch(F){f("alert").textContent="The 3D preview could not start in this browser. File exports still work.",f("alert").hidden=!1,console.warn(F)}let Ft={globeBase:[35,80,1],...uh,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,F])=>F.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},V={lunaTop:[0,1],lunaPhoto:[0,1,2,3],glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},Kt=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],zt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Ut(F,B=!1){f("toast").hidden=!F,f("toast").firstElementChild.textContent=F,f("cancel").hidden=!B,B||setTimeout(()=>f("toast").hidden=!0,4700)}function Tt(F,B){let W=document.createElement("a");W.href=URL.createObjectURL(B),W.download=F,document.body.appendChild(W),W.click(),W.remove(),setTimeout(()=>URL.revokeObjectURL(W.href),9e4)}function qt(){if(tt||!N?.parts?.length)return null;let F=[1/0,1/0,1/0],B=[-1/0,-1/0,-1/0];for(let W of N.parts)for(let{v:rt,t:gt}of W.pieces){let ct=0;for(let Ht of gt)Ht>=ct&&(ct=Ht+1);let Ct=rt.length/ct;for(let Ht=0;Ht<ct;Ht++)for(let se=0;se<3;se++){let ie=rt[Ht*Ct+se];ie<F[se]&&(F[se]=ie),ie>B[se]&&(B[se]=ie)}}if(v.globe){for(let W of[0,1])F[W]=Math.min(F[W],-v.w/2),B[W]=Math.max(B[W],v.w/2);B[2]=Math.max(B[2],v.zt)}return B.map((W,rt)=>W-F[rt])}let Ot=()=>({p:h,d:v,size:v.fan?[v.fan.width,v.fan.height,v.fan.thick]:qt(),housing:et(),busy:!!pt,problem:!tt&&!!(J||N?.issues?.length)}),z=t?()=>t(Ot()):Ua(Ot,Tt);function L(){h=gh(h),w.length>1&&h.lunaPhoto>=w.length&&(h.lunaPhoto=0),h.manualCut&&(h.cut=ve(h.customCut)),h.compact||(h.cluster=!1),Wi(h)&&(h.band=Math.max(5,h.band)),Wi(h)&&(h.vertical=!0),h.shape===4&&(h.colour=0,h.vertical=!1,h.brace=!1,h.fanBlades=Math.round(h.fanBlades),h.fanAngle=Math.round(h.fanAngle),h.fanR=Math.round(h.fanR)),h.colour&&(h.brace=!1),h.pitch=Math.max(.06,h.pitch),h.colour&&(h.lo=Math.max(h.lo,Wi(h)?1.5:1),h.edge=Math.max(h.edge,h.lo),h.hi=Math.max(h.lo+.4,h.hi)),h.hi=Math.max(h.hi,h.lo+.25),v=Te(h),I=Fa(I,!!v.tea,v.tube,!!v.fan)}function K(F){U();let B=_t(F),W;do W=B.next();while(!W.done);return W.value}let at=new Image;at.onload=()=>{let F=at.naturalWidth/3,B=at.naturalHeight/3;for(let[W,rt,gt,ct]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Ct=document.createElement("canvas");Ct.width=Math.round(ct*F)-10,Ct.height=Math.round(B)-10,Ct.getContext("2d").drawImage(at,5+rt*F,5+gt*B,Ct.width,Ct.height,0,0,Ct.width,Ct.height),X[W]=Ct}!$&&N&&st()},at.src="data:image/webp;base64,LUMA_ART_WEBP";function ht(){return h.shape===2&&!!h.lunaTop&&!v.tea}function ot(F){let B=kn(Wa(h),F).m+1,W=document.createElement("canvas");W.width=W.height=B;let rt=W.getContext("2d"),gt=Math.min(h.lunaPhoto,w.length-1),ct=w.length>1?h.photoEdits[gt]:h;rt.imageSmoothingQuality="high",rt.fillStyle="white",rt.fillRect(0,0,B,B),LumaPhoto.draw(rt,w[gt]?.img||q,B,B,{zoom:ct.zoom,x:ct.dx,y:ct.dy,rotation:ct.rotation,mirror:ct.mirror});let Ct=rt.getImageData(0,0,B,B).data,Ht=new Uint8Array(B*B);for(let se=0,ie=0;se<Ct.length;se+=4,ie++){let ae=(.2126*Ct[se]+.7152*Ct[se+1]+.0722*Ct[se+2])/255;Ht[ie]=Math.round(255*LumaPhoto.exposure(ae,ct))}return{w:B,h:B,p:Ht}}function*_t(F){let B=w.map((xe,ze)=>ze).filter(xe=>!ht()||w.length===1||xe!==h.lunaPhoto),W=B.map(xe=>h.photoEdits?.[xe]||h),{m:rt,n:gt}=h.colour?oi(h,F):kn(h,F),ct=rt+1,Ct=gt+1,Ht=h.colour?new Uint8Array(3*ct*Ct):null;if(!$){let xe=String(h.shape);X[xe]||(X[xe]=Zd(...[[109,153],[165,165],[545,156],[545,156],[320,152]][h.shape],null).image),q=X[xe]}let se=document.createElement("canvas"),ie=new Uint8Array(ct*Ct),ae=F&&_===1&&f("thumb"),fe,Ae=F?ct:Math.min(ct,4096),Un=F?Ct:Math.min(Ct,1024);for(let xe=0;xe<Ct;xe+=Un)for(let ze=0;ze<ct;ze+=Ae){let mn=se.width=Math.min(ct-ze,Ae),ue=se.height=Math.min(Ct-xe,Un),Be=se.getContext("2d",{willReadFrequently:!0});Be.imageSmoothingQuality=F?"medium":"high",Be.fillStyle="white",Be.fillRect(0,0,ct,Ct);let Nn=B.length>1;if(Nn)LumaPhoto.compose(Be,B.map(Ee=>w[Ee].img),W,ct,Ct,h.photoLayout,!1,ze,xe);else{let Ee=w.length>1?W[0]:h;Be.save(),Be.translate(-ze,-xe),LumaPhoto.draw(Be,w[B[0]]?.img||q,ct,Ct,{zoom:Ee.zoom,x:Ee.dx,y:Ee.dy,rotation:Ee.rotation,mirror:Ee.mirror}),Be.restore()}fe=Be.getImageData(0,0,mn,ue);let ee=fe.data;for(let Ee=0,Ne=0;Ne<ue;Ne++)for(let vr=0,Fn=(xe+Ne)*ct+ze;vr<mn;vr++,Ee+=4,Fn++){let En=Nn?W[LumaPhoto.slotAt(B.length,h.photoLayout,(ze+vr)/ct,(xe+Ne)/Ct)]:w.length>1?W[0]:h,ni=(.2126*ee[Ee]+.7152*ee[Ee+1]+.0722*ee[Ee+2])/255;if(ni=LumaPhoto.exposure(ni,En),ie[Fn]=Math.round(255*ni),Ht){let Kd=Fn/(ct*Ct)<.47,oh=Kd?[.53,.81,1]:[.24,.7,.69],Jd=y(1.7*ni-.45,0,1);for(let qn=0;qn<3;qn++){let ls=$?ee[Ee+qn]/255:ni*(oh[qn]+(1-oh[qn])*Jd);if(!$&&ni>.69){let ah=y((ni-.69)/.12,0,1);ls=ls*(1-ah)+ah*(ni*[1,.88,.67][qn]+(ni-.69)*[0,.25,.49][qn])}$&&(ls=LumaPhoto.exposure(ls,En)),Ht[3*Fn+qn]=Math.round(y(ls,0,1)*255),ee[Ee+qn]=Ht[3*Fn+qn]}}else ae&&(ee[Ee]=ee[Ee+1]=ee[Ee+2]=ie[Fn])}F||(yield(xe*ct+ue*(ze+mn))/(Ct*ct))}if(ae){let xe=ht()&&w.length>1&&P===h.lunaPhoto,ze=B.length||1,mn=LumaPhoto.slots(ze,h.photoLayout)[B.indexOf(P)]||LumaPhoto.slots(1)[0];ae.width=Math.round(ct*mn.w),ae.height=Math.round(Ct*mn.h);let ue=ae.getContext("2d");ue.putImageData(fe,-Math.round(mn.x*ct),-Math.round(mn.y*Ct));let Be=b.querySelector("[data-photo-overview]");if(Be){Be.width=ct,Be.height=Ct,Be.style.cssText="width:100%;max-height:260px;object-fit:contain";let ee=Be.getContext("2d");ee.putImageData(fe,0,0),v.circle&&(ee.globalCompositeOperation="destination-in",ee.beginPath(),ee.arc(ct/2,Ct/2,ct/2,0,2*Fe),ee.fill(),ee.globalCompositeOperation="source-over"),xe||LumaPhoto.outlineSelection(ee,ct,Ct,ze,h.photoLayout,B.indexOf(P))}if(xe){let ee=ot(!0);ae.width=ae.height=ee.w;let Ee=ue.createImageData(ee.w,ee.h);for(let Ne=0;Ne<ee.p.length;Ne++)Ee.data.set([ee.p[Ne],ee.p[Ne],ee.p[Ne],255],4*Ne);ue.putImageData(Ee,0,0),ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Fe),ue.fill(),ue.globalCompositeOperation="source-over"}v.circle&&ze===1&&(ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(ct/2,Ct/2,ct/2,0,2*Fe),ue.fill());let Nn=h.colour?1:h.band*ct/v.lightWidth;if(ue.globalCompositeOperation="source-over",ue.strokeStyle="#e6be78",ue.lineWidth=1.6,xe){let ee=ot(!0);ae.width=ae.height=ee.w;let Ee=ue.createImageData(ee.w,ee.h);for(let Ne=0;Ne<ee.p.length;Ne++)Ee.data.set([ee.p[Ne],ee.p[Ne],ee.p[Ne],255],4*Ne);ue.putImageData(Ee,0,0),ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Fe),ue.fill(),ue.globalCompositeOperation="source-over"}if(v.circle&&ze===1?(ue.beginPath(),ue.arc(ct/2,Ct/2,ct/2-Nn,0,2*Fe),ue.stroke()):ze===1&&!v.fan&&!xe&&ue.strokeRect(v.tube?-4:Nn,Nn,v.tube?ae.width+8:ct-2*Nn,Ct-2*Nn),v.fan){let ee=v.fan,Ee=ct/ee.W,Ne=ct/2,vr=Ct*(1+ee.yb/ee.H),Fn=Math.min(ee.A/2+.6/ee.r0,Fe/2);for(let En of[ue,Be?.getContext("2d")].filter(Boolean))En.save(),En.beginPath(),En.rect(0,0,ct,Ct),En.arc(Ne,vr,ee.R*Ee,-Fe/2-Fn,-Fe/2+Fn),En.arc(Ne,vr,ee.r0*Ee,-Fe/2+Fn,-Fe/2-Fn,!0),En.closePath(),En.fillStyle="rgba(20,28,38,.62)",En.fill("evenodd"),En.restore()}}return{w:ct,h:Ct,p:ie,rgb:Ht,top:ht()?ot(F):null}}let mt=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function st(F=!1){if(!N||tt||J){_===1&&K(!0);return}let B=K(!0);try{G?.show(h,N,I,A,B,F)}catch(W){console.error(W),Ut("Preview failed. "+W.message)}}function wt(){z(),f("save").disabled=!!pt,f("panel").inert=!!pt,f("tabs").inert=!!pt;for(let W of["reset","load","printFiles","guide","check"])f(W).disabled=!!pt;let F=J||N?.issues?.join(" \xB7 "),B=v.cutError;f("status").className="status "+(tt?"wait":F||B?"error":""),f("sceneWait").hidden=!tt,f("status").querySelector("span").textContent=tt?"Checking part fit\u2026":F?"Check the layout before printing":B?"Review the light fit":v.fan?"Fan parts ready \xB7 print the fit test first":N.checks+" fit checks \xB7 No overlaps found";for(let W of n.querySelectorAll("[data-dl]"))W.disabled=!!pt||D&&["stl","3mf","picture","photo3mf","proof"].includes(W.dataset.dl)||!!B&&["3mf","frame","stl"].includes(W.dataset.dl)||(tt||!!F)&&!["test","picture"].includes(W.dataset.dl);f("checks")&&(f("checks").textContent=tt?"Rebuilding geometry\u2026":F||B||(v.fan?v.fan.n+" blades, one pin, one cap and one clip"+(v.fan.stand?", plus the stand. ":". ")+"Print the fit test first: the blades must turn freely and the cap must snap on.":"")||N.parts.length+1+" printable parts. "+N.checks+" pair checks passed. "+(v.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function lt(){if(clearTimeout(Yt),vt?.terminate(),v.fan){vt=null,tt=!1,J=dh(h).join(" "),N={fan:!0,parts:[],refs:[],ribs:[],issues:[],checks:0},J?Ut(J):st(!0),wt(),z();return}tt=!0,J="",wt(),Yt=setTimeout(()=>{let F=vt=new Worker(mt);function B(W){vt===F&&(F.terminate(),vt=null,tt=!1,J=W.error||"",N=W.data||null,J?Ut(J):st(!0),wt(),z())}F.onmessage=W=>B(W.data),F.onerror=W=>B({error:W.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),F.postMessage({kind:"show",p:h})},95)}function dt(){pt?.terminate(),pt=null,f("task").hidden=!0,wt()}function At(F,B){return new Promise(async(W,rt)=>{let gt=pt=new Worker(mt);wt(),gt.onmessage=({data:ct})=>{if(pt===gt){if(ct.status){u(ct.status,ct.progress);return}gt.terminate(),ct.error?rt(Error(ct.error)):W(ct)}},gt.onerror=ct=>{pt===gt&&(gt.terminate(),rt(Error(ct.message||"Export failed. Try a coarser image spacing.")))};try{if(await d(),pt!==gt)return;if(F==="save"){O(),gt.postMessage({kind:F,p:h,photo:$,photos:w.map(Ct=>Ct.src),checks:e,waitingForPhoto:D});return}if(F==="bundle"){gt.postMessage({kind:F,p:B,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},B.files.map(Ct=>Ct.data));return}let ct=null;if(!["test","frame","standmf","stand","fantest"].includes(F)&&!(F==="3mf"&&h.colour)){let Ct=_t(!1);for(;;){let Ht=Ct.next();if(Ht.done){ct=Ht.value;break}if(u("Sampling image",Math.round(3+9*Ht.value)),await d(),pt!==gt)return}}!ct&&ht()&&["frame","3mf"].includes(F)&&(ct={top:ot(!1),p:new Uint8Array}),gt.postMessage({p:h,img:ct,kind:F,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},ct?[ct.p.buffer,...ct.rgb?[ct.rgb.buffer]:[]]:[])}catch(ct){pt===gt&&rt(ct)}})}async function Pt(F){if(!pt){u(F==="save"?"Collecting settings":"Preparing export",2);try{let B=await At(F);dt(),p(B.name,B.file)}catch(B){dt(),Ut(B.message)}}}async function Rt(){if(!pt){if(D){Ut("Choose the original photo first.");return}if(tt||J||N?.issues?.length||v.cutError){Ut("Check the layout before downloading everything.");return}u("Preparing export",2);try{let F=globalThis.LumaSettings.slicer==="stl",B=v.fan?["fan"]:[F?"stl":"3mf",...h.colour?["photo3mf"]:[]],W=[];for(let Ct of B){let Ht=await At(Ct);W.push({name:"Print files/"+Ht.name,data:await Ht.file.arrayBuffer()})}let rt=await At("save");W.push({name:"Design/Luma_"+rt.name,data:await rt.file.arrayBuffer()});let gt=ln[h.shape],ct=await At("bundle",{files:W,photos:w.map(Ct=>Ct.src),title:gt,readme:globalThis.LumaSettings.everythingNotes(gt+" \xB7 Simple DIY",!0,w.length)});dt(),p(ct.name,ct.file)}catch(F){dt(),Ut(F.message)}}}function ne(){if(!w.length)return"";let F=(h.photoEdits||[]).map((B,W)=>W===P?{zoom:h.zoom,rotation:h.rotation}:B);return LumaPhoto.softNote(w.map(B=>B.img),F,v.lightWidth,v.lightHeight,h.photoLayout,"box warn")}let Gt=()=>'<div id="lowRes">'+ne()+"</div>",re=()=>globalThis.LumaSettings.everything();function Z(){let F=globalThis.LumaSettings.slicer==="stl",B=[["Picture",h.colour?"Separate colour file":"Included"],[v.tea?h.frame?"Frame":"No frame":v.globe?"Base and diffuser":"Housing, diffuser and rim",v.tea?"":(N?.parts?.length||"")+" parts"],["Stand",v.tea?"LED tea-light":(v.tube?Cn:An)[h.stand]]];return ht()&&B.push(["Top photo","White disc \xB7 included"]),globalThis.LumaSettings.fileList(B,F?"ZIP with one STL per part and the build guide":Si(h).large?"ZIP with one 3MF per part":"One ready 3MF project, one plate per part")}function Mt(){f("return").hidden=I===0,f("light").hidden=![0,1,4,6,7].includes(I),f("views").innerHTML=Na(!!v.tea,v.tube,!!v.fan).map(([W,rt])=>'<button data-mode="'+W+'"'+R(I===W)+">"+rt+"</button>").join(""),f("tabs").innerHTML=io.map(([W,rt])=>'<button data-tab="'+W+'" aria-pressed="'+(_===W)+'"'+R(_===W)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[io.findIndex(([gt])=>gt===W)][0])+"<span>"+rt+"</span></button>").join(""),f("eyebrow").textContent="0"+(h.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE","FOLDING FAN"][h.shape],f("family").textContent=ln[h.shape]+"  \xB7  "+(v.fan?js[v.fan.tip]:bn[h.style]),f("light").setAttribute("aria-pressed",String(A)),f("light").lastElementChild.textContent=A?"Lamp on":"Lamp off";let F=et(),B=[["Assembled lamp",v.globe?"One continuous shell rests in the bottom seat. Lift the globe straight up to access the light.":ht()?"The photo disc rests in the top ring. Lift it out before moving the lamp.":v.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",v.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],h.fastener?["Five recessed M3 screws",v.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",v.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(v.route)+" \xB7 "+globalThis.Wind.details(v.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(v.route)+(h.kit?" \xB7 Check the plug and cable bend before fixing the disc.":v.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(v.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",v.globe?"Seat the diffuser over the light, then lower the globe onto its base.":ht()?"Seat the diffuser and cylinder. Fit the top ring and place the disc relief up.":v.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",A?"Simulated backlight through the relief and "+(h.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",v.globe?"Print opening down. Check supports inside the crown and under the lower curve before slicing.":v.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":h.colour&&!h.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":h.vertical?h.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(v.tube?Cn:An)[h.stand]+(v.tube?" base":" stand"),Dn()+" Drag to rotate. Select Lamp to return."]][I];v.tea&&I!==7&&I!==8&&(B=[I===9?"LED tea-light "+(v.tube?"base":"stand"):h.frame?"Open-frame picture":"Frameless picture",(h.frame?"The open frame sits in its matching tea-light stand.":v.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+v.route.name+". "+Zn]),v.fan&&(B={0:["Folding fan",v.fan.n+" separate blades turn on one pin. No frame. Drag to rotate."],1:["The picture side","Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line."],6:["Fan parts","Blades, pin, snap-on cap, open-angle clip"+(v.fan.stand?" and stand":"")+", laid out beside each other."],7:["Picture relief",A?"Simulated light from behind the blades. Switch off to inspect the surface.":"Dark areas print thicker. Switch on the light to see the picture."]}[I]||["Folding fan",""]),f("viewTitle").textContent=B[0],f("caption").textContent=B[1],f("metric").textContent=v.fan?"R "+v.fan.R+" mm \xB7 "+v.fan.n+" blades":v.tea?ut()+" mm":I===9?"Fits "+F+" mm":(I>=7?ut():F)+" mm"}function et(){return v.globe?"\xD8 "+ve(Math.max(v.w,2*v.A))+" \xD7 "+ve(v.zt):v.fan?[v.fan.width,v.fan.height,v.fan.thick].map(ve).join(" \xD7 "):(v.round?"\xD8 ":"")+[2*v.A,...v.round?[]:[2*v.B],v.tube?v.zt+3.75:v.F].map(ve).join(" \xD7 ")}function ut(){return(v.round?"\xD8 ":"")+v.w+(v.circle?"":" \xD7 "+v.h)}let ft=(F,B,W)=>'<button data-key="'+F+'" data-val="'+B+'"'+R(h[F]===B)+">"+W+"</button>",yt=(F,B,W=rt=>rt)=>'<div class="segment">'+B.map(rt=>ft(F,rt,W(rt))).join("")+"</div>";function St(F,B,W="mm"){let[rt,gt,ct]=Ft[F];return F==="band"&&v.tube&&(rt=5),"<label>"+B+'<div class="num"><input type="number" id="'+F+'" min="'+rt+'" max="'+gt+'" step="'+ct+'" value="'+h[F]+'"><span>'+W+"</span></div></label>"}let Zt=(...F)=>'<div class="two">'+F.join("")+"</div>",jt=(F,B)=>'<label class="field"><span>'+B+'</span><input type="range" id="'+F+'" min="'+Ft[F][0]+'" max="'+Ft[F][1]+'" step="'+Ft[F][2]+'" value="'+h[F]+'"><output id="o'+F+'">'+h[F]+"</output></label>",$t=(F,B,W,rt=gt=>gt)=>'<label class="field">'+W+'<select id="'+F+'">'+B.map(gt=>'<option value="'+gt+'"'+g(h[F]===gt)+">"+rt(gt)+"</option>").join("")+"</select></label>",Jt=(F,B)=>'<div class="result"><span>'+F+"</span><b>"+B+"</b></div>",It=(F,B,W)=>'<div class="between"><h3>'+F+"</h3>"+(B?'<button class="link" id="'+W+'">'+B+"</button>":"")+"</div>",Lt=F=>'<p class="note">'+F+"</p>",on=(F,B,W=!1)=>'<button class="full '+(W?"primary":"secondary")+'" data-dl="'+F+'">'+B+" \u2193</button>",ke=(F,B)=>'<label class="checkline"><input type="checkbox" id="'+F+'" '+(h[F]?"checked":"")+">"+B+"</label>";function fn(){let F=Si(h);return F.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':F.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function Dn(){return h.stand===11?v.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+ve(v.circle?1.3*v.A:1.97*v.A)+" mm wide \xD7 "+ve(Math.max(v.F+10,(v.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":h.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][h.stand-8]+" Check balance at the chosen dimensions.":(v.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[h.stand]}function gr(){let F=v.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return F.push(...v.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(B,W)=>"M"+(7+W*6)+" 9q"+(W<4?5:-5)+" 9 0 17h3q"+(W<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((B,W)=>"M"+(5+5*W)+" 27v-"+B+"h3v"+B+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),F.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),F.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+F.map((B,W)=>ft("stand",W,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+B+'"/></svg>'+(v.tube?Cn:An)[W])).join("")+"</div>"}function vn(){return globalThis.LumaSettings.colourControls(h,{heading:F=>It(F,"Reset","resetColour"),segments:(F,B)=>yt(F,B.map(([,W])=>W),W=>B.find(([,rt])=>rt===W)[0]),range:(F,B)=>F==="pitch"?$t(F,V.pitch,B,W=>W.toFixed(2)+" mm"):jt(F,B),checkbox:ke,note:Lt,proof:'<div class="box"><b>Try all three on one strip</b>'+on("proof","Colour test strip \xB7 3MF")+"</div>"})}function Vi(){return It("Choose picture type","Reference settings","preset")+'<div class="segment">'+ft("colour",0,"Monochrome")+ft("colour",1,"Full colour")+"</div>"+(h.colour&&(v.tube||h.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(h.colour?vn():Lt(v.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function yr(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+jt("exposure","Intensity")+jt("scatter","Scattering")+Lt("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function ss(){return It("Picture setup","Print view \u2197","bed")+(v.tube?Lt("Upright on the bottom ring. Check brim and seam placement.")+(h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):h.colour&&!h.vertical?Lt("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):yt("vertical",[!0,!1],F=>F?"Vertical":"Flat")+(h.vertical?ke("brace","Include four removable braces")+Lt("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Ys(){return It("File size")+yt("compact",[!0,!1],F=>F?"Compact":"Original")+Lt(h.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(h.colour&&h.compact?ke("cluster","Group colour dots for smaller files")+Lt(h.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function xa(){return globalThis.LumaSettings.slicer==="stl"&&!h.colour?"":on("photo3mf",h.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function xr(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!r+'">Print files</button><button id="printAssembly" aria-pressed="'+r+'">Assembly</button></div>'}function va(F){let B=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',F];return It("Lamp shape")+'<div class="cards">'+ln.map((W,rt)=>ft("shape",rt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+B[rt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+W+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][rt]+"</small>")).join("")+"</div><hr>"}function k(){let F=v.fan,B=globalThis.LumaSettings.slicer==="stl";return globalThis.LumaSettings.fileList([["Blades",F.n+" \xB7 numbered"],["Pin, cap and clip","One plate"],["Stand",F.stand?"Fan stand":"No stand"]],B?"ZIP with one STL per plate and the build notes":"One ready 3MF project, one plate per group")}function j(){return It("Light preview")+'<div class="segment" role="group" aria-label="Light preview">'+[["Daylight",0],["Warm white",1],["Off",2]].map(([F,B])=>'<button data-glow="'+B+'"'+R(B===2?!A:A&&h.glow===B)+">"+F+"</button>").join("")+"</div>"+Lt("The preview colour is an estimate. Your lamp or bulb decides the real colour.")}function nt(){let F=v.fan,B=globalThis.LumaSettings.slicer;return _===0?It("Fan size")+Zt(St("fanR","Fan radius"),St("fanBlades","Blades",""))+Zt(St("fanAngle","Opening","\xB0"),"<div>"+Lt("10\u201315 blades \xB7 120\u2013160\xB0.")+"</div>")+It("Blade tip")+yt("fanTip",[0,1,2,3],W=>js[W])+'<div class="box">'+Jt("Open fan",ve(F.W)+" \xD7 "+ve(F.H)+" mm")+Jt("One blade",ve(F.bladeW)+" \xD7 "+ve(F.bladeL)+" mm")+Jt("Stack on the pin",ve(F.S)+" mm")+Jt("Frame","None \xB7 frameless")+"</div>"+Lt("The blades are the picture. They fold together on one pin and open again in the same order.")+fn()+It("Stand","Edit stand \u2197","standSettings")+Lt(F.stand?"Two-arm fan stand":"No stand")+"<hr>"+It("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+($?"Add photos":"Add your own photo")+"</button>":_===2?It("Frame")+Lt("The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.")+"<hr>"+It("Colours")+'<div class="colors"><label><input id="col3" type="color" value="'+h.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+h.cols[0]+'">Pin, clip and stand</label></div>'+Lt("Use translucent white for the blades."):_===6?It("Stand")+yt("fanStand",[!0,!1],W=>W?"Fan stand":"No stand")+Lt(F.stand?"A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base "+ve(2*(F.ra+30))+" \xD7 "+ve(F.depth)+" mm. Check that it stands firmly.":"No stand: lean the open fan safely or hold it against the light."):_===4?j()+It("Lighting")+Lt("The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+jt("dimmer","Preview brightness"):r?xr()+It("Fan assembly")+["Print the fit test first: two plain blades, the pin and the cap.","Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.","Press the cap onto the split end of the pin until it snaps.","Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.",...F.stand?["Lower the open fan into the stand: the two outer blades sit in the two arms."]:[]].map((W,rt)=>"<p><b>"+(rt+1)+".</b> "+W+"</p>").join("")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes \u2193</button>':xr()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+It("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+k()+fn()+on("fan",B==="stl"?"Fan STL kit + notes (ZIP)":"Fan kit 3MF",!0)+on("fantest",B==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF")+re()+Lt("Monochrome \xB7 blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.")+Lt("These parts have not been test printed for your printer. Print the fit test first.")+'<button id="fanNotes" class="link">Save the build notes \u2193</button>'}function it(F){return It("Picture",$||D?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(D?"Choose original photo":$?"Add photos":"Upload a photo")+"</button>"+H()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Lt("The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.")+Gt()+"<hr>"+It("Crop","Reset crop","resetCrop")+jt("zoom","Zoom")+jt("dx","Horizontal")+jt("dy","Vertical")+yt("rotation",V.rotation,B=>B+"\xB0")+'<div class="two">'+["mirror","invert"].map((B,W)=>'<button data-key="'+B+'" data-val="'+!h[B]+'"'+R(h[B])+">"+["Mirror","Invert tones"][W]+"</button>").join("")+"</div>"+It("Image tones","Reset this photo","resetPhoto")+jt("brightness","Brightness")+jt("contrast","Contrast")+jt("gamma","Gamma")+"<hr>"+It("Thickness")+Zt(St("lo","Lightest"),St("hi","Darkest"))+Lt("Thinner blades keep the stack on the pin short. Dark pixels print thicker.")+'<button id="review" class="primary full">Review print files \u2192</button>'}function Y(F=!1){U();let B=F?0:b.scrollTop,W=F?[]:[...b.querySelectorAll("details[open] summary")].map(Ht=>Ht.textContent);Mt();let rt=kn(h,!1),gt=cn(h),ct="",Ct='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';if(v.fan&&_!==1)ct=(_===0&&!t?va(Ct):"")+nt();else if(v.fan)ct=it(rt);else if(_===0){let Ht=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',Ct];ct=(t?"":It("Lamp shape")+'<div class="cards">'+ln.map((se,ie)=>ft("shape",ie,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Ht[ie]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+se+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][ie]+"</small>")).join("")+"</div><hr>")+It("Lithophane size",v.round?"":h.lock?"Unlock ratio":"Lock ratio","lock")+(v.globe?St("diam","Globe diameter")+Vt():v.tube?Zt(St("diam","Edge diameter"),St("tall","Height")):v.circle?'<div class="two">'+St("d","Diameter")+"<div>"+Lt("The image crops to a circle.")+"</div></div>":Zt(St("w","Width"),St("h","Height")))+(h.shape===2&&!v.tea?Qt():"")+(v.cutError?'<div class="box warn">'+v.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+Lt("80\u2013350 mm per picture dimension."+(v.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(v.tea?Jt("Frame",h.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):Jt("Housing, no stand",et()+" mm"))+Jt("Picture edge",h.edge+" mm")+(v.tube?Jt("Wrap length",ve(v.lightWidth)+" mm"):"")+"</div>"+fn()+(v.tea?"":an())+It("Lighting","Change lighting \u2197","cutEdit")+Lt(globalThis.Wind.label(v.route))+It("Stand","Edit stand \u2197","standSettings")+Lt(v.tea?v.tube?"LED tea-light ring base":"LED tea-light stand":(v.tube?Cn:An)[h.stand])+"<hr>"+It("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+($?"Add photos":"Add your own photo")+"</button>"+(v.tea?"":"<details><summary>Light and cable fit</summary>"+de()+"</details>")}else if(_===1)ct=It("Picture",$||D?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(D?"Choose original photo":$?"Add photos":"Upload a photo")+"</button>"+H()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Gt()+Vi()+yr()+Lt((v.globe?"Keep faces near the equator. The photo narrows towards the crown. ":v.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(h.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+Bt(rt)+"<hr>"+It("Crop","Reset crop","resetCrop")+jt("zoom","Zoom")+jt("dx","Horizontal")+jt("dy","Vertical")+yt("rotation",V.rotation,Ht=>Ht+"\xB0")+'<div class="two">'+["mirror","invert"].map((Ht,se)=>'<button data-key="'+Ht+'" data-val="'+!h[Ht]+'"'+R(h[Ht])+">"+["Mirror","Invert tones"][se]+"</button>").join("")+"</div>"+It("Image tones","Reset this photo","resetPhoto")+(h.colour?jt("blend","Colour dither")+Lt("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+jt("brightness","Brightness")+jt("contrast","Contrast")+jt("gamma","Gamma")+"<hr>"+It("Thickness and border")+Zt(St("lo","Lightest"),St("hi","Darkest"))+Zt(St("edge","Edge thickness"),St("band","Flat border"))+Lt(v.tea&&h.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":v.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+ss(),ct+='<button id="review" class="primary full">Review print files \u2192</button>';else if(_===6)ct=It("Stand",I===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(v.tea?'<div class="box"><b>'+(v.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(h.frame?"The stand seat follows the selected open frame.":v.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+Lt("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':gr()+Re()+Lt(Dn()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(_===2&&v.tea){let Ht=h.matchBase?0:h.standInk;ct=It(h.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...h.frame?[0]:[],Ht,3])].map(se=>'<label><input id="col'+se+'" type="color" value="'+h.cols[se]+'">'+(se===3?"Picture":se===0&&h.frame?Ht===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+Lt("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+Lt("Use translucent white for the picture.")}else if(_===2){let Ht=h.style===1?h.pin:h.style===2?h.tide:1,se=["","","","wood","metal","marble"][h.style],ie=[h.cols[0],"linear-gradient(0deg,"+h.cols[0]+" 40%,"+h.cols[1]+" 40% 53%,"+h.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+h.cols[0]+" 42%,"+h.cols[1]+" 44% 64%,"+(h.tide>2?h.cols[2]:h.cols[0])+" 66% 80%,"+h.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],ae=fe=>'<div class="grid">'+fe.map(Ae=>ft("style",Ae,'<i style="background:'+ie[Ae]+'"></i>'+bn[Ae])).join("")+"</div>";ct=It("Colour patterns")+ae([0,1,2])+It("Material finishes")+ae([3,4,5])+"<hr>",Ht>1&&(ct+=It("Frame colours")+yt(h.style===1?"pin":"tide",[2,3,4],fe=>fe+" colours")+Lt(Ht===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),se&&(ct+=It(bn[h.style]+" texture")+yt("grain",[0,1,2],fe=>Ks[h.style-3][fe])+$t("texture",[.65,1,1.35],"Cut depth",fe=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(fe)])+ke("smoothBack","Smooth rear face \xB7 faster slicing")+(h.shape===2?ke("smoothCap","Smooth cap face \xB7 faster slicing"):"")+Lt(h.shape===2?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":h.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+It(bn[h.style]+" finish")+yt(se,[0,1,2],fe=>hs[h.style-3][fe][0])+ke("monoView","Use a single custom filament colour")+Lt("Custom colour turns off the simulated material and keeps the printed relief.")),se||(ct+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+zt.map(([fe],Ae)=>'<option value="'+Ae+'">'+fe+"</option>").join("")+"</select></label>"),ct+='<div class="colors">'+[0,1,2,3].filter(fe=>fe===3||(!se||h.monoView)&&fe<Ht).map(fe=>'<label><input id="col'+fe+'" type="color" value="'+h.cols[fe]+'">'+["Body","Accent","Outer band",Ht===4?"Light + stripe":"Light parts"][fe]+"</label>").join("")+"</div>"+Lt("Use translucent white for the picture and diffuser.")+ke("matchBase","Match stand to frame")+(h.matchBase?"":$t("standInk",[1,2,3],"Stand filament",fe=>"Slot "+(fe+1)+" \xB7 "+h.cols[fe])+(h.standInk>=Ht&&h.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+h.standInk+'" value="'+h.cols[h.standInk]+'"></label>':"")+Lt("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+Jt("Distinct filaments",new Set(gt).size+" of 4")+Jt("Frame finish",bn[h.style])+"</div>"}else _===4?ct=j()+de():_===3&&r?ct=xr()+c():ct=xr()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+It("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+ne()+a()+((v.tube||h.vertical)&&h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+It(h.colour?v.tube||h.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+ss()+Ys()+fn()+Z()+(globalThis.LumaSettings.slicer==="stl"?on("stl","Complete STL kit + guide",!0):on("3mf",Si(h).large?"Individual 3MFs \xB7 ZIP":v.tea?h.frame?"Frame + stand"+(h.colour?"":" + picture")+" 3MF":h.colour?"Stand 3MF":"Stand + picture 3MF":h.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0))+re()+It("Single parts and tests")+xa()+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':h.colour||v.tea?"":on("frame",Si(h).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+(v.tea?"":on("test",globalThis.LumaSettings.slicer==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF"))+(!v.tea&&h.style>=3?Lt(h.shape===2?"If slicing is slow, use Finish to smooth the cap or rear face.":h.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(qa(h)?Lt("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Ya(h)?Lt("The Simple stand uses automatic "+(v.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+It("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF \u2193</button>')+Lt("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(Si(h).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(h.colour?Lt("Selected colour profile \xB7 "+us[h.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(v.tube||h.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+Lt(v.tea&&h.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":v.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+Bt(rt)+"<hr>"+de()+"<hr>"+It("Assembly notes")+(v.tea?"":Lt("Print the 3.6 mm back in opaque filament with solid infill. Align the overlapping edge and keep the cable in the exit."))+Lt(v.tea?(h.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Zn:h.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';D&&[0,1,3].includes(_)&&(ct='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(_===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+ct),_===6&&v.globe&&(ct=It("Globe seat")+Vt()+ct),_===2&&v.globe&&(ct=It("Frameless globe")+Lt("The shell closes at the crown and lifts out of its base.")+ct),_===2&&!v.fan&&!v.globe&&(ct=It("Frame")+yt("frame",[!0,!1],Ht=>Ht?"Frame":"Frameless")+Lt(h.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+ct),b.innerHTML=ct+globalThis.LumaSettings.stepNav(io,_);for(let Ht of b.querySelectorAll("details"))W.includes(Ht.querySelector("summary")?.textContent)&&(Ht.open=!0);b.scrollTop=B,kt(),_===1&&(K(!0),Et()),(N||tt||J)&&wt()}function Et(){let F=f("thumb");F&&LumaPhoto.bind(F,()=>({zoom:h.zoom,xOffset:h.dx,yOffset:h.dy}),B=>{h.photoEdits?.[P]&&(h.photoEdits[P].auto=!1),B.x!==void 0&&(h.dx=y(B.x,-1,1)),B.y!==void 0&&(h.dy=y(B.y,-1,1)),B.zoom!==void 0&&(h.zoom=y(B.zoom,.05,5)),O();for(let W of["zoom","dx","dy"])f(W)&&(f(W).value=h[W]),f("o"+W)&&(f("o"+W).textContent=h[W].toFixed(2));st()})}function kt(){let F=f("sourceNote");if(!F)return;let B=kn(h);if(!$){F.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let W=h.rotation%180!==0?q.height:q.width,rt=h.rotation%180!==0?q.width:q.height,gt=Math.max(B.m/W,B.n/rt)*h.zoom;F.classList.toggle("short",gt>1.003),F.textContent="Photo after crop \xB7 "+Math.round(B.m/gt)+" \xD7 "+Math.round(B.n/gt)+" px. "+(gt>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function Bt(F){let B=V.pitch,W=Ct=>Ct.toFixed(2)+" mm"+(Ct===.06?" \xB7 Finest":Ct===.08?" \xB7 Very fine":Ct===.1?" \xB7 Fine":h.colour&&Ct===.22?" \xB7 Reference":""),rt=F.m*F.n,gt=h.colour?oi(h):null,ct=gt?ho(h,gt)[0]*gt.u/gt.m:0;return It("Image resolution")+yt("nozzle",[.4,.2],Ct=>Ct.toFixed(1)+" mm nozzle")+$t("pitch",B,"Sample spacing",W)+'<div class="box hdBox"><div class="result"><span>'+(h.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+F.m+" \xD7 "+F.n+"</span></div>"+Jt("Image samples",(rt/1e6).toFixed(2)+" million")+(gt?Jt("Colour patch","\u2248 "+ct.toFixed(2)+" mm"):"")+Jt("Effective spacing","\u2248 "+F.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(h.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(_===1?a():"")+Lt("0.06 mm is the finest image spacing. Layer height is separate."+(h.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(rt>35e5?" Large files can take several minutes to build and slice.":""))+(h.nozzle===.2?ke("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(h.nozzle!==.2||!h.x1?Lt("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Vt(){return jt("globeBase","Base opening \xB7 % of globe")+Lt("Seat \xD8 "+ve(2*v.R)+" mm \xB7 base \xD8 "+ve(2*(v.tea?v.R+5:v.A))+" mm. The light sets the minimum opening. A wider base improves stability. Use removable supports under the sphere and inside the crown. Check access through the opening.")}function Qt(){return It("Cylinder top")+yt("lunaTop",[0,1],F=>F?"Photo disc":"Solid cap")+(h.lunaTop?(w.length>1?yt("lunaPhoto",w.map((F,B)=>B),F=>"Photo "+(F+1)):"")+Lt("The round top prints separately in white. "+(w.length>1?"The selected photo goes on top. The others wrap the side.":"Add a second photo for a different top.")):"")}function te(){return'<div class="segment">'+[0,1,2].map(F=>!v.globe&&h.frame===!1&&F<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][F]+"</button>":ft("kit",F,["USB strip","USB puck","LED tea light"][F])).join("")+"</div>"}function Wt(){return It("Lighting")+te()+'<div class="box warn"><b>'+(h.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Zn+"</p></div>"+Lt(h.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(v.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+It("LED tea lights")+yt("teaCount",[0,1,2,3,4],F=>F||"Auto")+Lt(v.cutError||v.tea.count+" LED tea light"+(v.tea.count===1?"":"s")+" \xB7 "+v.tea.max+(v.tea.max===1?" fits":" fit")+" by width."+(v.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(v.tube?St("teaD","LED diameter"):Zt(St("teaD","LED diameter"),St("teaGap","Rear spacing")))+Lt("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(v.w,v.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+jt("dimmer","Preview brightness")}function me(){let F=new Map;return'<label class="field">Cut interval<select id="cut">'+V.cut.map(B=>'<option value="'+B+'"'+g(!h.manualCut&&h.cut===B)+">"+B+" mm</option>").join("")+'<option value="custom"'+g(h.manualCut)+">Custom</option></select></label>"+(h.manualCut?St("customCut","Distance between cut marks")+Lt("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+v.route.capacity+" mm."):"")+(v.cutError?'<div class="box warn">'+v.cutError+"</div>":"")}function we(){return v.route.sparse||!h.kit&&!v.tube&&Math.max(v.w,v.h)>2.8*v.route.outer?Lt("The edges may look dim. Check illumination before printing the final picture."):""}function Re(){return h.stand<8||h.stand===11?"":'<div class="box">'+(v.tube?jt("baseWidth","Foot spread \xB7 %"):jt("baseWidth","Width \xB7 %")+jt("baseDepth","Foot depth \xB7 mm"))+(h.stand===8?"":jt("baseRise","Stand height \xB7 mm")+jt("stem","Stem thickness \xB7 mm")+jt("lean","Lean \xB7 %")+(h.stand===9?jt("branch","Branch spread \xB7 %"):""))+"</div>"}function an(){return It("Back attachment")+Lt("M3 screws \xB7 required for LED-lit frames")+Lt("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function pe(){if(v.tube)return"";let F=globalThis.Wind,B=v.route;return It("LED layout")+$t("routing",V.routing,"Route",W=>F.layouts[W])+Lt("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(h.routing===0||h.routing>=3?$t("axis",V.axis,"Direction",W=>["Auto","Vertical","Horizontal"][W])+St("spacing","Target row spacing"):"")+St("margin","Top / bottom clearance")+St("sideMargin","Left / right clearance")+(h.routing===4?It("Electrical connection")+yt("join",[0,1],W=>W?"Solderless":"Solder wires")+Lt("Unplug and check polarity. "+F.alt)+(h.join?Zt(St("plugW","Connector width"),St("plugL","Connector length"))+St("plugH","Connector height"):"")+$t("wireHold",V.wireHold,"Wire retention",W=>F.wireNames[W])+St("wireD","One insulated wire \xD8"):"")+(h.routing===4||h.mounts?St("slack","Print clearance"):"")+(B.error?Lt(B.error):'<div class="box"><b>'+F.label(B)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-v.A,-v.B,2*v.A,2*v.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+F.diagram(B,v.tape)+'<path d="M0 '+-B.lead.at(-1)[1]+"V"+v.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+F.details(B)+"</div>")}function Xt(){return It("Strip mounting")+$t("mounts",v.tube?[1,0]:[1,2,3,0],"Retention",F=>globalThis.Wind.mountNames[F])+(h.mounts?jt("clipStep","Clip spacing \xB7 mm")+jt("clipLift","Height above strip \xB7 mm")+jt("grip","Edge grip \xB7 mm")+Lt("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):Lt("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function Ve(){return!v.tube&&h.routing===4?"":It("Turn count")+yt("turnCount",[0,h.turnCount||3],F=>F?"Choose count":"Auto count")+(h.turnCount?St("turnCount","Selected turns",""):"")+Lt("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function de(){return v.tea?Wt():It("USB lighting","See inside \u2197","inside")+te()+Lt("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(h.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+jt("dimmer","Preview brightness")+St("fit","Fit per side")+$t("gap",V.gap,"Light gap",F=>F+" mm"):'<div class="box"><b>'+Zi(v.tube)+"</b>"+globalThis.Wind.supplies(v.tube).map(([F,B,W])=>'<p><a class="link" href="'+F+'" target="_blank" rel="noopener noreferrer">'+B+" \u2197</a><br>"+W+"</p>").join("")+"</div>"+jt("dimmer","Preview level \xB7 1\u201310")+Lt("The slider simulates the light. Use the inline dimmer on the actual strip.")+we()+Zt(St(v.tube?"tape":"flatW","Strip width"),St(v.tube?"ledH":"flatH","Mounted height"))+St("fit","Fit per side")+me()+$t("gap",V.gap,"Minimum light gap",F=>F+" mm")+Zt(St("length","Available strip"),St("bend","Min. bend radius"))+pe()+Ve()+Xt()+on("test","Print a small fit test")+'<div class="box">'+Jt(v.route.joins?.length?"Total cut length":"One continuous piece",v.cutError?"Check fit":v.total+" mm")+Jt("Full intervals",Math.round(v.total/h.cut))+Jt("Mounts",v.route.clips.length)+Jt("Turns",v.route.turns)+Jt("Pitch",v.route.pitch+" mm")+Jt("Unused",ve(h.length-v.total)+" mm")+(v.tube?"":Jt("Actual clearance to diffuser",ve(v.dz-2.1-v.thick)+" mm"))+"</div>"+Lt(globalThis.Wind.caution+" "+globalThis.Wind.note)+Lt(v.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(h,v.route)))}function Ue(F,B){if(F==="turnCount"&&(B=Math.round(B)),(F==="w"||F==="h")&&h.lock){let rt=F==="w"?"h":"w",gt=h[rt]/h[F],ct=y(B*gt,Ft[rt][0],Ft[rt][1]);h[rt]=Math.round(10*ct)/10,B=Math.round(ct/gt*10)/10}if(F==="kit"&&B<2&&!v.globe&&h.frame===!1)return;let W=h[F];if(h[F]=B,Kt.includes(F)&&(h.photoEdits?.[P]&&(h.photoEdits[P].auto=!1),O()),F==="frame"&&B===!1&&(h.kit=2),F==="nozzle"&&h.pitch!==.06&&(h.pitch=h.colour?B===.2?.1:.2:B===.2?.12:.2),F==="colour"&&(h.nozzle=.2,h.x1=!0,h.hi=B?2.5:3.2,h.lo=1,h.edge=h.hi,h.pitch=Math.min(h.pitch,B?.1:.12),h.vertical=Wi(h)||!B,h.brace=!B,I!==7&&(I=0),A=!0),F==="style"&&(h.grain=0),F==="shape"&&(W===3&&(h.frame=!0),O(),S.active=P,B===4?Object.assign(h,{colour:0,lo:.6,hi:2.2}):W===4&&Object.assign(h,{lo:1,hi:3.2,edge:3.2,vertical:!0,brace:!0})),F==="shape"&&(B===2||B===3)&&h.mounts>1&&(h.mounts=1),F==="routing"&&(I=3),F==="shape"&&B<2&&h.band===5&&(h.band=2),F==="shape"&&h.colour&&(h.lo=1),(F==="wood"||F==="metal"||F==="marble")&&(h.monoView=!1),(F==="shape"||F==="stand"||F==="style")&&(I=I===9?9:0),(F==="shape"||F==="style")&&(A=!0),F==="dimmer"){h.dimmer=Math.round(B),A=!0,Mt(),st();return}[...Kt,"pitch","nozzle","lock","x1","glow"].includes(F)||(e.fill(!1),i=-1),L(),Y(),[...Kt,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock","glow"].includes(F)?st():lt()}let pn=null,je=1,bi=null,Se=null,Yn=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function Mi(F){if(!bi)return;let{m:B,n:W,rgba:rt,doses:gt,round:ct}=bi,Ct=+f("layer").value,Ht=Ct-3;for(let Ae of["layer","layerNumber","layerLegend"])f(Ae).hidden=!F;for(let[Ae,Un]of[["whole",!F],["layerMode",F]])f(Ae).setAttribute("aria-pressed",String(Un)),f(Ae).classList.toggle("active",Un);f("inspectTitle").textContent=(F?"Material map":"Backlit detail")+" \xB7 "+B+" \xD7 "+W,f("layerNumber").textContent="Layer "+Ct+" \xB7 top Z "+(Ct*.1).toFixed(2)+" mm",f("inspectNote").textContent=F?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let se=Je.getContext("2d");if(!F){se.putImageData(new ImageData(rt,B,W),0,0);return}Se||(Se=se.createImageData(B,W));let ie=Se.data,ae=[0,0,0,0];for(let Ae=0;Ae<W;Ae++){let Un=ct?((Math.abs(Ae+.5-W/2)+.5)*2/W)**2:0;for(let xe=0;xe<B;xe++){let ze=3*(Ae*B+xe),mn=4*((W-Ae-1)*B+xe);if(!rt[mn+3])continue;let ue=0;if(Ht>=0&&Ht<7&&(!ct||((Math.abs(xe+.5-B/2)+.5)*2/B)**2+Un<=1)){let Nn=gt[ze],ee=Nn+gt[ze+1];ue=Ht<Nn?1:Ht<ee?2:Ht<ee+gt[ze+2]?3:0}ae[ue]++;let Be=Yn[ue];ie[mn]=Be[0],ie[mn+1]=Be[1],ie[mn+2]=Be[2],ie[mn+3]=255}}let fe=ae.reduce((Ae,Un)=>Ae+Un,0);f("inspectNote").textContent="Before slicing \xB7 "+ae.map((Ae,Un)=>["White","Cyan","Magenta","Yellow"][Un]+" "+(100*Ae/fe).toFixed(1)+"%").join(" \xB7 ")+". "+(Ct<=2?"White foundation.":Ct<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),se.putImageData(Se,0,0)}f("layer").oninput=()=>Mi(!0),f("whole").onclick=()=>Mi(!1),f("layerMode").onclick=()=>Mi(!0);let Oe=f("detailArea"),Je=f("detailCanvas"),os=f("inspect");function Gi(F,B=!1){let W=Oe,rt=Je,gt=B?.5:(W.scrollLeft+W.clientWidth/2)/Math.max(W.clientWidth,rt.offsetWidth),ct=B?.5:(W.scrollTop+W.clientHeight/2)/Math.max(W.clientHeight,rt.offsetHeight);je=F;let Ct=F||Math.min((W.clientWidth-16)/rt.width,(W.clientHeight-16)/rt.height,1);rt.style.width=rt.width*Ct+"px",rt.style.height=rt.height*Ct+"px",rt.style.imageRendering=F===2?"pixelated":"auto",W.scrollLeft=gt*rt.offsetWidth-W.clientWidth/2,W.scrollTop=ct*rt.offsetHeight-W.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Ht,se)=>{f(Ht).classList.toggle("active",F===se),f(Ht).setAttribute("aria-pressed",String(F===se))})}function $d(){if(!h.colour)return;let F=pn=new Worker(mt);Je.style.display="none",f("detailStatus").hidden=!1,f("detailStatus").textContent="Building full-resolution preview\u2026",f("inspectTitle").textContent="Backlit detail",Oe.setAttribute("aria-busy","true"),f("layer").value="3",f("whole").disabled=f("layerMode").disabled=!0;for(let W of["layer","layerNumber","layerLegend"])f(W).hidden=!0;os.showModal(),je=1;function B(W){if(F!==pn)return;if(F.terminate(),pn=null,Oe.setAttribute("aria-busy","false"),W.error){f("detailStatus").textContent=W.error;return}f("detailStatus").hidden=!0,Je.style.display="block";let{m:rt,n:gt,rgba:ct}=W;Je.width=rt,Je.height=gt,bi={...W,round:v.circle},f("whole").disabled=f("layerMode").disabled=!1,Mi(!1),Gi(je,!0)}F.onmessage=W=>B(W.data),F.onerror=W=>B({error:W.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(pn===F)try{let W=_t(!1);for(;;){let rt=W.next();if(rt.done){let gt=rt.value;f("detailStatus").textContent="Simulating the backlight\u2026",F.postMessage({kind:"inspect",p:h,img:gt},[gt.p.buffer,gt.rgb.buffer]);break}if(f("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*rt.value)+"%",await d(),pn!==F)return}}catch(W){B({error:W.message})}},0))}os.addEventListener("close",()=>{pn?.terminate(),pn=null,bi=Se=null,Je.width=Je.height=1});let as=null;Je.onpointerdown=F=>{F.pointerType!=="touch"&&(Je.setPointerCapture(F.pointerId),as=[F.clientX+Oe.scrollLeft,F.clientY+Oe.scrollTop])},Je.onpointermove=F=>{as&&(Oe.scrollLeft=as[0]-F.clientX,Oe.scrollTop=as[1]-F.clientY)},Je.onlostpointercapture=()=>as=null;let nh=!0;function Le(F,B){I===0&&F!==0&&(nh=A),F===7&&(A=B===!0),F===0&&I!==0&&(A=nh),I=Fa(F,!!v.tea,v.tube,!!v.fan),Mt(),st(!0)}n.addEventListener("keydown",F=>{F.key==="Escape"&&!n.querySelector("dialog[open]")&&I!==0&&Le(0)});function qs(){for(let F of Kt)h[F]=ii[F]}function ih(F){return new Promise((B,W)=>{let rt=new FileReader;rt.onload=()=>B(rt.result),rt.onerror=W,rt.readAsDataURL(F)})}function rh(F){return new Promise((B,W)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(F)){W(Error("Please use PNG, JPG or WebP."));return}let rt=new Image;rt.onload=()=>B(rt),rt.onerror=()=>W(Error("Could not decode the picture.")),rt.src=F})}async function _a(F,B,W){if(F)try{if(B){let rt=Array.isArray(F)?F:[F],gt=D?[]:w,ct=gt.length;LumaPhoto.checkCount(ct+rt.length),O();let Ct=[];for(let ae of rt){let fe=await ih(ae),Ae=await rh(fe);Ct.push({src:fe,img:Ae,file:ae})}let Ht=D,se=Ht&&h.photoEdits?.length?h.photoEdits.map(LumaPhoto.fromDIY):S.edits.slice(0,gt.length);w.splice(0,w.length,...gt,...Ct),S.photos=w,P=ct,S.active=P,q=w[P].img,$=w[P].src;let ie=()=>LumaPhoto.fromDIY({auto:!0});S.edits=Ht&&se.length===w.length?se:[...se.slice(0,ct),...Ct.map(ie)],h.photoEdits=S.edits.map(LumaPhoto.toDIY),h.photoLayout=S.layout,x(),e.fill(!1),i=-1,D=!1,_=1,I=0,A=!0,Y(!0),st(!0)}else{let rt=JSON.parse(await F.text());if(rt.luma!==1||!rt.settings)throw Error("Choose a Luma design JSON file.");let gt=T();for(let[ie,ae]of Object.entries(rt.settings))ie==="margin"&&!Object.hasOwn(rt.settings,"sideMargin")&&Number.isFinite(ae)&&ae>=2&&ae<=30&&(gt.sideMargin=ae),Object.hasOwn(Ft,ie)&&Number.isFinite(ae)&&(gt[ie]=y(ie==="dimmer"||ie==="turnCount"?Math.round(ae):ae,Ft[ie][0],Ft[ie][1])),Object.hasOwn(V,ie)&&V[ie].includes(ae)&&(gt[ie]=ae),ie==="pitch"&&typeof ae=="number"&&ae<.06&&(gt[ie]=.06),typeof ii[ie]=="boolean"&&typeof ae=="boolean"&&(gt[ie]=ae),ie==="cols"&&Array.isArray(ae)&&ae.length===4&&ae.every(fe=>typeof fe=="string"&&/^#[a-f0-9]{6}$/i.test(fe))&&(gt.cols=ae);if(Object.hasOwn(rt.settings,"routing")||(gt.routing=1),Wi(gt)&&gt.mounts>1&&(gt.mounts=1),Object.hasOwn(rt.settings,"frame")||(gt.frame=gt.kit!==2),Object.hasOwn(rt.settings,"fastener")||(gt.fastener=1),rt.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let ct=rt.purpose==="quote";if(W&&!ct)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");gt.photoEdits=LumaPhoto.readEdits(rt.settings.photoEdits);let Ct=W?[W].flat():[];if(Ct.length&&gt.photoEdits.length>1&&Ct.length!==gt.photoEdits.length)throw Error("Choose all original photos with the design JSON.");let Ht=ct?await Promise.all(Ct.map(ih)):rt.photos?.length?rt.photos:rt.photo?[rt.photo]:[],se=Ht[0]||"";if(LumaPhoto.clearSession(),w=S.photos,P=0,Ht.length){LumaPhoto.checkCount(Ht.length);for(let ie of Ht)w.push({src:ie,img:await rh(ie),file:Ct[w.length]});q=w[0].img}S.photos=w,S.layout=gt.photoLayout??0,S.layoutAuto=!1,S.edits=w.length?gt.photoEdits.length===w.length?gt.photoEdits.map(LumaPhoto.fromDIY):w.map(()=>LumaPhoto.fromDIY({auto:!0})):[],w.length&&gt.photoEdits.length!==w.length&&(gt.photoEdits=w.map(()=>Object.fromEntries(Kt.map(ie=>[ie,gt[ie]])))),D=ct&&!se,e=Array.from({length:10},(ie,ae)=>!ct&&rt.version>=13&&rt.checks?.[ae]===!0),i=-1,$=w[0]?.src||se,h=gt,h.photoEdits=S.edits.map(LumaPhoto.toDIY),h.photoLayout=S.layout,x(),_=ct?1:0,I=0,A=!0,L(),Y(!0),lt()}}catch(rt){Ut(rt.message)}}f("photo").onchange=F=>{_a(Array.from(F.target.files),!0),F.target.value=""},f("project").onchange=F=>{let B=Array.from(F.target.files);F.target.value="";let W=B.filter(rt=>/\.json$/i.test(rt.name)||rt.type==="application/json");if(W.length!==1||B.length>2){Ut("Select one design JSON and optionally its original photo.");return}_a(W[0],!1,B.find(rt=>rt!==W[0]))};let sh=0;b.addEventListener("input",F=>{let B=F.target,W=B.id;if(B.type==="range")h[W]=+B.value,W==="zoom"&&f("lowRes")&&(f("lowRes").innerHTML=ne()),Kt.includes(W)&&(h.photoEdits?.[P]&&(h.photoEdits[P].auto=!1),O()),f("o"+W).textContent=B.value,W==="zoom"&&kt(),W==="dimmer"&&(A=!0,[0,1,7].includes(I)?Mt():Le(1));else if(B.type==="color")h.cols[+W[3]]=B.value;else return;cancelAnimationFrame(sh),sh=requestAnimationFrame(()=>st())}),b.addEventListener("change",F=>{let B=F.target,W=B.id;if(B.type==="range"&&["globeBase","grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(W)){let rt=B.closest("details")?.open;Ue(W,+B.value),rt&&f(W)?.closest("details")&&(f(W).closest("details").open=!0);return}if(B.dataset.check!==void 0){e[+B.dataset.check]=B.checked,Y();return}if(B.type==="checkbox"){Ue(W,B.checked);return}if(B.type==="number"){let[rt,gt]=Ft[W],ct=B.valueAsNumber;if(!Number.isFinite(ct)){B.value=h[W];return}if(W==="customCut"&&(ct<rt||ct>gt)){B.value=h[W],Ut("Enter a cut interval from 0.01 to 350 mm.");return}let Ct=y(ve(ct),rt,gt);W==="customCut"&&ct!==Ct?Ut("Cut interval rounded to "+Ct+" mm."):Ct!==ct&&Ut("Allowed range is "+rt+"\u2013"+gt+" mm."),Ue(W,Ct)}else if(B.type==="select-one"){if(W==="cut"){h.manualCut=B.value==="custom",Ue("cut",h.manualCut?h.customCut:+B.value),h.manualCut&&(f("customCut").focus(),f("customCut").select());return}W==="palette"?+B.value>=0&&(h.cols=zt[+B.value].slice(1),Y(),st()):Ue(W,+B.value)}else B.type==="color"&&Y()}),n.addEventListener("click",F=>{let B=F.target.closest("button");if(!B||B.disabled)return;let W=B.dataset;if(W.glow!==void 0){let rt=+W.glow;rt===2?A=!1:(h.glow=rt,A=!0),[0,1,7].includes(I)||Le(I===6?6:0),Y(),Mt(),st();return}if(W.photoLayout!==void 0){h.photoLayout=+W.photoLayout,S.layout=h.photoLayout,S.layoutAuto=!1,Y(),st();return}if(W.photoAction){E(W.photoAction);return}if(W.photoIndex!==void 0){O(),P=+W.photoIndex,S.active=P,q=w[P].img,$=w[P].src,x(),Y(),st();return}if(!(W.key==="colour"&&+W.val===h.colour)){if(W.key)return Ue(W.key,W.val==="true"?!0:W.val==="false"?!1:+W.val);if(W.tab!==void 0){_=+W.tab,_===6?Le(9):_===4?Le(4):_===3&&r?Le(i<0?6:Es(h)[i][1]):(_===2||_===1&&I!==7)&&Le(0),Y(!0);return}if(W.step!==void 0){i=i===+W.step?-1:+W.step,Le(i<0?6:Es(h)[i][1]),Y();return}if(["getParts","getManual"].includes(B.id))return m(B.id);if(W.mode!==void 0){Le(+W.mode===I?0:+W.mode),f("isolate")&&(f("isolate").textContent=I===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(W.slicer){globalThis.LumaSettings.setSlicer(W.slicer),Y(!0);return}if(W.dl)return Pt(W.dl);if(W.everything!==void 0)return Rt();switch(B.id){case"printDownloads":r=!1,Y(!0);break;case"printAssembly":r=!0,Y(!0);break;case"resetColour":Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),Y(),st();break;case"explode":Le(6);break;case"recommend":Ue("pitch",Xa(h).optimum);break;case"isolate":Le(I===9?0:9),Y();break;case"cutEdit":_=4,Le(4),Y(!0);break;case"standSettings":_=6,Le(9),Y(!0);break;case"standFinish":_=2,Le(9),Y(!0);break;case"reset":{let gt=h.shape;D=!1,e.fill(!1),i=-1,h=T(),h.shape=gt,gt===4&&Object.assign(h,{lo:.6,hi:2.2});for(let ct of S.edits)Object.assign(ct,LumaPhoto.fromDIY({auto:!0}));S.layoutAuto=!0,I=0,A=!0,_=0,L(),U(),Y(!0),lt(),Ut(w.length?"Settings reset. Your photos are kept.":"Settings reset.");break}case"resetPhoto":qs(),S.edits[P]&&Object.assign(S.edits[P],LumaPhoto.fromDIY({auto:!0})),U(),Y(),st(),Ut(w.length>1?"Photo "+(P+1)+" reset. Your other photos are unchanged.":"Photo edits reset.");break;case"fitWholePhoto":case"fillShapePhoto":let rt=LumaPhoto.slots(w.length||1,h.photoLayout)[P]||LumaPhoto.slots(1)[0];h.photoEdits?.[P]&&(h.photoEdits[P].auto=!1),h.zoom=B.id==="fillShapePhoto"?1:LumaPhoto.fit(q,v.lightWidth*rt.w,v.lightHeight*rt.h,h.rotation),h.dx=h.dy=0,O(),Y(),st();break;case"inspectBtn":$d();break;case"closeImage":os.close();break;case"fitImage":Gi(0);break;case"actualSize":Gi(1);break;case"twiceSize":Gi(2);break;case"load":f("project").click();break;case"save":Pt("save");break;case"sample":LumaPhoto.clearSession(),w=S.photos,P=0,h.photoEdits=[],D=!1,$&&($=""),qs(),Y(),st();break;case"resetCrop":h.photoEdits?.[P]&&(h.photoEdits[P].auto=!1);for(let gt of["zoom","rotation","dx","dy","mirror"])h[gt]=ii[gt];O(),Y(),st();break;case"edit":_=1,Y(!0),Le(0);break;case"review":case"printFiles":case"check":_=3,r=!1,Y(!0),f("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":f("photo").click();break;case"lock":Ue("lock",!h.lock);break;case"inside":Le(3);break;case"strips":Le(4);break;case"seeRelief":Le(7);break;case"bed":Le(8);break;case"return":Le(0);break;case"litPhoto":Le(7,!0);break;case"preset":h.shape||(h.w=108,h.h=144),h.band=v.tube?5:2,Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),h.ink=1,h.blend=.78,h.nozzle=.2,h.x1=!0,h.lo=1,h.hi=h.edge=h.colour?2.5:3.2,h.pitch=h.colour?.22:.12,h.vertical=h.brace=!h.colour,L(),Y(),lt();break;case"light":A=!A,Mt(),st();break;case"guide":case"showGuide":_=3,r=!0,i=-1,Le(6),Y(!0);break;case"close":f("manual").close();break;case"notes":case"notes2":m("notes2");break;case"fanNotes":{let gt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null,ct=ph(h);Tt("Fan_Build_Notes.txt",new Blob([gt?gt.doc(ct):ct],{type:"text/plain;charset=utf-8"}));break}case"cancel":dt(),Ut("Cancelled");break}}});for(let F of n.querySelectorAll("header .action"))F.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return L(),Y(),lt(),{load:_a,syncPhotos:()=>{M(),L(),Y(!0),st(!0)},photos:()=>w.map(F=>F.src),saved:()=>JSON.stringify({luma:1,version:14,settings:h,photos:w.map(F=>F.src),photo:$,checks:e}),action:F=>f(F).click(),family:F=>Ue("shape",F),state:Ot,photo:()=>$||"",originals:()=>w.map(({src:F,file:B},W)=>({src:F,file:B,role:ht()?w.length===1?"Side + top":W===h.lunaPhoto?"Top":"Side":"Picture"}))}}document.getElementById("diy-source")?globalThis.lumaTools={mount:jd,orderUI:Ua,designFile:Mr,colourSample:hu}:jd(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
