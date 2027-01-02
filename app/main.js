(()=>{var Qd=Object.create;var lh=Object.defineProperty;var tf=Object.getOwnPropertyDescriptor;var ef=Object.getOwnPropertyNames;var nf=Object.getPrototypeOf,rf=Object.prototype.hasOwnProperty;var sf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var of=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ef(t))!rf.call(n,r)&&r!==e&&lh(n,r,{get:()=>t[r],enumerable:!(i=tf(t,r))||i.enumerable});return n};var af=(n,t,e)=>(e=n!=null?Qd(nf(n)):{},of(t||!n||!n.__esModule?lh(e,"default",{value:n,enumerable:!0}):e,n));var ru=sf((n_,Oa)=>{"use strict";var en=Math.PI*2,Qn=(n,t,e)=>Math.max(t,Math.min(n,e)),je=(n,t,e)=>n+(t-n)*e,za=n=>n-Math.floor(n),Wh=(n,t)=>(n%t+t)%t,Bh=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],Xh=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],Hf=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]],Yh=n=>n>=15&&n<=25,Ii=32,Vf=30,Gf=31,Wf=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],nn=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,yn=n=>nn(n)||n.i===2||n.i===5,ao=n=>nn({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Xf(n){let[,,,t,e,i,r,s,o,a]=Xh[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:r,ribs:s,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(Yh(n)?Hf[n-15]:Bh[n]||Bh[3]).slice(),low:1,high:2.8,photoLayout:0,picture:Wf[n],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:!1,glow:0,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:yn({i:n})?6:8,tapeH:yn({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===Ii?60:80,brightness:100,origin:n,frame:n===Ii?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:qf[0][1].slice()}}var vs=n=>Math.round(n*100)/100;function Ri(n){return nn(n)&&n.frame===2}function Yf(n){Ri(n)&&(n.w=vs(n.recessW-2*n.gap),n.h=vs(n.recessH-2*n.gap))}var qf=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function lo(n){let t=n.teaD+7.8,e=Ri(n)?n.sightW:n.w-2*n.lip,i=Ri(n)?n.sightH:n.h-2*n.lip,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),s=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(r,n.teaCount||s)),a=n.teaCount>r,l=i>105,c=e/o>100,h=(Ri(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,p=l||c||h,u=[];a&&u.push("Reduced to "+o+" to fit this width."),c&&(u.push("The edges may look dark."),r>=s&&u.push("Try "+s+" LED tea lights.")),l&&u.push("The top may look dark even with more lights along the base."),h&&!c&&!l&&u.push("The image may look dark at this distance."),p?u.push(Ri(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):u.push("Allow for a soft glow. Test brightness with your actual LED and print.");let m=u.join(" "),d=o>1?(e-12-t)/(o-1):100,_=Math.max(t,Math.min(100,e/o,d));return{pitch:t,spacing:_,maxCount:r,suggested:s,count:o,tall:l,wide:c,deep:h,clipped:a,dim:p,tip:m}}function Zf(n,t){let e=n.teaD/2+.4,i=e+3.5,r=t.slot/2,s=r+5,o=-s-n.setback-i,a=s+13,l=o-i-12,c=[a,s,-s,o+i,o,o-i,l],h=lo(n),p=h.count,u=h.spacing*(p-1)/2,m=Array.from({length:p},(T,D)=>(2*D+1-p)*h.spacing/2),d=Math.max(u+i+6+(n.spread-38)*.24,t.W*n.spread/200),_=[10,20,20,i+3+u,i+3+u,i+3+u,10],y=(T,D)=>{let S=(T+D)/6,w=n.teaStyle===1?je(n.plan[T],n.plan[T+1],D):co({i:14,r:n.plan},S),P=_;return je(je(P[T],P[T+1],D),d,w)},g=[],R=[12,10,12,16,16,12],A=0;for(let T=0;T<6;T++)for(let D=0;D<=R[T];D++){if(D===0&&T)continue;let S=D/R[T],w=je(c[T],c[T+1],S),P=y(T,S);g.push({x:P,d:w,stage:T+S}),A=Math.max(A,2*P)}for(let T of[1,-1]){let D=T*r,S=g.findIndex(x=>x.d<D);if(Math.abs(g[S-1].d-D)<1e-5||Math.abs(g[S].d-D)<1e-5)continue;let{x:w,stage:P}=g[S-1],O=(D-g[S-1].d)/(g[S].d-g[S-1].d);g.splice(S,0,{x:je(w,g[S].x,O),stage:je(P,g[S].stage,O),d:D})}return{r:e,A:i,slot:r,lip:s,center:o,front:a,back:l,z:c,max:d,rows:g,maxWidth:A,depth:a-l,half:y,guide:h,count:p,extra:u,limits:_,centres:m}}function so(n){let t=Ri(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),r=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),s=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:s+n.high+2.35+4*Math.max(...n.mould),l=o+a,c=!!n.stand,h=n.i===Ii?n.w*.5*Math.tan(n.arc*Math.PI/360):n.i===9&&n.power>=2?s:0,p=l-(e?0:h),u=n.arc*Math.PI/360,m=h&&!e?Math.min(8,n.bezel**2*Math.sin(u)/(4*n.w*Math.cos(u)**3)):0,d=(a-(e?0:h)-o-m)/2,_=c&&n.stand===7,y=_?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,g=p+(n.i===Ii?.5/Math.cos(u):e&&n.stand!==3?.5:.8)+m,R=e&&n.stand!==3?9:5,A=_?Math.max(g+(e?26:10),r*([11,27,30].includes(n.i)?.34:.28)):g+n.reach,T=c?n.lift:0,D={W:i,H:r,curve:s,depth:o,front:a,seat:l,width:y,reach:A,slot:g,foot:T,stand:c,lip:R,bare:e,bow:h,mid:d};if(c&&n.stand===3){let S=Zf(n,D);Object.assign(D,{tea:S,reach:S.depth,width:S.maxWidth,foot:n.teaBase})}return D}function _s(n,t=n.power){return t===0?3.6+Math.max(8,n.tapeH)+6+1.5:t===1?3.6+8+6+1.5:5}function ka(n){if(!nn(n))return"";if(Ri(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function Ba(n){if(n.power===4){let i=lo(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:vs(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=oo(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var Hh=new WeakMap;function Ha(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let r=Math.min(n.w/2,n.h/2);return[r,r-n.h/2]}if(!nn(n))return[t/2,0];let e=0,i=0;for(let r=-10;r<=10;r++){let s=n.h*r/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[c,h]of[[l,0],[l,1],[0,l],[1,l]]){let p=bs(n,c,h);o=Math.min(o,Math.hypot(p[0],(p[1]-.5)*n.h-s))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(s)<Math.abs(i))&&(e=o,i=s)}return[e,i]}function jf(n){if(nn(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let r=i/120,s=(r-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(en*r);t.push([s,-n.h/2+o]),e.unshift([s,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*r-1)**2)):0)])}return t.concat(e)}function oo(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(c=>n[c])].join("/"),e=Hh.get(n);if(e&&e.key===t)return e.value;let[i,r]=yn(n)?Ha(n):[0,0],s=yn(n)?null:Math.max(n.bend,Qn(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=yn(n)?jf(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(nn(n)?so(n).depth:_s(n))-3.6,radius:i-5-n.tape/2,cy:r,core:s,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return Hh.set(n,{key:t,value:l}),l}var $f="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function qh(n){let t=Ba(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,r=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,s=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,r),c=co(n,l);if(c<o&&(o=c,s=l),l===r)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(s*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function Va(n){if(!ao(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===Ii&&(n.frame||n.power!==3))return Zh;if(n.i===27&&n.stand===3)return Kf;if(ka(n))return ka(n);if(nn(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(lo(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=so(n);return n.teaH-4<(e.H-(Ri(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(nn(n)){if(!n.frame)return jh;let e=so(n).depth;if(e+1e-6<_s(n))return"This light needs "+vs(_s(n))+" mm behind the insert. Only "+vs(e)+" mm is available."}if(yn(n)&&n.power===1&&Ha(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return $f;let t=Ba(n);if(n.power===0&&oo(n).error)return oo(n).error;if(!yn(n)){let e=qh(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var Kf="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",Zh="Book uses daylight and a frameless fold. Add a matching folded stand if desired.",jh="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function $h(n,t){let e={...n,power:t};return nn(n)&&t<2&&(e.fastener=1),nn(n)&&t===4?(e.stand=3,e):(nn(n)&&e.stand===3&&(e.stand=7),nn(n)&&t!==3&&n.frame===1&&(t<2&&[26,28].includes(n.i)&&n.bezel===16&&(e.bezel=22),e.depth=Math.max(n.depth,Math.ceil(_s(n,t)))),e)}function Jf(n,t){if(!ao(n.i).includes(t))return"Unavailable for this shape.";if(n.i===Ii&&t!==3)return Zh;if(t===3||t===2)return"";if(nn(n)&&!n.frame&&t<2)return jh;let e=$h(n,t),i=Va(e);return t===0&&yn(e)&&i&&i===oo(e).error?"":i}function Kh(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,r=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return Qn((i-(e?3:10))/r,0,1)}function Jh(n,t,e){return je(4,je(n.high,n.low,e),Kh(n,t))}function Qf(n){let t=en/5,e=Wh(n-Math.PI/2,t),i=e<=t/2?e:t-e,r=.55*Math.cos(t/2),s=.55*Math.sin(t/2);return s/(Math.cos(i)*s-Math.sin(i)*(r-1))}function tp(n,t,e){let i=2*t-1,r=2*e-1,s=Math.max(Math.abs(i),Math.abs(r));if(s<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=h=>1.5*h-.5*h*h*h,l=Math.abs(i)>=Math.abs(r)?(i>0?-.1:1.1)*Math.PI+o*a(r/i):r>0?.5*Math.PI-2*o*a(i/r):1.5*Math.PI-o*a(i/r),c=s*Qf(l);return[c*Math.cos(l)/.9510565*n.w/2,(c*Math.sin(l)+.809017)/1.809017,0]}function Qh(n){if(n.i!==Gf)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function bs(n,t,e){let i=2*t-1,r=Math.abs(i),s=Math.min(.99999,r),o=0,a=1,l=0;if(n.i===5&&(a=1-Math.min(.59,n.w/(2*n.h))*(1-Math.sqrt(Math.max(0,1-i*i)))),n.i===2){let h=n.w/(2*Math.sin(.725));return[(t-.5)*n.w,e+.061*Math.sin(en*t),Math.sqrt(h*h-(i*n.w*.5)**2)-h*Math.cos(.725)]}if(n.i===14)return[(t-.5)*n.w*co(n,e),e,0];if(n.i===Vf)return tp(n,t,e);if(n.i===9){let h=n.arc*Math.PI/360,p=n.w/(2*Math.sin(h));l=Math.sqrt(p*p-(i*n.w*.5)**2)-p*Math.cos(h)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*s**1.25,a=.66+.34*Math.sqrt(1-(2*s-1)**2);else if(n.i===12)o=Math.max(0,s-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-s*s),a=1-o;else if(n.i===26){let h=s*.9396926;o=((h<=.3288924?Math.sqrt(.1225-h*h):h/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-h*h)-.119707)/.880293}else if(n.i===27)o=.5*s,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-s*s),a=.5+.5*(1-s)**1.25;else if(n.i===29){let h=s>=.1?.36*Math.sqrt(Math.max(0,1-((s-.55)/.45)**2)):-1;a=Math.max(s<.52?.55+.45*Math.sqrt(1-(s/.52)**2):0,h<0?0:.36+h),o=s>.55?.36-h:0}else n.i===Ii&&(l=r*n.w*.5*Math.tan(n.arc*Math.PI/360));let c=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,je(o-c,a+c,e),l]}function co(n,t){let e=Qn(6*t,0,6),i=Math.min(5,Math.floor(e)),r=e-i,s=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return je(s,o,r);let a=(h,p)=>h*p>0?2*h*p/(h+p):0,l=i===0?o-s:a(s-n.r[i-1],o-s),c=i===5?o-s:a(o-s,n.r[i+2]-o);return s+r*(l+r*(3*(o-s)-2*l-c+r*(l+c-2*(o-s))))}function ep(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,Qn(n.w*.166,21,35))+2*n.tapeH+12)}function Ki(n,t,e){let i=n.sides,r=t-n.twist/360*en*(e-.5),s=n.w/2*co(n,e);if(i>=3){let o=Wh(r+Math.PI/i,en/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=je(1,a,.72)),s*=a}if(n.ribs){let o=n.ribs*(r+(n.i===19?.3*Math.sin(en*e):0));s*=n.i===18?1-.2*Math.abs(za(o/en)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return(n.power<2||n.power===2)&&(s=je(ep(n)/2+4,s,Kh(n,e)),n.power<2&&(s+=2*Qn((2.3-e*n.h)/.6,0,1))),s}function np(n){let t=0,e=0,i=1/0;for(let r=0;r<=96;r++){let s=Ki(n,en*r/96,0);for(let o=1;o<=90;o++){let a=Ki(n,en*r/96,o/90);t=Math.max(t,Math.abs(a-s)*90/n.h),e=Math.max(e,2*a,2*s),i=Math.min(i,a,s),s=a}}return{slope:Math.round(Math.atan(t)*360/en),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function Vh(n,t,e,i){let r=n.picture===7&&n.photos?.length>1,s=yn(n)?e:za(.5+(iu(n,e,i)-.5)*(r?1:n.repeats)),o=Qn(s,0,1)*(t.w-1),a=(1-Qn(i,0,1))*(t.h-1),l=Math.floor(o),c=Math.floor(a),h=(l+c*t.w)*4,p=r||t.edited?1:n.contrast,u=t.rgba,m=R=>u[R]*.2126+u[R+1]*.7152+u[R+2]*.0722,d=l===t.w-1?0:4,_=c===t.h-1?0:4*t.w,y=je(je(m(h),m(h+d),o-l),je(m(h+_),m(h+_+d),o-l),a-c),g=Qn((y/255-.5)*p+.5,0,1);return je(.52,g,Math.min(1,Math.min(s,1-s)*60,Math.min(i,1-i)*n.h/2.5))}function tu(n){let t=yn(n)?n.w:eu(n),i=Math.max(.06,n.pitch??.2);if(yn(n)){let a=4*Math.ceil(n.w/i/4),l=Math.ceil(n.h/i);return{cols:a,rows:l,triangles:4*(a*l+a+l)}}let r=n.sides||6,s=Math.ceil(Math.max(64,t/i)/r)*r,o=Math.ceil(n.h/i);return{cols:s,rows:o,triangles:4*s*(o+1)}}function ip(n,t,e=!1){if(!ao(n.i).includes(n.power)||![14,27].includes(n.holder)||Va(n))throw Error("Review the lighting fit.");let{cols:i,rows:r,triangles:s}=tu(n);if(s>24e6)throw Error("Large print. Increase image spacing or reduce the size. No detail was silently removed.");let o=e?new Float32Array(6*(i+1)*(r+1)):null,a=e?new Uint32Array(3*s):null,l=0,c=0,h=()=>e?{v:o.subarray(0,l*3),t:a}:p,p=new ArrayBuffer(e?84:84+50*s),u=new DataView(p);u.setUint32(80,s,!0);let m=84;function d(T){u.setFloat32(m,T,!0),m+=4}function _(T,D,S){let w=D[0]-T[0],P=D[1]-T[1],O=D[2]-T[2],x=S[0]-T[0],b=S[1]-T[1],U=S[2]-T[2],V=P*U-O*b,E=O*x-w*U,f=w*b-P*x,I=Math.hypot(V,E,f);if(!(I>1e-10))throw Error("Degenerate face. Change the outline.");if(e){for(let N of[T,D,S])N.id===void 0&&(N.id=l++,o.set(N,3*N.id)),a[c++]=N.id;return}d(V/I),d(E/I),d(f/I);for(let N of[T,D,S])d(N[0]),d(N[1]),d(N[2]);m+=2}if(yn(n)){let T=(S,w,P,O)=>{_(S,w,P),_(S,P,O)},D;for(let S=0;S<=r;S++){let w=[];for(let P=0;P<=i;P++){let O=P/i,[x,b,U]=bs(n,O,S/r),V=b*n.h,E=je(n.high,n.low,Vh(n,t,Qn(x/n.w+.5,0,1),b)),f=[x,V,U],I=[x,V,U+E];if(w.push([f,I]),P){let[N,M]=w[P-1];if(S===0&&T(N,f,I,M),S===r&&T(N,M,I,f),S){let[C,v]=D[P-1],[B,X]=D[P];T(v,X,I,M),T(C,N,f,B)}}if(S&&(!P||P===i)){let[N,M]=D[P];P?T(N,f,I,M):T(N,M,I,f)}}D=w}if(e?c!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return h()}function y(T){let D=[],S=[],w=T/r,P=w*n.h;for(let O=0;O<i;O++){let x=O/i,b=en*(x-.5),U=Ki(n,b,w),V=Math.sin(b),E=-Math.cos(b),f=U-Jh(n,w,Vh(n,t,x,w))-(n.power<2?2*Qn((2.3-P)/.6,0,1):0);if(!(f>1))throw Error("Increase the neck diameter.");D.push([V*U,E*U,P]),S.push([V*f,E*f,P])}return[D,S]}function g(T,D){for(let S=0;S<i;S++){let w=(S+1)%i;_(T[S],T[w],D[w]),_(T[S],D[w],D[S])}}let[R,A]=y(0);g(A,R);for(let T=1;T<=r;T++){let[D,S]=y(T);g(R,D),g(S,A),R=D,A=S}if(g(R,A),e?c!==a.length:m!==p.byteLength)throw Error("Incomplete file.");return h()}typeof Oa<"u"&&(Oa.exports={photoWindow:Qh,bedside:Yh,isArt:nn,gallery:Xh,lightCircle:Ha,teaSizing:lo,artSize:so,frameIssue:ka,withLight:$h,choiceIssue:Jf,minTray:_s,syncInsert:Yf,throat:qh,start:Xf,analyse:np,testSTL:ip,dimensions:tu,hardware:Ba,fitIssue:Va,allowed:ao,tilePoint:bs,radius:Ki,wall:Jh});function eu(n){if(yn(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let r=(i/720-.5)*en,s=Ki(n,r,.5),o=[s*Math.sin(r),-s*Math.cos(r)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function rp(n){let t=[],e=(i,r)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,r*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(r-.5)*n.h+.061*n.h*Math.sin(en*i)];let[s,o]=bs(n,i,r);return[s,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let r=0;r<128;r++){let s=r/128;t.push(e(i===0?s:i===1?1:i===2?1-s:0,i===0?0:i===1?s:i===2?1:1-s))}return t}globalThis.LumaGallerySurface={wrapWidth:eu,outline:rp,radius:Ki,panel:yn,tilePoint:bs,isArt:nn,photoWindow:Qh,BOOK:Ii};var Gh=new WeakMap;function nu(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=Gh.get(n);if(e?.key===t)return e;let i=[0],r=720,s;for(let l=0;l<=r;l++){let c=(l/r-.5)*en,h=Ki(n,c,.5),p=[h*Math.sin(c),-h*Math.cos(c)];s&&i.push(i.at(-1)+Math.hypot(p[0]-s[0],p[1]-s[1])),s=p}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return Gh.set(n,a),a}function iu(n,t,e){let i=za(t-n.twist/360*(e-.5))*720,r=Math.floor(i),s=nu(n).lengths;return je(s[r],s[r+1],i-r)}function sp(n,t,e){let i=nu(n).lengths,r=0,s=720;for(;s-r>1;){let a=r+s>>1;i[a]>t?s=a:r=a}return((r+(t-i[r])/(i[s]-i[r]))/720-.5)*en+n.twist/360*en*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:iu,photoAngle:sp})});(()=>{let n=(E,f,I)=>Math.max(f,Math.min(E,I));function t(E,f,I,N,{zoom:M=1,x:C=0,y:v=0,rotation:B=0}={}){let X=B%180!==0,Z=X?f:E,Y=X?E:f,$=Math.max(I/Z,N/Y)*Math.max(.05,M);return{scale:$,cx:I*(.5+C),cy:N*(.5+v),width:E*$,height:f*$}}function e(E,f,I,N,M={},C=null){let v=C?.w||f.naturalWidth||f.width,B=C?.h||f.naturalHeight||f.height,X=t(v,B,I,N,M);return E.save(),E.translate(X.cx,X.cy),E.rotate((M.rotation||0)*Math.PI/180),E.scale(M.mirror?-X.scale:X.scale,X.scale),C?E.drawImage(f,C.x,C.y,v,B,-v/2,-B/2,v,B):E.drawImage(f,-v/2,-B/2),E.restore(),X}function i(E,f,I,N=0){let M=N%180!==0,C=E.naturalWidth||E.width,v=E.naturalHeight||E.height,B=M?v:C,X=M?C:v;return n(Math.min(f/B,I/X)/Math.max(f/B,I/X),.05,5)}function r(E,f,I){if(E.__lumaCropBound)return;E.__lumaCropBound=!0,E.style.touchAction="none",E.tabIndex=0;let N,M=()=>{let C=E.getBoundingClientRect(),v=Math.min(C.width/E.width,C.height/E.height);return{w:E.width*v,h:E.height*v}};E.onpointerdown=C=>{E.setPointerCapture(C.pointerId),N={x:C.clientX,y:C.clientY,...f()}},E.onpointermove=C=>{if(!N)return;let v=M();I({x:n(N.xOffset+(C.clientX-N.x)/v.w,-1,1),y:n(N.yOffset+(C.clientY-N.y)/v.h,-1,1)})},E.onpointerup=E.onpointercancel=E.onlostpointercapture=()=>N=null,E.onwheel=C=>{C.preventDefault(),I({zoom:n(f().zoom*Math.exp(-C.deltaY*.0015),.05,5)})},E.onkeydown=C=>{let v=f(),B={ArrowLeft:{x:v.xOffset-.02},ArrowRight:{x:v.xOffset+.02},ArrowUp:{y:v.yOffset-.02},ArrowDown:{y:v.yOffset+.02},"+":{zoom:v.zoom+.05},"-":{zoom:v.zoom-.05}}[C.key];B&&(C.preventDefault(),I(B))}}function s(E){if(!Number.isInteger(E)||E<1||E>4)throw Error("Choose up to four photos.");return E}function o(E){return[0,1,2].includes(E)?E:0}function a(E,f=0){return s(E),f=o(f),Array.from({length:E},(I,N)=>f===1?{x:0,y:N/E,w:1,h:1/E}:f===2&&E>2?{x:N===2&&E===3?0:N%2/2,y:Math.floor(N/2)/2,w:N===2&&E===3?1:.5,h:.5}:{x:N/E,y:0,w:1/E,h:1})}function l(E,f,I,N){I=n(I,0,1-Number.EPSILON),N=n(N,0,1-Number.EPSILON);let M=a(E,f);return Math.max(0,M.findIndex(C=>I>=C.x&&I<C.x+C.w&&N>=C.y&&N<C.y+C.h))}function c(E,f,I,N,M,C=0,v=!1,B=0,X=0){let Z=a(f.length,C);return Z.forEach((Y,$)=>{let tt=I[$]||{},ht=Y.x*N-B,bt=Y.y*M-X,Mt=Y.w*N,jt=Y.h*M;E.save(),E.beginPath(),E.rect(ht,bt,Mt,jt),E.clip(),E.translate(ht,bt),e(E,f[$],Mt,jt,{zoom:tt.zoom,x:v?(tt.offset||0)/100:tt.dx,y:v?(tt.vertical||0)/100:tt.dy,rotation:tt.rotation,mirror:tt.mirror}),E.restore()}),Z}function h(E,f,I,N="segment"){return E?"<p>"+(E>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+N+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:E},(M,C)=>'<button style="min-width:0;white-space:normal" class="'+(C===I?"active":"")+'" data-photo-index="'+C+'" aria-pressed="'+(C===I)+'">Photo '+(C+1)+"</button>").join("")+'</div><div class="'+N+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(E>1?'<h3>Photo layout</h3><div class="'+N+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((M,C)=>'<button style="min-width:0;white-space:normal" class="'+(C===o(f)?"active":"")+'" data-photo-layout="'+C+'" aria-pressed="'+(C===o(f))+'">'+M+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function p(E,f,I,N,M,C){let v=a(N,M)[C];E.save(),E.strokeStyle="#c78024",E.lineWidth=Math.max(2,f/180),E.strokeRect(v.x*f+1,v.y*I+1,v.w*f-2,v.h*I-2),E.restore()}let u="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function m(E,f=!1){if(E===void 0)return[];if(!Array.isArray(E)||E.length>4)throw Error("Invalid photo crops.");return E.map(I=>{let N={};for(let[M,C,v,B]of f?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1],["tone",-.5,.5,0],["gamma",.4,2.6,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let X=I[M]??B;if(!Number.isFinite(X)||X<C||X>v)throw Error("Invalid photo crops.");N[M]=X}return N.rotation=[0,90,180,270].includes(I.rotation)?I.rotation:0,N.mirror=I.mirror===!0,N.invert=I.invert===!0,N.auto=I.auto===!0,N})}let d=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),_=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function y(E={}){return{..._(),zoom:E.zoom??1,x:(E.offset??0)/100,y:(E.vertical??0)/100,rotation:E.rotation??0,mirror:E.mirror===!0,contrast:E.contrast??1,brightness:E.tone??0,gamma:E.gamma??1,invert:E.invert===!0,auto:E.auto===!0}}function g(E={}){return{..._(),zoom:E.zoom??1,x:E.dx??0,y:E.dy??0,rotation:E.rotation??0,mirror:E.mirror===!0,brightness:E.brightness??0,contrast:E.contrast??1,gamma:E.gamma??1,invert:E.invert===!0,auto:E.auto===!0}}function R(E){return{zoom:E.zoom,offset:E.x*100,vertical:E.y*100,contrast:E.contrast,tone:E.brightness??0,gamma:E.gamma??1,invert:E.invert===!0,rotation:E.rotation,mirror:E.mirror,auto:E.auto===!0}}function A(E){return{zoom:E.zoom,dx:E.x,dy:E.y,brightness:E.brightness,contrast:E.contrast,gamma:E.gamma,invert:E.invert,rotation:E.rotation,mirror:E.mirror,auto:E.auto===!0}}function T(){d.photos.splice(0),d.edits=[],d.layout=0,d.active=0,d.layoutAuto=!0}function D(E,f,I){return E.length<2?0:E.length===2?f>=I?0:1:2}function S(E,f){let I=d.photos;if(!I.length)return;d.layoutAuto&&(d.layout=D(I.map(M=>M.img),E,f));let N=a(I.length,d.layout);d.edits=Array.from({length:I.length},(M,C)=>{let v=d.edits[C]||_();return v.auto&&(v.zoom=i(I[C].img,E*N[C].w,f*N[C].h,v.rotation),v.x=v.y=0),v})}let w=E=>!E||!(E.tone||E.invert||(E.gamma??1)!==1);function P(E,f,I,N){let M=typeof N=="function"?null:N;if(M&&w(M))return;let C=E.getImageData(0,0,f,I),v=C.data;for(let B=0;B<I;B++)for(let X=0;X<f;X++){let Z=M||N(X/f,B/I);if(w(Z))continue;let Y=4*(B*f+X),$=1/(Z.gamma??1);for(let tt=0;tt<3;tt++){let ht=n(v[Y+tt]/255+(Z.tone||0),0,1)**$;Z.invert&&(ht=1-ht),v[Y+tt]=Math.round(255*ht)}}E.putImageData(C,0,0)}let O=3;function x(E,f,I,N,M=0){if(!E.length)return[];let C=a(E.length,M);return E.map((v,B)=>{let X=f[B]||{},Z=v.naturalWidth||v.width,Y=v.naturalHeight||v.height;return 1/t(Z,Y,I*C[B].w,N*C[B].h,{zoom:X.zoom,rotation:X.rotation}).scale})}function b(E,f,I,N,M=0){return x(E,f,I,N,M).map((C,v)=>C<O?v+1:0).filter(Boolean)}function U(E,f,I,N,M=0,C="note warn"){let v=b(E,f,I,N,M);return v.length?'<p class="'+C+'" data-low-resolution>'+(E.length>1?"Photo "+v.join(", ")+" has too few pixels for this size and may print soft.":"This photo has too few pixels for this size and may print soft.")+" Use a larger original, zoom out or make the design smaller.</p>":""}function V(E,f){let I=n(.5+(E-.5)*(f.contrast??1)+(f.tone??f.brightness??0),0,1)**(1/(f.gamma??1));return f.invert?1-I:I}globalThis.LumaPhoto={exposure:V,tones:P,density:x,softPhotos:b,softNote:U,sharpEnough:O,placement:t,draw:e,fit:i,bind:r,warning:u,readEdits:m,checkCount:s,readLayout:o,slots:a,slotAt:l,compose:c,layoutControls:h,outlineSelection:p,session:d,fromGallery:y,fromDIY:g,toGallery:R,toDIY:A,clearSession:T,adapt:S,autoLayout:D,wrapWidth:E=>globalThis.LumaGallerySurface.wrapWidth(E),outline:E=>globalThis.LumaGallerySurface.outline(E)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=M=>Math.round(M*100)/100,e=(M,C,v)=>{let B=X=>.5*(X*Math.hypot(X,v)+v*v*Math.asinh(X/v));return(B(C)-B(M))/v};function i(M){let{radius:C,core:v,height:B,tape:X,cut:Z,bend:Y,cy:$=0,mounts:tt=1,clipStep:ht=40,clear:bt=5.25,turnCount:Mt,sx:jt=1,sy:zt=1}=M,wt=v!=null,W=Mt,re=wt?v:Y+X/2+1,Wt=X+(tt?wt?5:bt:3),vt=wt?(B-X)/W:(C-re)/W,Ft=ut=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:wt,error:ut});if(!Number.isInteger(W)||W<1||W>30)return Ft("Choose a whole turn count from 1 to 30.");if(v!=null&&v<Y||vt<Wt)return Ft("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Kt=Math.max(256,256*W),Ht=ut=>Array.from({length:Kt+1},(yt,Et)=>{let xt=Et/Kt,Nt=-Math.PI/2+n*W*(wt?xt:xt-1),Ut=wt?re:re+W*ut*xt;return[jt*Ut*Math.cos(Nt),$+zt*Ut*Math.sin(Nt),wt?W*ut*xt:0,Nt,wt?Nt:Nt-Math.atan2(ut/n,Ut)]}),z=ut=>ut.slice(1).reduce((yt,Et,xt)=>yt+Math.hypot(...Et.slice(0,3).map((Nt,Ut)=>Nt-ut[xt][Ut])),0),L=Math.min(1e4,M.length),J=z(Ht(Wt)),ot=z(Ht(vt)),ct=t(Math.floor((Math.min(L,ot)+1e-7)/Z)*Z);if(!Number.isFinite(ct)||ct<J-1e-4)return Ft("Selected turns need at least "+Math.ceil(J/Z)*Z+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let at=Wt,St=vt;for(let ut=0;ut<38;ut++){let yt=(at+St)/2;z(Ht(yt))<ct?at=yt:St=yt}let _t=(at+St)/2,mt=Ht(_t),Jt=[],rt=Math.min(13,ct/6);if(tt){let ut=Math.max(2,Math.ceil(ct/ht)),yt=1,Et=0;for(let xt=0;xt<ut;xt++){let Nt=rt+xt*(ct-2*rt)/(ut-1);for(;yt<mt.length-1&&Et+Math.hypot(...mt[yt].slice(0,3).map((et,dt)=>et-mt[yt-1][dt]))<Nt;)Et+=Math.hypot(...mt[yt].slice(0,3).map((et,dt)=>et-mt[yt-1][dt])),yt++;let Ut=mt[yt-1],$t=mt[yt],j=Math.hypot(...$t.slice(0,3).map((et,dt)=>et-Ut[dt])),Tt=(Nt-Et)/j;Jt.push([Ut[0]+Tt*($t[0]-Ut[0]),Ut[1]+Tt*($t[1]-Ut[1]),Ut[4]+Tt*($t[4]-Ut[4]),Ut[2]+Tt*($t[2]-Ut[2])])}}return{points:mt,clips:Jt,tower:wt,total:ct,capacity:Math.floor(ot),turns:W,pitch:t(_t),inner:re,outer:wt?re:re+W*_t,cy:$,rise:wt?W*_t:0,error:"",sparse:_t>30,name:wt?"Continuous helix":jt!==1||zt!==1?"Oval":"Centre-out spiral"}}function r(M){if(M.turnCount)return i(M);let{radius:C,core:v,height:B,tape:X,thick:Z,length:Y=2e3,cut:$=25,bend:tt=20,cy:ht=0,clear:bt=5.25,mounts:Mt=1,clipStep:jt=40}=M,zt=v!=null,wt=tt+X/2+1,W=X+(Mt?bt:3),re=Math.max(0,C||0),Wt=zt?v:wt,vt=Math.max(0,B-X),Ft=X+(Mt?5:3),Kt=Math.max(0,Math.floor(zt?v<tt||!vt?0:vt*Math.hypot(n*Wt,Ft)/Ft:re<=wt?0:e(wt,re,W/n))),Ht=Math.round(100*$),z=Ht>0?Math.floor(Math.min(1e4,Y,Kt)*100/Ht)*Ht/100:0,L=z===0||z>Kt?"Space for "+Kt+" mm. "+(z?"A "+z+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!zt&&re<=wt&&(L="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),zt&&v<tt&&(L="Core radius "+t(v)+" mm is below the selected "+tt+" mm minimum. Increase the diameter or change the light."),!L&&zt&&z<n*Wt*.94&&(L="Too short for one wrap. Choose at least "+Math.ceil(n*Wt)+" mm."),!L&&!zt&&z<Math.PI*wt*1.18&&(L="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let J=[],ot=L?0:z,ct=0,at=0,St=0,_t=0;if(ot&&zt)_t=Math.min(vt,ot*.29),at=Math.sqrt(ot*ot-_t*_t)/(n*Wt),ct=_t/at,St=Wt;else if(ot){let rt=W,ut=32;for(let yt=0;yt<28;yt++){let Et=(rt+ut)/2;e(wt,re,Et/n)>=ot?rt=Et:ut=Et}ct=rt,rt=wt,ut=re;for(let yt=0;yt<29;yt++){let Et=(rt+ut)/2;e(wt,Et,ct/n)<ot?rt=Et:ut=Et}St=(rt+ut)/2,at=(St-wt)/ct}if(ot){let rt=Math.max(96,Math.ceil(at*130),Math.ceil(ot/3.2));for(let ut=0;ut<=rt;ut++){let yt=ut/rt,Et=-Math.PI/2+n*at*(zt?yt:yt-1),xt=zt?Wt:wt+(St-wt)*yt;J.push([xt*Math.cos(Et),ht+xt*Math.sin(Et),yt*_t,Et,zt?Et:Et-Math.atan2(ct/n,xt)])}}let mt=[];if(Mt&&J.length){let rt=Math.max(2,Math.ceil(ot/jt)),ut=Math.min(13,ot/6);for(let yt=0;yt<rt;yt++){let Et=ut+yt*(ot-2*ut)/(rt-1),xt=ct/n;if(zt){let Tt=Et/ot,et=-Math.PI/2+n*at*Tt;mt.push([v*Math.cos(et),v*Math.sin(et),et,Tt*_t]);continue}let Nt=wt,Ut=St;for(let Tt=0;Tt<30;Tt++){let et=(Nt+Ut)/2;e(wt,et,xt)<Et?Nt=et:Ut=et}let $t=(Nt+Ut)/2,j=-Math.PI/2+($t-St)/xt;mt.push([$t*Math.cos(j),ht+$t*Math.sin(j),j-Math.atan2(xt,$t)])}}let Jt=!L&&(at<1.2||ct>30||!zt&&St<re*.78||zt&&_t<vt*.78);return{points:J,clips:mt,tower:zt,total:z,capacity:Kt,turns:t(at),pitch:t(ct),inner:Wt,outer:St,cy:ht,rise:_t,error:L,sparse:Jt,name:zt?"Continuous helix":"Centre-out spiral"}}function s(M,C,v){let B=(X,Z)=>[X[0]+Math.cos(X[4])*Z,X[1]+Math.sin(X[4])*Z];return[...M.map(X=>B(X,v)),...M.slice().reverse().map(X=>B(X,C))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,sideMargin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],sideMargin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],h=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],p=["No wire clips","Press-in clips","Locking covers"],u="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",m=M=>M?.joins?.length?M.runs.map((C,v)=>v+1+" \xB7 "+C.mm+" mm").join("   /   ")+". "+M.joins.length+" two-wire links \xB7 "+M.joins.map(C=>Math.ceil(d(C.path)-(M.join?2*M.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(M.join?2*M.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+p[M.wireHold]+".":"",d=M=>M.slice(1).reduce((C,v,B)=>C+Math.hypot(v[0]-M[B][0],v[1]-M[B][1]),0);function _(M,C){for(let v=1;v<M.length;v++){let B=M[v-1],X=M[v],Z=Math.hypot(X[0]-B[0],X[1]-B[1]);if(C<=Z&&Z>1e-8){let Y=Math.atan2(B[0]-X[0],X[1]-B[1]);return[B[0]+(X[0]-B[0])*C/Z,B[1]+(X[1]-B[1])*C/Z,0,Y,Y]}C-=Z}return M.at(-1)}function y(M,C){let v=[M[0]];for(let B=1;B<M.length;B++){let X=M[B-1],Z=M[B],Y=Math.hypot(Z[0]-X[0],Z[1]-X[1]);if(C<Y+1e-6){C>1e-4&&v.push(_([X,Z],C));break}v.push(Z),C-=Y}return v}function g(M,C){if(C.error||C.tower)return C;C.runs??=[{points:C.points,mm:C.total}],C.joins??=[],C.plugW=M.plugW,C.plugL=M.plugL,C.join=M.join,C.wireHold=M.wireHold,C.mounts=M.mounts,C.clips=[];for(let v of C.runs){let B=v.mm,X=B<23?1:Math.max(2,Math.ceil(B/M.clipStep)),Z=Math.min(13,B/4);if(M.mounts)for(let Y=0;Y<X;Y++){let[$,tt,,,ht]=_(v.points,X===1?B/2:Z+(B-2*Z)*Y/(X-1));C.clips.push([$,tt,ht])}}return C.entry=C.runs[0].points[0].slice(0,2),C.lead??=[C.entry,[0,C.entry[1]-M.tape/2-2]],C}function R(M,C,v){let{w:B,h:X,tape:Z,bend:Y,cut:$,spacing:tt,margin:ht,length:bt,join:Mt,plugW:jt,plugL:zt}=M,wt=v?([rt,ut])=>[-ut,rt]:rt=>rt,W=M.outline?.map(wt),re=(v?X:B)/2,Wt=(v?B:X)/2,vt=Math.max(Z/2+(M.mounts===2?4:M.mounts?2.45:.5),C&&Mt?jt/2+2:0),Ft=vt+(v?ht:M.sideMargin),Kt=vt+(v?M.sideMargin:ht),Ht=C?(Mt?zt:0)+Math.max(8,M.wireD+5+(M.wireHold===2?1.5:0)):0,z=2*(re-Ft-1),L=C?Math.max(16,2*vt+3):Math.max(2*Y,2*vt+1),J=Math.max(L,!C&&M.turnCount?Math.min(tt,z/M.turnCount):tt);if(z<J)return;let ot=new Map;function ct(rt){if(ot.has(rt))return ot.get(rt);let ut=-Wt,yt=Wt;if(W){let xt=[];for(let Nt=0;Nt<W.length;Nt++){let Ut=W[Nt],$t=W[(Nt+1)%W.length];(Ut[0]<=rt&&rt<$t[0]||$t[0]<=rt&&rt<Ut[0])&&xt.push(Ut[1]+($t[1]-Ut[1])*(rt-Ut[0])/($t[0]-Ut[0]))}xt.sort((Nt,Ut)=>Nt-Ut),ut=yt=0;for(let Nt=1;Nt<xt.length;Nt+=2)xt[Nt]-xt[Nt-1]>yt-ut&&(ut=xt[Nt-1],yt=xt[Nt])}let Et=[ut+Kt+Ht+(v?0:5),yt-Kt-Ht];return ot.set(rt,Et),Et}function at(rt,ut){let yt=-1/0,Et=1/0;for(let xt=Math.floor(rt-Ft);xt<=Math.ceil(ut+Ft);xt++){let[Nt,Ut]=ct(xt);yt=Math.max(yt,Nt),Et=Math.min(Et,Ut)}return[yt,Et]}let St=(rt,ut,yt=0)=>v?[ut,-rt,0,yt-Math.PI/2,yt-Math.PI/2]:[rt,ut,0,yt,yt],_t=Math.min(1e4,bt),mt=!C&&M.turnCount?M.turnCount+1:0,Jt=Math.floor(z/J+1e-8)+1;if(!(mt>Jt))for(let rt=mt||Jt;rt>=(mt||2);rt--){let ut=C?Math.min(z/(rt-1),J*1.17):J,yt=ut/2,Et=Array.from({length:rt},(gt,At)=>{let ne=(rt-1-2*At)*yt,[Lt,Ot]=at(ne,ne);return{x:ne,lo:Lt,hi:Ot}}),xt=0,Nt=[],Ut=[],$t,j=!1;if(C){if(Mt&&M.plugH>M.clearHeight-.5)return;for(let Lt=0;Lt<rt-1;Lt++){let Ot=Et[Lt],Yt=Et[Lt+1],Pt=at(Yt.x,Ot.x);Lt%2?Ot.lo=Yt.lo=Pt[0]:Ot.hi=Yt.hi=Pt[1]}let gt=Math.floor((_t+1e-5)/$);if(gt<rt)continue;let At=Et.map(Lt=>Math.floor((Lt.hi-Lt.lo+1e-5)/$));if(At.some(Lt=>Lt*$<Math.max(12,Mt?16:10))||(xt=At.reduce((Lt,Ot)=>Lt+Ot,0)*$,xt>_t*1.3&&rt>2))continue;let ne=gt;for(let Lt=0;Lt<rt;Lt++){let Ot=Et[Lt],Yt=Math.min(At[Lt],Math.floor(ne/(rt-Lt)));ne-=Yt;let Pt=t(Yt*$);if(Pt<12){j=!0;break}let It=(Ot.hi+Ot.lo-Pt)/2,Ne=[St(Ot.x,It),St(Ot.x,It+Pt)];if(Lt%2){Ne.reverse();for(let Un of Ne)Un[4]+=Math.PI}if(Nt.push({points:Ne,mm:Pt}),!Lt)continue;let Ae=Nt[Lt-1].points.at(-1),Ze=Ne[0],pn=Lt%2?1:-1,Xi=(Mt?zt:0)+5.5,qn=(Un,_r)=>[Un[0]+(v?_r*pn:0),Un[1]+(v?0:_r*pn)],Zn=qn(Ae,Xi),En=qn(Ze,Xi),Yi=[(Zn[0]+En[0])/2,(Zn[1]+En[1])/2,Math.atan2(En[1]-Zn[1],En[0]-Zn[0])-Math.PI/2];Ut.push({path:[Ae.slice(0,2),Zn,En,Ze.slice(0,2)],mid:Yi,sockets:Mt?[Ae,Ze].map(Un=>[...qn(Un,zt/2),v?-Math.PI/2:0]):[]})}if(j)continue}else{let gt=[],At=0;for(let Ot=0;Ot<rt;Ot++){let Yt=Et[Ot],Pt=Et[Ot+1],It=Ot%2?-1:1,Ne=Ot?gt.at(-1):St(Yt.x,Yt.lo),Ae=It===1?Yt.hi:Yt.lo;if(Pt){let[Ze,pn]=at(Pt.x,Yt.x);Ae=It===1?pn-yt:Ze+yt}if(It*(Ae-(v?Ne[0]:Ne[1]))<4){j=!0;break}if(Ot||gt.push(Ne),gt.push(St(Yt.x,Ae,Ot%2?Math.PI:0)),Pt)for(let Ze=1;Ze<=96;Ze++){let pn=Math.PI*Ze/96;gt.push(St(Yt.x-yt+yt*Math.cos(pn),Ae+It*yt*Math.sin(pn),It*pn+(It===1?0:Math.PI)))}Pt&&(At=d(gt))}if(j)continue;xt=d(gt);let ne=t(Math.floor((Math.min(_t,xt)+1e-7)/$)*$),Lt=Math.max(0,At+4-ne);if(Lt>0){let Ot=v?0:1;if(Lt>gt[1][Ot]-gt[0][Ot]-4)continue;gt[0][Ot]+=Lt,xt-=Lt}if(!mt&&(ne<Math.max(20,xt*.56)||rt>2&&_t<xt*.92))continue;Nt=[{points:y(gt,ne),mm:ne}]}let Tt=t(Nt.reduce((gt,At)=>gt+At.mm,0)),et=Nt[0].points[0];$t=[et.slice(0,2)];let dt=Math.max(1,Math.ceil(Math.abs(et[0])/3));for(let gt=0;gt<=dt;gt++){let At=et[0]*(1-gt/dt),ne=-M.h/2;if(M.outline){let Lt=1/0;for(let Ot=0;Ot<M.outline.length;Ot++){let Yt=M.outline[Ot],Pt=M.outline[(Ot+1)%M.outline.length];Yt[0]!==Pt[0]&&(At-Yt[0])*(At-Pt[0])<=0&&(Lt=Math.min(Lt,Yt[1]+(Pt[1]-Yt[1])*(At-Yt[0])/(Pt[0]-Yt[0])))}Number.isFinite(Lt)&&(ne=Lt)}$t.push([At,ne+4.4])}M.outline||($t=[$t[0],$t[1],$t.at(-1)]);let Dt=Math.max(...Nt.flatMap(gt=>gt.points.map(At=>Math.max(Math.abs(At[0]),Math.abs(At[1])))));return{runs:Nt,joins:Ut,lead:$t,total:Tt,points:Nt[0].points,clips:[],capacity:t(xt),outer:Dt,inner:0,cy:0,turns:C?0:rt-1,pitch:t(ut),horizontal:v,rows:rt,error:"",sparse:ut>45||z-(rt-1)*ut>ut||Tt<xt*.83,name:C?"Cut & Join":"Serpentine"}}}function A(M){let C={...o,sideMargin:M.margin??4,...M},v=C.bend,B=C.cy||0;if(!Number.isInteger(C.turnCount)||C.turnCount<0||C.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(C.core!=null)return r(C);let X=Math.min(C.sideMargin,C.margin)-4+(C.mounts===2?2:0),Z=C.sideMargin+1+C.tape/2+(C.mounts===2?2:0),Y=Z+C.margin-C.sideMargin,$=C.radius-X;function tt(Mt){let jt=Mt?Math.max(1.05,Math.max(C.w,C.h)/Math.min(C.w,C.h)):1,zt=Math.min(jt,Math.max(1,($-3)/(v+1))),wt=C.w>=C.h?zt:1,W=C.h>C.w?zt:1;if(Mt&&zt<1.03)return;let re=Mt?(v+1)*zt:v,Wt=Math.min($,(C.w/2-Z)/wt,(C.h/2-Y-Math.abs(B))/W);if(C.outline&&(Mt||C.sideMargin!==C.margin))for(let[Ft,Kt]of C.outline){let Ht=Ft/wt,z=(Kt-B)/W,L=Math.hypot(Ht,z);Wt=Math.min(Wt,L-Math.hypot(Z*Ht,Y*z)/Math.max(.001,L))}let vt=r({...C,bend:re,radius:Wt,clear:C.mounts===2?9:5.25,...C.turnCount?{sx:wt,sy:W}:{}});if(!vt.error){if(Mt&&!C.turnCount){let Ft=vt.points.map(([z,L])=>[wt*z,W*(L-B)+B,0,0,0]),Kt=d(Ft),Ht=d(vt.points);if(vt.total=t(Math.floor(Math.min(C.length,1e4,Kt)/C.cut)*C.cut),!vt.total||vt.total<Kt*.5)return;vt.points=y(Ft.reverse(),vt.total);for(let z=0;z<vt.points.length;z++){let L=vt.points[Math.max(0,z-1)],J=vt.points[Math.min(z+1,vt.points.length-1)];vt.points[z][4]=Math.atan2(L[0]-J[0],J[1]-L[1])}return vt.capacity=Math.floor(vt.capacity*Kt/Ht),vt.outer=Math.max(...vt.points.map(z=>Math.hypot(z[0],z[1]-B))),vt.name="Oval",vt.turns=t(vt.turns*vt.total/Kt),vt}vt.points.reverse();for(let Ft of vt.points)Ft[4]+=Math.PI;if(C.turnCount)for(let Ft=0;Ft<vt.points.length;Ft++){let Kt=vt.points[Math.max(0,Ft-1)],Ht=vt.points[Math.min(vt.points.length-1,Ft+1)];vt.points[Ft][4]=Math.atan2(Kt[0]-Ht[0],Ht[1]-Kt[1])}return vt}}let ht=C.kind==="round"?1:C.kind==="oval"?2:3,bt=C.routing?[C.routing]:[...new Set([ht,3,1])];for(let Mt of bt){let jt=C.axis?[C.axis===2]:[C.w>C.h*1.25,C.w<=C.h*1.25],zt;for(let wt of Mt<3?[!1]:jt){let W=Mt<3?tt(Mt===2):R(C,Mt===4,wt);if(W){if(W.style=Mt,Mt!==3||C.routing!==3||C.axis)return g(C,W);(!zt||W.turns>zt.turns||W.turns===zt.turns&&Math.abs(W.pitch-C.spacing)<Math.abs(zt.pitch-C.spacing))&&(zt=W)}}if(zt)return g(C,zt)}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:C.turnCount&&C.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":C.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let T=new WeakMap;function D(M,C,v,B){let X=T.get(M);if(!X){X=[];for(let Y of M.runs){let $=Math.ceil(Y.mm/3);for(let tt=0;tt<$;tt++)X.push([..._(Y.points,(tt+.5)*Y.mm/$).slice(0,2),Y.mm/$])}T.set(M,X)}let Z=0;for(let[Y,$,tt]of X){let ht=B+(C-Y)**2+(v-$)**2;Z+=tt/(ht*Math.sqrt(ht))}return Z}function S(M){return M.error||M.puck?M.error||M.name:M.name+" \xB7 "+M.total+" mm"+(M.joins?.length?" \xB7 "+M.runs.length+" sections":" in one piece")+(M.rows?" \xB7 "+M.rows+(M.horizontal?" rows":" columns"):" \xB7 "+M.turns+" turns")+(M.style===3?" \xB7 "+M.turns+(M.turns===1?" turn":" turns"):"")+" \xB7 "+M.pitch+" mm pitch"+(M.clips.length?" \xB7 "+M.clips.length+" mounts":" \xB7 adhesive only")}function w(M,C){return(C?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+m(C)+" "+u+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(M.mounts?h[M.mounts]+". Test a sample first. "+(M.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+M.clipLift+" mm headroom and "+M.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function P(M,C,v=1){if(!M.runs?.length)return"";let B=(Z,Y,$)=>'<polyline points="'+Z.map(([tt,ht])=>t(tt)+","+t(-ht)).join(" ")+'" fill="none" stroke="'+Y+'" stroke-width="'+$+'" stroke-linejoin="round"/>',X=B(M.lead,"#1ea7a4",2.7);for(let Z of M.joins){X+=B(Z.path,"#1ea7a4",2.8);for(let[Y,$,tt]of Z.sockets)X+='<rect x="'+-M.plugW/2+'" y="'+-M.plugL/2+'" width="'+M.plugW+'" height="'+M.plugL+'" fill="#758ca8" transform="translate('+Y+" "+-$+") rotate("+-tt*180/Math.PI+')"/>';M.wireHold&&(X+='<circle cx="'+Z.mid[0]+'" cy="'+-Z.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let Z of M.runs)X+=B(Z.points,"#efaf50",C)+B(Z.points,"#ffde95",C*.55);for(let[Z,[Y,$,tt]]of M.clips.entries())for(let ht of M.mounts===3?[Z%2?-1:1]:[-1,1]){let bt=[M.mounts===2?0:C/2-.45,C/2+1.6].map(Mt=>[Y+ht*Mt*Math.cos(tt),$+ht*Mt*Math.sin(tt)]);X+=B(bt,"#7893aa",2.1)}return M.joins.length&&M.runs.forEach((Z,Y)=>{let $=Z.points[0],tt=Z.points.at(-1),ht=Math.min(8,Math.max(4,6/v));X+='<g transform="translate('+($[0]+tt[0])/2+" "+-($[1]+tt[1])/2+')"><circle r="'+ht+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+ht*1.35+'" y="'+.45*ht+'">'+(Y+1)+"</text></g>"}),X}let O="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",x={cozy:"https://www.amazon.de/dp/B0G8ZHQ8XF",strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function b(M){return M?[[x.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[x.cozy,"Cozylady \xB7 5 \xD7 12 mm \xB7 Amazon.de","Check side bending, minimum radius and cut marks on your reel."],[x.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[x.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[x.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let U="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",V="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function E(M,C,v=.32,B=.38){let X=M/2+.38,Z=.1+C+v;return[[X,0],[X,Z],[X-.38-B,Z+.38+B],[X-.38-B,Z+.63+B],[X+.08,Z+1.8]].map(([Y,$])=>[Y,X+1.35,$])}let f={cozy:{width:5,height:12},standard:{width:6,height:12}};function I(M,C,v=!1){if(C==="dense")return{routing:3,spacing:20,bend:10,turnCount:0};let B=f[C];return v?{flatW:B.width,flatH:B.height}:{tape:B.width,tapeH:B.height}}function N(M,C=!1){let v=(B,X)=>'<button type="button" class="custom wide" data-'+(M?"diy-strip":"art-strip")+'="'+B+'">'+X+"</button>";return C?'<p class="sub">20 mm centres require a 10 mm centreline radius. Use only if your strip allows this bend. Check the actual pitch below.</p>'+v("dense","My strip allows R10 \xB7 use 20 mm centres"):'<div class="stripChoices">'+v("cozy","Cozylady \xB7 5 \xD7 12 mm")+v("standard","6 \xD7 12 mm")+"</div>"}return{stripPreset:I,stripButtons:N,flux:D,options:o,limits:a,stripLimits:l,layouts:c,mountNames:h,wireNames:p,details:m,diagram:P,alt:u,flat:A,plan:r,stripPoly:s,label:S,note:O,hardware:x,supplies:b,guide:U,caution:V,tab:E,fitting:w}})();var $s=["Rounded","Flat","Lotus","Pointed"],_n=Math.PI,wr=(n,t,e)=>Math.max(t,Math.min(e,n)),uh={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};function Sr(n){let t=wr(Math.round(n.fanBlades??12),10,15),e=wr(n.fanAngle??140,120,160)*_n/180,i=wr(n.fanR??160,100,230),r=n.lo,s=Math.max(n.hi,r+.25),o=s+.35,a=o-.12,l=Math.min(s,a-.4),c=e/t,h=Math.max(.3*i,46),p=c/2+.6/h,u=Array.from({length:t},(I,N)=>(N-(t-1)/2)*c),m=Math.floor((t-1)/2),d=[m];for(let I=1;d.length<t;I++)m+I<t&&d.push(m+I),m-I>=0&&d.push(m-I);let _=[];d.forEach((I,N)=>_[I]=N);let y=4.5,g=6.5,R=2.25,A=24,T=37,D=Math.min(e/2+.6/h,_n/2),S=i*Math.sin(D),w=h*Math.cos(D),P=2*S,O=i-w,x=t*o,b=I=>Math.max(y,I*Math.tan(p)),U=2*i*Math.tan(p),V=i+g,E=Math.max(64,x+36,.34*(i+30)),f=n.fanStand!==!1;return{n:t,A:e,R:i,lo:r,hi:s,T:o,lugT:a,tStick:l,sigma:c,alpha:p,r0:h,angle:u,order:d,layer:_,c:m,stickHW:y,lugR:g,hole:R,rc:A,ra:T,X:S,yb:w,W:P,H:O,S:x,hw:b,bladeW:U,bladeL:V,depth:E,stand:f,tip:wr(Math.round(n.fanTip??0),0,3),width:Math.max(P,f?2*(T+30):0),height:i+(f?16.5:g),thick:f?E:x+8}}function dh(n){let t=Sr(n),e=[];return t.bladeL>250&&e.push("A blade is longer than a 256 mm plate. Reduce the fan radius."),e}function lf(n,t){let e=Math.min(1,Math.abs(t));return n===1?0:n===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(e+.6)**2))):n===3?.8*e:1-Math.sqrt(1-e*e)}function Ks(){let n=[],t=[];return{v:n,t,add:(e,i,r)=>(n.push(e,i,r),n.length/3-1),tri:(e,i,r)=>{t.push(e,i,r)},quad(e,i,r,s){t.push(e,i,r,e,r,s)},done(e={}){return hf({v:new Float32Array(n),t:new Uint32Array(t),...e})}}}function cf({v:n,t}){let e=0;for(let i=0;i<t.length;i+=3){let r=3*t[i],s=3*t[i+1],o=3*t[i+2];e+=n[r]*(n[s+1]*n[o+2]-n[s+2]*n[o+1])-n[r+1]*(n[s]*n[o+2]-n[s+2]*n[o])+n[r+2]*(n[s]*n[o+1]-n[s+1]*n[o])}return e/6}function hf(n){if(cf(n)<0)for(let t=0;t<n.t.length;t+=3){let e=n.t[t+1];n.t[t+1]=n.t[t+2],n.t[t+2]=e}return n}function uf(n,t){let e=new Float32Array(n.v.length);for(let i=0;i<e.length;i+=3){let r=t(n.v[i],n.v[i+1],n.v[i+2]);e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2]}return{...n,v:e}}function us(n){let t=0,e=0;for(let l of n)t+=l.v.length,e+=l.t.length;let i=new Float32Array(t),r=new Uint32Array(e),s=n.every(l=>l.th)?new Float32Array(t/3):null,o=0,a=0;for(let l of n){i.set(l.v,o),s&&s.set(l.th,o/3);for(let c=0;c<l.t.length;c++)r[a+c]=l.t[c]+o/3;o+=l.v.length,a+=l.t.length}return s?{v:i,t:r,th:s}:{v:i,t:r}}function js(n,t,e,i=(r,s,o)=>[r,s,o]){let r=Ks(),s=n.length,o=n.map(([l,c])=>r.add(...i(l,c,t))),a=n.map(([l,c])=>r.add(...i(l,c,e)));for(let l=1;l+1<s;l++)r.tri(o[0],o[l+1],o[l]),r.tri(a[0],a[l],a[l+1]);for(let l=0;l<s;l++){let c=(l+1)%s;r.quad(o[l],o[c],a[c],a[l])}return r.done()}function Ei(n,t,e,i,r,s){let o=i-e>2*_n-1e-6,a=Math.max(2,Math.ceil((i-e)/(_n/36))),l=Ks(),c=[];for(let p=0;p<=a-(o?1:0);p++){let u=e+(i-e)*p/a,m=Math.sin(u),d=Math.cos(u);c.push([l.add(n*m,n*d,r),l.add(t*m,t*d,r),l.add(t*m,t*d,s),l.add(n*m,n*d,s)])}let h=c.length;for(let p=0;p<(o?h:h-1);p++){let u=c[p],m=c[(p+1)%h];for(let d=0;d<4;d++){let _=(d+1)%4;l.quad(u[d],u[_],m[_],m[d])}}if(!o){let p=c[0],u=c[h-1];l.quad(p[3],p[2],p[1],p[0]),l.quad(u[0],u[1],u[2],u[3])}return l.done()}function ch(n){let t=Ks(),e=n.map(({z:o,pts:a})=>a.map(([l,c])=>t.add(l,c,o))),i=e[0].length;for(let o=0;o+1<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i;t.quad(e[o][a],e[o][l],e[o+1][l],e[o+1][a])}let r=e[0],s=e[e.length-1];for(let o=1;o+1<i;o++)t.tri(r[0],r[o+1],r[o]),t.tri(s[0],s[o],s[o+1]);return t.done()}function hh(n,t=0,e=40){let s=t*.95,o=[];for(let a=0;a<e;a++){let l=2*_n*(a+.5)/e,c=Math.cos(l),h=Math.sin(l),p=s*c,u=-p+Math.sqrt(Math.max(0,p*p-(s*s-n*n)));Math.abs(h)>1e-9&&(u=Math.min(u,1.6/Math.abs(h))),t&&c*t<-1e-9&&(u=Math.min(u,(s*t-.5)/Math.abs(c))),o.push([s+u*c,u*h])}return o}function df(n,t,e,i,r=.5){let{R:s,alpha:o,r0:a,lo:l,hi:c,tStick:h,hw:p,W:u,H:m,yb:d}=t,_=3.4,y=s*Math.sin(o),g=Math.tan(o),R=t.angle[e],A=Math.sin(R),T=Math.cos(R),D=Math.max(6,2*Math.round(Math.min(360,2*y/r)/2)),S=Math.max(24,Math.round(Math.min(1800,(s-_)/r))),w=M=>(s-lf(t.tip,M)*y)/Math.sqrt(1+M*M*g*g),P=(M,C)=>{if(!i)return 1;let v=M*T+C*A,B=-M*A+C*T,X=wr((v+u/2)/u,0,1)*(i.w-1),Z=wr(1-(B-d)/m,0,1)*(i.h-1),Y=Math.min(i.w-2,X|0),$=Math.min(i.h-2,Z|0),tt=X-Y,ht=Z-$,bt=$*i.w+Y;return((1-ht)*((1-tt)*i.p[bt]+tt*i.p[bt+1])+ht*((1-tt)*i.p[bt+i.w]+tt*i.p[bt+i.w+1]))/255},O=Ks(),x=[],b=[],U=(M,C)=>{let v=2*M/D-1,B=_+(w(v)-_)*C/S;return[v*p(B),B]};for(let M=0;M<=S;M++){let C=[];for(let v=0;v<=D;v++){let[B,X]=U(v,M),Z=Math.hypot(B,X)<a?h:l+(c-l)*(1-P(B,X));C.push(O.add(B,X,Z)),b.push(Z)}x.push(C)}for(let M=0;M<S;M++)for(let C=0;C<D;C++)O.quad(x[M][C],x[M][C+1],x[M+1][C+1],x[M+1][C]);let V=new Map,E=(M,C)=>{let v=M+"/"+C,B=V.get(v);if(B===void 0){let[X,Z]=U(M,C);B=O.add(X,Z,0),b.push(b[C*(D+1)+M]),V.set(v,B)}return B},f=[];for(let M=0;M<D;M++)f.push([M,0]);for(let M=0;M<S;M++)f.push([D,M]);for(let M=D;M>0;M--)f.push([M,S]);for(let M=S;M>0;M--)f.push([0,M]);for(let M=0;M<f.length;M++){let[C,v]=f[M],[B,X]=f[(M+1)%f.length];O.quad(E(C,v),E(B,X),x[X][B],x[v][C])}for(let M=1;M<S-1;M++)O.quad(E(0,M),E(0,M+1),E(D,M+1),E(D,M));for(let M=0;M<D;M++)O.tri(E(0,1),E(M+1,0),E(M,0));O.tri(E(0,1),E(D,1),E(D,0)),O.tri(E(0,S-1),E(D,S),E(D,S-1));for(let M=D-1;M>=0;M--)O.tri(E(0,S-1),E(M,S),E(M+1,S));let I=O.done({th:new Float32Array(b)}),N=Ei(t.hole,t.lugR,0,2*_n,0,t.lugT);return N.th=new Float32Array(N.v.length/3).fill(h),us([I,N])}var ff=(n,t,e)=>{let i=Math.sin(t),r=Math.cos(t);return uf(n,(s,o,a)=>[s*r+o*i,-s*i+o*r,a+e])};function pf(n){let t=n.S+.4,e=s=>hh(s),i=(s,o)=>hh(s,o),r=[ch([{z:-2.2,pts:e(4.6)},{z:0,pts:e(4.6)},{z:0,pts:e(2)},{z:t-5,pts:e(2)}])];for(let s of[1,-1])r.push(ch([{z:t-5.3,pts:i(2,s)},{z:t,pts:i(2,s)},{z:t,pts:i(1.6,s)},{z:t+2.3,pts:i(1.6,s)},{z:t+2.3,pts:i(2.1,s)},{z:t+5,pts:i(1.35,s)}]));return us(r)}var mf=n=>Ei(1.8,5.2,0,2*_n,n.S+.55,n.S+2.55);function gf(n){let{n:t,angle:e,layer:i,T:r,tStick:s,rc:o,c:a,sigma:l}=n,c=Math.max(n.alpha,Math.asin(n.stickHW/(o-3.5)))+.5/o,h=7/o,p=o-3.5,u=o+3.5,m=[Ei(4.95,8.8,0,2*_n,-2.2,0),Ei(8.2,u+.5,e[0]-c-h,e[t-1]+c+h,-2.2,0)];for(let d=0;d<t;d++){let _=(i[d]+1)*r-.3,y=i[d]*r+s;if(d>=a){let g=e[d]+c,R=d===t-1;m.push(Ei(p,u,g,R?g+h:g+l,-.2,R?y+1.2:_)),R&&m.push(Ei(p,u,g-.9/o,g+.02,y+.2,y+1.2))}if(d<=a){let g=e[d]-c,R=d===0;m.push(Ei(p,u,R?g-h:g-l,g,-.2,R?y+1.2:_)),R&&m.push(Ei(p,u,g-.02,g+.9/o,y+.2,y+1.2))}}return us(m)}function ba(n,t,e){let i=n.angle[t],r=Math.sign(i)||1,s=r*n.hw(e),o=Math.sin(i),a=Math.cos(i);return[s*a+e*o,-s*o+e*a]}function yf(n){let i=[],r=Math.min(2.4,n.T-.5),s=n.S/2;for(let h of[0,n.n-1]){let p=ba(n,h,n.ra-5),u=ba(n,h,n.ra+5),[m,d]=p[0]<u[0]?[p,u]:[u,p],_=n.layer[h]*n.T-.4,y=n.layer[h]*n.T+n.tStick+.4,g=[[m[0],-12.5-.5],[d[0],-12.5-.5],[d[0],d[1]-.3],[m[0],m[1]-.3]],R=[[m[0],-12.5-.5],[d[0],-12.5-.5],[d[0],d[1]+8],[m[0],m[1]+8]];i.push(js(g,_-r,y+r),js(R,_-r,_),js(R,y,y+r))}let o=Math.max(...[0,n.n-1].map(h=>Math.abs(ba(n,h,n.ra+5)[0])))+14,a=n.depth/2,l=10,c=[];for(let[h,p,u]of[[o-l,a-l,0],[-o+l,a-l,_n/2],[-o+l,-a+l,_n],[o-l,-a+l,1.5*_n]])for(let m=0;m<=8;m++){let d=u+_n/2*m/8;c.push([h+l*Math.cos(d),p+l*Math.sin(d)])}return i.push(js(c,-12.5-4,-12.5,(h,p,u)=>[h,u,s+p])),us(i)}function fh(n,t,e=4){let i=Sr(n),r=[];for(let a=0;a<i.n;a++)r.push({...ff(df(n,i,a,t,e),i.angle[a],i.layer[a]*i.T),idx:3});let s=[{...us([pf(i),mf(i)]),idx:0},{...gf(i),idx:0}],o=[{name:"Fan blades",zone:"picture",idx:3,pieces:r},{name:"Pin, cap and clip",zone:"rear",idx:0,pieces:s}];return i.stand&&o.push({name:"Fan stand",zone:"foot",idx:0,pieces:[{...yf(i),idx:0}]}),o}function ph(n){let t=Sr(n);return`LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${t.n} separate blades, radius ${t.R} mm, opening ${Math.round(t.A*180/_n)}\xB0, ${$s[t.tip].toLowerCase()} blade tips.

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
`}var oi={globeBase:55,lunaTop:0,lunaPhoto:1,photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:!0},cn=["Halo","Orbit","Luna","Globe","Fan"],Cn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],bn=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],Pn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Js=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],ds=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function hn(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?ds[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var Oe=Math.PI,mh=n=>n*Oe/180,Ma=(n,t)=>[n*Math.cos(mh(t)),n*Math.sin(mh(t))],ve=n=>+n.toFixed(2),Kn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function xf(n,t,e){let i=n.teaD/2+.4,r=n.teaD+7.8,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/r))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(s,n.teaCount||o)),l=a>1?Math.max(r,Math.min(100,t/a,(e-12-r)/(a-1))):0;return{r:i,pitch:r,max:s,count:a,clipped:n.teaCount>s,centres:Array.from({length:a},(c,h)=>(2*h+1-a)*l/2)}}function gh(n){return n.shape===3?{...n,frame:!1,fastener:1}:n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}var Zi=n=>n.shape===2||n.shape===3;function Te(n){if(n.shape===4){let M=Sr(n);return{...Te({...n,shape:0,kit:1,frame:!0,w:M.W,h:M.H}),fan:M,tea:null,route:{puck:!0,name:"No built-in light",points:[],total:0,error:""},total:0,cutError:"",lightWidth:M.W,lightHeight:M.H}}let t=Zi(n),e=n.shape===1,i=t||e,r=t?n.diam:e?n.d:n.w,s=n.shape===3,o=r/2-Math.max(n.hi,n.edge),a=Math.min(.83*o,Math.max(n.kit===1?36.7:n.kit===2?11+(n.teaD+7.8)/2:n.bend+2.6+n.gap+n.ledH,r*(n.globeBase??55)/200-n.edge)),l=s?Oe-Math.asin(a/o):0,c=s?12-o*Math.cos(l):n.tall,h=s?c+r/2:t?n.tall:e?r:n.h,p=s?a+n.edge:r/2,u=p+9,m=s?u:i?Math.max(58,p+(t?9:13)):Math.max(55,p+13),d=i?m:Math.max(56,h/2+13),_=m,y=-12.5,g=i?[53,115,180,245,307].map(M=>Ma(m-(t?5.8:6.45),M)):[[-m+16,d-6.5],[m-16,d-6.5],[-m+16,-d+6.5],[m-16,-d+6.5],[-m+6.5,0]],R=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(M=>[...Ma(m-5.8,M),M]):[[m-5.8,d-20,0],[m-5.8,-d+20,0],[-m+5.8,d-20,180],[-m+5.8,-d+20,180],[-m*.5,d-5.8,90],[m*.59,-d+5.8,270]];n.fastener||(g=[]);let A=t?n.tape:n.flatW,T=t?n.ledH:n.flatH,D=3.7+(n.kit||t?8:Math.max(8,T))+n.gap,S=D+1,w=S+n.edge+.23,P=w+3.45,O=26+y,x=O+h,b=p-n.edge,U=b-1.6,V=U-1-n.gap-n.ledH,E=()=>0,f=0,I=n.kit===2?xf(n,t?2*b:r,t?2*(b-5):r):null,N=I?{puck:!0,tea:!0,name:I.count+" \xD7 LED tea light"+(I.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:I.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&U-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:r,h,kind:e?"round":"rect",outline:e?Array.from({length:180},(M,C)=>Ma(p,2*C)):null,clearHeight:D-3.6,radius:Math.min(r,h)/2-5-A/2,core:t?V+.21:null,height:c-24,tape:A,thick:T,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{globe:s,orb:o,angle:l,towerH:c,tea:I,latches:R,tape:A,thick:T,lift:y,route:N,w:r,h,A:m,B:d,X:_,R:p,capA:u,tube:t,circle:e,round:i,posts:g,dz:D,D:S,C:w,F:P,zi:O,zt:x,ri:b,rd:U,rt:V,total:N.total,cutError:N.error,bulge:E,swell:f,lightWidth:s?2*Oe*o:t?2*Oe*(b+.7*f):r,lightHeight:s?l*o:h}}function Ai(n,t=!1){if(n.shape===4){let g=Sr(n),R=Math.ceil(Math.max(g.bladeL,g.stand&&!t?2*(g.ra+30):0));return{large:R>256,near:R>244,span:R}}let e=Te(n),{tube:i,circle:r,A:s,B:o,w:a,h:l,zt:c}=e,h=!i&&n.vertical,p=i?Math.max(a,l):h?Math.max(a,l+(r&&n.brace?3:0)):Math.max(a,l),u=i?Math.max(2*s+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*s+(n.stand===7?r?16:24:0),2*o),m=n.stand>=8&&n.stand!==11?i?2*(s+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,d=Math.ceil(Math.max(p,t?0:Math.max(u,m))),_=d>256,y=d>244||n.colour&&l>144&&!r;return{large:_,near:y,span:d}}var fs=["Classic","Balanced","Rich"];function ps(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var yh=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function xh(n){return fs[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Qs(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,r=n.yellow??1,s=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(h,p,u,m){let d=Math.max(h,p,u),_=n.ink,y=s*Math.log((d+l)/(h+l)),g=o*Math.log((d+l)/(p+l)),R=a*Math.log((d+l)/(u+l));y=Math.min(5,y*_*e),g=Math.min(7,g*_*i),R=Math.min(7,R*_*r);let A=7/Math.max(7,y+g+R),T=Math.min(5,Math.floor(y*A+m)),D=Math.max(T,Math.floor((y+g)*A+m)),S=Math.min(7,Math.floor((y+g+R)*A+m));return T+8*(D-T)+64*(S-D)}}var Jn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,ji=n=>Math.round(n*100),Ci=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function vh(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(r=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(r))}function wa(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:r="",leadTime:s="",shopUrl:o=""}=n;if(i!==null&&!Jn(i)||!Array.isArray(e)||!e.length||!e.every((d,_)=>d&&Number.isInteger(d.upToMm)&&d.upToMm>(_?e[_-1].upToMm:79)&&d.upToMm<=350&&Jn(d.printAndAssembly)&&Jn(d.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let d of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[d]=n[d]??null,a[d]!==null&&!Jn(a[d]))return null;for(let d of["extraPhoto","photoDisc","extraFinish","joinLabour"])if(a[d]=n[d]===void 0?0:n[d],a[d]!==null&&!Jn(a[d]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!Jn(l)||!Jn(c)||l+c>100)return null;Object.assign(a,{framePercent:l,standPercent:c});let{discountPercent:h=0,minimumPrice:p=0,roundTo90:u=!1,maxOrderMm:m=230}=n;if(!Jn(m)||!m||!Jn(h)||h>100||!Jn(p)||typeof u!="boolean")return null;if(Object.assign(a,{discountPercent:h,minimumPrice:p,roundTo90:u,maxOrderMm:m}),typeof s=="string"&&(a.leadTime=s.trim().slice(0,100)),t==="quote"){if(r!==""&&!vh(r))return null;if(a.contactEmail=r,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let d=new URL(n.orderEndpoint);(d.protocol==="https:"||d.protocol==="http:"&&d.hostname==="localhost")&&!d.username&&!d.password&&(a.orderEndpoint=d.href)}catch{}}else try{let d=new URL(o);if(d.protocol!=="https:"||d.username||d.password)return null;a.shopUrl=d.href}catch{return null}return a}function to(n,t){let{w:e,h:i,stand:r,frame:s,shade:o,colour:a,power:l,holder:c,teaCount:h,total:p,problem:u}=t,m=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>m+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+m/10+" cm in any direction. This design is "+t.size.map(x=>+(x/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let d=n.tiers.find(x=>Math.max(e,i)<=x.upToMm);if(u||!d)return{reason:u||"This size needs an individual quote.",total:null,items:[]};let _=[];function y(x,b,U=""){_.push({label:x,value:b,note:U})}let g=ji(d.printAndAssembly),R=Math.round(g*n.standPercent/100),A=o?0:Math.round(g*n.framePercent/100);y(o?"Shade & assembly":"Lithophane & assembly",g-R-A,"Up to "+d.upToMm+" mm"),s&&!o&&y("Printed frame",A,s),r&&y(r+" stand",R),a&&y("Full-colour lithophane",ji(d.colourExtra));let T=(x,b,U)=>{U>0&&n[b]!==void 0&&n[b]!==0&&y(U+" \xD7 "+x,n[b]===null?null:U*ji(n[b]))};T("Additional photo setup","extraPhoto",(t.photoCount??1)-1),T("Luna photo disc","photoDisc",t.disc?1:0),T("Additional finish colour","extraFinish",(t.finishes??1)-1),l===0&&T("LED join assembly","joinLabour",t.route?.joins?.length);let D=_.reduce((x,b)=>x+(b.value??0),0),S=(x,b,U=1,V="")=>y(x,b===null?null:U*ji(b),V);if(l===0){let x=Math.max(1,Math.ceil(p/2e3));S(x+" \xD7 USB strip kit",n.stripAtCost,x,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let b=t.route?.joins?.length||0;b&&(S(b+" \xD7 two-wire link",n.wireLinkAtCost??null,b,"Cut & Join"),t.route.join&&S(2*b+" \xD7 connector end",n.connectorAtCost??null,b*2,"Check compatibility"))}else if(l===1)S("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)S("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)S(h+" \xD7 LED tea light"+(h===1?"":"s"),n.teaAtCost,h,n.teaAtCost===null?"":Ci(ji(n.teaAtCost))+" each \xB7 flameless");else if(l===3)y("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let w=_.some(x=>x.value===null),P=Math.round(D*(n.discountPercent??0)/100);P&&y("Discount",-P,n.discountPercent+"% off printing and assembly");let O=()=>_.reduce((x,b)=>x+(b.value??0),0);if(!w){let x=ji(n.minimumPrice??0)-O();x>0&&y("Minimum price adjustment",x);let b=n.roundTo90?(90-O()%100+100)%100:0;b&&y("Rounding",b)}return{printing:D,items:_,incomplete:w,total:O(),reason:""}}function _h(n,t,e,i=!1,r){let s=t.photoEdits?.length||0;if(e.fan)return to(n,{size:r,photoCount:s,w:e.w,h:e.h,power:3,colour:0,stand:e.fan.stand?"Fan":"",frame:"Pin, cap and clip",problem:""});let o=hn(t),a=new Set([...e.tea&&!t.frame?[]:o.slice(0,t.style===1?t.pin:t.style===2?t.tide:1),o[t.matchBase?0:t.standInk]]).size;return to(n,{photoCount:s,finishes:a,disc:t.shape===2&&!!t.lunaTop&&!e.tea,size:r,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?Pn:Cn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function eo(n,t,e){if(t.fan){let h=t.fan,p="Fan \xB7 "+Math.round(h.W)+" \xD7 "+Math.round(h.H)+" mm",u=h.stand?"Fan stand":"";return{title:p,stand:u,colours:[hn(n)[0]],finish:"Frameless",picture:"Monochrome",lines:["Picture \u2013 "+p+", Monochrome",h.n+" separate blades, radius "+h.R+" mm, opening "+Math.round(h.A*180/Math.PI)+"\xB0, "+["rounded","flat","lotus","pointed"][h.tip]+" blade tips.","No frame \u2013 pivot pin, snap-on cap and snap-on clip","Stand \u2013 "+(u||"No stand"),"Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"]}}let i=t.tube?"\xD8 "+t.w+" \xD7 "+ +t.h.toFixed(1):t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,r=cn[n.shape]+" \xB7 "+i+" mm",s=n.colour?"Full colour \xB7 "+fs[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?Pn:Cn)[n.stand],a=t.tea?[...new Set([...n.frame?[hn(n)[0]]:[],hn(n)[n.matchBase?0:n.standInk]])]:hn(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[bn[n.style]];n.style>=3&&(l.push(Js[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(ds[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+r+", "+s,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+hn(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+hn(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),t.globe&&c.push("Frameless globe \xB7 seat \xD8 "+(2*t.R).toFixed(1)+" mm"),n.shape===2&&!t.tea&&c.push(n.lunaTop?"Top \u2013 white photo disc":"Top \u2013 solid cap"),{title:r,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:s,lines:c}}function Sa(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(r=>r.label+" \u2013 "+(r.value===null?"Price on request":Ci(r.value))+(r.note?" ("+r.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+Ci(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+Ci(ji(Number(e)))+" excluding shipping",""]:[],"Please confirm which files you received (design JSON and any original photos)."].join(`
`)}function bh(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!vh(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Tr(n){let t=Object.fromEntries(Object.keys(oi).map(e=>[e,n[e]]));return n.photoEdits?.length&&(t.photoEdits=n.photoEdits.map(e=>Object.fromEntries(["zoom","dx","dy","brightness","contrast","gamma","invert","rotation","mirror","auto"].filter(i=>typeof e[i]=="boolean"||Number.isFinite(e[i])).map(i=>[i,e[i]])))),JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var Je=Uint8Array,Mn=Uint16Array,Ra=Int32Array,Ia=new Je([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),La=new Je([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mh=new Je([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ch=function(n,t){for(var e=new Mn(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new Ra(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},Ph=Ch(Ia,2),vf=Ph.b,Ea=Ph.r;vf[28]=258,Ea[258]=28;var Rh=Ch(La,0),Xv=Rh.b,wh=Rh.r,Aa=new Mn(32768);for(ge=0;ge<32768;++ge)ai=(ge&43690)>>1|(ge&21845)<<1,ai=(ai&52428)>>2|(ai&13107)<<2,ai=(ai&61680)>>4|(ai&3855)<<4,Aa[ge]=((ai&65280)>>8|(ai&255)<<8)>>1;var ai,ge,ys=(function(n,t,e){for(var i=n.length,r=0,s=new Mn(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new Mn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Mn(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],p=o[n[r]-1]++<<h,u=p|(1<<h)-1;p<=u;++p)a[Aa[p]>>l]=c}else for(a=new Mn(i),r=0;r<i;++r)n[r]&&(a[r]=Aa[o[n[r]-1]++]>>15-n[r]);return a}),$i=new Je(288);for(ge=0;ge<144;++ge)$i[ge]=8;var ge;for(ge=144;ge<256;++ge)$i[ge]=9;var ge;for(ge=256;ge<280;++ge)$i[ge]=7;var ge;for(ge=280;ge<288;++ge)$i[ge]=8;var ge,no=new Je(32);for(ge=0;ge<32;++ge)no[ge]=5;var ge,_f=ys($i,9,0);var bf=ys(no,5,0);var Ih=function(n){return(n+7)/8|0},Lh=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Je(n.subarray(t,e))};var Mf=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Er=function(n,t,e){var i=new Error(t||Mf[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Er),!e)throw i;return i};var li=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},ms=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},Ta=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var r=e.length,s=e.slice();if(r<=1){var o=r&&e[0].s,a=new Je(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(S,w){return S.f-w.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,p=1,u=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};p!=r-1;)l=e[e[h].f<e[u].f?h++:u++],c=e[h!=p&&e[h].f<e[u].f?h++:u++],e[p++]={s:-1,f:l.f+c.f,l,r:c};for(var m=s[0].s,i=1;i<r;++i)s[i].s>m&&(m=s[i].s);var d=new Mn(m+1),_=Ca(e[p-1],d,0);if(_>t){var i=0,y=0,g=_-t,R=1<<g;for(s.sort(function(w,P){return d[P.s]-d[w.s]||w.f-P.f});i<r;++i){var A=s[i].s;if(d[A]>t)y+=R-(1<<_-d[A]),d[A]=t;else break}for(y>>=g;y>0;){var T=s[i].s;d[T]<t?y-=1<<t-d[T]++-1:++i}for(;i>=0&&y;--i){var D=s[i].s;d[D]==t&&(--d[D],++y)}_=t}return{t:new Je(d),l:_}},Ca=function(n,t,e){return n.s==-1?Math.max(Ca(n.l,t,e+1),Ca(n.r,t,e+1)):t[n.s]=e},Sh=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new Mn(++t),i=0,r=n[0],s=1,o=function(l){e[i++]=l},a=1;a<=t;++a)if(n[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:e.subarray(0,i),n:t}},gs=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},Dh=function(n,t,e){var i=e.length,r=Ih(t+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=e[s];return(r+4+i)*8},Th=function(n,t,e,i,r,s,o,a,l,c,h){li(t,h++,e),++r[256];for(var p=Ta(r,15),u=p.t,m=p.l,d=Ta(s,15),_=d.t,y=d.l,g=Sh(u),R=g.c,A=g.n,T=Sh(_),D=T.c,S=T.n,w=new Mn(19),P=0;P<R.length;++P)++w[R[P]&31];for(var P=0;P<D.length;++P)++w[D[P]&31];for(var O=Ta(w,7),x=O.t,b=O.l,U=19;U>4&&!x[Mh[U-1]];--U);var V=c+5<<3,E=gs(r,$i)+gs(s,no)+o,f=gs(r,u)+gs(s,_)+o+14+3*U+gs(w,x)+2*w[16]+3*w[17]+7*w[18];if(l>=0&&V<=E&&V<=f)return Dh(t,h,n.subarray(l,l+c));var I,N,M,C;if(li(t,h,1+(f<E)),h+=2,f<E){I=ys(u,m,0),N=u,M=ys(_,y,0),C=_;var v=ys(x,b,0);li(t,h,A-257),li(t,h+5,S-1),li(t,h+10,U-4),h+=14;for(var P=0;P<U;++P)li(t,h+3*P,x[Mh[P]]);h+=3*U;for(var B=[R,D],X=0;X<2;++X)for(var Z=B[X],P=0;P<Z.length;++P){var Y=Z[P]&31;li(t,h,v[Y]),h+=x[Y],Y>15&&(li(t,h,Z[P]>>5&127),h+=Z[P]>>12)}}else I=_f,N=$i,M=bf,C=no;for(var P=0;P<a;++P){var $=i[P];if($>255){var Y=$>>18&31;ms(t,h,I[Y+257]),h+=N[Y+257],Y>7&&(li(t,h,$>>23&31),h+=Ia[Y]);var tt=$&31;ms(t,h,M[tt]),h+=C[tt],tt>3&&(ms(t,h,$>>5&8191),h+=La[tt])}else ms(t,h,I[$]),h+=N[$]}return ms(t,h,I[256]),h+N[256]},wf=new Ra([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Sf=new Je(0),Tf=function(n,t,e,i,r,s){var o=s.z==null?n.length:s.z,a=new Je(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,p=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var u=wf[t-1],m=u>>13,d=u&8191,_=(1<<e)-1,y=s.p||new Mn(32768),g=s.h||new Mn(_+1),R=Math.ceil(e/3),A=2*R,T=function(Wt){return(n[Wt]^n[Wt+1]<<R^n[Wt+2]<<A)&_},D=new Ra(25e3),S=new Mn(288),w=new Mn(32),P=0,O=0,x=s.i||0,b=0,U=p;x+2<o;++x){var V=T(x),E=x&32767,f=g[V];if(y[E]=f,g[V]=E,p<=x){var I=o-x;if((P>7e3||b>24576)&&(I>423||!c)){h=Th(n,l,0,D,S,w,O,b,U,x-U,h),b=P=O=0,U=x;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)w[N]=0}var M=2,C=0,v=d,B=E-f&32767;if(I>2&&V==T(x-B))for(var X=Math.min(m,I)-1,Z=Math.min(32767,x),Y=Math.min(258,I);B<=Z&&--v&&E!=f;){if(n[x+M]==n[x+M-B]){for(var $=0;$<Y&&n[x+$]==n[x+$-B];++$);if($>M){if(M=$,C=B,$>X)break;for(var tt=Math.min(B,$-2),ht=0,N=0;N<tt;++N){var bt=x-B+N&32767,Mt=y[bt],jt=bt-Mt&32767;jt>ht&&(ht=jt,f=bt)}}}E=f,f=y[E],B+=E-f&32767}if(C){D[b++]=268435456|Ea[M]<<18|wh[C];var zt=Ea[M]&31,wt=wh[C]&31;O+=Ia[zt]+La[wt],++S[257+zt],++w[wt],p=x+M,++P}else D[b++]=n[x],++S[n[x]]}}for(x=Math.max(x,p);x<o;++x)D[b++]=n[x],++S[n[x]];h=Th(n,l,c,D,S,w,O,b,U,x-U,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=g,s.p=y,s.i=x)}else{for(var W=Math.max(o,p+c),x=p;x<W;x+=65535){var re=x+65535;re>=o&&(l[h/8|0]=c,re=o),h=Dh(l,h+1,n.subarray(x,re))}s.i=o}return Lh(a,0,i+Ih(h)+r)},Ef=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var e=t,i=9;--i;)e=(e&1&&-306674912)^e>>>1;n[t]=e}return n})(),Af=function(){var n=-1;return{p:function(t){for(var e=n,i=0;i<t.length;++i)e=Ef[e&255^t[i]]^e>>>8;n=e},d:function(){return~n}}};var Cf=function(n,t,e,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Je(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Tf(n,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,r)},Da=function(n,t){var e={};for(var i in n)e[i]=n[i];for(var i in t)e[i]=t[i];return e};var We=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8},Pi=function(n,t,e){for(;e;++t)e-=n[t]=e%256,e/=256};function Pf(n,t){return Cf(n,t||{},0,0)}var Uh=function(n,t,e,i){for(var r in n){var s=n[r],o=t+r,a=i;Array.isArray(s)&&(a=Da(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[o]=[s,a]:(e[o+="/"]=[new Je(0),a],Uh(s,o,e,i))}},Eh=typeof TextEncoder<"u"&&new TextEncoder,Rf=typeof TextDecoder<"u"&&new TextDecoder,If=0;try{Rf.decode(Sf,{stream:!0}),If=1}catch{}function xs(n,t){if(t){for(var e=new Je(n.length),i=0;i<n.length;++i)e[i]=n.charCodeAt(i);return e}if(Eh)return Eh.encode(n);for(var r=n.length,s=new Je(n.length+(n.length>>1)),o=0,a=function(h){s[o++]=h},i=0;i<r;++i){if(o+5>s.length){var l=new Je(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Lh(s,0,o)}var Fh=function(n){var t=0;if(n)for(var e in n){var i=n[e].length;t+=i+4}return t>65535&&Er(9),t},Pa=function(n,t,e){return Math.max(n,t,e)>4294967295?e<0?20:28:0},Ah=function(n,t,e,i,r,s,o,a){var l=i.length,c=a&&a.length,h=e.extra,p=e.size;h&&h[1]&&Er(9),We(n,t,o>=0?33639248:67324752),t+=4,o>=0&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(s<0&&8),n[t++]=r&&8,n[t++]=e.compression,n[t++]=e.compression>>8;var u=new Date(e.mtime==null?Date.now():e.mtime),m=u.getFullYear()-1980;if((m<0||m>119)&&Er(10),We(n,t,m<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var d=Pa(p,s,o);if(d){var _=new Je(d-4);h=Da(h||{},{1:_}),Pi(_,0,p),Pi(_,8,s),o>=0&&(Pi(_,16,o),o=4294967295),p=s=4294967295}We(n,t,e.crc),We(n,t+4,s),We(n,t+8,p)}We(n,t+12,l),We(n,t+14,Fh(h)),t+=16,o>=0&&(We(n,t,c),We(n,t+6,e.attrs),We(n,t+10,o),t+=14),n.set(i,t),t+=l;for(var y in h){var g=h[y],R=g.length;We(n,t,+y),We(n,t+2,R),n.set(g,t+4),t+=4+R}return c&&(n.set(a,t),t+=c),t},Lf=function(n,t){return n>65535||t>4294967295?98:22},Df=function(n,t,e,i,r,s){(i>65535||s>4294967295)&&(We(n,t,101075792),n[t+4]=44,n[t+12]=n[t+14]=45,Pi(n,t+24,i),Pi(n,t+32,i),Pi(n,t+40,r),Pi(n,t+48,s),We(n,t+56,117853008),Pi(n,t+64,t+e),n[t+72]=1,i=65535,r=s=4294967295,t+=76),We(n,t,101010256),We(n,t+8,i),We(n,t+10,i),We(n,t+12,r),We(n,t+16,s)};function Nh(n,t){t||(t={});var e=Object.create(null),i=[];Uh(n,"",e,t);var r=0,s=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,p=xs(o),u=p.length,m=c.comment,d=m&&xs(m),_=d?d.length:0,y=Fh(c.extra);u>65535&&Er(11),_>65535&&Er(15);var g=h?Pf(l,c):l,R=g.length,A=Af();A.p(l),i.push(Da(c,{size:l.length,crc:A.d(),c:g,f:p,m:d,u:u!=o.length||d&&m.length!=_,o:r,compression:h}));var T=30+u+y+Pa(l.length,R,-1)+R;s+=T+46+u+y+Pa(l.length,R,r)+_,r+=T}for(var D=new Je(s+Lf(i.length,r)),S=r,w=s-r,P=0;P<i.length;++P){var p=i[P];D.set(p.c,Ah(D,p.o,p,p.f,p.u,p.c.length,-1)),r=Ah(D,r,p,p.f,p.u,p.c.length,p.o,p.m)}return Df(D,r,0,i.length,w,S),D}function kh(n){return n.map(({src:t,file:e,role:i},r)=>{let s=typeof t=="string"&&/^data:image\/(png|jpeg|webp);base64,/i.exec(t),o=s?"image/"+s[1].toLowerCase():"",a=s?t.slice(s[0].length):"",l=Math.floor(a.length*3/4)-(a.endsWith("==")?2:a.endsWith("=")?1:0),c="Photo_"+(r+1)+"_"+i.replaceAll(" ","").replace("+","-")+"."+(o==="image/jpeg"?"jpg":o.slice(6));return{role:i,name:c,size:l,label:e?.name||c,blob(){if(!s)throw Error("Missing original");if(e instanceof Blob&&e.size===l&&e.type===o)return e;let h=atob(a),p=new Uint8Array(h.length);for(let u=0;u<h.length;u++)p[u]=h.charCodeAt(u);return new Blob([p],{type:o})}}})}async function Oh(n,t,e){let i={},r=t.map(s=>s.name);for(let s of e)i[s.name]=new Uint8Array(await s.blob().arrayBuffer());return i["Luma_Design.json"]=xs(JSON.stringify({...JSON.parse(n),originalSlots:r},null,2)),i["Photos.txt"]=xs(t.map(s=>s.name+" \u2014 "+(e.includes(s)?"included":"not included")).join(`
`)),new Blob([Nh(i,{level:0})],{type:"application/zip"})}var zh={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:.3,connectorAtCost:.5,extraPhoto:1.5,photoDisc:4,extraFinish:1,joinLabour:.5,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var pt=n=>document.getElementById(n),io=new URL(document.baseURI).protocol==="file:",Ff="2026-12-28",Nf=25*1024*1024,kf=io?"https://mehregan59.github.io/Luma_Studio/":"../";async function Of(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",r=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!r.ok)throw Error("Settings unavailable");let s=wa(await r.json());return s&&e.startsWith("/development/studio/")&&s.orderEndpoint&&(s.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),s}catch{return null}finally{clearTimeout(t)}}var zf=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>','<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'];function Bf(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${zf[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function Ua(n,t){let e=pt("quote"),i=io?wa(zh):null,r=!1,s=({p:w,d:P,problem:O,spec:x,size:b})=>x?to(i,x):_h(i,w,P,O,b);function o({p:w,d:P,housing:O,design:x=eo(w,P,O),print:b},U){pt("backPrint").hidden=!b&&!pt("printFiles");let V=Sa(x,U,pt("offer").value),E=globalThis.I18n?globalThis.I18n.mail(V):V;pt("quoteText").textContent=E,pt("lampIcon").hidden=!w,w&&(pt("lampIcon").innerHTML=Bf(w.shape)),pt("lampIcon").style.color=x.colours[0],pt("orderTitle").textContent=x.title,pt("orderPicture").textContent=x.picture+(x.stand?" \xB7 "+x.stand+" stand":""),pt("orderFinish").textContent=x.finish,pt("inkChips").replaceChildren(...x.colours.map(X=>{let Z=document.createElement("i");return Z.style.backgroundColor=X,Z.title=X,Z})),pt("breakdown").hidden=!!U.reason,pt("byRequest").hidden=!U.reason,pt("quoteWhy").textContent=U.reason,pt("byRequest").querySelector("h3").textContent=U.blocked||"Individual quote";for(let X of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))X.hidden=!!U.blocked;if(!U.reason){let X=U.items.map(({label:Z,value:Y,note:$})=>{let tt=document.createElement("div"),ht=document.createElement("div"),bt=document.createElement("b");if(tt.className="costRow",ht.textContent=Z,$){let Mt=document.createElement("small");Mt.textContent=$,ht.append(Mt)}return bt.textContent=Y===null?"On request":Ci(Y),tt.append(ht,bt),tt});pt("breakdown").replaceChildren(...X,pt("grandTotal").parentElement),pt("estimateTitle").textContent=U.incomplete?"Known subtotal":"Rough estimate",pt("grandTotal").textContent=Ci(U.total)}pt("quoteTime").hidden=!i.leadTime,pt("quoteTime").textContent=i.leadTime;let f=pt("makeContact"),I=i.mode==="shop",N=!io&&!I&&!!i.orderEndpoint&&!U.blocked;pt("orderForm").hidden=!N||a,pt("orderDone").hidden=!N||!a,e.querySelector(".attachments").hidden=N||!!U.blocked,f.classList.toggle("quiet",N),e.open||R(N,I||U.blocked);let M=I?i.shopUrl:bh(i,x,E);f.hidden=!M;let C=!I&&!U.blocked&&(N||!!M),v=!C||h(),B=pt("consentBox");if(B.hidden=!C,C){let X=N?pt("orderSend"):f;B.nextElementSibling!==X&&X.before(B)}pt("consentHint").hidden=v,pt("orderSend").disabled=l||!v||_,f.setAttribute("aria-disabled",String(!v)),M&&v?f.href=M:f.removeAttribute("href"),I?f.target="_blank":f.removeAttribute("target"),pt("attachmentTitle").textContent=I||!M?"Two files for your custom lamp":"Attach the settings and original photos",f.textContent=I?"Visit external shop \u2197":N?"Or use an email draft \u2197":"Request a quote by email \u2197",pt("howTo").textContent=I?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":N?"The email draft opens in your mail program. Add your files yourself.":M?"Opens an email draft to "+i.contactEmail+". Add your files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,c=null,h=()=>pt("agreePrivacy").checked&&pt("agreeTerms").checked;for(let w of e.querySelectorAll("[data-legal]"))w.href=kf+w.dataset.legal;function p(){pt("orderProjectMark").textContent=c?"\u2713":"+",pt("orderProjectNote").hidden=!!c,pt("orderProjectName").hidden=!c,pt("orderProjectName").textContent=c?c.name+" \xB7 "+(c.size/1048576).toFixed(1)+" MB":"",pt("orderProjectAdd").hidden=!!c,pt("orderProjectRemove").hidden=!c}pt("orderProject").addEventListener("change",w=>{let P=w.target.files[0];if(w.target.value="",!P)return;let O=pt("orderStatus");if(!/\.3mf$/i.test(P.name)){O.textContent="Please choose a .3mf project file.";return}if(P.size>Nf){O.textContent="This file is larger than 25 MB. Please send it by email instead.";return}O.textContent="",c=P,p(),pt("orderProjectRemove").focus()}),pt("orderProjectRemove").addEventListener("click",()=>{c=null,p(),pt("orderProject").focus()});let u=8*1024*1024,m=[],d=[],_=!1,y=!1;function g(){d=m.filter((w,P)=>pt("photoList").children[P].querySelector("input").checked),_=d.length>1||d.some(w=>w.size>u),pt("photoZip").disabled=!d.length,pt("photoInstructions").textContent=!y||_?"Download the ZIP and attach it to the email draft. The online form accepts one photo up to 8 MB.":d.length?"The selected original will be sent with your request, including any embedded metadata.":"No photos selected. Choose one to send online or several for an email ZIP.",pt("orderPhotoRow").textContent=_?"Use the email draft below for the selected files. Add any 3MF separately.":d.length?"\u2713 "+d[0].name:"",pt("orderPhotoRow").hidden=!d.length,pt("orderSend").disabled=_||l||!h()}function R(w,P){y=w,m=P?[]:kh(globalThis.LumaDraft?.originals?.()||[]),pt("originals").hidden=!m.length,w?pt("orderPhotoRow").before(pt("originals")):pt("orderForm").before(pt("originals")),pt("photoList").replaceChildren(...m.map((O,x)=>{let b=document.createElement("label"),U=document.createElement("input");U.type="checkbox",U.id=x?"orderPhoto"+(x+1):"orderPhoto",U.onchange=g,U.disabled=!O.size;let V=document.createElement("span");return V.textContent=O.role,b.append(U,V," "+(x+1)+" \xB7 "+O.label+" \xB7 "+(O.size?(O.size/1048576).toFixed(2)+" MB":"Unavailable")),b})),g()}pt("photoZip").onclick=async()=>{let w=n(),P=pt("photoZip");P.disabled=!0;try{let O=await Oh(w.spec?w.json():Tr(w.p),m,d);t("Luma_Originals.zip",O),pt("photoInstructions").textContent="Attach Luma_Originals.zip to your email. Only selected photos are included."}catch{pt("photoInstructions").textContent="Could not pack originals. Attach your files manually."}finally{P.disabled=!d.length}};async function A(w){if(w.preventDefault(),l||_||!i?.orderEndpoint||!h())return;let P=pt("orderStatus"),O=pt("orderName").value.trim(),x=pt("orderEmail").value.trim();if(!O){P.textContent="Please enter your name.",pt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(x)){P.textContent="Please enter a valid email address.",pt("orderEmail").focus();return}let b=n(),U=s(b),V=b.design||eo(b.p,b.d,b.housing),E=new FormData;if(E.set("name",O),E.set("email",x),E.set("message",pt("orderMessage").value.trim()),E.set("offer",pt("offer").value.trim()),E.set("language",globalThis.I18n?.lang||"en"),E.set("designTitle",V.title),E.set("summary",Sa(V,U,pt("offer").value)),U.blocked)return;E.set("estimateTotal",U.reason||U.incomplete?"":(U.total/100).toFixed(2)),E.set("design",b.spec?b.json():Tr(b.p)),E.set("sourceUrl",location.origin+location.pathname),E.set("trap",pt("orderTrap").value),E.set("privacy","yes"),E.set("terms","yes"),E.set("policyVersion",Ff),d.length&&E.set("photo",d[0].blob(),d[0].name),c&&E.set("project",c,c.name);let f=new AbortController,I=setTimeout(()=>f.abort(),c?18e4:45e3),N=pt("orderSend");l=!0,N.disabled=!0,N.setAttribute("aria-busy","true"),P.textContent="";try{let M=await fetch(i.orderEndpoint,{method:"POST",body:E,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:f.signal}),C=await M.json().catch(()=>null);if(!M.ok||!C?.ok||typeof C.reference!="string")throw Error("failed");a=!0,pt("orderRef").textContent=C.reference,pt("orderForm").hidden=!0,pt("orderDone").hidden=!1,pt("orderDone").focus()}catch{P.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(I),l=!1,N.disabled=_||!h(),N.removeAttribute("aria-busy")}}pt("orderForm").addEventListener("submit",A);for(let w of["agreePrivacy","agreeTerms"])pt(w).addEventListener("change",()=>T());function T(){if(pt("maker")&&(pt("maker").hidden=!i||r),pt("miniMaker")&&(pt("miniMaker").hidden=!i||!r),pt("priceButton")&&(pt("priceButton").hidden=!i),pt("printChoice")&&(pt("printChoice").hidden=!i),!i)return;let w=n(),P=s(w),O=P.blocked?P.blocked:P.reason?"Quote":(P.incomplete?"From ":"")+Ci(P.total);for(let x of document.querySelectorAll("[data-price]"))x.textContent!==O&&(x.textContent=O);pt("priceButton")?.removeAttribute("aria-label");for(let x of document.querySelectorAll("[data-action-text]"))x.textContent=P.blocked?"See size limit":P.reason?"Individual quote":"View estimate";for(let x of document.querySelectorAll("[data-estimate],#freeFiles"))x.disabled=w.busy;e.open&&o(w,P)}function D(){if(!i||n().busy||l)return;c=null,a=!1;for(let P of["agreePrivacy","agreeTerms"])pt(P).checked=!1;pt("orderStatus").textContent="",p();let w=n();o(w,s(w)),pt("fileStatus").textContent="",pt("requestDetails").open=!1,pt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function S(){e.open&&e.close(),n().print?n().print():pt("printFiles").click()}return pt("foldMaker")&&(pt("foldMaker").onclick=()=>{r=!0,T(),pt("miniMaker").focus()}),pt("freeFiles")&&(pt("freeFiles").onclick=S),pt("backPrint").onclick=S,pt("offer").oninput=T,pt("backEdit").onclick=pt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",w=>{w.target.closest("[data-estimate]")&&D()}),pt("exportSettings").onclick=()=>{let{p:w,d:P,housing:O,spec:x,json:b}=n(),U=x?"Luma_Design.json":"Luma_"+eo(w,P,O).title.split(" ")[0]+"_"+P.w+"x"+P.h+"_Settings.json";t(U,new Blob([x?b():Tr(w)],{type:"application/json"})),pt("fileStatus").textContent="Downloaded "+U+". The photo is separate."},pt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(pt("quoteText").textContent),pt("quoteStatus").textContent="Request copied."}catch{pt("requestDetails").open=!0;let w=pt("quoteText"),P=window.getSelection();w.focus(),P.selectAllChildren(w),pt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},pt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([pt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},io||Of().then(w=>{i=w,!i&&w===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),T()}),T}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=T=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[T]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},r={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},s=T=>Number.isInteger(T.i)&&T.i>=0&&T.i<=32,o=T=>T.i===5||T.i>=8&&T.i<=14&&T.i!==9||T.i>=26&&T.i<=31;function a(T,D){for(let[S,[w,P,O]]of Object.entries(r)){let x=Object.hasOwn(T,S)?T[S]:i[S];if(!Number.isFinite(x)||x<w||x>P||S==="look"&&!Number.isInteger(x)||S==="nozzle"&&![.2,.4].includes(x))throw Error("Invalid colour settings.");D[S]=x}for(let S of["strongDots","cluster"]){if(Object.hasOwn(T,S)&&typeof T[S]!="boolean")throw Error("Invalid colour settings.");D[S]=T[S]??!1}D.colour=s(D)&&T.colour===!0}function l(T,{heading:D,segments:S,range:w,checkbox:P,note:O,proof:x,spacing:b}){return D("Bambu CMYK lithophane")+O("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+O("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+S("look",[["Classic",0],["Balanced",1],["Rich",2]])+O(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][T.look])+w("ink","Colour dose")+"<details><summary>Filament balance</summary>"+w("cyan","Cyan")+w("magenta","Magenta")+w("yellow","Yellow")+O("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+P("strongDots","Use wider colour patches")+"</details>"+w("blend","Colour dither")+S("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(b||w("pitch","Image spacing"))+(x||"")+O("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let c=(T,D)=>T.map(S=>Math.round(Math.max(0,Math.min(1,(S/255-.5)*D+.5))*255));function h(T,D){let S=T.findIndex(([P])=>P===D);if(S<0)return"";let w=(P,O,x)=>T[P]?'<button class="'+x+'" data-tab="'+T[P][0]+'">'+O+": "+T[P][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+w(S-1,"Previous","stepBack")+"<small>Step "+(S+1)+" of "+T.length+"</small>"+w(S+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],u="bambu";try{let T=localStorage.getItem("lumaSlicer");p.some(([D])=>D===T)&&(u=T)}catch{}let m={project:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};m.parts=m.project;let d=`<details class="referencePrint"><summary>Print a calibration strip</summary>
 <p>60 \xD7 30 mm \xB7 Print flat with the smooth side down, 100% infill and 0.10 mm layers. Use your lamp\u2019s light and diffuser.</p>
 <div class="stepsChart" aria-hidden="true"></div>
 <p>White steps from left to right in mm</p>
 <div class="stepsValues"><span>1.0</span><span>1.4</span><span>1.8</span><span>2.2</span><span>2.6</span><span>3.0</span></div>
 <p>Find the brightest step with detail and the darkest step that still transmits light. Use these as your minimum and maximum thickness.</p>
 <button type="button" data-calibrate="mono">White steps \xB7 STL \u2193</button>
 <p>The colour test adds cyan, magenta, yellow, brown, green and blue above the steps. Use white, cyan, magenta and yellow in slots 1\u20134. Compare under the same light after changing your colour settings.</p>
 <button type="button" data-calibrate="colour">Colour + white \xB7 3MF \u2193</button>
 <p role="status"></p></details>`;function _(T){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([D,S])=>'<button data-slicer="'+D+'" aria-pressed="'+(D===u)+'">'+S+"</button>").join("")+'</div><ol class="slicerSteps">'+m[T][u].map(D=>"<li>"+D+"</li>").join("")+"</ol>"+(u==="orca"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+d+"</section>"}let y=T=>'<ul class="readyList" aria-label="Before you download">'+T.map(([D,S])=>'<li class="'+(D?"ok":"todo")+'"><span aria-hidden="true">'+(D?"\u2713":"!")+"</span>"+S+"</li>").join("")+"</ul>",g=(T,D)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+T.map(([S,w])=>"<li><b>"+S+"</b><span>"+(w||"")+"</span></li>").join("")+'</ul><p class="sub">'+D+"</p></section>",R=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>',A=(T,D,S)=>`LUMA    /    COMPLETE DOWNLOAD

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
`;globalThis.LumaSettings={fileList:g,everything:R,everythingNotes:A,exportCentre:_,checklist:y,get slicer(){return u},setSlicer(T){if(p.some(([D])=>D===T)){u=T;try{localStorage.setItem("lumaSlicer",T)}catch{}}},stepNav:h,adjustedRgb:c,sections:n,icon:e,colourDefaults:i,colourBounds:r,supportsColour:s,flatColour:o,readColour:a,colourControls:l}})();var ro=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function Fa(n,t,e=!1){return(e?["Fan","Front",null,null,null,null,"Parts","Relief",null,null]:n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((r,s)=>r?[[s,r]]:[])}function Na(n,t,e,i=!1){return Fa(t,e,i).some(([r])=>r===n)?n:0}var H_=af(ru(),1);function Ms(n,t,{span:e=4,seamWidth:i=0}={}){let r=Array.from(n.v,u=>Math.round(u*1e4)/1e4),s=[];for(let u=0;u<n.t.length;u+=3){let m=n.t[u],d=n.t[u+1],_=n.t[u+2];s.push(m,d,_)}for(let u=0;u<12;u++){let m=new Map,d=(g,R)=>g<R?g+":"+R:R+":"+g,_=(g,R)=>{let A=d(g,R);if(m.has(A))return;let T=r[3*g]-r[3*R],D=r[3*g+1]-r[3*R+1];if(Math.hypot(T,D)>e){let S=r.length/3;r.push((r[3*g]+r[3*R])/2,(r[3*g+1]+r[3*R+1])/2,(r[3*g+2]+r[3*R+2])/2),m.set(A,S)}};for(let g=0;g<s.length;g+=3)_(s[g],s[g+1]),_(s[g+1],s[g+2]),_(s[g+2],s[g]);if(!m.size)break;if(r.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let y=[];for(let g=0;g<s.length;g+=3){let R=s[g],A=s[g+1],T=s[g+2],D=m.get(d(R,A)),S=m.get(d(A,T)),w=m.get(d(T,R)),P=D!==void 0,O=S!==void 0,x=w!==void 0;P&&O&&x?y.push(R,D,w,D,A,S,w,S,T,D,S,w):P&&O?y.push(R,D,T,D,S,T,D,A,S):O&&x?y.push(A,S,R,S,w,R,S,T,w):x&&P?y.push(T,w,A,w,D,A,w,R,D):P?y.push(R,D,T,D,A,T):O?y.push(A,S,R,S,T,R):x?y.push(T,w,A,w,R,A):y.push(R,A,T)}s=y}let o=[],a=new Uint32Array(r.length/3),l=new Map;for(let u=0;u<r.length;u+=3){let m=t(r[u]*(i?1-.02/i:1),r[u+1],r[u+2]),d=m.map(y=>Math.round(y*1e5)).join("/");if(!m.every(Number.isFinite))throw Error("Invalid colour surface.");let _=l.get(d);_===void 0&&(_=o.length/3,l.set(d,_),o.push(...m)),a[u/3]=_}let c=[],h=new Map;for(let u=0;u<s.length;u+=3){let m=a[s[u]],d=a[s[u+1]],_=a[s[u+2]];if(m===d||d===_||m===_)continue;let y=[m,d,_].sort((g,R)=>g-R).join("/");if(h.has(y)){c[h.get(y)]=-1;continue}h.set(y,c.length),c.push(m,d,_)}let p=[];for(let u=0;u<c.length;u+=3)c[u]!==-1&&p.push(c[u],c[u+1],c[u+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(p)}}function Ga(n){let t=new Float32Array(n.reduce((s,o)=>s+o.v.length,0)),e=new Uint32Array(n.reduce((s,o)=>s+o.t.length,0)),i=0,r=0;for(let s of n){t.set(s.v,i);for(let o of s.t)e[r++]=o+i/3;i+=s.v.length}return{v:t,t:e}}function ho(n,t,e,i,r,s,o){let a=e,l=1;for(o[t+a]=1;a<i;){let c=Math.min(i,a+s),h=n[t+a],p=a+1,u=-1/0,m=1/0;for(let d=p;d<=c;d++){let _=d-a,y=n[t+d]-h,g=y/_;if(g>=u&&g<=m&&(p=d),u=Math.max(u,(y-r)/_),m=Math.min(m,(y+r)/_),u>m)break}o[t+p]=1,l++,a=p}return l}function su(n,t,e,i){let{m:r,n:s,doses:o}=n,a=Math.max(1,Math.floor(r/e)),l=Math.max(1,Math.floor(s/i)),c=new Uint8Array(a*l);for(let p=0;p<l;p++)for(let u=0;u<a;u++){let m=3*(p*i*r+u*e),d=o[m+t];d&&(c[p*a+u]=8*((t?o[m]:0)+(t>1?o[m+1]:0))+d)}let h=null;for(let p=0;p<5;p++){let u=c.slice(),m=[];for(let d=0;d<l;d++)for(let _=0;_<a;_++){let y=d*a+_,g=u[y];if(g===0)continue;let R=1;for(;_+R<a&&u[y+R]===g;)R++;let A=R,T=1,D=R;for(let S=1;d+S<l&&u[y+S*a]===g;S++){let w=1;for(;w<R&&u[y+S*a+w]===g;)w++;if(p===0&&w<R)break;R=w;let P=(S+1)*R;(p===1||P>D||P===D&&p===3)&&(A=R,T=S+1,D=P)}if(p===4){for(A=1;_+A<a&&u[y+A]===g;)A++;for(T=1;d+T<l;){let S=y+T*a;if(_&&u[S-1]===g||_+A<a&&u[S+A]===g)break;let w=0;for(;w<A&&u[S+w]===g;)w++;if(w<A)break;T++}}for(let S=0;S<T;S++)u.fill(0,y+S*a,y+S*a+A);m.push(_*e,_+A===a?r:(_+A)*e,d*i,d+T===l?s:(d+T)*i,g)}(h===null||m.length<h.length)&&(h=m)}return h}function ci(n,t=!1){let e=Te(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,r=e.lightHeight-2*n.band,s=Math.max(.06,n.pitch,t?Math.sqrt(i*r/75e4):0);return{u:i,v:r,m:Math.max(4,2*Math.floor(i/(2*s)+1e-6)),n:Math.max(4,2*Math.floor(r/(2*s)+1e-6))}}function uo(n,t){let e=(i,r)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/r-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function op(n,t,e,i,r){let s=(p,u)=>{let m=!1;for(let d=0,_=n.length-1;d<n.length;_=d++){let[y,g]=n[d],[R,A]=n[_];g>u!=A>u&&p<(R-y)*(u-g)/(A-g)+y&&(m=!m)}return m};if(![[t,e],[i,e],[i,r],[t,r]].every(([p,u])=>s(p,u)))return!1;let o=1e-8,a=t+o,l=i-o,c=e+o,h=r-o;for(let p=0,u=n.length-1;p<n.length;u=p++){let[m,d]=n[u],[_,y]=n[p];if(Math.max(m,_)<=a||Math.min(m,_)>=l||Math.max(d,y)<=c||Math.min(d,y)>=h)continue;let g=0,R=1;for(let[A,T,D,S]of[[m,_,a,l],[d,y,c,h]]){let w=T-A;if(w===0){if(A<=D||A>=S){R=-1;break}}else{let P=(D-A)/w,O=(S-A)/w;g=Math.max(g,Math.min(P,O)),R=Math.min(R,Math.max(P,O))}}if(g<R)return!1}return!0}function ws(n,t,e=!1,i=null){let r=i||ci(n,e),{m:s,n:o,u:a,v:l}=r,[c,h]=uo(n,r),p=new Uint8Array(s*o*3),u=t.rgb,m=new Float32Array((s+1)*(o+1));if(!u)throw Error("Choose a colour picture.");let d=Qs(n),{ox:_=0,oy:y=0,full:g=r}=r,R=(t.w-1)/g.m,A=(t.h-1)/g.n,T=Int32Array.from({length:s+1},(P,O)=>3*Math.round((O+_)*R)),D=Int32Array.from({length:o+1},(P,O)=>3*t.w*Math.round((g.n-O-y)*A));for(let P=0;P<=o;P++)for(let O=0;O<=s;O++){let x=D[P]+T[O],b=u[x],U=u[x+1],V=u[x+2],E=(.72*Math.max(b,U,V)+.28*(.2126*b+.7152*U+.0722*V))/255;m[P*(s+1)+O]=n.lo+(n.hi-n.lo)*(1-E)}let S=n.blend??.78;function w(P,O){P+=_,O+=y;let x=n.cluster?2:1,b=Math.imul(Math.floor(P/(c*x))+4099*Math.floor(O/(h*x))+57,73244475);return b=Math.imul(b^b>>>16,73244475),.5+((b>>>0)/4294967296-.5)*S}for(let P=0,O;P<o;P=O){O=P+2*h>o?o:P+h;let x=n.shape===1?(Math.max(Math.abs(P-o/2),Math.abs(O-o/2))*2/o)**2:0;for(let b=0,U;b<s;b=U){if(U=b+2*c>s?s:b+c,n.colourOutline&&!op(n.colourOutline,a*(b/s-.5),l*(P/o-.5),a*(U/s-.5),l*(O/o-.5))||n.shape===1&&(Math.max(Math.abs(b-s/2),Math.abs(U-s/2))*2/s)**2+x>1)continue;let V=0,E=0,f=0;for(let B=P;B<=O;B++){let X=B===P||B===O?.5:1;for(let Z=b;Z<=U;Z++){let Y=Z===b||Z===U?X*.5:X,$=D[B]+T[Z];V+=u[$]*Y,E+=u[$+1]*Y,f+=u[$+2]*Y}}let I=1/((U-b)*(O-P));V*=I,E*=I,f*=I;let N=d(V,E,f,w(b,P)),M=N&7,C=N>>3&7,v=N>>6;for(let B=P;B<O;B++)for(let X=b;X<U;X++){let Z=(B*s+X)*3;p[Z]=M,p[Z+1]=C,p[Z+2]=v}}}return{m:s,n:o,u:a,v:l,z:m,doses:p}}function fo(n,t,e,i,r){let s=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(s)),l=Math.min(n.n-1,Math.floor(o)),c=(l*n.m+a)*3;i[r]=n.doses[c],i[r+1]=n.doses[c+1],i[r+2]=n.doses[c+2];let h=l*(n.m+1)+a,p=s-a,u=o-l,m=n.m+1,d=n.z;return(d[h]*(1-p)+d[h+1]*p)*(1-u)+(d[h+m]*(1-p)+d[h+m+1]*p)*u}function ap(n,t){let e=n.w/2,i=n.h/2,r=n.band,s=[],o=[];for(let l of[t,t+n.edge])for(let c of[0,r])s.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function a(l,c,h,p){o.push(l,c,h,h,p,l)}for(let l=0;l<4;l++){let c=(l+1)%4;a(l,c,c+8,l+8),a(l+4,l+12,c+12,c+4),a(l,l+4,c+4,c),a(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(s),t:Uint32Array.from(o)}}function ou(n,t,e,i){let{m:r,n:s,u:o,v:a,doses:l}=n,c=t.compact?su(n,e,...uo(t,n)):[],h=t.shape===1;if(!t.compact){let _=new Map;for(let y=0;y<s;y++){let g=new Map,R=-1,A=-1;for(let T=0;T<=r;T++){let D=(T+y*r)*3,S=0;if(T<r&&l[D+e]&&(!h||((Math.abs(T+.5-r/2)+.5)*2/r)**2+((Math.abs(y+.5-s/2)+.5)*2/s)**2<=1)&&(S=8*((e?l[D]:0)+(e>1?l[D+1]:0))+l[D+e]),A!==S){if(R>=0&&A>0){let w=(R*(r+1)+T)*64+A,P=_.get(w);P!==void 0?c[P+3]=y+1:(P=c.length,c.push(R,T,y,y+1,A)),g.set(w,P)}A=S,R=T}}_=g}}let p=c.length/5;if(!p)return null;let u=new Float32Array(p*24),m=new Uint32Array(p*36),d=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let _=0;_<p;_++){let y=_*5,g=o*(c[y]/r-.5),R=o*(c[y+1]/r-.5),A=a*(c[y+2]/s-.5),T=a*(c[y+3]/s-.5),D=c[y+4],S=i+.2+(D>>3)*.1,w=S+D%8*.1;u.set([g,A,S,R,A,S,R,T,S,g,T,S,g,A,w,R,A,w,R,T,w,g,T,w],24*_);for(let P=0;P<36;P++)m[_*36+P]=8*_+d[P]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:u,t:m}}function po(n,t,e,i){let r=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||r.push(ap(n,i));for(let s=0;s<3;s++)if(n.lazy){let o=s;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&r.push({idx:s+1,make:()=>ou(t,n,s,i)})}else{let o=ou(t,n,s,i);o&&r.push(o)}return r}function au(n,t,e,i,r,{m:s,n:o}){let{orb:a,angle:l,ri:c,R:h,zi:p,towerH:u,lightWidth:m,lightHeight:d}=t,_=p+u,y=n.colour?ws(n,e,i):null,g=[],R=[],A=0;for(let U of[!1,!0]){let V=U?Math.min(o,Math.ceil(d/1.35)):o,E=U?Math.min(s,Math.ceil(m/1.35)):s,f=(N,M,C,v)=>{g.push({v:N,a:M,size:C,z:v,start:A,inside:U}),A+=C},I=N=>Math.max(12,Math.round(E*Math.sin(N)));R.push(g.length),f(0,l,I(l),p),f(0,l,I(l),p+7.5);for(let N=0;N<V;N++){let M=l*(1-N/V);f(N/V,M,I(M))}f(1,0,1)}let T=new Float32Array(A*3),D=new Uint32Array(6*(A-2)),S=y?new Uint8Array(A*3):null,w=0;function P(U,V,E){let f=0,I=0;for(;f<U.size||I<V.size;){let N=U.start+f%U.size,M=V.start+I%V.size,v=(f+1)*V.size<=(I+1)*U.size?U.start+ ++f%U.size:V.start+ ++I%V.size;v===N||v===M||(D[w++]=N,D[w++]=E?M:v,D[w++]=E?v:M)}}for(let[U,V]of g.entries()){let{size:E,start:f,v:I,a:N,z:M,inside:C}=V;for(let v=0;v<E;v++){let B=v/E,X=2*Math.PI*(B-.5),Z=(f+v)*3,Y=0;if(!C){let ht=Math.round((1-I)*(e.h-1))*e.w+Math.round(B*(e.w-1)),bt=y?fo(y,(B-.5)*m/y.u+.5,(I-.5)*d/y.v+.5,S,Z):n.hi-(n.hi-n.lo)*e.p[ht]/255,Mt=Math.min(I,1-I)*d;Y=n.edge+(bt-n.edge)*Math.max(0,Math.min(1,(Mt-n.band)/2)),S&&Math.min(Mt,Math.min(B,1-B)*m)<n.band&&S.fill(0,Z,Z+3)}let $=(a+Y)*Math.sin(N),tt=M!==void 0?C?c:h:!C&&N>Math.PI/2?Math.max(h,$):$;T[Z]=tt*Math.sin(X),T[Z+1]=-tt*Math.cos(X),T[Z+2]=M??_+(a+Y)*Math.cos(N)}U&&U!==R[1]&&P(g[U-1],V,C)}if(P(g[0],g[R[1]],!0),w!==D.length)throw Error("Globe topology mismatch");let O={v:T,t:D,ink:S},x=y&&!i&&r,b=[{idx:x?0:3,name:"White relief",...O}];if(x){let U=(V,E,f)=>{let I=l*(.5-E/d),N=2*Math.PI*V/m,M=(a+f)*Math.sin(I);return[M*Math.sin(N),-M*Math.cos(N),_+(a+f)*Math.cos(I)]};for(let V of po({...n,lazy:!1},y,O,0).slice(1))b.push(Ms(V,U,{span:2.5}))}return{name:"Lithophane",idx:x?0:3,zone:"picture",orient:"z",mono:O,pieces:b}}function mo(n,t,e,i){let{m:r,n:s,u:o,v:a,z:l}=t,c=n.shape===1,h=r+1,p=o/r,u=Math.max(2,Math.floor(.62/p)),m=.006,d=new Uint8Array(l.length),_=new Int32Array(s+1),y=new Int32Array(s+1),g=U=>c?o*.5*Math.sqrt(Math.max(0,1-(2*U/s-1)**2)):o*.5,R=0;for(let U=0;U<=s;U++){let V=g(U),E=U*h;if(_[U]=R,V<1e-5){y[U]=R++;continue}let f=c?Math.floor((.5-V/o)*r+1e-4):0,I=r-f;if(n.compact){let B=c&&I-f>2?1:0;B&&(d[E+f]=d[E+I]=1,R+=2),R+=ho(l,E,f+B,I-B,.01,Math.max(1,Math.floor(1.6/p)),d),y[U]=R-1;continue}let N=f,M=0,C=-1/0,v=1/0;d[E+f]=1,R++;for(let B=f+1;B<=I;B++){let X=B-N,Z=l[E+B]-l[E+N],Y=Z/X;X>1&&(Y<C||Y>v||X>u||c&&(B===f+2||B===I))&&(N=B-1,d[E+N]=1,R++,C=-1/0,v=1/0),M=l[E+B]-l[E+N],C=Math.max(C,(M-m)/(B-N)),v=Math.min(v,(M+m)/(B-N))}d[E+I]=1,y[U]=R++}let A=[];for(let U=_[0];U<=y[0];U++)A.push(U);for(let U=1;U<s;U++)A.push(y[U]);for(let U=y[s];U>=_[s];U--)A.push(U);for(let U=s-1;U>0;U--)A.push(_[U]);let T=A.length,D=new Float32Array(3*(R+(i?3:1)*T+1)),S=new Uint32Array(3*(2*R+(i?6:2)*T-2)),w=0,P=0;function O(U,V,E){D[w++]=U,D[w++]=V,D[w++]=e+E}function x(U,V,E){S[P++]=U,S[P++]=V,S[P++]=E}for(let U=0;U<=s;U++){let V=g(U),E=a*(U/s-.5),f=U*h;if(V<1e-5)O(0,E,l[f+(r>>1)]);else for(let v=0;v<=r;v++){if(!d[f+v])continue;let B=Math.max(-V,Math.min(V,(v/r-.5)*o));O(B,E,l[f+v])}if(U===0)continue;let I=_[U-1],N=_[U],M=y[U-1],C=y[U];for(;I<M||N<C;)N===C||I<M&&D[3*(I+1)]-D[3*N]<=D[3*(N+1)]-D[3*I]?(x(I,I+1,N),I++):(x(I,N+1,N),N++)}if(i){let U=0;for(let V of[Math.min(.11,n.band*.25),n.band]){let E=w/3;for(let f=0;f<T;f++){let I=3*A[f];O(D[I]*((o+2*V)/(o+2*U)),D[I+1]*((a+2*V)/(a+2*U)),n.edge)}for(let f=0;f<T;f++){let I=(f+1)%T;x(A[f],E+f,E+I),x(A[f],E+I,A[I])}for(let f=0;f<T;f++)A[f]=E+f;U=V}}let b=w/3;for(let U of A)O(D[3*U],D[3*U+1],0);O(0,0,0);for(let U=0;U<T;U++){let V=(U+1)%T;x(A[U],b+U,b+V),x(A[U],b+V,A[V]),x(b+T,b+V,b+U)}if(w!==D.length||P!==S.length)throw Error("Relief triangulation failed.");return{v:D,t:S}}function lu(n,t,e,i,r){if(t.tube)return lp(n,t,e,i,r);let{w:s,h:o,R:a,circle:l,D:c}=t,h=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let u=p/i;for(let m=0;m<=e;m++){let d=m/e,_=l?a-Math.hypot((d-.5)*s,(u-.5)*o):Math.min(s*Math.min(d,1-d),o*Math.min(u,1-u));h[p*(e+1)+m]=r(d,u,_)}}return mo(n,{m:e,n:i,u:s,v:o,z:h},c,!1)}function lp(n,t,e,i,r){let{ri:s,zi:o,h:a}=t,l=i+1,c=new Float32Array(e*l),h=new Uint8Array(c.length),p=new Uint32Array(e+1),u=Math.max(2,Math.floor(.82*i/a)),m=.006,d=0;for(let T=0;T<e;T++){let D=T*l;p[T]=d;let S=0,w=-1/0,P=1/0;h[D]=1,d++,c[D]=n.edge;for(let O=1;O<=i;O++){let x=O/i,b=r(T/e,x,a*Math.min(x,1-x)),U=Math.max(0,a*(1-x)-n.band);if(c[D+O]=O===i?n.edge:Math.min(c[D+O-1]+.92*a/i,Math.max(b,n.edge-.92*U)),n.compact)continue;let V=O-S,E=(c[D+O]-c[D+S])/V;V>1&&(E<w||E>P||V>u)&&(S=O-1,h[D+S]=1,d++,w=-1/0,P=1/0);let f=c[D+O]-c[D+S];w=Math.max(w,(f-m)/(O-S)),P=Math.min(P,(f+m)/(O-S))}n.compact?d+=ho(c,D,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),h)-1:(h[D+i]=1,d++)}p[e]=d;let _=new Float32Array(3*(d+2*e)),y=new Uint32Array(3*(2*d+4*e)),g=0,R=0,A=(T,D,S)=>{y[R++]=T,y[R++]=D,y[R++]=S};for(let T=0;T<e;T++){let D=2*Math.PI*(T/e-.5),S=Math.sin(D),w=-Math.cos(D);for(let P=0;P<=i;P++)if(h[T*l+P]){let O=s+t.bulge(P/i)+c[T*l+P];_[g++]=O*S,_[g++]=O*w,_[g++]=o+a*P/i}for(let P=0;P<2;P++){let O=3*(d+T+e*P);_[O]=s*S,_[O+1]=s*w,_[O+2]=o+P*a}}for(let T=0;T<e;T++){let D=(T+1)%e,S=p[T+1]-1,w=p[D+1]-1,P=d+T,O=d+D,x=p[T],b=p[D];for(A(x,P,O),A(x,O,b),A(w,O+e,P+e),A(w,P+e,S),A(P,P+e,O),A(O,P+e,O+e);x<S||b<w;)b===w||x<S&&_[3*(x+1)+2]-_[3*b+2]<=_[3*(b+1)+2]-_[3*x+2]?(A(x,b,x+1),x++):(A(x,b,b+1),b++)}if(R!==y.length)throw Error("Sleeve triangulation failed.");return{v:_,t:y}}function On(n,t=!1){if(n.colour&&!t){let h=ci(n);return{m:h.m,n:h.n,step:h.u/h.m,limited:!1}}let e=Te(n),i=e.lightWidth,r=e.lightHeight,s=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*r*(e.circle?.8:1)/s)),l=Math.max(16,Math.floor(i/a)),c=Math.max(16,Math.floor(r/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:a>o+5e-6}}function Ss(n,t,e=!1,i=!0){let{h:r,w:s,R:o,ri:a,D:l,zi:c,circle:h,tube:p,bulge:u}=Te(n),{m,n:d}=On(n,e);if(n.shape===3)return au(n,Te(n),t,e,i,{m,n:d});let _,y,g=0,R=0,A=!!n.colour;if(A&&!e){if(p){let N=Te(n),M={...n,shape:0,w:N.lightWidth,h:N.h,vertical:!1,lazy:!1},C=Ss(M,t,!1,i),v=Te(M).D,B=(Z,Y,$)=>{let tt=2*Oe*Z/N.lightWidth,ht=N.ri+N.bulge(Y/N.h+.5)+$-v;return[ht*Math.sin(tt),-ht*Math.cos(tt),N.zi+Y+N.h/2]},X=C.pieces.map(Z=>Ms(Z,B,{seamWidth:N.lightWidth}));return{...C,orient:"z",pieces:X,mono:Ga(X)}}let E=ws(n,t),f=mo(n,E,l,h||!i),I=i?po(n,E,f,l):[{idx:3,...f}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:f,pieces:I}}let T=A?new Uint8Array((m+1)*(d+1)*3):null,D=(E,f)=>Math.max(0,Math.min(t.w-1,Math.round(E*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-f)*(t.h-1)))),S=A?ws(n,t,!0):null;function w(E,f,I){if(I<=n.band+1e-4)return n.edge;if(A)return fo(S,(E-.5)*(p?Te(n).lightWidth:s)/S.u+.5,(f-.5)*r/S.v+.5,T,g);let N=t.p[D(E,f)]/255,M=n.lo+(1-N)*(n.hi-n.lo);return n.edge+(M-n.edge)*Math.min(1,(I-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!A&&!e&&(n.compact||m*d>36e5)){let E=lu(n,Te(n),m,d,w);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:E,pieces:[{idx:3,...E}]}}let P=(E,f,I)=>(_[g++]=E,_[g++]=f,_[g++]=I,g/3-1),O=(E,f,I)=>{y[R++]=E,y[R++]=f,y[R++]=I},x=(E,f,I,N)=>{O(E,I,N),O(E,N,f)},b=[];if(h){let E=Math.ceil(m/2),f=Array.from({length:E},(v,B)=>4*Math.ceil(Oe*(B+1)*.5)),I=f.reduce((v,B)=>v+B,0),N=f[E-1];_=new Float32Array(3*(2+I+N)),y=new Uint32Array(3*(2*I+2*N)),P(0,0,l+w(.5,.5,o));let M=0,C=0;for(let v=0;v<E;v++){let B=g/3,X=o*(v+1)/E,Z=f[v];for(let Y=0;Y<Z;Y++){let $=2*Oe*Y/Z,tt=X*Math.cos($),ht=X*Math.sin($);P(tt,ht,l+w(tt/s+.5,ht/s+.5,o-X))}if(v){let Y=0,$=0;for(;Y<C||$<Z;)($+1)*C<=(Y+1)*Z?(O(M+Y%C,B+$%Z,B+($+1)%Z),$++):(O(M+Y%C,B+$%Z,M+(Y+1)%C),Y++)}else for(let Y=0;Y<Z;Y++)O(0,B+Y,B+(Y+1)%Z);C=Z,M=B}for(let v=0;v<N;v++)b.push(M+v)}else{let E=p?new Float64Array(m):null,f=p?m:m+1,I=2*(m+d),N=f*(d+1)+(p?2*m:I+1);_=new Float32Array(N*3),y=new Uint32Array(3*(2*m*d+(p?6*m:3*I)));for(let M=0;M<=d;M++)for(let C=0;C<f;C++){let v=C/m,B=M/d;if(p){let X=w(v,B,r*Math.min(B,1-B)),Z=Math.max(0,r*(1-B)-n.band),Y=M?Math.min(E[C]+.92*r/d,Math.max(X,n.edge-.92*Z)):n.edge;E[C]=Y;let $=2*Oe*(v-.5),tt=a+u(B)+Y;P(tt*Math.sin($),-tt*Math.cos($),c+B*r)}else P((v-.5)*s,(B-.5)*r,l+w(v,B,Math.min(s*Math.min(v,1-v),r*Math.min(B,1-B))));if(M<d&&C<m){let X=M*f+C,Z=M*f+(C+1)%f;O(X,Z,X+f),O(Z,Z+f,X+f)}}if(p){let M=g/3;for(let C=0;C<2;C++)for(let v=0;v<m;v++){let B=2*Oe*(v/m-.5);P(a*Math.sin(B),-a*Math.cos(B),c+C*r)}for(let C=0;C<m;C++){let v=(C+1)%m,B=M+C,X=M+v;x(C,v,B,X),x(d*m+v,d*m+C,X+m,B+m),O(B,B+m,X),O(X,B+m,X+m)}}else{for(let M=0;M<m;M++)b.push(M);for(let M=0;M<d;M++)b.push(M*f+m);for(let M=m;M>0;M--)b.push(d*f+M);for(let M=d;M>0;M--)b.push(M*f)}}if(!p){let E=g/3;for(let I of b)P(_[3*I],_[3*I+1],l);let f=P(0,0,l);for(let I=0;I<b.length;I++){let N=(I+1)%b.length;x(b[I],b[N],E+I,E+N),O(f,E+N,E+I)}}if(g!==_.length||R!==y.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:_,t:y,ink:T},pieces:[{idx:3,v:_,t:y}]}}function Wa(n){return{...n,shape:1,d:n.diam-8,edge:1.75,band:3,colour:0,vertical:!1,brace:!1}}function cu(n,t,e=!1){let i=Wa(n),r=Ss(i,t,e),s=Te(i).D,o=Te(n).zt+1.7,{v:a}=r.mono,l=e?new Float32Array(a.length/3):null;for(let c=2;c<a.length;c+=3)l&&(l[(c-2)/3]=a[c]-s),a[c]+=o-s;return l&&(r.mono.th=l),r.name="Top photo",r}function Xa(n){let t=On(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,r=On({...n,pitch:i}),s=e*(n.shape===1?Math.PI/4:1)*2,o=e/(r.m*r.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:s*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function go(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...Ts(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Ar="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Ji=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function Ts(n){let t=Te(n);return t.tea?[["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],...t.globe?[]:n.shape===2&&n.lunaTop?[["Printed",1,"Photo top ring",bn[n.style]],["Printed",1,"Top photo","White \xB7 relief up"]]:[["Printed",1,t.tube?"Top cap":"Snap bezel",bn[n.style]]],["Printed",1,"Lithophane",t.globe?"Closed globe \xB7 opening down":n.colour?"CMY + white, "+(t.tube?"upright":"flat"):t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?Pn:Cn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Ji(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,r])=>["Reference","",i,r+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Ya(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function qa(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function Es(n){let t=Te(n),e=On(n),i=new Map;if(n.colour){let r=ci(n);e.m=r.m,e.n=r.n,e.step=r.u/r.m}return t.tea?`LUMA    /    ${cn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Kn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${cn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+xh(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+ve(t.A*2)+" \xD7 "+ve(t.zt+3.75):ve(t.A*2)+" \xD7 "+ve(t.B*2)+" \xD7 "+ve(t.F)} without stand
Pattern   ${bn[n.style]} | ${(t.tube?Pn:Cn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+ve(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
Use opaque filament and solid infill for the 3.6 mm rear skin. Seat the overlapping edge fully before tightening.
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${Ai(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Ya(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${qa(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.globe?"Print opening down. Use removable supports for the underside and inner crown. Check that they fit through the neck.":t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Ji(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([r,s])=>s+" "+r).join(`
`)}
${Ar}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${t.globe?"Seat the opal diffuser first. Lower the globe onto the outer seat. Lift the lamp by its base.":n.shape===2&&n.lunaTop?"Fit both sleeves and the lift-off ring. Lower the top photo into the recess with its relief facing up. Remove the loose disc before moving the lamp.":n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function hu(n,t,e,i,r){let s=Qs(n)(t,e,i,.5),o=s&7,a=s>>3&7,l=s>>6;return ps(o,a,l,r).map(yh)}function Cs(n){let t=Te(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Kn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.globe?"Seat the opal sleeve. Lower the globe over it into the outer groove.":n.shape===2&&n.lunaTop?"Fit both sleeves. Seat the ring, then lower the top photo in relief up.":t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var As=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Za(n,t,e){let i=Te(n),r=i.route,s=Math.max(34,r.outer||0,r.tower?0:i.B,r.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${cn[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${cn[n.shape]}</h1>${i.tea?"<p>"+Kn+"</p><aside>"+r.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?r.name:Ji(i.tube)} \u2197</a><p>${Ar}</p>
 <aside>${globalThis.Wind.label(r)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${r.runs?.length?'<svg width="340" viewBox="'+[-s,-s,2*s,2*s].join(" ")+'">'+globalThis.Wind.diagram(r,i.tape)+'<path d="M0 '+-r.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-s} ${-s} ${2*s} ${2*s}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+r.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?s*.8-l*1.6*s/r.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:r.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*s:r.outer}V${s}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${Cs(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${As(o)}</b> \xB7 ${As(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${Ts(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${As(a)}</td><td>${As(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${As(t)}</pre></html>`}var yr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cp=0,uu=1,hp=2;var ud=1,up=2,mi=3,Hi=0,an=1,gi=2,zi=0,Wr=1,du=2,fu=3,pu=4,dp=5,or=100,fp=101,pp=102,mp=103,gp=104,yp=200,xp=201,vp=202,_p=203,El=204,Al=205,bp=206,Mp=207,wp=208,Sp=209,Tp=210,Ep=211,Ap=212,Cp=213,Pp=214,Cl=0,Pl=1,Rl=2,Zr=3,Il=4,Ll=5,Dl=6,Ul=7,dd=0,Rp=1,Ip=2,Bi=0,Lp=1,Dp=2,Up=3,Fp=4,Np=5,kp=6,Op=7;var fd=300,jr=301,$r=302,Fl=303,Nl=304,da=306,kl=1e3,cr=1001,Ol=1002,Ln=1003,zp=1004;var yo=1005;var Gn=1006,ja=1007;var hr=1008;var _i=1009,pd=1010,md=1011,zs=1012,Bc=1013,ur=1014,yi=1015,Ys=1016,Hc=1017,Vc=1018,Kr=1020,gd=35902,yd=1021,xd=1022,Wn=1023,vd=1024,_d=1025,Xr=1026,Jr=1027,bd=1028,Gc=1029,Md=1030,Wc=1031;var Xc=1033,zo=33776,Bo=33777,Ho=33778,Vo=33779,zl=35840,Bl=35841,Hl=35842,Vl=35843,Gl=36196,Wl=37492,Xl=37496,Yl=37808,ql=37809,Zl=37810,jl=37811,$l=37812,Kl=37813,Jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,rc=37820,sc=37821,Go=36492,oc=36494,ac=36495,wd=36283,lc=36284,cc=36285,hc=36286;var Xo=2300,uc=2301,$a=2302,mu=2400,gu=2401,yu=2402;var Bp=3200,Hp=3201;var Sd=0,Vp=1,ei="",In="srgb",Wi="srgb-linear",Yc="display-p3",fa="display-p3-linear",Yo="linear",Pe="srgb",qo="rec709",Zo="p3";var Cr=7680;var xu=519,Gp=512,Wp=513,Xp=514,Td=515,Yp=516,qp=517,Zp=518,jp=519,vu=35044;var _u="300 es",xi=2e3,jo=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Ns=Math.PI/180,Bs=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function on(n,t,e){return Math.max(t,Math.min(e,n))}function qc(n,t){return(n%t+t)%t}function $p(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Kp(n,t,e){return n!==t?(e-n)/(t-n):0}function ks(n,t,e){return(1-e)*n+e*t}function Jp(n,t,e,i){return ks(n,t,1-Math.exp(-e*i))}function Qp(n,t=1){return t-Math.abs(qc(n,t*2)-t)}function tm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function im(n,t){return n+Math.random()*(t-n)}function rm(n){return n*(.5-Math.random())}function sm(n){n!==void 0&&(bu=n);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(n){return n*Ns}function am(n){return n*Bs}function lm(n){return(n&n-1)===0&&n!==0}function cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function um(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),p=s((t-i)/2),u=o((t-i)/2),m=s((i-t)/2),d=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*p,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*m,a*c);break;case"YXY":n.set(l*m,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ed={DEG2RAD:Ns,RAD2DEG:Bs,generateUUID:ss,clamp:on,euclideanModulo:qc,mapLinear:$p,inverseLerp:Kp,lerp:ks,damp:Jp,pingpong:Qp,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:rm,seededRandom:sm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:hm,setQuaternionFromProperEuler:um,normalize:un,denormalize:Vr},oe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],m=i[5],d=i[8],_=r[0],y=r[3],g=r[6],R=r[1],A=r[4],T=r[7],D=r[2],S=r[5],w=r[8];return s[0]=o*_+a*R+l*D,s[3]=o*y+a*A+l*S,s[6]=o*g+a*T+l*w,s[1]=c*_+h*R+p*D,s[4]=c*y+h*A+p*S,s[7]=c*g+h*T+p*w,s[2]=u*_+m*R+d*D,s[5]=u*y+m*A+d*S,s[8]=u*g+m*T+d*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,u=a*l-h*s,m=c*s-o*l,d=e*p+i*u+r*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=p*_,t[1]=(r*c-h*i)*_,t[2]=(a*i-r*o)*_,t[3]=u*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ce;function Ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=$o("canvas");return n.style.display="block",n}var Mu={};function Wo(n){n in Mu||(Mu[n]=!0,console.warn(n))}function fm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function pm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wu=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Su=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ps={[Wi]:{transfer:Yo,primaries:qo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[In]:{transfer:Pe,primaries:qo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[fa]:{transfer:Yo,primaries:Zo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Su),fromReference:n=>n.applyMatrix3(wu)},[Yc]:{transfer:Pe,primaries:Zo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Su),fromReference:n=>n.applyMatrix3(wu).convertLinearToSRGB()}},gm=new Set([Wi,fa]),ye={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Ps[t].toReference,r=Ps[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ps[n].primaries},getTransfer:function(n){return n===ei?Yo:Ps[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Ps[t].luminanceCoefficients)}};function Yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ja(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pr,dc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pr===void 0&&(Pr=$o("canvas")),Pr.width=t.width,Pr.height=t.height;let i=Pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yr(e[i]/255)*255):e[i]=Yr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,Ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qa(r[o].image)):s.push(Qa(r[o]))}else s=Qa(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xm=0,Tn=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cr,r=cr,s=Gn,o=hr,a=Wn,l=_i,c=n.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ss(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kl:t.x=t.x-Math.floor(t.x);break;case cr:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kl:t.y=t.y-Math.floor(t.y);break;case cr:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=fd;Tn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],d=l[9],_=l[2],y=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-_)<.01&&Math.abs(d-y)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+_)<.1&&Math.abs(d+y)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(m+1)/2,D=(g+1)/2,S=(h+u)/4,w=(p+_)/4,P=(d+y)/4;return A>T&&A>D?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=S/i,s=w/i):T>D?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=S/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=w/s,r=P/s),this.set(i,r,s,e),this}let R=Math.sqrt((y-d)*(y-d)+(p-_)*(p-_)+(u-h)*(u-h));return Math.abs(R)<.001&&(R=1),this.x=(y-d)/R,this.y=(p-_)/R,this.z=(u-h)/R,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends bi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jo=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],u=s[o+0],m=s[o+1],d=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=d,t[e+3]=_;return}if(p!==_||l!==u||c!==m||h!==d){let y=1-a,g=l*u+c*m+h*d+p*_,R=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let D=Math.sqrt(A),S=Math.atan2(D,g*R);y=Math.sin(y*S)/D,a=Math.sin(a*S)/D}let T=a*R;if(l=l*y+u*T,c=c*y+m*T,h=h*y+d*T,p=p*y+_*T,y===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=D,c*=D,h*=D,p*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=s[o],u=s[o+1],m=s[o+2],d=s[o+3];return t[e]=a*d+h*p+l*m-c*u,t[e+1]=l*d+h*u+c*p-a*m,t[e+2]=c*d+h*m+a*u-l*p,t[e+3]=h*d-a*p-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),p=a(s/2),u=l(i/2),m=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=u*h*p+c*m*d,this._y=c*m*p-u*h*d,this._z=c*h*d+u*m*p,this._w=c*h*p-u*m*d;break;case"YXZ":this._x=u*h*p+c*m*d,this._y=c*m*p-u*h*d,this._z=c*h*d-u*m*p,this._w=c*h*p+u*m*d;break;case"ZXY":this._x=u*h*p-c*m*d,this._y=c*m*p+u*h*d,this._z=c*h*d+u*m*p,this._w=c*h*p-u*m*d;break;case"ZYX":this._x=u*h*p-c*m*d,this._y=c*m*p+u*h*d,this._z=c*h*d-u*m*p,this._w=c*h*p+u*m*d;break;case"YZX":this._x=u*h*p+c*m*d,this._y=c*m*p+u*h*d,this._z=c*h*d-u*m*p,this._w=c*h*p-u*m*d;break;case"XZY":this._x=u*h*p-c*m*d,this._y=c*m*p-u*h*d,this._z=c*h*d+u*m*p,this._w=c*h*p+u*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=i+a+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>p){let m=2*Math.sqrt(1+i-a-p);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>p){let m=2*Math.sqrt(1+a-i-p);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),p=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=s*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),p=2*(s*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-s*p,this.z=r+l*p+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new Q,Tu=new Xn,ni=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),vo.subVectors(this.max,Rs),Rr.subVectors(t.a,Rs),Ir.subVectors(t.b,Rs),Lr.subVectors(t.c,Rs),Li.subVectors(Ir,Rr),Di.subVectors(Lr,Ir),Qi.subVectors(Rr,Lr);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return!el(e,Rr,Ir,Lr,vo)||(e=[1,0,0,0,1,0,0,0,1],!el(e,Rr,Ir,Lr,vo))?!1:(_o.crossVectors(Li,Di),e=[_o.x,_o.y,_o.z],el(e,Rr,Ir,Lr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],zn=new Q,xo=new ni,Rr=new Q,Ir=new Q,Lr=new Q,Li=new Q,Di=new Q,Qi=new Q,Rs=new Q,vo=new Q,_o=new Q,tr=new Q;function el(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){tr.fromArray(n,s);let a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vm=new ni,Is=new Q,nl=new Q,Hs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Is,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(nl)),this.expandByPoint(Is.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new Q,il=new Q,bo=new Q,Ui=new Q,rl=new Q,Mo=new Q,sl=new Q,Vs=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){il.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(il);let s=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=Ui.dot(this.direction),l=-Ui.dot(bo),c=Ui.lengthSq(),h=Math.abs(1-o*o),p,u,m,d;if(h>0)if(p=o*l-a,u=o*a-l,d=s*h,p>=0)if(u>=-d)if(u<=d){let _=1/h;p*=_,u*=_,m=p*(p+o*u+2*a)+u*(o*p+u+2*l)+c}else u=s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;else u<=-d?(p=Math.max(0,-(-o*s+a)),u=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c):u<=d?(p=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(p=Math.max(0,-(o*s+a)),u=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c);else u=o>0?-s:s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(il).addScaledVector(bo,u),m}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),r=ui.dot(ui)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,r,s){rl.subVectors(e,t),Mo.subVectors(i,t),sl.crossVectors(rl,Mo);let o=this.direction.dot(sl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(Ui,Mo));if(l<0)return null;let c=a*this.direction.dot(rl.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(sl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,r,s,o,a,l,c,h,p,u,m,d,_,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,p,u,m,d,_,y)}set(t,e,i,r,s,o,a,l,c,h,p,u,m,d,_,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=m,g[7]=d,g[11]=_,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Dr.setFromMatrixColumn(t,0).length(),s=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let u=o*h,m=o*p,d=a*h,_=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=m+d*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=d+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*p,d=c*h,_=c*p;e[0]=u+_*a,e[4]=d*a-m,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*p,d=c*h,_=c*p;e[0]=u-_*a,e[4]=-o*p,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*p,d=a*h,_=a*p;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+_,e[1]=l*p,e[5]=_*c+u,e[9]=m*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-u*p,e[8]=d*p+m,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*p+d,e[10]=u-_*p}else if(t.order==="XZY"){let u=o*l,m=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+_,e[5]=o*h,e[9]=m*p-d,e[2]=d*p-m,e[6]=a*h,e[10]=_*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,bm)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Fi.crossVectors(i,wn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Fi.crossVectors(i,wn)),Fi.normalize(),wo.crossVectors(wn,Fi),r[0]=Fi.x,r[4]=wo.x,r[8]=wn.x,r[1]=Fi.y,r[5]=wo.y,r[9]=wn.y,r[2]=Fi.z,r[6]=wo.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],m=i[13],d=i[2],_=i[6],y=i[10],g=i[14],R=i[3],A=i[7],T=i[11],D=i[15],S=r[0],w=r[4],P=r[8],O=r[12],x=r[1],b=r[5],U=r[9],V=r[13],E=r[2],f=r[6],I=r[10],N=r[14],M=r[3],C=r[7],v=r[11],B=r[15];return s[0]=o*S+a*x+l*E+c*M,s[4]=o*w+a*b+l*f+c*C,s[8]=o*P+a*U+l*I+c*v,s[12]=o*O+a*V+l*N+c*B,s[1]=h*S+p*x+u*E+m*M,s[5]=h*w+p*b+u*f+m*C,s[9]=h*P+p*U+u*I+m*v,s[13]=h*O+p*V+u*N+m*B,s[2]=d*S+_*x+y*E+g*M,s[6]=d*w+_*b+y*f+g*C,s[10]=d*P+_*U+y*I+g*v,s[14]=d*O+_*V+y*N+g*B,s[3]=R*S+A*x+T*E+D*M,s[7]=R*w+A*b+T*f+D*C,s[11]=R*P+A*U+T*I+D*v,s[15]=R*O+A*V+T*N+D*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],m=t[14],d=t[3],_=t[7],y=t[11],g=t[15];return d*(+s*l*p-r*c*p-s*a*u+i*c*u+r*a*m-i*l*m)+_*(+e*l*m-e*c*u+s*o*u-r*o*m+r*c*h-s*l*h)+y*(+e*c*p-e*a*m-s*o*p+i*o*m+s*a*h-i*c*h)+g*(-r*a*h-e*l*p+e*a*u+r*o*p-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],m=t[11],d=t[12],_=t[13],y=t[14],g=t[15],R=p*y*c-_*u*c+_*l*m-a*y*m-p*l*g+a*u*g,A=d*u*c-h*y*c-d*l*m+o*y*m+h*l*g-o*u*g,T=h*_*c-d*p*c+d*a*m-o*_*m-h*a*g+o*p*g,D=d*p*l-h*_*l-d*a*u+o*_*u+h*a*y-o*p*y,S=e*R+i*A+r*T+s*D;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=R*w,t[1]=(_*u*s-p*y*s-_*r*m+i*y*m+p*r*g-i*u*g)*w,t[2]=(a*y*s-_*l*s+_*r*c-i*y*c-a*r*g+i*l*g)*w,t[3]=(p*l*s-a*u*s-p*r*c+i*u*c+a*r*m-i*l*m)*w,t[4]=A*w,t[5]=(h*y*s-d*u*s+d*r*m-e*y*m-h*r*g+e*u*g)*w,t[6]=(d*l*s-o*y*s-d*r*c+e*y*c+o*r*g-e*l*g)*w,t[7]=(o*u*s-h*l*s+h*r*c-e*u*c-o*r*m+e*l*m)*w,t[8]=T*w,t[9]=(d*p*s-h*_*s-d*i*m+e*_*m+h*i*g-e*p*g)*w,t[10]=(o*_*s-d*a*s+d*i*c-e*_*c-o*i*g+e*a*g)*w,t[11]=(h*a*s-o*p*s-h*i*c+e*p*c+o*i*m-e*a*m)*w,t[12]=D*w,t[13]=(h*_*r-d*p*r+d*i*u-e*_*u-h*i*y+e*p*y)*w,t[14]=(d*a*r-o*_*r-d*i*l+e*_*l+o*i*y-e*a*y)*w,t[15]=(o*p*r-h*a*r+h*i*l-e*p*l-o*i*u+e*a*u)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,p=a+a,u=s*c,m=s*h,d=s*p,_=o*h,y=o*p,g=a*p,R=l*c,A=l*h,T=l*p,D=i.x,S=i.y,w=i.z;return r[0]=(1-(_+g))*D,r[1]=(m+T)*D,r[2]=(d-A)*D,r[3]=0,r[4]=(m-T)*S,r[5]=(1-(u+g))*S,r[6]=(y+R)*S,r[7]=0,r[8]=(d+A)*w,r[9]=(y-R)*w,r[10]=(1-(u+_))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Dr.set(r[0],r[1],r[2]).length(),o=Dr.set(r[4],r[5],r[6]).length(),a=Dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Bn.copy(this);let c=1/s,h=1/o,p=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,e.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=xi){let l=this.elements,c=2*s/(e-t),h=2*s/(i-r),p=(e+t)/(e-t),u=(i+r)/(i-r),m,d;if(a===xi)m=-(o+s)/(o-s),d=-2*o*s/(o-s);else if(a===jo)m=-o/(o-s),d=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=xi){let l=this.elements,c=1/(e-t),h=1/(i-r),p=1/(o-s),u=(e+t)*c,m=(i+r)*h,d,_;if(a===xi)d=(o+s)*p,_=-2*p;else if(a===jo)d=s*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new Q,Bn=new Re,_m=new Q(0,0,0),bm=new Q(1,1,1),Fi=new Q,wo=new Q,wn=new Q,Eu=new Re,Au=new Xn,ii=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-on(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,Cu=new Q,Ur=new Xn,di=new Re,So=new Q,Ls=new Q,wm=new Q,Sm=new Xn,Pu=new Q(1,0,0),Ru=new Q(0,1,0),Iu=new Q(0,0,1),Lu={type:"added"},Tm={type:"removed"},Fr={type:"childadded",child:null},ol={type:"childremoved",child:null},fn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new ii,i=new Xn,r=new Q(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new ce}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ls,So,this.up):di.lookAt(So,Ls,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(di),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};fn.DEFAULT_UP=new Q(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new Q,fi=new Q,al=new Q,pi=new Q,Nr=new Q,kr=new Q,Du=new Q,ll=new Q,cl=new Q,hl=new Q,ul=new _e,dl=new _e,fl=new _e,ar=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Hn.subVectors(t,e),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Hn.subVectors(r,e),fi.subVectors(i,e),al.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(fi),l=Hn.dot(al),c=fi.dot(fi),h=fi.dot(al),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;let u=1/p,m=(c*l-a*h)*u,d=(o*h-a*l)*u;return s.set(1-m-d,d,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,i),fl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(t,e,i,r){return Hn.subVectors(i,e),fi.subVectors(t,e),Hn.cross(fi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Nr.subVectors(r,i),kr.subVectors(s,i),ll.subVectors(t,i);let l=Nr.dot(ll),c=kr.dot(ll);if(l<=0&&c<=0)return e.copy(i);cl.subVectors(t,r);let h=Nr.dot(cl),p=kr.dot(cl);if(h>=0&&p<=h)return e.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Nr,o);hl.subVectors(t,s);let m=Nr.dot(hl),d=kr.dot(hl);if(d>=0&&m<=d)return e.copy(s);let _=m*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(kr,a);let y=h*d-m*p;if(y<=0&&p-h>=0&&m-d>=0)return Du.subVectors(s,r),a=(p-h)/(p-h+(m-d)),e.copy(r).addScaledVector(Du,a);let g=1/(y+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(Nr,o).addScaledVector(kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},To={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ye.workingColorSpace){if(t=qc(t,1),e=on(e,0,1),i=on(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=pl(o,s,t+1/3),this.g=pl(o,s,t),this.b=pl(o,s,t-1/3)}return ye.toWorkingColorSpace(this,r),this}setStyle(t,e=In){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}copyLinearToSRGB(t){return this.r=Ja(t.r),this.g=Ja(t.g),this.b=Ja(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return ye.fromWorkingColorSpace(sn.copy(this),t),Math.round(on(sn.r*255,0,255))*65536+Math.round(on(sn.g*255,0,255))*256+Math.round(on(sn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(sn.copy(this),e);let i=sn.r,r=sn.g,s=sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=In){ye.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,r=sn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(To);let i=ks(Ni.h,To.h,e),r=ks(Ni.s,To.s,e),s=ks(Ni.l,To.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new he;he.NAMES=Cd;var Em=0,dr=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Wr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==or&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vi=class extends dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new Q,Eo=new oe,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),r=un(r,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}};var ta=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vi=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Am=0,Rn=new Re,ml=new fn,Or=new Q,Sn=new ni,Ds=new ni,$e=new Q,wi=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?ea:ta)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new vi(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Sn.min,Ds.min),Sn.expandByPoint($e),$e.addVectors(Sn.max,Ds.max),Sn.expandByPoint($e)):(Sn.expandByPoint(Ds.min),Sn.expandByPoint(Ds.max))}Sn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)$e.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared($e));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),$e.add(Or)),r=Math.max(r,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new Q,l[P]=new Q;let c=new Q,h=new Q,p=new Q,u=new oe,m=new oe,d=new oe,_=new Q,y=new Q;function g(P,O,x){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,O),p.fromBufferAttribute(i,x),u.fromBufferAttribute(s,P),m.fromBufferAttribute(s,O),d.fromBufferAttribute(s,x),h.sub(c),p.sub(c),m.sub(u),d.sub(u);let b=1/(m.x*d.y-d.x*m.y);isFinite(b)&&(_.copy(h).multiplyScalar(d.y).addScaledVector(p,-m.y).multiplyScalar(b),y.copy(p).multiplyScalar(m.x).addScaledVector(h,-d.x).multiplyScalar(b),a[P].add(_),a[O].add(_),a[x].add(_),l[P].add(y),l[O].add(y),l[x].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let P=0,O=R.length;P<O;++P){let x=R[P],b=x.start,U=x.count;for(let V=b,E=b+U;V<E;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let A=new Q,T=new Q,D=new Q,S=new Q;function w(P){D.fromBufferAttribute(r,P),S.copy(D);let O=a[P];A.copy(O),A.sub(D.multiplyScalar(D.dot(O))).normalize(),T.crossVectors(S,O);let b=T.dot(l[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,b)}for(let P=0,O=R.length;P<O;++P){let x=R[P],b=x.start,U=x.count;for(let V=b,E=b+U;V<E;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new Q,s=new Q,o=new Q,a=new Q,l=new Q,c=new Q,h=new Q,p=new Q;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),_=t.getX(u+1),y=t.getX(u+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,y),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,y),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let _=0,y=l.length;_<y;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new Qe(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,p=c.length;h<p;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let m=c[p];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],p=s[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new Re,er=new Vs,Ao=new Hs,Fu=new Q,Co=new Q,Po=new Q,Ro=new Q,gl=new Q,Io=new Q,Nu=new Q,Lo=new Q,be=class extends fn{constructor(t=new wi,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Io.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],p=s[l];h!==0&&(gl.fromBufferAttribute(p,t),o?Io.addScaledVector(gl,h):Io.addScaledVector(gl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),er.copy(t.ray).recast(t.near),!(Ao.containsPoint(er.origin)===!1&&(er.intersectSphere(Ao,Fu)===null||er.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Uu.copy(s).invert(),er.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let y=u[d],g=o[y.materialIndex],R=Math.max(y.start,m.start),A=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let T=R,D=A;T<D;T+=3){let S=a.getX(T),w=a.getX(T+1),P=a.getX(T+2);r=Do(this,g,t,i,c,h,p,S,w,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let d=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let y=d,g=_;y<g;y+=3){let R=a.getX(y),A=a.getX(y+1),T=a.getX(y+2);r=Do(this,o,t,i,c,h,p,R,A,T),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let y=u[d],g=o[y.materialIndex],R=Math.max(y.start,m.start),A=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let T=R,D=A;T<D;T+=3){let S=T,w=T+1,P=T+2;r=Do(this,g,t,i,c,h,p,S,w,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let d=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let y=d,g=_;y<g;y+=3){let R=y,A=y+1,T=y+2;r=Do(this,o,t,i,c,h,p,R,A,T),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}};function Cm(n,t,e,i,r,s,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Hi,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Co),n.getVertexPosition(l,Po),n.getVertexPosition(c,Ro);let h=Cm(n,t,e,i,Co,Po,Ro,Nu);if(h){let p=new Q;ar.getBarycoord(Nu,Co,Po,Ro,p),r&&(h.uv=ar.getInterpolatedAttribute(r,a,l,c,p,new oe)),s&&(h.uv1=ar.getInterpolatedAttribute(s,a,l,c,p,new oe)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,l,c,p,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Q,materialIndex:0};ar.getNormal(Co,Po,Ro,u.normal),h.face=u,h.barycoord=p}return h}var fr=class n extends wi{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],p=[],u=0,m=0;d("z","y","x",-1,-1,i,e,t,o,s,0),d("z","y","x",1,-1,i,e,-t,o,s,1),d("x","z","y",1,1,t,i,e,r,o,2),d("x","z","y",1,-1,t,i,-e,r,o,3),d("x","y","z",1,-1,t,e,i,r,s,4),d("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vi(c,3)),this.setAttribute("normal",new vi(h,3)),this.setAttribute("uv",new vi(p,2));function d(_,y,g,R,A,T,D,S,w,P,O){let x=T/w,b=D/P,U=T/2,V=D/2,E=S/2,f=w+1,I=P+1,N=0,M=0,C=new Q;for(let v=0;v<I;v++){let B=v*b-V;for(let X=0;X<f;X++){let Z=X*x-U;C[_]=Z*R,C[y]=B*A,C[g]=E,c.push(C.x,C.y,C.z),C[_]=0,C[y]=0,C[g]=S>0?1:-1,h.push(C.x,C.y,C.z),p.push(X/w),p.push(1-v/P),N+=1}}for(let v=0;v<P;v++)for(let B=0;B<w;B++){let X=u+B+f*v,Z=u+B+f*(v+1),Y=u+(B+1)+f*(v+1),$=u+(B+1)+f*v;l.push(X,Z,$),l.push(Z,Y,$),M+=6}a.addGroup(m,M,O),m+=M,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Qr(n[e]);for(let r in i)t[r]=i[r]}return t}function Pm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Rm={clone:Qr,merge:dn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},na=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new Q,ku=new oe,Ou=new oe,xn=class extends na{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Ou),e.subVectors(Ou,ku)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zr=-90,Br=1,mc=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(zr,Br,t,e);r.layers=this.layers,this.add(r);let s=new xn(zr,Br,t,e);s.layers=this.layers,this.add(s);let o=new xn(zr,Br,t,e);o.layers=this.layers,this.add(o);let a=new xn(zr,Br,t,e);a.layers=this.layers,this.add(a);let l=new xn(zr,Br,t,e);l.layers=this.layers,this.add(l);let c=new xn(zr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(p,u,m),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ia=class extends Tn{constructor(t,e,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:jr,super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ia(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fr(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:zi});s.uniforms.tEquirect.value=e;let o=new be(r,s),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=Gn),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},yl=new Q,Dm=new Q,Um=new ce,Vn=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=yl.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Um.getNormalMatrix(t),r=this.coplanarPoint(yl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Hs,Uo=new Q,Gs=class{constructor(t=new Vn,e=new Vn,i=new Vn,r=new Vn,s=new Vn,o=new Vn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],p=r[6],u=r[7],m=r[8],d=r[9],_=r[10],y=r[11],g=r[12],R=r[13],A=r[14],T=r[15];if(i[0].setComponents(l-s,u-c,y-m,T-g).normalize(),i[1].setComponents(l+s,u+c,y+m,T+g).normalize(),i[2].setComponents(l+o,u+h,y+d,T+R).normalize(),i[3].setComponents(l-o,u-h,y-d,T-R).normalize(),i[4].setComponents(l-a,u-p,y-_,T-A).normalize(),e===xi)i[5].setComponents(l+a,u+p,y+_,T+A).normalize();else if(e===jo)i[5].setComponents(a,p,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Uo.x=r.normal.x>0?t.max.x:t.min.x,Uo.y=r.normal.y>0?t.max.y:t.min.y,Uo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Fm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((m,d)=>m.start-d.start);let u=0;for(let m=1;m<p.length;m++){let d=p[u],_=p[m];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++u,p[u]=_)}p.length=u+1;for(let m=0,d=p.length;m<d;m++){let _=p[m];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ts=class n extends wi{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,p=t/a,u=e/l,m=[],d=[],_=[],y=[];for(let g=0;g<h;g++){let R=g*u-o;for(let A=0;A<c;A++){let T=A*p-s;d.push(T,-R,0),_.push(0,0,1),y.push(A/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<a;R++){let A=R+c*g,T=R+c*(g+1),D=R+1+c*(g+1),S=R+1+c*g;m.push(A,T,S),m.push(T,D,S)}this.setIndex(m),this.setAttribute("position",new vi(d,3)),this.setAttribute("normal",new vi(_,3)),this.setAttribute("uv",new vi(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Nm=`#ifdef USE_ALPHAHASH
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
}`,Fg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,le={alphahash_fragment:Nm,alphahash_pars_fragment:km,alphamap_fragment:Om,alphamap_pars_fragment:zm,alphatest_fragment:Bm,alphatest_pars_fragment:Hm,aomap_fragment:Vm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:Ym,beginnormal_vertex:qm,bsdfs:Zm,iridescence_fragment:jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:rg,common:sg,cube_uv_reflection_fragment:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:_g,fog_fragment:bg,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Ag,lights_toon_fragment:Pg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Ng,lights_fragment_end:kg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:Hg,map_fragment:Vg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Zg,morphcolor_vertex:jg,morphnormal_vertex:$g,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:x0,shadowmap_vertex:v0,shadowmask_pars_fragment:_0,skinbase_vertex:b0,skinning_pars_vertex:M0,skinning_vertex:w0,skinnormal_vertex:S0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:R0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:F0,background_frag:N0,backgroundCube_vert:k0,backgroundCube_frag:O0,cube_vert:z0,cube_frag:B0,depth_vert:H0,depth_frag:V0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:q0,linedashed_frag:Z0,meshbasic_vert:j0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:Q0,meshmatcap_frag:ty,meshnormal_vert:ey,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:ry,meshphysical_vert:sy,meshphysical_frag:oy,meshtoon_vert:ay,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},kt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ti={basic:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:dn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:dn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:dn([kt.points,kt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:dn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:dn([kt.common,kt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:dn([kt.sprite,kt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:dn([kt.common,kt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:dn([kt.lights,kt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ti.physical={uniforms:dn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Fo={r:0,b:0,g:0},ir=new ii,my=new Re;function gy(n,t,e,i,r,s,o){let a=new he(0),l=s===!0?0:1,c,h,p=null,u=0,m=null;function d(R){let A=R.isScene===!0?R.background:null;return A&&A.isTexture&&(A=(R.backgroundBlurriness>0?e:t).get(A)),A}function _(R){let A=!1,T=d(R);T===null?g(a,l):T&&T.isColor&&(g(T,1),A=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,A){let T=d(A);T&&(T.isCubeTexture||T.mapping===da)?(h===void 0&&(h=new be(new fr(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Qr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ir.copy(A.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(ir)),h.material.toneMapped=ye.getTransfer(T.colorSpace)!==Pe,(p!==T||u!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,p=T,u=T.version,m=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new be(new ts(2,2),new ri({name:"BackgroundMaterial",uniforms:Qr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ye.getTransfer(T.colorSpace)!==Pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||u!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,p=T,u=T.version,m=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function g(R,A){R.getRGB(Fo,Pd(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),l=A,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(a,l)},render:_,addToRenderList:y}}function yy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(x,b,U,V,E){let f=!1,I=p(V,U,b);s!==I&&(s=I,c(s.object)),f=m(x,V,U,E),f&&d(x,V,U,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(f||o)&&(o=!1,T(x,b,U,V),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function p(x,b,U){let V=U.wireframe===!0,E=i[x.id];E===void 0&&(E={},i[x.id]=E);let f=E[b.id];f===void 0&&(f={},E[b.id]=f);let I=f[V];return I===void 0&&(I=u(l()),f[V]=I),I}function u(x){let b=[],U=[],V=[];for(let E=0;E<e;E++)b[E]=0,U[E]=0,V[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:V,object:x,attributes:{},index:null}}function m(x,b,U,V){let E=s.attributes,f=b.attributes,I=0,N=U.getAttributes();for(let M in N)if(N[M].location>=0){let v=E[M],B=f[M];if(B===void 0&&(M==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),M==="instanceColor"&&x.instanceColor&&(B=x.instanceColor)),v===void 0||v.attribute!==B||B&&v.data!==B.data)return!0;I++}return s.attributesNum!==I||s.index!==V}function d(x,b,U,V){let E={},f=b.attributes,I=0,N=U.getAttributes();for(let M in N)if(N[M].location>=0){let v=f[M];v===void 0&&(M==="instanceMatrix"&&x.instanceMatrix&&(v=x.instanceMatrix),M==="instanceColor"&&x.instanceColor&&(v=x.instanceColor));let B={};B.attribute=v,v&&v.data&&(B.data=v.data),E[M]=B,I++}s.attributes=E,s.attributesNum=I,s.index=V}function _(){let x=s.newAttributes;for(let b=0,U=x.length;b<U;b++)x[b]=0}function y(x){g(x,0)}function g(x,b){let U=s.newAttributes,V=s.enabledAttributes,E=s.attributeDivisors;U[x]=1,V[x]===0&&(n.enableVertexAttribArray(x),V[x]=1),E[x]!==b&&(n.vertexAttribDivisor(x,b),E[x]=b)}function R(){let x=s.newAttributes,b=s.enabledAttributes;for(let U=0,V=b.length;U<V;U++)b[U]!==x[U]&&(n.disableVertexAttribArray(U),b[U]=0)}function A(x,b,U,V,E,f,I){I===!0?n.vertexAttribIPointer(x,b,U,E,f):n.vertexAttribPointer(x,b,U,V,E,f)}function T(x,b,U,V){_();let E=V.attributes,f=U.getAttributes(),I=b.defaultAttributeValues;for(let N in f){let M=f[N];if(M.location>=0){let C=E[N];if(C===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(C=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(C=x.instanceColor)),C!==void 0){let v=C.normalized,B=C.itemSize,X=t.get(C);if(X===void 0)continue;let Z=X.buffer,Y=X.type,$=X.bytesPerElement,tt=Y===n.INT||Y===n.UNSIGNED_INT||C.gpuType===Bc;if(C.isInterleavedBufferAttribute){let ht=C.data,bt=ht.stride,Mt=C.offset;if(ht.isInstancedInterleavedBuffer){for(let jt=0;jt<M.locationSize;jt++)g(M.location+jt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let jt=0;jt<M.locationSize;jt++)y(M.location+jt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let jt=0;jt<M.locationSize;jt++)A(M.location+jt,B/M.locationSize,Y,v,bt*$,(Mt+B/M.locationSize*jt)*$,tt)}else{if(C.isInstancedBufferAttribute){for(let ht=0;ht<M.locationSize;ht++)g(M.location+ht,C.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ht=0;ht<M.locationSize;ht++)y(M.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ht=0;ht<M.locationSize;ht++)A(M.location+ht,B/M.locationSize,Y,v,B*$,B/M.locationSize*ht*$,tt)}}else if(I!==void 0){let v=I[N];if(v!==void 0)switch(v.length){case 2:n.vertexAttrib2fv(M.location,v);break;case 3:n.vertexAttrib3fv(M.location,v);break;case 4:n.vertexAttrib4fv(M.location,v);break;default:n.vertexAttrib1fv(M.location,v)}}}}R()}function D(){P();for(let x in i){let b=i[x];for(let U in b){let V=b[U];for(let E in V)h(V[E].object),delete V[E];delete b[U]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;let b=i[x.id];for(let U in b){let V=b[U];for(let E in V)h(V[E].object),delete V[E];delete b[U]}delete i[x.id]}function w(x){for(let b in i){let U=i[b];if(U[x.id]===void 0)continue;let V=U[x.id];for(let E in V)h(V[E].object),delete V[E];delete U[x.id]}}function P(){O(),o=!0,s!==r&&(s=r,c(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:O,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:y,disableUnusedAttributes:R}}function xy(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,p){p!==0&&(n.drawArraysInstanced(i,c,h,p),e.update(h,i,p))}function a(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,p);let m=0;for(let d=0;d<p;d++)m+=h[d];e.update(m,i,1)}function l(c,h,p,u){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<c.length;d++)o(c[d],h[d],u[d]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,p);let d=0;for(let _=0;_<p;_++)d+=h[_];for(let _=0;_<u.length;_++)e.update(d,i,u[_])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vy(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Wn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let P=w===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==_i&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==yi&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=d>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:D,maxSamples:S}}function _y(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Vn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||i!==0||r;return r=u,i=p.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,m){let d=p.clippingPlanes,_=p.clipIntersection,y=p.clipShadows,g=n.get(p);if(!r||d===null||d.length===0||s&&!y)s?h(null):c();else{let R=s?0:i,A=R*4,T=g.clippingState||null;l.value=T,T=h(d,u,A,m);for(let D=0;D!==A;++D)T[D]=e[D];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,u,m,d){let _=p!==null?p.length:0,y=null;if(_!==0){if(y=l.value,d!==!0||y===null){let g=m+_*4,R=u.matrixWorldInverse;a.getNormalMatrix(R),(y===null||y.length<g)&&(y=new Float32Array(g));for(let A=0,T=m;A!==_;++A,T+=4)o.copy(p[A]).applyMatrix4(R,a),o.normal.toArray(y,T),y[T+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,y}}function by(n){let t=new WeakMap;function e(o,a){return a===Fl?o.mapping=jr:a===Nl&&(o.mapping=$r),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fl||a===Nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var es=class extends na{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gr=4,zu=[.125,.215,.35,.446,.526,.582],lr=20,xl=new es,Bu=new he,vl=null,_l=0,bl=0,Ml=!1,sr=(1+Math.sqrt(5))/2,Hr=1/sr,Hu=[new Q(-sr,Hr,0),new Q(sr,Hr,0),new Q(-Hr,0,sr),new Q(Hr,0,sr),new Q(0,sr,-Hr),new Q(0,sr,Hr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,_l,bl),this._renderer.xr.enabled=Ml,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Ys,format:Wn,colorSpace:Wi,depthBuffer:!1},r=Vu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(s)),this._blurMaterial=wy(s,t,e)}return r}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,i,r){let a=new xn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Bi,h.autoClear=!1;let m=new Vi({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),d=new be(new fr,m),_=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,_=!0):(m.color.copy(Bu),_=!0);for(let g=0;g<6;g++){let R=g%3;R===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):R===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let A=this._cubeSize;No(r,R*A,g>2?A:0,A,A),h.setRenderTarget(r),_&&h.render(d,a),h.render(t,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===jr||t.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,xl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hu[(r-s-1)%Hu.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new be(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[i]-1,d=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*lr-1),_=s/d,y=isFinite(s)?1+Math.floor(h*_):lr;y>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${lr}`);let g=[],R=0;for(let w=0;w<lr;++w){let P=w/_,O=Math.exp(-P*P/2);g.push(O),w===0?R+=O:w<y&&(R+=2*O)}for(let w=0;w<g.length;w++)g[w]=g[w]/R;u.envMap.value=t.texture,u.samples.value=y,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:A}=this;u.dTheta.value=d,u.mipInt.value=A-i;let T=this._sizeLods[r],D=3*T*(r>A-Gr?r-A+Gr:0),S=4*(this._cubeSize-T);No(e,D,S,3*T,2*T),l.setRenderTarget(e),l.render(p,xl)}};function My(n){let t=[],e=[],i=[],r=n,s=n-Gr+1+zu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Gr?l=zu[o-n+Gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,p=1+c,u=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,d=6,_=3,y=2,g=1,R=new Float32Array(_*d*m),A=new Float32Array(y*d*m),T=new Float32Array(g*d*m);for(let S=0;S<m;S++){let w=S%3*2/3-1,P=S>2?0:-1,O=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];R.set(O,_*d*S),A.set(u,y*d*S);let x=[S,S,S,S,S,S];T.set(x,g*d*S)}let D=new wi;D.setAttribute("position",new Qe(R,_)),D.setAttribute("uv",new Qe(A,y)),D.setAttribute("faceIndex",new Qe(T,g)),t.push(D),r>Gr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vu(n,t,e){let i=new Mi(n,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function wy(n,t,e){let i=new Float32Array(lr),r=new Q(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Gu(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Wu(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Sy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fl||l===Nl,h=l===jr||l===$r;if(c||h){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ns(n)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&r(m)?(e===null&&(e=new ns(n)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",s),p.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ty(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Wo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ey(n,t,e,i){let r={},s=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let d in u.attributes)t.remove(u.attributes[d]);for(let d in u.morphAttributes){let _=u.morphAttributes[d];for(let y=0,g=_.length;y<g;y++)t.remove(_[y])}u.removeEventListener("dispose",o),delete r[u.id];let m=s.get(u);m&&(t.remove(m),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function l(p){let u=p.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER);let m=p.morphAttributes;for(let d in m){let _=m[d];for(let y=0,g=_.length;y<g;y++)t.update(_[y],n.ARRAY_BUFFER)}}function c(p){let u=[],m=p.index,d=p.attributes.position,_=0;if(m!==null){let R=m.array;_=m.version;for(let A=0,T=R.length;A<T;A+=3){let D=R[A+0],S=R[A+1],w=R[A+2];u.push(D,S,S,w,w,D)}}else if(d!==void 0){let R=d.array;_=d.version;for(let A=0,T=R.length/3-1;A<T;A+=3){let D=A+0,S=A+1,w=A+2;u.push(D,S,S,w,w,D)}}else return;let y=new(Ad(u)?ea:ta)(u,1);y.version=_;let g=s.get(p);g&&t.remove(g),s.set(p,y)}function h(p){let u=s.get(p);if(u){let m=p.index;m!==null&&u.version<m.version&&c(p)}else c(p);return s.get(p)}return{get:a,update:l,getWireframeAttribute:h}}function Ay(n,t,e){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,s,u*o),e.update(m,i,1)}function c(u,m,d){d!==0&&(n.drawElementsInstanced(i,m,s,u*o,d),e.update(m,i,d))}function h(u,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,u,0,d);let y=0;for(let g=0;g<d;g++)y+=m[g];e.update(y,i,1)}function p(u,m,d,_){if(d===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<u.length;g++)c(u[g]/o,m[g],_[g]);else{y.multiDrawElementsInstancedWEBGL(i,m,0,s,u,0,_,0,d);let g=0;for(let R=0;R<d;R++)g+=m[R];for(let R=0;R<_.length;R++)e.update(g,i,_[R])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Cy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Py(n,t,e){let i=new WeakMap,r=new _e;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==p){let O=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],A=0;m===!0&&(A=1),d===!0&&(A=2),_===!0&&(A=3);let T=a.attributes.position.count*A,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*D*4*p),w=new Jo(S,T,D,p);w.type=yi,w.needsUpdate=!0;let P=A*4;for(let x=0;x<p;x++){let b=y[x],U=g[x],V=R[x],E=T*D*4*x;for(let f=0;f<b.count;f++){let I=f*P;m===!0&&(r.fromBufferAttribute(b,f),S[E+I+0]=r.x,S[E+I+1]=r.y,S[E+I+2]=r.z,S[E+I+3]=0),d===!0&&(r.fromBufferAttribute(U,f),S[E+I+4]=r.x,S[E+I+5]=r.y,S[E+I+6]=r.z,S[E+I+7]=0),_===!0&&(r.fromBufferAttribute(V,f),S[E+I+8]=r.x,S[E+I+9]=r.y,S[E+I+10]=r.z,S[E+I+11]=V.itemSize===4?r.w:1)}}u={count:p,texture:w,size:new oe(T,D)},i.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Ry(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,p=t.get(l,h);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return p}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ra=class extends Tn{constructor(t,e,i,r,s,o,a,l,c,h=Xr){if(h!==Xr&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xr&&(i=ur),i===void 0&&h===Jr&&(i=Kr),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new Tn,Xu=new ra(1,1),Ld=new Jo,Dd=new pc,Ud=new ia,Yu=[],qu=[],Zu=new Float32Array(16),ju=new Float32Array(9),$u=new Float32Array(4);function os(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pa(n,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),Ye(e,i)}}function Ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;ju.set(i),n.uniformMatrix3fv(this.addr,!1,ju),Ye(e,i)}}function ky(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Zu.set(i),n.uniformMatrix4fv(this.addr,!1,Zu),Ye(e,i)}}function Oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Yy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xu.compareFunction=Td,s=Xu):s=Id,e.setTexture2D(t||s,r)}function qy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Dd,r)}function Zy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Ud,r)}function jy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ld,r)}function $y(n){switch(n){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return Fy;case 35675:return Ny;case 35676:return ky;case 5124:case 35670:return Oy;case 35667:case 35671:return zy;case 35668:case 35672:return By;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return jy}}function Ky(n,t){n.uniform1fv(this.addr,t)}function Jy(n,t){let e=os(t,this.size,2);n.uniform2fv(this.addr,e)}function Qy(n,t){let e=os(t,this.size,3);n.uniform3fv(this.addr,e)}function tx(n,t){let e=os(t,this.size,4);n.uniform4fv(this.addr,e)}function ex(n,t){let e=os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nx(n,t){let e=os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ix(n,t){let e=os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rx(n,t){n.uniform1iv(this.addr,t)}function sx(n,t){n.uniform2iv(this.addr,t)}function ox(n,t){n.uniform3iv(this.addr,t)}function ax(n,t){n.uniform4iv(this.addr,t)}function lx(n,t){n.uniform1uiv(this.addr,t)}function cx(n,t){n.uniform2uiv(this.addr,t)}function hx(n,t){n.uniform3uiv(this.addr,t)}function ux(n,t){n.uniform4uiv(this.addr,t)}function dx(n,t,e){let i=this.cache,r=t.length,s=pa(e,r);Xe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Id,s[o])}function fx(n,t,e){let i=this.cache,r=t.length,s=pa(e,r);Xe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Dd,s[o])}function px(n,t,e){let i=this.cache,r=t.length,s=pa(e,r);Xe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ud,s[o])}function mx(n,t,e){let i=this.cache,r=t.length,s=pa(e,r);Xe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ld,s[o])}function gx(n){switch(n){case 5126:return Ky;case 35664:return Jy;case 35665:return Qy;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$y(e.type)}},xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function yx(n,t,e){let i=n.name,r=i.length;for(wl.lastIndex=0;;){let s=wl.exec(i),o=wl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ku(e,c===void 0?new yc(a,n,t):new xc(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new vc(a),Ku(e,p)),e=p}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);yx(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xx=37297,vx=0;function _x(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function bx(n){let t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(n),i;switch(t===e?i="":t===Zo&&e===qo?i="LinearDisplayP3ToLinearSRGB":t===qo&&e===Zo&&(i="LinearSRGBToLinearDisplayP3"),n){case Wi:case fa:return[i,"LinearTransferOETF"];case In:case Yc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+_x(n.getShaderSource(t),o)}else return r}function Mx(n,t){let e=bx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wx(n,t){let e;switch(t){case Lp:e="Linear";break;case Dp:e="Reinhard";break;case Up:e="Cineon";break;case Fp:e="ACESFilmic";break;case kp:e="AgX";break;case Op:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new Q;function Sx(){ye.getLuminanceCoefficients(ko);let n=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Ex(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ax(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Fs(n){return n!==""}function td(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(Cx,Rx)}var Px=new Map;function Rx(n,t){let e=le[t];if(e===void 0){let i=Px.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(Ix,Lx)}function Lx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function id(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Dx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===up?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jr:case $r:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$r&&(t="ENVMAP_MODE_REFRACTION"),t}function Nx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Ip:t="ENVMAP_BLENDING_ADD";break}return t}function kx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ox(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Dx(e),c=Ux(e),h=Fx(e),p=Nx(e),u=kx(e),m=Tx(e),d=Ex(s),_=r.createProgram(),y,g,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fs).join(`
`),g.length>0&&(g+=`
`)):(y=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?le.tonemapping_pars_fragment:"",e.toneMapping!==Bi?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=_c(o),o=td(o,e),o=ed(o,e),a=_c(a),a=td(a,e),a=ed(a,e),o=nd(o),a=nd(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=R+y+o,T=R+g+a,D=Ju(r,r.VERTEX_SHADER,A),S=Ju(r,r.FRAGMENT_SHADER,T);r.attachShader(_,D),r.attachShader(_,S),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(b){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(_).trim(),V=r.getShaderInfoLog(D).trim(),E=r.getShaderInfoLog(S).trim(),f=!0,I=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(f=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,S);else{let N=Qu(r,D,"vertex"),M=Qu(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+N+`
`+M)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||E==="")&&(I=!1);I&&(b.diagnostics={runnable:f,programLog:U,vertexShader:{log:V,prefix:y},fragmentShader:{log:E,prefix:g}})}r.deleteShader(D),r.deleteShader(S),P=new qr(r,_),O=Ax(r,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let O;this.getAttributes=function(){return O===void 0&&w(this),O};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,xx)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=S,this}var zx=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Bx(n,t,e,i,r,s,o){let a=new Qo,l=new bc,c=new Set,h=[],p=r.logarithmicDepthBuffer,u=r.reverseDepthBuffer,m=r.vertexTextures,d=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,U,V,E){let f=V.fog,I=E.geometry,N=x.isMeshStandardMaterial?V.environment:null,M=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),C=M&&M.mapping===da?M.image.height:null,v=_[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=B!==void 0?B.length:0,Z=0;I.morphAttributes.position!==void 0&&(Z=1),I.morphAttributes.normal!==void 0&&(Z=2),I.morphAttributes.color!==void 0&&(Z=3);let Y,$,tt,ht;if(v){let Yt=ti[v];Y=Yt.vertexShader,$=Yt.fragmentShader}else Y=x.vertexShader,$=x.fragmentShader,l.update(x),tt=l.getVertexShaderID(x),ht=l.getFragmentShaderID(x);let bt=n.getRenderTarget(),Mt=E.isInstancedMesh===!0,jt=E.isBatchedMesh===!0,zt=!!x.map,wt=!!x.matcap,W=!!M,re=!!x.aoMap,Wt=!!x.lightMap,vt=!!x.bumpMap,Ft=!!x.normalMap,Kt=!!x.displacementMap,Ht=!!x.emissiveMap,z=!!x.metalnessMap,L=!!x.roughnessMap,J=x.anisotropy>0,ot=x.clearcoat>0,ct=x.dispersion>0,at=x.iridescence>0,St=x.sheen>0,_t=x.transmission>0,mt=J&&!!x.anisotropyMap,Jt=ot&&!!x.clearcoatMap,rt=ot&&!!x.clearcoatNormalMap,ut=ot&&!!x.clearcoatRoughnessMap,yt=at&&!!x.iridescenceMap,Et=at&&!!x.iridescenceThicknessMap,xt=St&&!!x.sheenColorMap,Nt=St&&!!x.sheenRoughnessMap,Ut=!!x.specularMap,$t=!!x.specularColorMap,j=!!x.specularIntensityMap,Tt=_t&&!!x.transmissionMap,et=_t&&!!x.thicknessMap,dt=!!x.gradientMap,Dt=!!x.alphaMap,gt=x.alphaTest>0,At=!!x.alphaHash,ne=!!x.extensions,Lt=Bi;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Lt=n.toneMapping);let Ot={shaderID:v,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:$,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:jt,batchingColor:jt&&E._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&E.instanceColor!==null,instancingMorph:Mt&&E.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Wi,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:wt,envMap:W,envMapMode:W&&M.mapping,envMapCubeUVHeight:C,aoMap:re,lightMap:Wt,bumpMap:vt,normalMap:Ft,displacementMap:m&&Kt,emissiveMap:Ht,normalMapObjectSpace:Ft&&x.normalMapType===Vp,normalMapTangentSpace:Ft&&x.normalMapType===Sd,metalnessMap:z,roughnessMap:L,anisotropy:J,anisotropyMap:mt,clearcoat:ot,clearcoatMap:Jt,clearcoatNormalMap:rt,clearcoatRoughnessMap:ut,dispersion:ct,iridescence:at,iridescenceMap:yt,iridescenceThicknessMap:Et,sheen:St,sheenColorMap:xt,sheenRoughnessMap:Nt,specularMap:Ut,specularColorMap:$t,specularIntensityMap:j,transmission:_t,transmissionMap:Tt,thicknessMap:et,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Wr&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:gt,alphaHash:At,combine:x.combine,mapUv:zt&&y(x.map.channel),aoMapUv:re&&y(x.aoMap.channel),lightMapUv:Wt&&y(x.lightMap.channel),bumpMapUv:vt&&y(x.bumpMap.channel),normalMapUv:Ft&&y(x.normalMap.channel),displacementMapUv:Kt&&y(x.displacementMap.channel),emissiveMapUv:Ht&&y(x.emissiveMap.channel),metalnessMapUv:z&&y(x.metalnessMap.channel),roughnessMapUv:L&&y(x.roughnessMap.channel),anisotropyMapUv:mt&&y(x.anisotropyMap.channel),clearcoatMapUv:Jt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:rt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&y(x.sheenRoughnessMap.channel),specularMapUv:Ut&&y(x.specularMap.channel),specularColorMapUv:$t&&y(x.specularColorMap.channel),specularIntensityMapUv:j&&y(x.specularIntensityMap.channel),transmissionMapUv:Tt&&y(x.transmissionMap.channel),thicknessMapUv:et&&y(x.thicknessMap.channel),alphaMapUv:Dt&&y(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ft||J),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(zt||Dt),fog:!!f,useFog:x.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:u,skinning:E.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Lt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gi,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function R(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)b.push(U),b.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(A(b,x),T(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function A(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function T(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),x.push(a.mask)}function D(x){let b=_[x.type],U;if(b){let V=ti[b];U=Rm.clone(V.uniforms)}else U=x.uniforms;return U}function S(x,b){let U;for(let V=0,E=h.length;V<E;V++){let f=h[V];if(f.cacheKey===b){U=f,++U.usedTimes;break}}return U===void 0&&(U=new Ox(n,b,x,s),h.push(U)),U}function w(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function P(x){l.remove(x)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:R,getUniforms:D,acquireProgram:S,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:O}}function Hx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Vx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(p,u,m,d,_,y){let g=n[t];return g===void 0?(g={id:p.id,object:p,geometry:u,material:m,groupOrder:d,renderOrder:p.renderOrder,z:_,group:y},n[t]=g):(g.id=p.id,g.object=p,g.geometry=u,g.material=m,g.groupOrder=d,g.renderOrder=p.renderOrder,g.z=_,g.group=y),t++,g}function a(p,u,m,d,_,y){let g=o(p,u,m,d,_,y);m.transmission>0?i.push(g):m.transparent===!0?r.push(g):e.push(g)}function l(p,u,m,d,_,y){let g=o(p,u,m,d,_,y);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):e.unshift(g)}function c(p,u){e.length>1&&e.sort(p||Vx),i.length>1&&i.sort(u||rd),r.length>1&&r.sort(u||rd)}function h(){for(let p=t,u=n.length;p<u;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Gx(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new sd,n.set(i,[o])):r>=s.length?(o=new sd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new he};break;case"SpotLight":e={position:new Q,direction:new Q,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function Xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Yx=0;function qx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zx(n){let t=new Wx,e=Xx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let r=new Q,s=new Re,o=new Re;function a(c){let h=0,p=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let m=0,d=0,_=0,y=0,g=0,R=0,A=0,T=0,D=0,S=0,w=0;c.sort(qx);for(let O=0,x=c.length;O<x;O++){let b=c[O],U=b.color,V=b.intensity,E=b.distance,f=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=U.r*V,p+=U.g*V,u+=U.b*V;else if(b.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(b.sh.coefficients[I],V);w++}else if(b.isDirectionalLight){let I=t.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let N=b.shadow,M=e.get(b);M.shadowIntensity=N.intensity,M.shadowBias=N.bias,M.shadowNormalBias=N.normalBias,M.shadowRadius=N.radius,M.shadowMapSize=N.mapSize,i.directionalShadow[m]=M,i.directionalShadowMap[m]=f,i.directionalShadowMatrix[m]=b.shadow.matrix,R++}i.directional[m]=I,m++}else if(b.isSpotLight){let I=t.get(b);I.position.setFromMatrixPosition(b.matrixWorld),I.color.copy(U).multiplyScalar(V),I.distance=E,I.coneCos=Math.cos(b.angle),I.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),I.decay=b.decay,i.spot[_]=I;let N=b.shadow;if(b.map&&(i.spotLightMap[D]=b.map,D++,N.updateMatrices(b),b.castShadow&&S++),i.spotLightMatrix[_]=N.matrix,b.castShadow){let M=e.get(b);M.shadowIntensity=N.intensity,M.shadowBias=N.bias,M.shadowNormalBias=N.normalBias,M.shadowRadius=N.radius,M.shadowMapSize=N.mapSize,i.spotShadow[_]=M,i.spotShadowMap[_]=f,T++}_++}else if(b.isRectAreaLight){let I=t.get(b);I.color.copy(U).multiplyScalar(V),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),i.rectArea[y]=I,y++}else if(b.isPointLight){let I=t.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),I.distance=b.distance,I.decay=b.decay,b.castShadow){let N=b.shadow,M=e.get(b);M.shadowIntensity=N.intensity,M.shadowBias=N.bias,M.shadowNormalBias=N.normalBias,M.shadowRadius=N.radius,M.shadowMapSize=N.mapSize,M.shadowCameraNear=N.camera.near,M.shadowCameraFar=N.camera.far,i.pointShadow[d]=M,i.pointShadowMap[d]=f,i.pointShadowMatrix[d]=b.shadow.matrix,A++}i.point[d]=I,d++}else if(b.isHemisphereLight){let I=t.get(b);I.skyColor.copy(b.color).multiplyScalar(V),I.groundColor.copy(b.groundColor).multiplyScalar(V),i.hemi[g]=I,g++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==m||P.pointLength!==d||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==g||P.numDirectionalShadows!==R||P.numPointShadows!==A||P.numSpotShadows!==T||P.numSpotMaps!==D||P.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+D-S,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,P.directionalLength=m,P.pointLength=d,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=g,P.numDirectionalShadows=R,P.numPointShadows=A,P.numSpotShadows=T,P.numSpotMaps=D,P.numLightProbes=w,i.version=Yx++)}function l(c,h){let p=0,u=0,m=0,d=0,_=0,y=h.matrixWorldInverse;for(let g=0,R=c.length;g<R;g++){let A=c[g];if(A.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),p++}else if(A.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),m++}else if(A.isRectAreaLight){let T=i.rectArea[d];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(y),o.identity(),s.copy(A.matrixWorld),s.premultiply(y),o.extractRotation(s),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),d++}else if(A.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(y),u++}else if(A.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(y),_++}}}return{setup:a,setupView:l,state:i}}function od(n){let t=new Zx(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function jx(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new od(n),t.set(r,[a])):s>=o.length?(a=new od(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wc=class extends dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$x=`void main() {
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
}`;function Jx(n,t,e){let i=new Gs,r=new oe,s=new oe,o=new _e,a=new wc({depthPacking:Hp}),l=new Sc,c={},h=e.maxTextureSize,p={[Hi]:an,[an]:Hi,[gi]:gi},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:$x,fragmentShader:Kx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new wi;d.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(d,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let g=this.type;this.render=function(S,w,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||S.length===0)return;let O=n.getRenderTarget(),x=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),U=n.state;U.setBlending(zi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=g!==mi&&this.type===mi,E=g===mi&&this.type!==mi;for(let f=0,I=S.length;f<I;f++){let N=S[f],M=N.shadow;if(M===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;r.copy(M.mapSize);let C=M.getFrameExtents();if(r.multiply(C),s.copy(M.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/C.x),r.x=s.x*C.x,M.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/C.y),r.y=s.y*C.y,M.mapSize.y=s.y)),M.map===null||V===!0||E===!0){let B=this.type!==mi?{minFilter:Ln,magFilter:Ln}:{};M.map!==null&&M.map.dispose(),M.map=new Mi(r.x,r.y,B),M.map.texture.name=N.name+".shadowMap",M.camera.updateProjectionMatrix()}n.setRenderTarget(M.map),n.clear();let v=M.getViewportCount();for(let B=0;B<v;B++){let X=M.getViewport(B);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),U.viewport(o),M.updateMatrices(N,B),i=M.getFrustum(),T(w,P,M.camera,N,this.type)}M.isPointLightShadow!==!0&&this.type===mi&&R(M,P),M.needsUpdate=!1}g=this.type,y.needsUpdate=!1,n.setRenderTarget(O,x,b)};function R(S,w){let P=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Mi(r.x,r.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,P,u,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,P,m,_,null)}function A(S,w,P,O){let x=null,b=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)x=b;else if(x=P.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=x.uuid,V=w.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let f=E[V];f===void 0&&(f=x.clone(),E[V]=f,w.addEventListener("dispose",D)),x=f}if(x.visible=w.visible,x.wireframe=w.wireframe,O===mi?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:p[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=n.properties.get(x);U.light=P}return x}function T(S,w,P,O,x){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let V=t.update(S),E=S.material;if(Array.isArray(E)){let f=V.groups;for(let I=0,N=f.length;I<N;I++){let M=f[I],C=E[M.materialIndex];if(C&&C.visible){let v=A(S,C,O,x);S.onBeforeShadow(n,S,w,P,V,v,M),n.renderBufferDirect(P,null,V,v,S,M),S.onAfterShadow(n,S,w,P,V,v,M)}}}else if(E.visible){let f=A(S,E,O,x);S.onBeforeShadow(n,S,w,P,V,f,null),n.renderBufferDirect(P,null,V,f,S,null),S.onAfterShadow(n,S,w,P,V,f,null)}}let U=S.children;for(let V=0,E=U.length;V<E;V++)T(U[V],w,P,O,x)}function D(S){S.target.removeEventListener("dispose",D);for(let P in c){let O=c[P],x=S.target.uuid;x in O&&(O[x].dispose(),delete O[x])}}}var Qx={[Cl]:Pl,[Rl]:Dl,[Il]:Ul,[Zr]:Ll,[Pl]:Cl,[Dl]:Rl,[Ul]:Il,[Ll]:Zr};function tv(n){function t(){let j=!1,Tt=new _e,et=null,dt=new _e(0,0,0,0);return{setMask:function(Dt){et!==Dt&&!j&&(n.colorMask(Dt,Dt,Dt,Dt),et=Dt)},setLocked:function(Dt){j=Dt},setClear:function(Dt,gt,At,ne,Lt){Lt===!0&&(Dt*=ne,gt*=ne,At*=ne),Tt.set(Dt,gt,At,ne),dt.equals(Tt)===!1&&(n.clearColor(Dt,gt,At,ne),dt.copy(Tt))},reset:function(){j=!1,et=null,dt.set(-1,0,0,0)}}}function e(){let j=!1,Tt=!1,et=null,dt=null,Dt=null;return{setReversed:function(gt){Tt=gt},setTest:function(gt){gt?tt(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(gt){et!==gt&&!j&&(n.depthMask(gt),et=gt)},setFunc:function(gt){if(Tt&&(gt=Qx[gt]),dt!==gt){switch(gt){case Cl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=gt}},setLocked:function(gt){j=gt},setClear:function(gt){Dt!==gt&&(n.clearDepth(gt),Dt=gt)},reset:function(){j=!1,et=null,dt=null,Dt=null}}}function i(){let j=!1,Tt=null,et=null,dt=null,Dt=null,gt=null,At=null,ne=null,Lt=null;return{setTest:function(Ot){j||(Ot?tt(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Ot){Tt!==Ot&&!j&&(n.stencilMask(Ot),Tt=Ot)},setFunc:function(Ot,Yt,Pt){(et!==Ot||dt!==Yt||Dt!==Pt)&&(n.stencilFunc(Ot,Yt,Pt),et=Ot,dt=Yt,Dt=Pt)},setOp:function(Ot,Yt,Pt){(gt!==Ot||At!==Yt||ne!==Pt)&&(n.stencilOp(Ot,Yt,Pt),gt=Ot,At=Yt,ne=Pt)},setLocked:function(Ot){j=Ot},setClear:function(Ot){Lt!==Ot&&(n.clearStencil(Ot),Lt=Ot)},reset:function(){j=!1,Tt=null,et=null,dt=null,Dt=null,gt=null,At=null,ne=null,Lt=null}}}let r=new t,s=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],m=null,d=!1,_=null,y=null,g=null,R=null,A=null,T=null,D=null,S=new he(0,0,0),w=0,P=!1,O=null,x=null,b=null,U=null,V=null,E=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,I=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),f=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),f=I>=2);let M=null,C={},v=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),X=new _e().fromArray(v),Z=new _e().fromArray(B);function Y(j,Tt,et,dt){let Dt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(j,gt),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<et;At++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Tt+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return gt}let $={};$[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),s.setFunc(Zr),Wt(!1),vt(uu),tt(n.CULL_FACE),W(zi);function tt(j){c[j]!==!0&&(n.enable(j),c[j]=!0)}function ht(j){c[j]!==!1&&(n.disable(j),c[j]=!1)}function bt(j,Tt){return h[j]!==Tt?(n.bindFramebuffer(j,Tt),h[j]=Tt,j===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Tt),j===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Mt(j,Tt){let et=u,dt=!1;if(j){et=p.get(Tt),et===void 0&&(et=[],p.set(Tt,et));let Dt=j.textures;if(et.length!==Dt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,At=Dt.length;gt<At;gt++)et[gt]=n.COLOR_ATTACHMENT0+gt;et.length=Dt.length,dt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,dt=!0);dt&&n.drawBuffers(et)}function jt(j){return m!==j?(n.useProgram(j),m=j,!0):!1}let zt={[or]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};zt[mp]=n.MIN,zt[gp]=n.MAX;let wt={[yp]:n.ZERO,[xp]:n.ONE,[vp]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function W(j,Tt,et,dt,Dt,gt,At,ne,Lt,Ot){if(j===zi){d===!0&&(ht(n.BLEND),d=!1);return}if(d===!1&&(tt(n.BLEND),d=!0),j!==dp){if(j!==_||Ot!==P){if((y!==or||A!==or)&&(n.blendEquation(n.FUNC_ADD),y=or,A=or),Ot)switch(j){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}g=null,R=null,T=null,D=null,S.set(0,0,0),w=0,_=j,P=Ot}return}Dt=Dt||Tt,gt=gt||et,At=At||dt,(Tt!==y||Dt!==A)&&(n.blendEquationSeparate(zt[Tt],zt[Dt]),y=Tt,A=Dt),(et!==g||dt!==R||gt!==T||At!==D)&&(n.blendFuncSeparate(wt[et],wt[dt],wt[gt],wt[At]),g=et,R=dt,T=gt,D=At),(ne.equals(S)===!1||Lt!==w)&&(n.blendColor(ne.r,ne.g,ne.b,Lt),S.copy(ne),w=Lt),_=j,P=!1}function re(j,Tt){j.side===gi?ht(n.CULL_FACE):tt(n.CULL_FACE);let et=j.side===an;Tt&&(et=!et),Wt(et),j.blending===Wr&&j.transparent===!1?W(zi):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),s.setFunc(j.depthFunc),s.setTest(j.depthTest),s.setMask(j.depthWrite),r.setMask(j.colorWrite);let dt=j.stencilWrite;o.setTest(dt),dt&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Kt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(j){O!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),O=j)}function vt(j){j!==cp?(tt(n.CULL_FACE),j!==x&&(j===uu?n.cullFace(n.BACK):j===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),x=j}function Ft(j){j!==b&&(f&&n.lineWidth(j),b=j)}function Kt(j,Tt,et){j?(tt(n.POLYGON_OFFSET_FILL),(U!==Tt||V!==et)&&(n.polygonOffset(Tt,et),U=Tt,V=et)):ht(n.POLYGON_OFFSET_FILL)}function Ht(j){j?tt(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function z(j){j===void 0&&(j=n.TEXTURE0+E-1),M!==j&&(n.activeTexture(j),M=j)}function L(j,Tt,et){et===void 0&&(M===null?et=n.TEXTURE0+E-1:et=M);let dt=C[et];dt===void 0&&(dt={type:void 0,texture:void 0},C[et]=dt),(dt.type!==j||dt.texture!==Tt)&&(M!==et&&(n.activeTexture(et),M=et),n.bindTexture(j,Tt||$[j]),dt.type=j,dt.texture=Tt)}function J(){let j=C[M];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(){try{n.texSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{n.texImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function yt(){try{n.texImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(j){X.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),X.copy(j))}function xt(j){Z.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function Nt(j,Tt){let et=l.get(Tt);et===void 0&&(et=new WeakMap,l.set(Tt,et));let dt=et.get(j);dt===void 0&&(dt=n.getUniformBlockIndex(Tt,j.name),et.set(j,dt))}function Ut(j,Tt){let dt=l.get(Tt).get(j);a.get(Tt)!==dt&&(n.uniformBlockBinding(Tt,dt,j.__bindingPointIndex),a.set(Tt,dt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},M=null,C={},h={},p=new WeakMap,u=[],m=null,d=!1,_=null,y=null,g=null,R=null,A=null,T=null,D=null,S=new he(0,0,0),w=0,P=!1,O=null,x=null,b=null,U=null,V=null,X.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:tt,disable:ht,bindFramebuffer:bt,drawBuffers:Mt,useProgram:jt,setBlending:W,setMaterial:re,setFlipSided:Wt,setCullFace:vt,setLineWidth:Ft,setPolygonOffset:Kt,setScissorTest:Ht,activeTexture:z,bindTexture:L,unbindTexture:J,compressedTexImage2D:ot,compressedTexImage3D:ct,texImage2D:ut,texImage3D:yt,updateUBOMapping:Nt,uniformBlockBinding:Ut,texStorage2D:Jt,texStorage3D:rt,texSubImage2D:at,texSubImage3D:St,compressedTexSubImage2D:_t,compressedTexSubImage3D:mt,scissor:Et,viewport:xt,reset:$t}}function ad(n,t,e,i){let r=ev(i);switch(e){case yd:return n*t;case vd:return n*t;case _d:return n*t*2;case bd:return n*t/r.components*r.byteLength;case Gc:return n*t/r.components*r.byteLength;case Md:return n*t*2/r.components*r.byteLength;case Wc:return n*t*2/r.components*r.byteLength;case xd:return n*t*3/r.components*r.byteLength;case Wn:return n*t*4/r.components*r.byteLength;case Xc:return n*t*4/r.components*r.byteLength;case zo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Hl:return Math.max(n,8)*Math.max(t,8)/2;case Gl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Go:case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wd:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(n){switch(n){case _i:case pd:return{byteLength:1,components:1};case zs:case md:case Ys:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case ur:case Bc:case yi:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function nv(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,p,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,L){return m?new OffscreenCanvas(z,L):$o("canvas")}function _(z,L,J){let ot=1,ct=Ht(z);if((ct.width>J||ct.height>J)&&(ot=J/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let at=Math.floor(ot*ct.width),St=Math.floor(ot*ct.height);p===void 0&&(p=d(at,St));let _t=L?d(at,St):p;return _t.width=at,_t.height=St,_t.getContext("2d").drawImage(z,0,0,at,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+at+"x"+St+")."),_t}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),z;return z}function y(z){return z.generateMipmaps&&z.minFilter!==Ln&&z.minFilter!==Gn}function g(z){n.generateMipmap(z)}function R(z,L,J,ot,ct=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let at=L;if(L===n.RED&&(J===n.FLOAT&&(at=n.R32F),J===n.HALF_FLOAT&&(at=n.R16F),J===n.UNSIGNED_BYTE&&(at=n.R8)),L===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.R8UI),J===n.UNSIGNED_SHORT&&(at=n.R16UI),J===n.UNSIGNED_INT&&(at=n.R32UI),J===n.BYTE&&(at=n.R8I),J===n.SHORT&&(at=n.R16I),J===n.INT&&(at=n.R32I)),L===n.RG&&(J===n.FLOAT&&(at=n.RG32F),J===n.HALF_FLOAT&&(at=n.RG16F),J===n.UNSIGNED_BYTE&&(at=n.RG8)),L===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RG8UI),J===n.UNSIGNED_SHORT&&(at=n.RG16UI),J===n.UNSIGNED_INT&&(at=n.RG32UI),J===n.BYTE&&(at=n.RG8I),J===n.SHORT&&(at=n.RG16I),J===n.INT&&(at=n.RG32I)),L===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGB8UI),J===n.UNSIGNED_SHORT&&(at=n.RGB16UI),J===n.UNSIGNED_INT&&(at=n.RGB32UI),J===n.BYTE&&(at=n.RGB8I),J===n.SHORT&&(at=n.RGB16I),J===n.INT&&(at=n.RGB32I)),L===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),J===n.UNSIGNED_INT&&(at=n.RGBA32UI),J===n.BYTE&&(at=n.RGBA8I),J===n.SHORT&&(at=n.RGBA16I),J===n.INT&&(at=n.RGBA32I)),L===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),L===n.RGBA){let St=ct?Yo:ye.getTransfer(ot);J===n.FLOAT&&(at=n.RGBA32F),J===n.HALF_FLOAT&&(at=n.RGBA16F),J===n.UNSIGNED_BYTE&&(at=St===Pe?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function A(z,L){let J;return z?L===null||L===ur||L===Kr?J=n.DEPTH24_STENCIL8:L===yi?J=n.DEPTH32F_STENCIL8:L===zs&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ur||L===Kr?J=n.DEPTH_COMPONENT24:L===yi?J=n.DEPTH_COMPONENT32F:L===zs&&(J=n.DEPTH_COMPONENT16),J}function T(z,L){return y(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ln&&z.minFilter!==Gn?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function D(z){let L=z.target;L.removeEventListener("dispose",D),w(L),L.isVideoTexture&&h.delete(L)}function S(z){let L=z.target;L.removeEventListener("dispose",S),O(L)}function w(z){let L=i.get(z);if(L.__webglInit===void 0)return;let J=z.source,ot=u.get(J);if(ot){let ct=ot[L.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&P(z),Object.keys(ot).length===0&&u.delete(J)}i.remove(z)}function P(z){let L=i.get(z);n.deleteTexture(L.__webglTexture);let J=z.source,ot=u.get(J);delete ot[L.__cacheKey],o.memory.textures--}function O(z){let L=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(L.__webglFramebuffer[ot]))for(let ct=0;ct<L.__webglFramebuffer[ot].length;ct++)n.deleteFramebuffer(L.__webglFramebuffer[ot][ct]);else n.deleteFramebuffer(L.__webglFramebuffer[ot]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ot])}else{if(Array.isArray(L.__webglFramebuffer))for(let ot=0;ot<L.__webglFramebuffer.length;ot++)n.deleteFramebuffer(L.__webglFramebuffer[ot]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ot=0;ot<L.__webglColorRenderbuffer.length;ot++)L.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ot]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let J=z.textures;for(let ot=0,ct=J.length;ot<ct;ot++){let at=i.get(J[ot]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(J[ot])}i.remove(z)}let x=0;function b(){x=0}function U(){let z=x;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),x+=1,z}function V(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function E(z,L){let J=i.get(z);if(z.isVideoTexture&&Ft(z),z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){let ot=z.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(J,z,L);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+L)}function f(z,L){let J=i.get(z);if(z.version>0&&J.__version!==z.version){Z(J,z,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+L)}function I(z,L){let J=i.get(z);if(z.version>0&&J.__version!==z.version){Z(J,z,L);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+L)}function N(z,L){let J=i.get(z);if(z.version>0&&J.__version!==z.version){Y(J,z,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+L)}let M={[kl]:n.REPEAT,[cr]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},C={[Ln]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},v={[Gp]:n.NEVER,[jp]:n.ALWAYS,[Wp]:n.LESS,[Td]:n.LEQUAL,[Xp]:n.EQUAL,[Zp]:n.GEQUAL,[Yp]:n.GREATER,[qp]:n.NOTEQUAL};function B(z,L){if(L.type===yi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Gn||L.magFilter===ja||L.magFilter===yo||L.magFilter===hr||L.minFilter===Gn||L.minFilter===ja||L.minFilter===yo||L.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,M[L.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,M[L.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,M[L.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,C[L.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,C[L.minFilter]),L.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,v[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ln||L.minFilter!==yo&&L.minFilter!==hr||L.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function X(z,L){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",D));let ot=L.source,ct=u.get(ot);ct===void 0&&(ct={},u.set(ot,ct));let at=V(L);if(at!==z.__cacheKey){ct[at]===void 0&&(ct[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[at].usedTimes++;let St=ct[z.__cacheKey];St!==void 0&&(ct[z.__cacheKey].usedTimes--,St.usedTimes===0&&P(L)),z.__cacheKey=at,z.__webglTexture=ct[at].texture}return J}function Z(z,L,J){let ot=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ot=n.TEXTURE_3D);let ct=X(z,L),at=L.source;e.bindTexture(ot,z.__webglTexture,n.TEXTURE0+J);let St=i.get(at);if(at.version!==St.__version||ct===!0){e.activeTexture(n.TEXTURE0+J);let _t=ye.getPrimaries(ye.workingColorSpace),mt=L.colorSpace===ei?null:ye.getPrimaries(L.colorSpace),Jt=L.colorSpace===ei||_t===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let rt=_(L.image,!1,r.maxTextureSize);rt=Kt(L,rt);let ut=s.convert(L.format,L.colorSpace),yt=s.convert(L.type),Et=R(L.internalFormat,ut,yt,L.colorSpace,L.isVideoTexture);B(ot,L);let xt,Nt=L.mipmaps,Ut=L.isVideoTexture!==!0,$t=St.__version===void 0||ct===!0,j=at.dataReady,Tt=T(L,rt);if(L.isDepthTexture)Et=A(L.format===Jr,L.type),$t&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,Et,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Et,rt.width,rt.height,0,ut,yt,null));else if(L.isDataTexture)if(Nt.length>0){Ut&&$t&&e.texStorage2D(n.TEXTURE_2D,Tt,Et,Nt[0].width,Nt[0].height);for(let et=0,dt=Nt.length;et<dt;et++)xt=Nt[et],Ut?j&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,ut,yt,xt.data):e.texImage2D(n.TEXTURE_2D,et,Et,xt.width,xt.height,0,ut,yt,xt.data);L.generateMipmaps=!1}else Ut?($t&&e.texStorage2D(n.TEXTURE_2D,Tt,Et,rt.width,rt.height),j&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,ut,yt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Et,rt.width,rt.height,0,ut,yt,rt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Ut&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Et,Nt[0].width,Nt[0].height,rt.depth);for(let et=0,dt=Nt.length;et<dt;et++)if(xt=Nt[et],L.format!==Wn)if(ut!==null)if(Ut){if(j)if(L.layerUpdates.size>0){let Dt=ad(xt.width,xt.height,L.format,L.type);for(let gt of L.layerUpdates){let At=xt.data.subarray(gt*Dt/xt.data.BYTES_PER_ELEMENT,(gt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,gt,xt.width,xt.height,1,ut,At,0,0)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,xt.width,xt.height,rt.depth,ut,xt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Et,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?j&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,xt.width,xt.height,rt.depth,ut,yt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Et,xt.width,xt.height,rt.depth,0,ut,yt,xt.data)}else{Ut&&$t&&e.texStorage2D(n.TEXTURE_2D,Tt,Et,Nt[0].width,Nt[0].height);for(let et=0,dt=Nt.length;et<dt;et++)xt=Nt[et],L.format!==Wn?ut!==null?Ut?j&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,ut,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Et,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?j&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,ut,yt,xt.data):e.texImage2D(n.TEXTURE_2D,et,Et,xt.width,xt.height,0,ut,yt,xt.data)}else if(L.isDataArrayTexture)if(Ut){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Et,rt.width,rt.height,rt.depth),j)if(L.layerUpdates.size>0){let et=ad(rt.width,rt.height,L.format,L.type);for(let dt of L.layerUpdates){let Dt=rt.data.subarray(dt*et/rt.data.BYTES_PER_ELEMENT,(dt+1)*et/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,rt.width,rt.height,1,ut,yt,Dt)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ut,yt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,rt.width,rt.height,rt.depth,0,ut,yt,rt.data);else if(L.isData3DTexture)Ut?($t&&e.texStorage3D(n.TEXTURE_3D,Tt,Et,rt.width,rt.height,rt.depth),j&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ut,yt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Et,rt.width,rt.height,rt.depth,0,ut,yt,rt.data);else if(L.isFramebufferTexture){if($t)if(Ut)e.texStorage2D(n.TEXTURE_2D,Tt,Et,rt.width,rt.height);else{let et=rt.width,dt=rt.height;for(let Dt=0;Dt<Tt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Et,et,dt,0,ut,yt,null),et>>=1,dt>>=1}}else if(Nt.length>0){if(Ut&&$t){let et=Ht(Nt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Et,et.width,et.height)}for(let et=0,dt=Nt.length;et<dt;et++)xt=Nt[et],Ut?j&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut,yt,xt):e.texImage2D(n.TEXTURE_2D,et,Et,ut,yt,xt);L.generateMipmaps=!1}else if(Ut){if($t){let et=Ht(rt);e.texStorage2D(n.TEXTURE_2D,Tt,Et,et.width,et.height)}j&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,yt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Et,ut,yt,rt);y(L)&&g(ot),St.__version=at.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function Y(z,L,J){if(L.image.length!==6)return;let ot=X(z,L),ct=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+J);let at=i.get(ct);if(ct.version!==at.__version||ot===!0){e.activeTexture(n.TEXTURE0+J);let St=ye.getPrimaries(ye.workingColorSpace),_t=L.colorSpace===ei?null:ye.getPrimaries(L.colorSpace),mt=L.colorSpace===ei||St===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Jt=L.isCompressedTexture||L.image[0].isCompressedTexture,rt=L.image[0]&&L.image[0].isDataTexture,ut=[];for(let dt=0;dt<6;dt++)!Jt&&!rt?ut[dt]=_(L.image[dt],!0,r.maxCubemapSize):ut[dt]=rt?L.image[dt].image:L.image[dt],ut[dt]=Kt(L,ut[dt]);let yt=ut[0],Et=s.convert(L.format,L.colorSpace),xt=s.convert(L.type),Nt=R(L.internalFormat,Et,xt,L.colorSpace),Ut=L.isVideoTexture!==!0,$t=at.__version===void 0||ot===!0,j=ct.dataReady,Tt=T(L,yt);B(n.TEXTURE_CUBE_MAP,L);let et;if(Jt){Ut&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Nt,yt.width,yt.height);for(let dt=0;dt<6;dt++){et=ut[dt].mipmaps;for(let Dt=0;Dt<et.length;Dt++){let gt=et[Dt];L.format!==Wn?Et!==null?Ut?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,gt.width,gt.height,Et,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,gt.width,gt.height,Et,xt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,Nt,gt.width,gt.height,0,Et,xt,gt.data)}}}else{if(et=L.mipmaps,Ut&&$t){et.length>0&&Tt++;let dt=Ht(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Nt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(rt){Ut?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ut[dt].width,ut[dt].height,Et,xt,ut[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Nt,ut[dt].width,ut[dt].height,0,Et,xt,ut[dt].data);for(let Dt=0;Dt<et.length;Dt++){let At=et[Dt].image[dt].image;Ut?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,At.width,At.height,Et,xt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,Nt,At.width,At.height,0,Et,xt,At.data)}}else{Ut?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Et,xt,ut[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Nt,Et,xt,ut[dt]);for(let Dt=0;Dt<et.length;Dt++){let gt=et[Dt];Ut?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,Et,xt,gt.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,Nt,Et,xt,gt.image[dt])}}}y(L)&&g(n.TEXTURE_CUBE_MAP),at.__version=ct.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function $(z,L,J,ot,ct,at){let St=s.convert(J.format,J.colorSpace),_t=s.convert(J.type),mt=R(J.internalFormat,St,_t,J.colorSpace);if(!i.get(L).__hasExternalTextures){let rt=Math.max(1,L.width>>at),ut=Math.max(1,L.height>>at);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,at,mt,rt,ut,L.depth,0,St,_t,null):e.texImage2D(ct,at,mt,rt,ut,0,St,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,ct,i.get(J).__webglTexture,0,Wt(L)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,ct,i.get(J).__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(z,L,J){if(n.bindRenderbuffer(n.RENDERBUFFER,z),L.depthBuffer){let ot=L.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,at=A(L.stencilBuffer,ct),St=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=Wt(L);vt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,at,L.width,L.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,at,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,at,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,z)}else{let ot=L.textures;for(let ct=0;ct<ot.length;ct++){let at=ot[ct],St=s.convert(at.format,at.colorSpace),_t=s.convert(at.type),mt=R(at.internalFormat,St,_t,at.colorSpace),Jt=Wt(L);J&&vt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,mt,L.width,L.height):vt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,mt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,mt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),E(L.depthTexture,0);let ot=i.get(L.depthTexture).__webglTexture,ct=Wt(L);if(L.depthTexture.format===Xr)vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(L.depthTexture.format===Jr)vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function bt(z){let L=i.get(z),J=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let ot=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ot){let ct=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),L.__depthDisposeCallback=ct}L.__boundDepthTexture=ot}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ht(L.__webglFramebuffer,z)}else if(J){L.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[ot]),L.__webglDepthbuffer[ot]===void 0)L.__webglDepthbuffer[ot]=n.createRenderbuffer(),tt(L.__webglDepthbuffer[ot],z,!1);else{let ct=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=L.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,at)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),tt(L.__webglDepthbuffer,z,!1);else{let ot=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(z,L,J){let ot=i.get(z);L!==void 0&&$(ot.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&bt(z)}function jt(z){let L=z.texture,J=i.get(z),ot=i.get(L);z.addEventListener("dispose",S);let ct=z.textures,at=z.isWebGLCubeRenderTarget===!0,St=ct.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=L.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer[_t]=[];for(let mt=0;mt<L.mipmaps.length;mt++)J.__webglFramebuffer[_t][mt]=n.createFramebuffer()}else J.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer=[];for(let _t=0;_t<L.mipmaps.length;_t++)J.__webglFramebuffer[_t]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(St)for(let _t=0,mt=ct.length;_t<mt;_t++){let Jt=i.get(ct[_t]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&vt(z)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){let mt=ct[_t];J.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[_t]);let Jt=s.convert(mt.format,mt.colorSpace),rt=s.convert(mt.type),ut=R(mt.internalFormat,Jt,rt,mt.colorSpace,z.isXRRenderTarget===!0),yt=Wt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ut,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,J.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(J.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),B(n.TEXTURE_CUBE_MAP,L);for(let _t=0;_t<6;_t++)if(L.mipmaps&&L.mipmaps.length>0)for(let mt=0;mt<L.mipmaps.length;mt++)$(J.__webglFramebuffer[_t][mt],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,mt);else $(J.__webglFramebuffer[_t],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);y(L)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let _t=0,mt=ct.length;_t<mt;_t++){let Jt=ct[_t],rt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),B(n.TEXTURE_2D,Jt),$(J.__webglFramebuffer,z,Jt,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),y(Jt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_t=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,ot.__webglTexture),B(_t,L),L.mipmaps&&L.mipmaps.length>0)for(let mt=0;mt<L.mipmaps.length;mt++)$(J.__webglFramebuffer[mt],z,L,n.COLOR_ATTACHMENT0,_t,mt);else $(J.__webglFramebuffer,z,L,n.COLOR_ATTACHMENT0,_t,0);y(L)&&g(_t),e.unbindTexture()}z.depthBuffer&&bt(z)}function zt(z){let L=z.textures;for(let J=0,ot=L.length;J<ot;J++){let ct=L[J];if(y(ct)){let at=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,St=i.get(ct).__webglTexture;e.bindTexture(at,St),g(at),e.unbindTexture()}}}let wt=[],W=[];function re(z){if(z.samples>0){if(vt(z)===!1){let L=z.textures,J=z.width,ot=z.height,ct=n.COLOR_BUFFER_BIT,at=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(z),_t=L.length>1;if(_t)for(let mt=0;mt<L.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<L.length;mt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let Jt=i.get(L[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,J,ot,0,0,J,ot,ct,n.NEAREST),l===!0&&(wt.length=0,W.length=0,wt.push(n.COLOR_ATTACHMENT0+mt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(wt.push(at),W.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let mt=0;mt<L.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let Jt=i.get(L[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let L=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Wt(z){return Math.min(r.maxSamples,z.samples)}function vt(z){let L=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ft(z){let L=o.render.frame;h.get(z)!==L&&(h.set(z,L),z.update())}function Kt(z,L){let J=z.colorSpace,ot=z.format,ct=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==Wi&&J!==ei&&(ye.getTransfer(J)===Pe?(ot!==Wn||ct!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),L}function Ht(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=b,this.setTexture2D=E,this.setTexture2DArray=f,this.setTexture3D=I,this.setTextureCube=N,this.rebindTextures=Mt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=vt}function iv(n,t){function e(i,r=ei){let s,o=ye.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Ys)return n.HALF_FLOAT;if(i===yd)return n.ALPHA;if(i===xd)return n.RGB;if(i===Wn)return n.RGBA;if(i===vd)return n.LUMINANCE;if(i===_d)return n.LUMINANCE_ALPHA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===bd)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===Md)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===zo||i===Bo||i===Ho||i===Vo)if(o===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Bl||i===Hl||i===Vl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gl||i===Wl||i===Xl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gl||i===Wl)return o===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yl||i===ql||i===Zl||i===jl||i===$l||i===Kl||i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===oc||i===ac)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Go)return o===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wd||i===lc||i===cc||i===hc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Go)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oi=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let y=e.getJointPose(_,i),g=this._getHandJoint(c,_);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sv=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Tn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ri({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends bi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,d=null,_=new Ec,y=e.getContextAttributes(),g=null,R=null,A=[],T=[],D=new oe,S=null,w=new xn;w.layers.enable(1),w.viewport=new _e;let P=new xn;P.layers.enable(2),P.viewport=new _e;let O=[w,P],x=new Tc;x.layers.enable(1),x.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=A[Y];return $===void 0&&($=new Os,A[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=A[Y];return $===void 0&&($=new Os,A[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=A[Y];return $===void 0&&($=new Os,A[Y]=$),$.getHandSpace()};function V(Y){let $=T.indexOf(Y.inputSource);if($===-1)return;let tt=A[$];tt!==void 0&&(tt.update(Y.inputSource,Y.frame,c||o),tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",f);for(let Y=0;Y<A.length;Y++){let $=T[Y];$!==null&&(T[Y]=null,A[Y].disconnect($))}b=null,U=null,_.reset(),t.setRenderTarget(g),m=null,u=null,p=null,r=null,R=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",E),r.addEventListener("inputsourceschange",f),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0){let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,$),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Mi(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let $=null,tt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=y.stencil?Jr:Xr,tt=y.stencil?Kr:ur);let bt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};p=new XRWebGLBinding(r,e),u=p.createProjectionLayer(bt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),R=new Mi(u.textureWidth,u.textureHeight,{format:Wn,type:_i,depthTexture:new ra(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function f(Y){for(let $=0;$<Y.removed.length;$++){let tt=Y.removed[$],ht=T.indexOf(tt);ht>=0&&(T[ht]=null,A[ht].disconnect(tt))}for(let $=0;$<Y.added.length;$++){let tt=Y.added[$],ht=T.indexOf(tt);if(ht===-1){for(let Mt=0;Mt<A.length;Mt++)if(Mt>=T.length){T.push(tt),ht=Mt;break}else if(T[Mt]===null){T[Mt]=tt,ht=Mt;break}if(ht===-1)break}let bt=A[ht];bt&&bt.connect(tt)}}let I=new Q,N=new Q;function M(Y,$,tt){I.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);let ht=I.distanceTo(N),bt=$.projectionMatrix.elements,Mt=tt.projectionMatrix.elements,jt=bt[14]/(bt[10]-1),zt=bt[14]/(bt[10]+1),wt=(bt[9]+1)/bt[5],W=(bt[9]-1)/bt[5],re=(bt[8]-1)/bt[0],Wt=(Mt[8]+1)/Mt[0],vt=jt*re,Ft=jt*Wt,Kt=ht/(-re+Wt),Ht=Kt*-re;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ht),Y.translateZ(Kt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let z=jt+Kt,L=zt+Kt,J=vt-Ht,ot=Ft+(ht-Ht),ct=wt*zt/L*z,at=W*zt/L*z;Y.projectionMatrix.makePerspective(J,ot,ct,at,z,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function C(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let $=Y.near,tt=Y.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),x.near=P.near=w.near=$,x.far=P.far=w.far=tt,(b!==x.near||U!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,U=x.far);let ht=Y.parent,bt=x.cameras;C(x,ht);for(let Mt=0;Mt<bt.length;Mt++)C(bt[Mt],ht);bt.length===2?M(x,w,P):x.projectionMatrix.copy(w.projectionMatrix),v(Y,x,ht)};function v(Y,$,tt){tt===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let B=null;function X(Y,$){if(h=$.getViewerPose(c||o),d=$,h!==null){let tt=h.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let ht=!1;tt.length!==x.cameras.length&&(x.cameras.length=0,ht=!0);for(let Mt=0;Mt<tt.length;Mt++){let jt=tt[Mt],zt=null;if(m!==null)zt=m.getViewport(jt);else{let W=p.getViewSubImage(u,jt);zt=W.viewport,Mt===0&&(t.setRenderTargetTextures(R,W.colorTexture,u.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(R))}let wt=O[Mt];wt===void 0&&(wt=new xn,wt.layers.enable(Mt),wt.viewport=new _e,O[Mt]=wt),wt.matrix.fromArray(jt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(jt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(zt.x,zt.y,zt.width,zt.height),Mt===0&&(x.matrix.copy(wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ht===!0&&x.cameras.push(wt)}let bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Mt=p.getDepthInformation(tt[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(t,Mt,r.renderState)}}for(let tt=0;tt<A.length;tt++){let ht=T[tt],bt=A[tt];ht!==null&&bt!==void 0&&bt.update(ht,$,c||o)}B&&B(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),d=null}let Z=new Rd;Z.setAnimationLoop(X),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},rr=new ii,av=new Re;function lv(n,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function i(y,g){g.color.getRGB(y.fogColor.value,Pd(n)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,R,A,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),p(y,g)):g.isMeshPhongMaterial?(s(y,g),h(y,g)):g.isMeshStandardMaterial?(s(y,g),u(y,g),g.isMeshPhysicalMaterial&&m(y,g,T)):g.isMeshMatcapMaterial?(s(y,g),d(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),_(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,R,A):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===an&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===an&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let R=t.get(g),A=R.envMap,T=R.envMapRotation;A&&(y.envMap.value=A,rr.copy(T),rr.x*=-1,rr.y*=-1,rr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),y.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(rr)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,R,A){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*R,y.scale.value=A*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function p(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function u(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function m(y,g,R){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function d(y,g){g.matcap&&(y.matcap.value=g.matcap)}function _(y,g){let R=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cv(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,A){let T=A.program;i.uniformBlockBinding(R,T)}function c(R,A){let T=r[R.id];T===void 0&&(d(R),T=h(R),r[R.id]=T,R.addEventListener("dispose",y));let D=A.program;i.updateUBOMapping(R,D);let S=t.render.frame;s[R.id]!==S&&(u(R),s[R.id]=S)}function h(R){let A=p();R.__bindingPointIndex=A;let T=n.createBuffer(),D=R.__size,S=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,D,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,T),T}function p(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){let A=r[R.id],T=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,w=T.length;S<w;S++){let P=Array.isArray(T[S])?T[S]:[T[S]];for(let O=0,x=P.length;O<x;O++){let b=P[O];if(m(b,S,O,D)===!0){let U=b.__offset,V=Array.isArray(b.value)?b.value:[b.value],E=0;for(let f=0;f<V.length;f++){let I=V[f],N=_(I);typeof I=="number"||typeof I=="boolean"?(b.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,U+E,b.__data)):I.isMatrix3?(b.__data[0]=I.elements[0],b.__data[1]=I.elements[1],b.__data[2]=I.elements[2],b.__data[3]=0,b.__data[4]=I.elements[3],b.__data[5]=I.elements[4],b.__data[6]=I.elements[5],b.__data[7]=0,b.__data[8]=I.elements[6],b.__data[9]=I.elements[7],b.__data[10]=I.elements[8],b.__data[11]=0):(I.toArray(b.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(R,A,T,D){let S=R.value,w=A+"_"+T;if(D[w]===void 0)return typeof S=="number"||typeof S=="boolean"?D[w]=S:D[w]=S.clone(),!0;{let P=D[w];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return D[w]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function d(R){let A=R.uniforms,T=0,D=16;for(let w=0,P=A.length;w<P;w++){let O=Array.isArray(A[w])?A[w]:[A[w]];for(let x=0,b=O.length;x<b;x++){let U=O[x],V=Array.isArray(U.value)?U.value:[U.value];for(let E=0,f=V.length;E<f;E++){let I=V[E],N=_(I),M=T%D,C=M%N.boundary,v=M+C;T+=C,v!==0&&D-v<N.storage&&(T+=D-v),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=N.storage}}}let S=T%D;return S>0&&(T+=D-S),R.__size=T,R.__cache={},this}function _(R){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function y(R){let A=R.target;A.removeEventListener("dispose",y);let T=o.indexOf(A.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let R in r)n.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var sa=class{constructor(t={}){let{canvas:e=dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),d=new Int32Array(4),_=null,y=null,g=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=Bi,this.toneMappingExposure=1;let A=this,T=!1,D=0,S=0,w=null,P=-1,O=null,x=new _e,b=new _e,U=null,V=new he(0),E=0,f=e.width,I=e.height,N=1,M=null,C=null,v=new _e(0,0,f,I),B=new _e(0,0,f,I),X=!1,Z=new Gs,Y=!1,$=!1,tt=new Re,ht=new Re,bt=new Q,Mt=new _e,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function wt(){return w===null?N:1}let W=i;function re(k,K){return e.getContext(k,K)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),W===null){let K="webgl2";if(W=re(K,k),W===null)throw re(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Wt,vt,Ft,Kt,Ht,z,L,J,ot,ct,at,St,_t,mt,Jt,rt,ut,yt,Et,xt,Nt,Ut,$t,j;function Tt(){Wt=new Ty(W),Wt.init(),Ut=new iv(W,Wt),vt=new vy(W,Wt,t,Ut),Ft=new tv(W),vt.reverseDepthBuffer&&Ft.buffers.depth.setReversed(!0),Kt=new Cy(W),Ht=new Hx,z=new nv(W,Wt,Ft,Ht,vt,Ut,Kt),L=new by(A),J=new Sy(A),ot=new Fm(W),$t=new yy(W,ot),ct=new Ey(W,ot,Kt,$t),at=new Ry(W,ct,ot,Kt),Et=new Py(W,vt,z),rt=new _y(Ht),St=new Bx(A,L,J,Wt,vt,$t,rt),_t=new lv(A,Ht),mt=new Gx,Jt=new jx(Wt),yt=new gy(A,L,J,Ft,at,u,l),ut=new Jx(A,at,vt),j=new cv(W,Kt,vt,Ft),xt=new xy(W,Wt,Kt),Nt=new Ay(W,Wt,Kt),Kt.programs=St.programs,A.capabilities=vt,A.extensions=Wt,A.properties=Ht,A.renderLists=mt,A.shadowMap=ut,A.state=Ft,A.info=Kt}Tt();let et=new Ac(A,W);this.xr=et,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let k=Wt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Wt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(k){k!==void 0&&(N=k,this.setSize(f,I,!1))},this.getSize=function(k){return k.set(f,I)},this.setSize=function(k,K,nt=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}f=k,I=K,e.width=Math.floor(k*N),e.height=Math.floor(K*N),nt===!0&&(e.style.width=k+"px",e.style.height=K+"px"),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(f*N,I*N).floor()},this.setDrawingBufferSize=function(k,K,nt){f=k,I=K,N=nt,e.width=Math.floor(k*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(x)},this.getViewport=function(k){return k.copy(v)},this.setViewport=function(k,K,nt,it){k.isVector4?v.set(k.x,k.y,k.z,k.w):v.set(k,K,nt,it),Ft.viewport(x.copy(v).multiplyScalar(N).round())},this.getScissor=function(k){return k.copy(B)},this.setScissor=function(k,K,nt,it){k.isVector4?B.set(k.x,k.y,k.z,k.w):B.set(k,K,nt,it),Ft.scissor(b.copy(B).multiplyScalar(N).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(k){Ft.setScissorTest(X=k)},this.setOpaqueSort=function(k){M=k},this.setTransparentSort=function(k){C=k},this.getClearColor=function(k){return k.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(k=!0,K=!0,nt=!0){let it=0;if(k){let q=!1;if(w!==null){let Ct=w.texture.format;q=Ct===Xc||Ct===Wc||Ct===Gc}if(q){let Ct=w.texture.type,Bt=Ct===_i||Ct===ur||Ct===zs||Ct===Kr||Ct===Hc||Ct===Vc,Vt=yt.getClearColor(),Xt=yt.getClearAlpha(),Qt=Vt.r,te=Vt.g,qt=Vt.b;Bt?(m[0]=Qt,m[1]=te,m[2]=qt,m[3]=Xt,W.clearBufferuiv(W.COLOR,0,m)):(d[0]=Qt,d[1]=te,d[2]=qt,d[3]=Xt,W.clearBufferiv(W.COLOR,0,d))}else it|=W.COLOR_BUFFER_BIT}K&&(it|=W.DEPTH_BUFFER_BIT,W.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),nt&&(it|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),mt.dispose(),Jt.dispose(),Ht.dispose(),L.dispose(),J.dispose(),at.dispose(),$t.dispose(),j.dispose(),St.dispose(),et.dispose(),et.removeEventListener("sessionstart",It),et.removeEventListener("sessionend",Ne),Ae.stop()};function dt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let k=Kt.autoReset,K=ut.enabled,nt=ut.autoUpdate,it=ut.needsUpdate,q=ut.type;Tt(),Kt.autoReset=k,ut.enabled=K,ut.autoUpdate=nt,ut.needsUpdate=it,ut.type=q}function gt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function At(k){let K=k.target;K.removeEventListener("dispose",At),ne(K)}function ne(k){Lt(k),Ht.remove(k)}function Lt(k){let K=Ht.get(k).programs;K!==void 0&&(K.forEach(function(nt){St.releaseProgram(nt)}),k.isShaderMaterial&&St.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,nt,it,q,Ct){K===null&&(K=jt);let Bt=q.isMesh&&q.matrixWorld.determinant()<0,Vt=_r(k,K,nt,it,q);Ft.setMaterial(it,Bt);let Xt=nt.index,Qt=1;if(it.wireframe===!0){if(Xt=ct.getWireframeAttribute(nt),Xt===void 0)return;Qt=2}let te=nt.drawRange,qt=nt.attributes.position,me=te.start*Qt,we=(te.start+te.count)*Qt;Ct!==null&&(me=Math.max(me,Ct.start*Qt),we=Math.min(we,(Ct.start+Ct.count)*Qt)),Xt!==null?(me=Math.max(me,0),we=Math.min(we,Xt.count)):qt!=null&&(me=Math.max(me,0),we=Math.min(we,qt.count));let Ie=we-me;if(Ie<0||Ie===1/0)return;$t.setup(q,it,Vt,nt,Xt);let ln,pe=xt;if(Xt!==null&&(ln=ot.get(Xt),pe=Nt,pe.setIndex(ln)),q.isMesh)it.wireframe===!0?(Ft.setLineWidth(it.wireframeLinewidth*wt()),pe.setMode(W.LINES)):pe.setMode(W.TRIANGLES);else if(q.isLine){let Zt=it.linewidth;Zt===void 0&&(Zt=1),Ft.setLineWidth(Zt*wt()),q.isLineSegments?pe.setMode(W.LINES):q.isLineLoop?pe.setMode(W.LINE_LOOP):pe.setMode(W.LINE_STRIP)}else q.isPoints?pe.setMode(W.POINTS):q.isSprite&&pe.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)pe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,Ge=q._multiDrawCounts,de=q._multiDrawCount,De=Xt?ot.get(Xt).bytesPerElement:1,mn=Ht.get(it).currentProgram.getUniforms();for(let Ke=0;Ke<de;Ke++)mn.setValue(W,"_gl_DrawID",Ke),pe.render(Zt[Ke]/De,Ge[Ke])}else if(q.isInstancedMesh)pe.renderInstances(me,Ie,q.count);else if(nt.isInstancedBufferGeometry){let Zt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ge=Math.min(nt.instanceCount,Zt);pe.renderInstances(me,Ie,Ge)}else pe.render(me,Ie)};function Ot(k,K,nt){k.transparent===!0&&k.side===gi&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,En(k,K,nt),k.side=Hi,k.needsUpdate=!0,En(k,K,nt),k.side=gi):En(k,K,nt)}this.compile=function(k,K,nt=null){nt===null&&(nt=k),y=Jt.get(nt),y.init(K),R.push(y),nt.traverseVisible(function(q){q.isLight&&q.layers.test(K.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),k!==nt&&k.traverseVisible(function(q){q.isLight&&q.layers.test(K.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights();let it=new Set;return k.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Vt=Ct[Bt];Ot(Vt,nt,q),it.add(Vt)}else Ot(Ct,nt,q),it.add(Ct)}),R.pop(),y=null,it},this.compileAsync=function(k,K,nt=null){let it=this.compile(k,K,nt);return new Promise(q=>{function Ct(){if(it.forEach(function(Bt){Ht.get(Bt).currentProgram.isReady()&&it.delete(Bt)}),it.size===0){q(k);return}setTimeout(Ct,10)}Wt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Yt=null;function Pt(k){Yt&&Yt(k)}function It(){Ae.stop()}function Ne(){Ae.start()}let Ae=new Rd;Ae.setAnimationLoop(Pt),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(k){Yt=k,et.setAnimationLoop(k),k===null?Ae.stop():Ae.start()},et.addEventListener("sessionstart",It),et.addEventListener("sessionend",Ne),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(K),K=et.getCamera()),k.isScene===!0&&k.onBeforeRender(A,k,K,w),y=Jt.get(k,R.length),y.init(K),R.push(y),ht.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z.setFromProjectionMatrix(ht),$=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,$),_=mt.get(k,g.length),_.init(),g.push(_),et.enabled===!0&&et.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Ze(Ct,K,-1/0,A.sortObjects)}Ze(k,K,0,A.sortObjects),_.finish(),A.sortObjects===!0&&_.sort(M,C),zt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,zt&&yt.addToRenderList(_,k),this.info.render.frame++,Y===!0&&rt.beginShadows();let nt=y.state.shadowsArray;ut.render(nt,k,K),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=_.opaque,q=_.transmissive;if(y.setupLights(),K.isArrayCamera){let Ct=K.cameras;if(q.length>0)for(let Bt=0,Vt=Ct.length;Bt<Vt;Bt++){let Xt=Ct[Bt];Xi(it,q,k,Xt)}zt&&yt.render(k);for(let Bt=0,Vt=Ct.length;Bt<Vt;Bt++){let Xt=Ct[Bt];pn(_,k,Xt,Xt.viewport)}}else q.length>0&&Xi(it,q,k,K),zt&&yt.render(k),pn(_,k,K);w!==null&&(z.updateMultisampleRenderTarget(w),z.updateRenderTargetMipmap(w)),k.isScene===!0&&k.onAfterRender(A,k,K),$t.resetDefaultState(),P=-1,O=null,R.pop(),R.length>0?(y=R[R.length-1],Y===!0&&rt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?_=g[g.length-1]:_=null};function Ze(k,K,nt,it){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)nt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)y.pushLight(k),k.castShadow&&y.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||Z.intersectsSprite(k)){it&&Mt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ht);let Bt=at.update(k),Vt=k.material;Vt.visible&&_.push(k,Bt,Vt,nt,Mt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||Z.intersectsObject(k))){let Bt=at.update(k),Vt=k.material;if(it&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Mt.copy(k.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Mt.copy(Bt.boundingSphere.center)),Mt.applyMatrix4(k.matrixWorld).applyMatrix4(ht)),Array.isArray(Vt)){let Xt=Bt.groups;for(let Qt=0,te=Xt.length;Qt<te;Qt++){let qt=Xt[Qt],me=Vt[qt.materialIndex];me&&me.visible&&_.push(k,Bt,me,nt,Mt.z,qt)}}else Vt.visible&&_.push(k,Bt,Vt,nt,Mt.z,null)}}let Ct=k.children;for(let Bt=0,Vt=Ct.length;Bt<Vt;Bt++)Ze(Ct[Bt],K,nt,it)}function pn(k,K,nt,it){let q=k.opaque,Ct=k.transmissive,Bt=k.transparent;y.setupLightsView(nt),Y===!0&&rt.setGlobalState(A.clippingPlanes,nt),it&&Ft.viewport(x.copy(it)),q.length>0&&qn(q,K,nt),Ct.length>0&&qn(Ct,K,nt),Bt.length>0&&qn(Bt,K,nt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Xi(k,K,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[it.id]===void 0&&(y.state.transmissionRenderTarget[it.id]=new Mi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ys:_i,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let Ct=y.state.transmissionRenderTarget[it.id],Bt=it.viewport||x;Ct.setSize(Bt.z,Bt.w);let Vt=A.getRenderTarget();A.setRenderTarget(Ct),A.getClearColor(V),E=A.getClearAlpha(),E<1&&A.setClearColor(16777215,.5),A.clear(),zt&&yt.render(nt);let Xt=A.toneMapping;A.toneMapping=Bi;let Qt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),y.setupLightsView(it),Y===!0&&rt.setGlobalState(A.clippingPlanes,it),qn(k,nt,it),z.updateMultisampleRenderTarget(Ct),z.updateRenderTargetMipmap(Ct),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let qt=0,me=K.length;qt<me;qt++){let we=K[qt],Ie=we.object,ln=we.geometry,pe=we.material,Zt=we.group;if(pe.side===gi&&Ie.layers.test(it.layers)){let Ge=pe.side;pe.side=an,pe.needsUpdate=!0,Zn(Ie,nt,it,ln,pe,Zt),pe.side=Ge,pe.needsUpdate=!0,te=!0}}te===!0&&(z.updateMultisampleRenderTarget(Ct),z.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Vt),A.setClearColor(V,E),Qt!==void 0&&(it.viewport=Qt),A.toneMapping=Xt}function qn(k,K,nt){let it=K.isScene===!0?K.overrideMaterial:null;for(let q=0,Ct=k.length;q<Ct;q++){let Bt=k[q],Vt=Bt.object,Xt=Bt.geometry,Qt=it===null?Bt.material:it,te=Bt.group;Vt.layers.test(nt.layers)&&Zn(Vt,K,nt,Xt,Qt,te)}}function Zn(k,K,nt,it,q,Ct){k.onBeforeRender(A,K,nt,it,q,Ct),k.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),q.onBeforeRender(A,K,nt,it,k,Ct),q.transparent===!0&&q.side===gi&&q.forceSinglePass===!1?(q.side=an,q.needsUpdate=!0,A.renderBufferDirect(nt,K,it,q,k,Ct),q.side=Hi,q.needsUpdate=!0,A.renderBufferDirect(nt,K,it,q,k,Ct),q.side=gi):A.renderBufferDirect(nt,K,it,q,k,Ct),k.onAfterRender(A,K,nt,it,q,Ct)}function En(k,K,nt){K.isScene!==!0&&(K=jt);let it=Ht.get(k),q=y.state.lights,Ct=y.state.shadowsArray,Bt=q.state.version,Vt=St.getParameters(k,q.state,Ct,K,nt),Xt=St.getProgramCacheKey(Vt),Qt=it.programs;it.environment=k.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(k.isMeshStandardMaterial?J:L).get(k.envMap||it.environment),it.envMapRotation=it.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,Qt===void 0&&(k.addEventListener("dispose",At),Qt=new Map,it.programs=Qt);let te=Qt.get(Xt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===Bt)return Un(k,Vt),te}else Vt.uniforms=St.getUniforms(k),k.onBeforeCompile(Vt,A),te=St.acquireProgram(Vt,Xt),Qt.set(Xt,te),it.uniforms=Vt.uniforms;let qt=it.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(qt.clippingPlanes=rt.uniform),Un(k,Vt),it.needsLights=va(k),it.lightsStateVersion=Bt,it.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.lightProbe.value=q.state.probe,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.directionalShadowMap.value=q.state.directionalShadowMap,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotShadowMap.value=q.state.spotShadowMap,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMap.value=q.state.pointShadowMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function Yi(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=qr.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function Un(k,K){let nt=Ht.get(k);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function _r(k,K,nt,it,q){K.isScene!==!0&&(K=jt),z.resetTextureUnits();let Ct=K.fog,Bt=it.isMeshStandardMaterial?K.environment:null,Vt=w===null?A.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Wi,Xt=(it.isMeshStandardMaterial?J:L).get(it.envMap||Bt),Qt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),qt=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,we=!!nt.morphAttributes.color,Ie=Bi;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let ln=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,pe=ln!==void 0?ln.length:0,Zt=Ht.get(it),Ge=y.state.lights;if(Y===!0&&($===!0||k!==O)){let ze=k===O&&it.id===P;rt.setState(it,k,ze)}let de=!1;it.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ge.state.version||Zt.outputColorSpace!==Vt||q.isBatchedMesh&&Zt.batching===!1||!q.isBatchedMesh&&Zt.batching===!0||q.isBatchedMesh&&Zt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Zt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Zt.instancing===!1||!q.isInstancedMesh&&Zt.instancing===!0||q.isSkinnedMesh&&Zt.skinning===!1||!q.isSkinnedMesh&&Zt.skinning===!0||q.isInstancedMesh&&Zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Zt.instancingMorph===!1&&q.morphTexture!==null||Zt.envMap!==Xt||it.fog===!0&&Zt.fog!==Ct||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==rt.numPlanes||Zt.numIntersection!==rt.numIntersection)||Zt.vertexAlphas!==Qt||Zt.vertexTangents!==te||Zt.morphTargets!==qt||Zt.morphNormals!==me||Zt.morphColors!==we||Zt.toneMapping!==Ie||Zt.morphTargetsCount!==pe)&&(de=!0):(de=!0,Zt.__version=it.version);let De=Zt.currentProgram;de===!0&&(De=En(it,K,q));let mn=!1,Ke=!1,Si=!1,Se=De.getUniforms(),jn=Zt.uniforms;if(Ft.useProgram(De.program)&&(mn=!0,Ke=!0,Si=!0),it.id!==P&&(P=it.id,Ke=!0),mn||O!==k){vt.reverseDepthBuffer?(tt.copy(k.projectionMatrix),pm(tt),mm(tt),Se.setValue(W,"projectionMatrix",tt)):Se.setValue(W,"projectionMatrix",k.projectionMatrix),Se.setValue(W,"viewMatrix",k.matrixWorldInverse);let ze=Se.map.cameraPosition;ze!==void 0&&ze.setValue(W,bt.setFromMatrixPosition(k.matrixWorld)),vt.logarithmicDepthBuffer&&Se.setValue(W,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Se.setValue(W,"isOrthographic",k.isOrthographicCamera===!0),O!==k&&(O=k,Ke=!0,Si=!0)}if(q.isSkinnedMesh){Se.setOptional(W,q,"bindMatrix"),Se.setOptional(W,q,"bindMatrixInverse");let ze=q.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(W,"boneTexture",ze.boneTexture,z))}q.isBatchedMesh&&(Se.setOptional(W,q,"batchingTexture"),Se.setValue(W,"batchingTexture",q._matricesTexture,z),Se.setOptional(W,q,"batchingIdTexture"),Se.setValue(W,"batchingIdTexture",q._indirectTexture,z),Se.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&Se.setValue(W,"batchingColorTexture",q._colorsTexture,z));let Ti=nt.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&Et.update(q,nt,De),(Ke||Zt.receiveShadow!==q.receiveShadow)&&(Zt.receiveShadow=q.receiveShadow,Se.setValue(W,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(jn.envMap.value=Xt,jn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&K.environment!==null&&(jn.envMapIntensity.value=K.environmentIntensity),Ke&&(Se.setValue(W,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&br(jn,Si),Ct&&it.fog===!0&&_t.refreshFogUniforms(jn,Ct),_t.refreshMaterialUniforms(jn,it,N,I,y.state.transmissionRenderTarget[k.id]),qr.upload(W,Yi(Zt),jn,z)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(qr.upload(W,Yi(Zt),jn,z),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Se.setValue(W,"center",q.center),Se.setValue(W,"modelViewMatrix",q.modelViewMatrix),Se.setValue(W,"normalMatrix",q.normalMatrix),Se.setValue(W,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let ze=it.uniformsGroups;for(let tn=0,ls=ze.length;tn<ls;tn++){let qi=ze[tn];j.update(qi,De),j.bind(qi,De)}}return De}function br(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function va(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(k,K,nt){Ht.get(k.texture).__webglTexture=K,Ht.get(k.depthTexture).__webglTexture=nt;let it=Ht.get(k);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,K){let nt=Ht.get(k);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(k,K=0,nt=0){w=k,D=K,S=nt;let it=!0,q=null,Ct=!1,Bt=!1;if(k){let Xt=Ht.get(k);if(Xt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(W.FRAMEBUFFER,null),it=!1;else if(Xt.__webglFramebuffer===void 0)z.setupRenderTarget(k);else if(Xt.__hasExternalTextures)z.rebindTextures(k,Ht.get(k.texture).__webglTexture,Ht.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let qt=k.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(k.width!==qt.image.width||k.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(k)}}let Qt=k.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);let te=Ht.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(te[K])?q=te[K][nt]:q=te[K],Ct=!0):k.samples>0&&z.useMultisampledRTT(k)===!1?q=Ht.get(k).__webglMultisampledFramebuffer:Array.isArray(te)?q=te[nt]:q=te,x.copy(k.viewport),b.copy(k.scissor),U=k.scissorTest}else x.copy(v).multiplyScalar(N).floor(),b.copy(B).multiplyScalar(N).floor(),U=X;if(Ft.bindFramebuffer(W.FRAMEBUFFER,q)&&it&&Ft.drawBuffers(k,q),Ft.viewport(x),Ft.scissor(b),Ft.setScissorTest(U),Ct){let Xt=Ht.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xt.__webglTexture,nt)}else if(Bt){let Xt=Ht.get(k.texture),Qt=K||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.__webglTexture,nt||0,Qt)}P=-1},this.readRenderTargetPixels=function(k,K,nt,it,q,Ct,Bt){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ht.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){Ft.bindFramebuffer(W.FRAMEBUFFER,Vt);try{let Xt=k.texture,Qt=Xt.format,te=Xt.type;if(!vt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-it&&nt>=0&&nt<=k.height-q&&W.readPixels(K,nt,it,q,Ut.convert(Qt),Ut.convert(te),Ct)}finally{let Xt=w!==null?Ht.get(w).__webglFramebuffer:null;Ft.bindFramebuffer(W.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(k,K,nt,it,q,Ct,Bt){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ht.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){let Xt=k.texture,Qt=Xt.format,te=Xt.type;if(!vt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=k.width-it&&nt>=0&&nt<=k.height-q){Ft.bindFramebuffer(W.FRAMEBUFFER,Vt);let qt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,qt),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(K,nt,it,q,Ut.convert(Qt),Ut.convert(te),0);let me=w!==null?Ht.get(w).__webglFramebuffer:null;Ft.bindFramebuffer(W.FRAMEBUFFER,me);let we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fm(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,qt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.deleteBuffer(qt),W.deleteSync(we),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,K=null,nt=0){k.isTexture!==!0&&(Wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,k=arguments[1]);let it=Math.pow(2,-nt),q=Math.floor(k.image.width*it),Ct=Math.floor(k.image.height*it),Bt=K!==null?K.x:0,Vt=K!==null?K.y:0;z.setTexture2D(k,0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,Bt,Vt,q,Ct),Ft.unbindTexture()},this.copyTextureToTexture=function(k,K,nt=null,it=null,q=0){k.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,k=arguments[1],K=arguments[2],q=arguments[3]||0,nt=null);let Ct,Bt,Vt,Xt,Qt,te;nt!==null?(Ct=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Vt=nt.min.x,Xt=nt.min.y):(Ct=k.image.width,Bt=k.image.height,Vt=0,Xt=0),it!==null?(Qt=it.x,te=it.y):(Qt=0,te=0);let qt=Ut.convert(K.format),me=Ut.convert(K.type);z.setTexture2D(K,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);let we=W.getParameter(W.UNPACK_ROW_LENGTH),Ie=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ln=W.getParameter(W.UNPACK_SKIP_PIXELS),pe=W.getParameter(W.UNPACK_SKIP_ROWS),Zt=W.getParameter(W.UNPACK_SKIP_IMAGES),Ge=k.isCompressedTexture?k.mipmaps[q]:k.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,Ge.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ge.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Vt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Xt),k.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Qt,te,Ct,Bt,qt,me,Ge.data):k.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Qt,te,Ge.width,Ge.height,qt,Ge.data):W.texSubImage2D(W.TEXTURE_2D,q,Qt,te,Ct,Bt,qt,me,Ge),W.pixelStorei(W.UNPACK_ROW_LENGTH,we),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ie),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ln),W.pixelStorei(W.UNPACK_SKIP_ROWS,pe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Zt),q===0&&K.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Ft.unbindTexture()},this.copyTextureToTexture3D=function(k,K,nt=null,it=null,q=0){k.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,k=arguments[2],K=arguments[3],q=arguments[4]||0);let Ct,Bt,Vt,Xt,Qt,te,qt,me,we,Ie=k.isCompressedTexture?k.mipmaps[q]:k.image;nt!==null?(Ct=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Vt=nt.max.z-nt.min.z,Xt=nt.min.x,Qt=nt.min.y,te=nt.min.z):(Ct=Ie.width,Bt=Ie.height,Vt=Ie.depth,Xt=0,Qt=0,te=0),it!==null?(qt=it.x,me=it.y,we=it.z):(qt=0,me=0,we=0);let ln=Ut.convert(K.format),pe=Ut.convert(K.type),Zt;if(K.isData3DTexture)z.setTexture3D(K,0),Zt=W.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)z.setTexture2DArray(K,0),Zt=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);let Ge=W.getParameter(W.UNPACK_ROW_LENGTH),de=W.getParameter(W.UNPACK_IMAGE_HEIGHT),De=W.getParameter(W.UNPACK_SKIP_PIXELS),mn=W.getParameter(W.UNPACK_SKIP_ROWS),Ke=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ie.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ie.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Xt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,te),k.isDataTexture||k.isData3DTexture?W.texSubImage3D(Zt,q,qt,me,we,Ct,Bt,Vt,ln,pe,Ie.data):K.isCompressedArrayTexture?W.compressedTexSubImage3D(Zt,q,qt,me,we,Ct,Bt,Vt,ln,Ie.data):W.texSubImage3D(Zt,q,qt,me,we,Ct,Bt,Vt,ln,pe,Ie),W.pixelStorei(W.UNPACK_ROW_LENGTH,Ge),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,de),W.pixelStorei(W.UNPACK_SKIP_PIXELS,De),W.pixelStorei(W.UNPACK_SKIP_ROWS,mn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ke),q===0&&K.generateMipmaps&&W.generateMipmap(Zt),Ft.unbindTexture()},this.initRenderTarget=function(k){Ht.get(k).__webglFramebuffer===void 0&&z.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?z.setTextureCube(k,0):k.isData3DTexture?z.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?z.setTexture2DArray(k,0):z.setTexture2D(k,0),Ft.unbindTexture()},this.resetState=function(){D=0,S=0,w=null,Ft.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yc?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===fa?"display-p3":"srgb"}};var is=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var pr=class extends Tn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends dr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends rs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:s=t,a=2*e-i;break;case yu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=t,l=2*i-e;break;case yu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(i-e)/(r-e),_=d*d,y=_*d,g=-u*y+2*u*_-u*d,R=(1+u)*y+(-1.5-2*u)*_+(-.5+u)*d+1,A=(-1-m)*y+(1.5+m)*_+.5*d,T=m*y-m*_;for(let D=0;D!==a;++D)s[D]=g*o[h+D]+R*o[c+D]+A*o[l+D]+T*o[p+D];return s}},Pc=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),p=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*p+o[l+u]*h;return s}},Rc=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&hv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===$a,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let p=a*i,u=p-i,m=p+i;for(let d=0;d!==i;++d){let _=e[p+d];if(_!==e[u+d]||_!==e[m+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,u=o*i;for(let m=0;m!==i;++m)e[u+m]=e[p+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=uc;var mr=class extends Yn{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Xo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Yn{};Ic.prototype.ValueTypeName="color";var Lc=class extends Yn{};Lc.prototype.ValueTypeName="number";var Dc=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(s,0,o,c-a,o,c,l);return s}},oa=class extends Yn{InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Yn{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Xo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Yn{};Uc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let m=c[p],d=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null}}},uv=new Fc,Nc=class{constructor(t){this.manager=t!==void 0?t:uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends Ws{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new Re,ld=new Q,cd=new Q,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hd=new Re,Us=new Q,Tl=new Q,kc=class extends la{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Us.setFromMatrixPosition(t.matrixWorld),i.position.copy(Us),Tl.copy(i.position),Tl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tl),i.updateMatrixWorld(),r.makeTranslation(-Us.x,-Us.y,-Us.z),hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd)}},ca=class extends Ws{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Oc=class extends la{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends Ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc="\\[\\]\\.:\\/",dv=new RegExp("["+jc+"]","g"),$c="[^"+jc+"]",fv="[^"+jc.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",$c),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),xv=new RegExp("^"+pv+mv+gv+yv+"$"),vv=["material","materials","bones","map"],zc=class{constructor(t,e,i){let r=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(t){let e=xv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);vv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=zc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Xs=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(on(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ua=class extends bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Nd(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,r,s,o=0,a=new WeakMap;function l(h,p){let u=Math.min(1.35,devicePixelRatio||1,1024/Math.max(h,p));e=n.width=Math.max(1,Math.round(u*h)),i=n.height=Math.max(1,Math.round(u*p)),r=t.createImageData(e,i),s=new Float32Array(e*i)}function c(h,p){o||(o=requestAnimationFrame(()=>{if(o=0,!r)return;let u=r.data;u.fill(0),s.fill(1/0),h.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let m=new Re().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);h.traverse(d=>{if(!d.isMesh||!d.userData.zone)return;let _=d.geometry,y=d.material,g=_.attributes.position.array,R=_.index.array,A=_.attributes.color?.array,T=_.attributes.uv?.array,D=new Re().multiplyMatrices(m,d.matrixWorld).elements,S=new Float32Array(g.length),w;if(T&&y.map){let x=y.map.image;a.has(x)||a.set(x,x.getContext("2d").getImageData(0,0,x.width,x.height)),w=a.get(x)}let P=y.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),O=y.userData.flux;for(let x=0;x<g.length;x+=3){let b=g[x],U=g[x+1],V=g[x+2];S[x]=(D[0]*b+D[4]*U+D[8]*V+D[12]+1)*e*.5,S[x+1]=(1-D[1]*b-D[5]*U-D[9]*V-D[13])*i*.5,S[x+2]=(D[2]*b+D[6]*U+D[10]*V+D[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let x=0;x<R.length;x+=3){let b=3*R[x],U=3*R[x+1],V=3*R[x+2],E=S[b],f=S[b+1],I=S[b+2],N=S[U]-E,M=S[U+1]-f,C=S[U+2]-I,v=S[V]-E,B=S[V+1]-f,X=S[V+2]-I,Z=N*B-M*v;if(Z>=-1e-8)continue;let Y=Math.max(0,Math.ceil(Math.min(E,S[U],S[V])-.5)),$=Math.min(e-1,Math.floor(Math.max(E,S[U],S[V])-.5)),tt=Math.max(0,Math.ceil(Math.min(f,S[U+1],S[V+1])-.5)),ht=Math.min(i-1,Math.floor(Math.max(f,S[U+1],S[V+1])-.5));if(Y>$||tt>ht)continue;let bt=M*X-C*B,Mt=C*v-N*X,jt=Math.sqrt(bt*bt+Mt*Mt+Z*Z),zt=Math.max(0,(-.42*bt-.67*Mt-.6*Z)/jt),wt=O?O*(.65-.35*Z/jt):.63+.49*zt,W=P[0]*wt,re=P[1]*wt,Wt=P[2]*wt;for(let vt=tt;vt<=ht;vt++)for(let Ft=Y;Ft<=$;Ft++){let Kt=Ft+.5-E,Ht=vt+.5-f,z=(Kt*B-Ht*v)/Z,L=(Ht*N-Kt*M)/Z,J=1-z-L;if(z<-1e-5||L<-1e-5||J<-1e-5)continue;let ot=vt*e+Ft,ct=I+C*z+X*L;if(ct>=s[ot])continue;s[ot]=ct;let at=4*ot;if(A)for(let St=0;St<3;St++)u[at+St]=255*Math.sqrt(Math.max(0,wt*(J*A[b+St]+z*A[U+St]+L*A[V+St])));else if(w){let St=2*R[x],_t=2*R[x+1],mt=2*R[x+2],Jt=Math.min(w.width-1,Math.max(0,Math.floor(w.width*(T[St]*J+T[_t]*z+T[mt]*L)))),ut=4*(Math.min(w.height-1,Math.max(0,Math.floor(w.height*(1-T[St+1]*J-T[_t+1]*z-T[mt+1]*L))))*w.width+Jt);for(let yt=0;yt<3;yt++)u[at+yt]=wt*w.data[ut+yt]}else u[at]=W,u[at+1]=re,u[at+2]=Wt;u[at+3]=255}}}),t.putImageData(r,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function _v(n,t){let r=new Float32Array(2401),s=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=s*s,a=0;for(let c=0;c<=48;c++)for(let h=0;h<=48;h++){let p=(c/48-.5)*t.h,u=(h/48-.5)*t.w,m=n.kit===2?1/(1+(.25*u*u+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:u*u+p*p)/1600):0;if(t.route.runs)m=globalThis.Wind.flux(t.route,u,p,o);else for(let d=1;d<t.route.points.length;d++){let[_,y,g,R]=t.route.points[d],A=t.route.points[d-1],T=Math.hypot(_-A[0],y-A[1],g-A[2]),D=2*t.rt*Math.sin((Math.PI*2*h/48-1.5*Math.PI-R)*.5),S=9+n.tape*.5+g-c/48*t.h,w=o+D*D+S*S;m+=T/(w*Math.sqrt(w))}a=Math.max(a,m),r[h+49*c]=m}let l=.61/Math.max(1e-5,a);return(c,h,p)=>{let u=t.tube?Math.atan2(c,-h)/(2*Math.PI)+.5:c/t.w+.5,m=t.tube?(p-t.zi)/t.h:h/t.h+.5,d=Math.min(48-1e-5,Math.max(0,u*48)),_=Math.min(48-1e-5,Math.max(0,m*48)),y=d|0,g=_|0,R=49*g+y;return d-=y,_-=g,(.39+l*((1-_)*((1-d)*r[R]+d*r[R+1])+_*((1-d)*r[R+49]+d*r[R+49+1])))*n.exposure}}function kd(n,t,e,i){let r=new Float32Array(n.v.length);for(let s=0,o=0;s<r.length;s+=3,o++){let a=n.th[o];if(i)r.set(ps(0,0,0,Math.max(.003,.62*t.exposure*Math.exp(-1.55*(a-1)))),s);else{let l=.74+.18*Math.max(0,Math.min(1,(t.hi-a)/(t.hi-t.lo)));r[s]=l*e.r,r[s+1]=l*e.g,r[s+2]=l*e.b}}return r}function Od(n,t,e,i,r){let s=n.v,o=new Float32Array(s.length),a=r?_v(t,e):null;for(let l=0;l<s.length;l+=3){let c=s[l],h=s[l+1],p=s[l+2],u=e.globe?Math.hypot(c,h,p-e.zi-e.towerH)-e.orb:e.tube?Math.hypot(c,h)-e.ri-e.bulge((p-e.zi)/e.h):p-e.D,m=n.ink?.[l]||0,d=n.ink?.[l+1]||0,_=n.ink?.[l+2]||0;if(r){let y=Math.max(.2,u-.1*(m+d+_)),g=t.colour?2.16:1.55,R=a(c,h,p)*Math.exp(-g*(y-1)-.132*(m+d+_)),A=Math.max(.003,R),T=ps(m,d,_,A);o.set(T,l)}else{let y=.74+.18*Math.max(0,Math.min(1,(t.hi-u)/(t.hi-t.lo)));o[l]=y*i.r*Math.exp(-.06*m),o[l+1]=y*i.g*Math.exp(-.06*d),o[l+2]=y*i.b*Math.exp(-.06*_)}}if(r&&t.scatter>0){let l=new Float32Array(o.length),c=new Uint16Array(o.length/3),h=n.t;for(let p=0;p<2;p++){l.fill(0),c.fill(0);for(let u=0;u<h.length;u+=3){let m=h[u],d=h[u+1],_=h[u+2];if(!(!e.tube&&(s[3*m+2]<=e.D+.01||s[3*d+2]<=e.D+.01||s[3*_+2]<=e.D+.01))){c[m]+=2,c[d]+=2,c[_]+=2;for(let y=0;y<3;y++){let g=3*m+y,R=3*d+y,A=3*_+y;l[g]+=o[R]+o[A],l[R]+=o[g]+o[A],l[A]+=o[g]+o[R]}}}for(let u=0;u<o.length;u++)c[u/3|0]&&(o[u]+=t.scatter*(l[u]/c[u/3|0]-o[u]))}}return o}var zd={type:"change"},Jc={type:"start"},Hd={type:"end"},ma=new Vs,Bd=new Vn,bv=Math.cos(70*Ed.DEG2RAD),qe=new Q,vn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kc=1e-6,ga=class extends ua{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yr.ROTATE,MIDDLE:yr.DOLLY,RIGHT:yr.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Xn,this._lastTargetPosition=new Q,this._quat=new Xn().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new Q,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new Q,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Iv.bind(this),this._onMouseWheel=Av.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Tv.bind(this),this._onMouseMove=Ev.bind(this),this._interceptControlDown=Lv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zd),this.update(),this.state=Me.NONE}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),r<-Math.PI?r+=vn:r>Math.PI&&(r-=vn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=qe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ma.origin.copy(this.object.position),ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ma.direction))<bv?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ma.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kc||this._lastTargetPosition.distanceToSquared(this.target)>Kc?(this.dispatchEvent(zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;qe.copy(r).sub(this.target);let s=qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new oe,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Mv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function wv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Sv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=Me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Tv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case yr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case yr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jc)}function Ev(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Av(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(Jc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hd))}function Cv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Pv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jc)}function Rv(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function Iv(n){this.enabled!==!1&&n.preventDefault()}function Lv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ya=class extends is{constructor(){super();let t=new fr;t.deleteAttribute("uv");let e=new Gi({side:an}),i=new Gi,r=new ca(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new be(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new be(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new be(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new be(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new be(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let p=new be(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let u=new be(t,as(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let m=new be(t,as(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let d=new be(t,as(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let _=new be(t,as(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let y=new be(t,as(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let g=new be(t,as(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function as(n){let t=new Vi;return t.color.setScalar(n),t}var{sin:Dn,cos:Qc,abs:Vd}=Math,Uv=0,qs=new Float32Array(65536),th=1124;for(let n=0;n<65536;n++)th=Math.imul(th,1664525)+1013904223>>>0,qs[n]=th/2147483648-1;function Fe(n,t){let e=Math.floor(n),i=Math.floor(t),r=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(qs[r&65535]*(1-n)+qs[r+1&65535]*n)*(1-t)+(qs[r+257&65535]*(1-n)+qs[r+258&65535]*n)*t}var eh=n=>Math.max(0,Math.min(n,1));function Gd(n,t){return Fe(n*.065,t*.065)+.47*Fe(.16*n,.16*t)+.21*Fe(n*.36,t*.36)+.1*Fe(n*.86,t*.86)+.05*Fe(n*1.65,t*1.65)+.03*Fe(n*4.9,t*4.9)}function Wd(n,t){let e=t+1.39*Fe(n/61,t/13)+.52*Fe(n/24,t/8)+.22*Fe(n/9.6,t/5),i=e+.09*Fe(n/6,e/2)+.55*Dn(n/26+t*.32),r=Fe(n*.039,i*.74),s=Fe(n*.12,i*4.8),o=Fe(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Dn(n*.025))/2.7,c=a*a+l*l,h=.8*Math.exp(-c)*Dn(l*2),p=i*3.47+h*4.6+.43*r+1.7*Fe(n*.015,i*.28),u=eh(Dn(p)*.5+.5),m=Math.max(0,Fe(n*.2,i*6.48)-.32);return .99+.24*Fe(n/50,e*.28)+.12*r+.115*s+.065*o+.044*Dn(p*4.74)-.19*u**6+.1*Dn(p)-.44*m-.17*Math.exp(-c*3)+.09*Dn(9*c)*Math.exp(-c)}function Xd(n,t,e,i,r){let s=e*.034+i*.021,o=.86+.19*Dn(s*1.92)+.14*Dn(s*4.32+1.3)+.25*Math.pow(Math.max(0,Qc(s*2.15+.32)),12)-.21*Math.pow(Math.max(0,Dn(s*3.25)),8),a=.85+.26*Qc(2*r+.2)+.27*Math.pow(Math.max(0,Qc(4*r-2)),6);return .04+(.076*Fe(n*.013,t*9)+.052*Fe(n*.19,t*13)+.025*Fe(n*.31,t*6))+(Uv===1?.37*o+.63*a:o)}function Yd(n,t,e){let i=n+.26*t,r=t-.27*n,s=Gd(i*.38+12,r*.38+5),o=Gd(i,r)*.62+s*.78,a=Vd(Dn((i+.83*r)*.105+o+Fe(n*.027,t*.024+5))),l=Vd(Dn((i-.56*r)*.144+o*1.6-.41)),c=eh(.65+.6*Fe(i*.04,r*.053)),h=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*c,p=eh(.58+.47*Fe(i*.026,r*.031+62))*Math.exp(-a*4);return e===0?1+.047*s+.055*o-h-.13*p:1+.16*s+.16*o+4.4*h+.7*p}var xa=n=>n.shape<2&&n.vertical;var vr=(...n)=>new Q(...n),Fv=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function qd(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},r=e.getContext("webgl2",i),s=r?new sa({canvas:e,context:r,...i}):Nd(e);s.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new is,a=new es(-1,1,1,-1,.1,9e3),l=new Oi,c=new ga(a,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,o.add(l),r){let b=new ns(s),U=new ya;o.environment=b.fromScene(U,.03).texture,o.environmentIntensity=.46,U.dispose(),b.dispose()}o.add(new aa(16776437,13754592,.91));for(let[b,U,V]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let E=new ha(V,U);E.position.set(...b),o.add(E)}function h(){let b=document.createElement("canvas");b.width=b.height=256;let U=b.getContext("2d"),V=U.createRadialGradient(128,128,0,128,128,128);for(let[f,I]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])V.addColorStop(f,"rgba(22,39,42,"+I+")");U.fillStyle=V,U.fillRect(0,0,256,256);let E=new be(new ts(1,1),new Vi({transparent:!0,map:new pr(b),depthWrite:!1,opacity:.77}));return o.add(E),E.rotation.x=-Math.PI*.5,E}let p=h(),u=0,m,d,_,y,g=null,R="",A=null;function T(){s.render(o,a)}c.addEventListener("change",T);function D(){let b=[m.style,m.marble,d.w,d.h,d.round,hn(m)[0]].join();if(R===b)return g;g?.dispose(),R=b;let U=document.createElement("canvas"),V=U.width=640,E=U.height=640,f=U.getContext("2d"),I=f.createImageData(V,E),N=new he(hn(m)[0]).convertLinearToSRGB().toArray();for(let M=0;M<E;M++)for(let C=0;C<V;C++){let v=4*(C+M*V),B=d.A*(C/V*2-1),X=d.B*(1-M/E*2),Z=B,Y=X;d.round?(Z=Math.atan2(X,B)*d.A,Y=d.A-Math.hypot(B,X)):d.A-Math.abs(B)<d.B-Math.abs(X)?(Z=X,Y=d.A-Math.abs(B)):Y=d.B-Math.abs(X);let $=m.style===3?Wd(Z,Y):m.style===4?Xd(Z,Y,B,X,0):Yd(B,X,m.marble);for(let tt=0;tt<3;tt++)I.data[v+tt]=255*N[tt]*$;I.data[v+3]=255}return f.putImageData(I,0,0),g=new pr(U),g.colorSpace=In,g.anisotropy=4,g}function S(b,U,V,E={}){let f=new wi,I=b.v,N=hn(m);f.setAttribute("position",new Qe(I,3)),f.setIndex(new Qe(b.t,1)),f.computeVertexNormals();let M;if(U==="picture"){let v=_&&u!==8,B=b.th?kd(b,m,new he("#ffffff"),v):Od(b,m,d,new he("#ffffff"),v);if(v&&m.glow===1)for(let X=0;X<B.length;X+=3)B[X+1]*=.94,B[X+2]*=.8;f.setAttribute("color",new Qe(B,3)),M=new Gi({vertexColors:!0,color:v?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:v?.1:.22}),M.userData.flux=v?.15+.085*m.dimmer:0,M.customProgramCacheKey=()=>String(M.userData.flux),v&&(M.onBeforeCompile=X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(m.dimmer||10)).toFixed(3)};`)})}else{let v=!d.tea&&m.style>=3&&b.idx===0&&!m.monoView,B={color:N[b.idx]||8556690,flatShading:U!=="picture",roughness:v&&m.style===4?.36:.57,metalness:v&&m.style===4?.52:.075,...E};if(v){let X=new Float32Array(I.length/3*2);for(let Z=0,Y=0;Z<I.length;Z+=3,Y+=2)X[Y]=.5+.5*I[Z]/d.A,X[Y+1]=.5+.5*(U==="foot"&&!d.tube?I[Z+2]-22:I[Z+1])/d.B;f.setAttribute("uv",new Qe(X,2)),B.map=D(),B.color=16777215}M=new Gi(B)}let C=new be(f,M);return C.userData={zone:U,name:V},l.add(C),C}function w(b){for(let U of[...l.children])(!b||b(U))&&(l.remove(U),U.geometry.dispose(),U.material.dispose())}function P(b,U,V,E,f,I=!0){if(m=b,d=Te(m),_=E,u=V,y=U,w(),d.fan){l.rotation.x=0,o.environmentIntensity=u===7&&!_?.19:.46;for(let v of fh(m,f,u===7?1.6:3.2))if(!(u===7&&v.zone!=="picture"))for(let B of v.pieces){let X=S(B,v.zone,v.name);u===6&&(v.zone==="rear"&&(X.position.z=-46),v.zone==="foot"&&(X.position.y=-34))}let C=new ni().setFromObject(l,!0);A={center:C.getCenter(vr()),size:C.getSize(vr())},p.visible=u===0||u===1,p.position.set(A.center.x,C.min.y-.4,A.center.z),p.scale.set(A.size.x*1.3,Math.max(A.size.z,60)*1.9,1),I?x():T();return}l.rotation.x=d.tube||u===8&&!xa(m)?-Math.PI/2:0,o.environmentIntensity=u===7&&!_||u===8?.19:.46;let N=[null,null,null,["rear","foot","light"],d.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][u];d.tea&&u===4&&(N=["foot"]);for(let C of U.parts)if(!(C.zone==="locks"||N&&!N.includes(C.zone)))for(let v of C.pieces)S(v,C.zone,C.name);if((!N||N.includes("picture"))&&(S(Ss(m,f,!0).mono,"picture","Lithophane"),m.shape===2&&m.lunaTop&&!d.tea&&u!==8)){let C=S(cu(m,f.top,!0).mono,"picture","Top photo");C.userData.top=!0}if(u===8&&xa(m))for(let C of U.ribs||[])S(C,"rib",C.name,{color:14982472,metalness:.1});for(let C of U.refs){let v=C.name==="LED tape";if(C.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(u)&&S(C,"guide",C.name,{color:C.c,emissive:C.c,emissiveIntensity:.31});continue}(u===6||u===3||u===4||C.name==="LED tea light"&&u!==7&&u!==8)&&S(C,v?"strip":"kit",C.name,C.name==="LED tea light"?{color:15985366,..._?{emissive:16756294,emissiveIntensity:.035*m.dimmer}:{}}:{color:C.c,...v&&_?{emissive:16756294,emissiveIntensity:.054*m.dimmer}:{}})}if(u===6)for(let C of l.children){let v=C.userData.zone;d.tube?(C.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[v],v==="diffuser"&&(C.position.x=d.A*2.35),C.userData.top?C.position.z=105:v==="picture"&&(C.position.x=Math.max(d.A*4.64,d.A*3.55+d.w/2))):(C.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[v],v==="foot"&&(C.position.y=-38))}let M=new ni().setFromObject(l,!0);A={center:M.getCenter(vr()),size:M.getSize(vr())},p.visible=u===9||u===8||u===0||u===1||u===2||u===5,p.position.set(A.center.x,M.min.y-.4,A.center.z),p.scale.set(A.size.x*1.72,A.size.z*1.94,1),I?x():T()}function O(){let b=t.clientWidth,U=t.clientHeight;if(!b||!U||(s.setSize(b,U,!1),!A))return;let{size:V}=A,E=a.position.clone().sub(c.target).normalize(),f=vr().crossVectors(a.up,E).normalize(),I=vr().crossVectors(E,f);function N(C){return Math.abs(C.x)*V.x+Math.abs(C.y)*V.y+Math.abs(C.z)*V.z}let M=Math.max(N(I)/(.86*U),N(f)/(.86*b))*U/2;a.left=-M*b/U,a.right=M*b/U,a.top=M,a.bottom=-M,a.updateProjectionMatrix(),T()}function x(){if(!A)return;a.zoom=1;let b=u===9?d.tube?[.48,.29,1]:[.42,.39,1]:u===8?xa(m)?[1,.58,.9]:[.6,1,.84]:d.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][u]:Fv[u];c.target.copy(A.center),a.position.copy(A.center).addScaledVector(vr(...b).normalize(),1200),c.update(),O()}new ResizeObserver(O).observe(t),n("home").onclick=x;for(let[b,U]of[["plus",1.22],["minus",1/1.22]])n(b).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*U)),a.updateProjectionMatrix(),T()};return{show:P,home:x}}function Zd(n,t,e){let i=document.createElement("canvas"),r=1480/Math.max(n,t),s=i.width=Math.round(n*r),o=i.height=Math.round(t*r),a=i.getContext("2d",{willReadFrequently:!0});if(e){let c=Math.max(s/e.width,o/e.height);a.drawImage(e,(s-c*e.width)/2,(o-c*e.height)/2,c*e.width,c*e.height);let h=a.getImageData(0,0,s,o),p=h.data;for(let u=0;u<p.length;u+=4){let m=p[u]*.21+p[u+1]*.72+p[u+2]*.07;p[u]=p[u+1]=p[u+2]=m}a.putImageData(h,0,0)}else{let p=function(O,x,b,U,V,E=1){a.strokeStyle=V,a.lineWidth=E,a.beginPath(),a.moveTo(O,x),a.lineTo(b,U),a.stroke()},u=function(O,x){a.fillStyle=x,a.beginPath();for(let b of O)a.lineTo(...b);a.closePath(),a.fill()},m=function(O,x,b,U){a.fillStyle=U,a.beginPath(),a.arc(O,x,b,0,Math.PI*2),a.fill()},D=function(O,x,b,U){let V=[[O,x-b]];for(let E of[-1,1]){let f=[];for(let I=0;I<16;I++){let N=(I+1)/17;f.push([O+b*E*(.015+.108*N)*(.6+.65*h()),x-b*(1-N)],[O+b*E*(.009+.046*N),x-b*(1-N+.022)])}E>0&&f.reverse(),V.push(...f)}u(V,U),p(O,x-b*.47,O,x+1,U,Math.max(1,b*.019))},S=function(O,x,b,U){let V=O.map(([f,I])=>[f*s,I*o]),E=[];for(let f=1;f<V.length;f++){let[I,N]=V[f-1],[M,C]=V[f];for(let v=I;v<M;v+=1.75){let B=(v-I)/(M-I),X=N+(C-N)*B+o*(.003*Math.sin(.06*v)+.0025*Math.cos(.102*v)+.0035*(h()-.5)+.0045*Math.sin(.031*v))*Math.sin(Math.PI*B);E.push([v,X])}}if(u([...E,[s+2,_],[-2,_]],d(x)),b)for(let[f,I]of E){let N=Math.sin(f*.025)*.018+.019,M=(N+h()*.026)*o,C=M*(.55+.6*Math.sin(f*.033));I<_-.13*o&&u([[f-1,I],[f+2,I],[f+C,I+M]],"rgba(255,255,255,"+(.4*h()+.16)+")")}if(U)for(let[f,I]of E)h()<.7&&D(f,I+5,U*o*(.17+.83*h()**2),d(x))},c=18042,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,d=O=>"rgb("+O+","+O+","+O+")",_=.673*o,y=s*.634,g=.3*o,R=.184*Math.min(s,o),A=a.createLinearGradient(0,0,0,_);for(let[O,x]of[[0,131],[.32,213],[.74,251],[1,185]])A.addColorStop(O,d(x));a.fillStyle=A,a.fillRect(0,0,s,o);let T=a.createRadialGradient(y,g,R*.92,y,g,2.1*R);T.addColorStop(0,"#fff7"),T.addColorStop(1,"#fff0"),a.fillStyle=T,a.fillRect(0,0,s,o),m(y,g,R,"white");for(let O=0;O<96;O++){let x=h()*s,b=h()*.22*o;m(x,b,.4+h()*1.6,"#ffffffaa")}for(let O=0;O<16;O++){let x=h()*s-.1*s,b=(.06+.34*h())*o,U=s*(.06+h()*.36);u([[x,b],[x+U*.55,b-o*.0035],[x+U,b+2],[x+U*.38,b+3]],"#ffffff4a")}for(let O=0;O<6;O++){let x=s*(.18+O*.041),b=o*(.205-.028*Math.sin(O*1.25)-O*.008),U=(.007+h()*.006)*s;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(x-U,b-.55*U),a.quadraticCurveTo(x-.2*U,b-.4*U,x,b),a.quadraticCurveTo(x+.3*U,b-.55*U,x+U,b-.45*U),a.stroke()}S([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),S([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),S([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),S([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),S([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),S([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let w=document.createElement("canvas");w.width=s,w.height=o,w.getContext("2d").drawImage(i,0,0);for(let O=Math.floor(_);O<o;O+=2){let x=O-_,b=x/(o-_);a.drawImage(w,0,_-x*.86,s,2,(h()-.5)*b*28,O,s,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*b)+")",a.fillRect(0,O,s,2);for(let V=0;V<7;V++){let E=h()*s;p(E,O,E+h()*s*.14,O,"#ffffff42",1+h())}let U=(.11+.42*b)*s*h()**2;p(y-U*.5+(h()-.5)*s*.08,O,y+U*.47,O,"#ffffffaa",h()*2)}for(let O of[0,1]){let x=O*s,b=O?-1:1,U=O?.94:.87;u([[x,o*U],[x+b*s*.42,o],[x,o]],"#292929");for(let V=0;V<74;V++){let E=h()**2*.42;D(x+b*E*s,o*(U+(1-U)*E/.42)+.026*o,(.1+.36*h()**3)*o*(1-E/.42),d(26+Math.round(h()*22)))}}let P=a.createLinearGradient(0,o*.8,0,o);P.addColorStop(0,"#12121200"),P.addColorStop(1,"#12121299"),a.fillStyle=P,a.fillRect(0,.8*o,s,o*.2)}let l=new pr(i);return l.anisotropy=4,l.colorSpace=ei,l}function jd(n,t){let e=Array(10).fill(!1),i=-1,r=!1,s=(F,H)=>'<button class="secondary" id="'+F+'">'+H+"</button>",o=(F,H)=>'<button class="primary full" id="'+F+'">'+H+"</button>";function a(){let F=Xa(f),H=F.optimum.toFixed(2),G=f.pitch===F.optimum,st=F.mb>=1e3?(F.mb/1e3).toFixed(2)+" GB":F.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(F.heavy?"warn":"")+'"><div class="between"><b>'+F.level+"</b>"+(G?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+H+" mm</button>")+"</div><p>"+H+" mm is suggested for this nozzle and picture type. "+(F.ratio>1.01?F.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(F.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+Yt("Dense surface STL",st)+Yt("Working memory scale",F.mem>=1e3?(F.mem/1e3).toFixed(2)+" GB":F.mem+" MB")+It("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(v.tea?Kn:Ar)+"</p></div>";function c(){let F=Cs(f),H=e.filter(Boolean).length;return Pt("Assembly checklist","Exploded \u2197","explode")+It("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+H*10+'%"></div></div>'+Yt("Completed",H+" / 10")+'<div class="buildlist">'+F.map(([G,st,ft],lt)=>'<div class="step '+(i===lt?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+lt+'" aria-label="Complete '+G+'" '+(e[lt]?"checked":"")+'><button data-step="'+lt+'"><span>'+String(lt+1).padStart(2,"0")+"</span> "+G+"</button></div>"+(i===lt?"<p>"+ft+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+ne(s("getParts","Parts CSV \u2193"),s("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+Ts(f).map(([,G,st,ft])=>"<p><b>"+G+" \xD7 "+st+"</b><br>"+ft+"</p>").join("")+"</details>"+Yt("Lighting",globalThis.Wind.label(v.route))+l()}function h(F,H,G=!0){clearTimeout(jt);let st=d("task");st.hidden=!1,d("job").textContent=F,d("bar").value=H,d("percentage").textContent=H+"%",d("cancel").hidden=!G,H===100&&(jt=setTimeout(()=>st.hidden=!0,2500))}function p(F,H){Ft(F,H),h("Download ready \xB7 "+(H.size>999999?(H.size/1e6).toFixed(2)+" MB":Math.ceil(H.size/1e3)+" KB"),100,!1)}let u=()=>new Promise(F=>requestAnimationFrame(()=>setTimeout(F,0)));async function m(F){if(bt)return;let H=bt={terminate(){}};Jt(),h("Preparing download",10);try{if(await u(),bt!==H)return;let G=cn[f.shape],st,ft=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(F){case"getParts":st=[G+"_Parts.csv",ft?ft.table(go(f)):go(f),"text/csv;charset=utf-8"];break;case"getManual":st=[G+"_Build_Guide.html",ft?ft.page(Za(f,Es(f),e)):Za(f,Es(f),e),"text/html;charset=utf-8"];break;case"notes2":st=[G+"_Assembly.txt",ft?ft.doc(Es(f)):Es(f),"text/plain;charset=utf-8"];break}if(h("Preparing "+st[0],85),await u(),bt!==H)return;ut(),p(st[0],new Blob([st[1]],{type:st[2]}))}catch(G){ut(),vt(G.message)}}let d=F=>n.getElementById(F),_=d("panel"),y=(F,H,G)=>Math.max(H,Math.min(F,G)),g=F=>F?" selected":"",R=F=>F?' class="active" aria-pressed="true"':' aria-pressed="false"',A=F=>JSON.parse(JSON.stringify(F)),T=()=>A(oi),D=!1,S=LumaPhoto.session,w=S.photos,P=S.active;function O(){if(f.photoEdits?.[P]){for(let F of re)f.photoEdits[P][F]=f[F];S.edits[P]=LumaPhoto.fromDIY(f.photoEdits[P])}S.active=P,S.layout=f.photoLayout}function x(){f.photoEdits?.[P]&&Object.assign(f,f.photoEdits[P])}function b(){w=S.photos,P=Math.min(S.active,Math.max(0,w.length-1)),f.photoLayout=S.layout,f.photoEdits=S.edits.map(LumaPhoto.toDIY),w.length&&(X=w[P].img,Z=w[P].src,D=!1,x())}function U(){!w.length||!v||(LumaPhoto.adapt(v.lightWidth,v.lightHeight),f.photoLayout=S.layout,f.photoEdits=S.edits.map(LumaPhoto.toDIY),P=Math.min(S.active,w.length-1),X=w[P].img,Z=w[P].src,x())}function V(){return LumaPhoto.layoutControls(w.length,f.photoLayout,P)}function E(F){if(w.length){if(F==="clear"){LumaPhoto.clearSession(),w=S.photos,P=0,f.photoEdits=[],D=!1,Z="",Zs(),q(),mt();return}if(O(),F==="remove")w.splice(P,1),S.edits.splice(P,1),P=Math.min(P,w.length-1);else{let H=P+(F==="earlier"?-1:1);if(H<0||H>=w.length)return;[w[H],w[P]]=[w[P],w[H]],[S.edits[H],S.edits[P]]=[S.edits[P],S.edits[H]],P=H}S.active=P,w.length?(f.photoEdits=S.edits.map(LumaPhoto.toDIY),X=w[P].img,Z=w[P].src,x()):(LumaPhoto.clearSession(),P=0,Z="",Zs()),q(),mt()}}let f=T(),I=0,N=0,M=!0,C=null,v,B,X,Z="",Y={},$="",tt=!1,ht,bt,Mt,jt,zt=0;try{B=qd(d)}catch(F){d("alert").textContent="The 3D preview could not start in this browser. File exports still work.",d("alert").hidden=!1,console.warn(F)}let wt={globeBase:[35,80,1],...uh,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,F])=>F.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[10,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},W={lunaTop:[0,1],lunaPhoto:[0,1,2,3],glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},re=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],Wt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function vt(F,H=!1){d("toast").hidden=!F,d("toast").firstElementChild.textContent=F,d("cancel").hidden=!H,H||setTimeout(()=>d("toast").hidden=!0,4700)}function Ft(F,H){let G=document.createElement("a");G.href=URL.createObjectURL(H),G.download=F,document.body.appendChild(G),G.click(),G.remove(),setTimeout(()=>URL.revokeObjectURL(G.href),9e4)}function Kt(){if(tt||!C?.parts?.length)return null;let F=[1/0,1/0,1/0],H=[-1/0,-1/0,-1/0];for(let G of C.parts)for(let{v:st,t:ft}of G.pieces){let lt=0;for(let Gt of ft)Gt>=lt&&(lt=Gt+1);let Rt=st.length/lt;for(let Gt=0;Gt<lt;Gt++)for(let se=0;se<3;se++){let ie=st[Gt*Rt+se];ie<F[se]&&(F[se]=ie),ie>H[se]&&(H[se]=ie)}}if(v.globe){for(let G of[0,1])F[G]=Math.min(F[G],-v.w/2),H[G]=Math.max(H[G],v.w/2);H[2]=Math.max(H[2],v.zt)}return H.map((G,st)=>G-F[st])}let Ht=()=>({p:f,d:v,size:v.fan?[v.fan.width,v.fan.height,v.fan.thick]:Kt(),housing:et(),busy:!!bt,problem:!tt&&!!($||C?.issues?.length)}),z=t?()=>t(Ht()):Ua(Ht,Ft);function L(){f=gh(f),w.length>1&&f.lunaPhoto>=w.length&&(f.lunaPhoto=0),f.manualCut&&(f.cut=ve(f.customCut)),f.compact||(f.cluster=!1),Zi(f)&&(f.band=Math.max(5,f.band)),Zi(f)&&(f.vertical=!0),f.shape===4&&(f.colour=0,f.vertical=!1,f.brace=!1,f.fanBlades=Math.round(f.fanBlades),f.fanAngle=Math.round(f.fanAngle),f.fanR=Math.round(f.fanR)),f.colour&&(f.brace=!1),f.pitch=Math.max(.06,f.pitch),f.colour&&(f.lo=Math.max(f.lo,Zi(f)?1.5:1),f.edge=Math.max(f.edge,f.lo),f.hi=Math.max(f.lo+.4,f.hi)),f.hi=Math.max(f.hi,f.lo+.25),v=Te(f),N=Na(N,!!v.tea,v.tube,!!v.fan)}function J(F){U();let H=St(F),G;do G=H.next();while(!G.done);return G.value}let ot=new Image;ot.onload=()=>{let F=ot.naturalWidth/3,H=ot.naturalHeight/3;for(let[G,st,ft,lt]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Rt=document.createElement("canvas");Rt.width=Math.round(lt*F)-10,Rt.height=Math.round(H)-10,Rt.getContext("2d").drawImage(ot,5+st*F,5+ft*H,Rt.width,Rt.height,0,0,Rt.width,Rt.height),Y[G]=Rt}!Z&&C&&mt()},ot.src="data:image/webp;base64,LUMA_ART_WEBP";function ct(){return f.shape===2&&!!f.lunaTop&&!v.tea}function at(F){let H=On(Wa(f),F).m+1,G=document.createElement("canvas");G.width=G.height=H;let st=G.getContext("2d"),ft=Math.min(f.lunaPhoto,w.length-1),lt=w.length>1?f.photoEdits[ft]:f;st.imageSmoothingQuality="high",st.fillStyle="white",st.fillRect(0,0,H,H),LumaPhoto.draw(st,w[ft]?.img||X,H,H,{zoom:lt.zoom,x:lt.dx,y:lt.dy,rotation:lt.rotation,mirror:lt.mirror});let Rt=st.getImageData(0,0,H,H).data,Gt=new Uint8Array(H*H);for(let se=0,ie=0;se<Rt.length;se+=4,ie++){let ae=(.2126*Rt[se]+.7152*Rt[se+1]+.0722*Rt[se+2])/255;Gt[ie]=Math.round(255*LumaPhoto.exposure(ae,lt))}return{w:H,h:H,p:Gt}}function*St(F){let H=w.map((xe,Be)=>Be).filter(xe=>!ct()||w.length===1||xe!==f.lunaPhoto),G=H.map(xe=>f.photoEdits?.[xe]||f),{m:st,n:ft}=f.colour?ci(f,F):On(f,F),lt=st+1,Rt=ft+1,Gt=f.colour?new Uint8Array(3*lt*Rt):null;if(!Z){let xe=String(f.shape);Y[xe]||(Y[xe]=Zd(...[[109,153],[165,165],[545,156],[545,156],[320,152]][f.shape],null).image),X=Y[xe]}let se=document.createElement("canvas"),ie=new Uint8Array(lt*Rt),ae=F&&I===1&&d("thumb"),fe,Ce=F?lt:Math.min(lt,4096),Fn=F?Rt:Math.min(Rt,1024);for(let xe=0;xe<Rt;xe+=Fn)for(let Be=0;Be<lt;Be+=Ce){let gn=se.width=Math.min(lt-Be,Ce),ue=se.height=Math.min(Rt-xe,Fn),He=se.getContext("2d",{willReadFrequently:!0});He.imageSmoothingQuality=F?"medium":"high",He.fillStyle="white",He.fillRect(0,0,lt,Rt);let Nn=H.length>1;if(Nn)LumaPhoto.compose(He,H.map(Ee=>w[Ee].img),G,lt,Rt,f.photoLayout,!1,Be,xe);else{let Ee=w.length>1?G[0]:f;He.save(),He.translate(-Be,-xe),LumaPhoto.draw(He,w[H[0]]?.img||X,lt,Rt,{zoom:Ee.zoom,x:Ee.dx,y:Ee.dy,rotation:Ee.rotation,mirror:Ee.mirror}),He.restore()}fe=He.getImageData(0,0,gn,ue);let ee=fe.data;for(let Ee=0,ke=0;ke<ue;ke++)for(let Mr=0,kn=(xe+ke)*lt+Be;Mr<gn;Mr++,Ee+=4,kn++){let An=Nn?G[LumaPhoto.slotAt(H.length,f.photoLayout,(Be+Mr)/lt,(xe+ke)/Rt)]:w.length>1?G[0]:f,si=(.2126*ee[Ee]+.7152*ee[Ee+1]+.0722*ee[Ee+2])/255;if(si=LumaPhoto.exposure(si,An),ie[kn]=Math.round(255*si),Gt){let Kd=kn/(lt*Rt)<.47,oh=Kd?[.53,.81,1]:[.24,.7,.69],Jd=y(1.7*si-.45,0,1);for(let $n=0;$n<3;$n++){let hs=Z?ee[Ee+$n]/255:si*(oh[$n]+(1-oh[$n])*Jd);if(!Z&&si>.69){let ah=y((si-.69)/.12,0,1);hs=hs*(1-ah)+ah*(si*[1,.88,.67][$n]+(si-.69)*[0,.25,.49][$n])}Z&&(hs=LumaPhoto.exposure(hs,An)),Gt[3*kn+$n]=Math.round(y(hs,0,1)*255),ee[Ee+$n]=Gt[3*kn+$n]}}else ae&&(ee[Ee]=ee[Ee+1]=ee[Ee+2]=ie[kn])}F||(yield(xe*lt+ue*(Be+gn))/(Rt*lt))}if(ae){let xe=ct()&&w.length>1&&P===f.lunaPhoto,Be=H.length||1,gn=LumaPhoto.slots(Be,f.photoLayout)[H.indexOf(P)]||LumaPhoto.slots(1)[0];ae.width=Math.round(lt*gn.w),ae.height=Math.round(Rt*gn.h);let ue=ae.getContext("2d");ue.putImageData(fe,-Math.round(gn.x*lt),-Math.round(gn.y*Rt));let He=_.querySelector("[data-photo-overview]");if(He){He.width=lt,He.height=Rt,He.style.cssText="width:100%;max-height:260px;object-fit:contain";let ee=He.getContext("2d");ee.putImageData(fe,0,0),v.circle&&(ee.globalCompositeOperation="destination-in",ee.beginPath(),ee.arc(lt/2,Rt/2,lt/2,0,2*Oe),ee.fill(),ee.globalCompositeOperation="source-over"),xe||LumaPhoto.outlineSelection(ee,lt,Rt,Be,f.photoLayout,H.indexOf(P))}if(xe){let ee=at(!0);ae.width=ae.height=ee.w;let Ee=ue.createImageData(ee.w,ee.h);for(let ke=0;ke<ee.p.length;ke++)Ee.data.set([ee.p[ke],ee.p[ke],ee.p[ke],255],4*ke);ue.putImageData(Ee,0,0),ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Oe),ue.fill(),ue.globalCompositeOperation="source-over"}v.circle&&Be===1&&(ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(lt/2,Rt/2,lt/2,0,2*Oe),ue.fill());let Nn=f.colour?1:f.band*lt/v.lightWidth;if(ue.globalCompositeOperation="source-over",ue.strokeStyle="#e6be78",ue.lineWidth=1.6,xe){let ee=at(!0);ae.width=ae.height=ee.w;let Ee=ue.createImageData(ee.w,ee.h);for(let ke=0;ke<ee.p.length;ke++)Ee.data.set([ee.p[ke],ee.p[ke],ee.p[ke],255],4*ke);ue.putImageData(Ee,0,0),ue.globalCompositeOperation="destination-in",ue.beginPath(),ue.arc(ee.w/2,ee.w/2,ee.w/2,0,2*Oe),ue.fill(),ue.globalCompositeOperation="source-over"}if(v.circle&&Be===1?(ue.beginPath(),ue.arc(lt/2,Rt/2,lt/2-Nn,0,2*Oe),ue.stroke()):Be===1&&!v.fan&&!xe&&ue.strokeRect(v.tube?-4:Nn,Nn,v.tube?ae.width+8:lt-2*Nn,Rt-2*Nn),v.fan){let ee=v.fan,Ee=lt/ee.W,ke=lt/2,Mr=Rt*(1+ee.yb/ee.H),kn=Math.min(ee.A/2+.6/ee.r0,Oe/2);for(let An of[ue,He?.getContext("2d")].filter(Boolean))An.save(),An.beginPath(),An.rect(0,0,lt,Rt),An.arc(ke,Mr,ee.R*Ee,-Oe/2-kn,-Oe/2+kn),An.arc(ke,Mr,ee.r0*Ee,-Oe/2+kn,-Oe/2-kn,!0),An.closePath(),An.fillStyle="rgba(20,28,38,.62)",An.fill("evenodd"),An.restore()}}return{w:lt,h:Rt,p:ie,rgb:Gt,top:ct()?at(F):null}}let _t=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function mt(F=!1){if(!C||tt||$){I===1&&J(!0);return}let H=J(!0);try{B?.show(f,C,N,M,H,F)}catch(G){console.error(G),vt("Preview failed. "+G.message)}}function Jt(){z(),d("save").disabled=!!bt,d("panel").inert=!!bt,d("tabs").inert=!!bt;for(let G of["reset","load","printFiles","guide","check"])d(G).disabled=!!bt;let F=$||C?.issues?.join(" \xB7 "),H=v.cutError;d("status").className="status "+(tt?"wait":F||H?"error":""),d("sceneWait").hidden=!tt,d("status").querySelector("span").textContent=tt?"Checking part fit\u2026":F?"Check the layout before printing":H?"Review the light fit":v.fan?"Fan parts ready \xB7 print the fit test first":C.checks+" fit checks \xB7 No overlaps found";for(let G of n.querySelectorAll("[data-dl]"))G.disabled=!!bt||D&&["stl","3mf","picture","photo3mf","proof"].includes(G.dataset.dl)||!!H&&["3mf","frame","stl"].includes(G.dataset.dl)||(tt||!!F)&&!["test","picture"].includes(G.dataset.dl);d("checks")&&(d("checks").textContent=tt?"Rebuilding geometry\u2026":F||H||(v.fan?v.fan.n+" blades, one pin, one cap and one clip"+(v.fan.stand?", plus the stand. ":". ")+"Print the fit test first: the blades must turn freely and the cap must snap on.":"")||C.parts.length+1+" printable parts. "+C.checks+" pair checks passed. "+(v.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function rt(){if(clearTimeout(zt),ht?.terminate(),v.fan){ht=null,tt=!1,$=dh(f).join(" "),C={fan:!0,parts:[],refs:[],ribs:[],issues:[],checks:0},$?vt($):mt(!0),Jt(),z();return}tt=!0,$="",Jt(),zt=setTimeout(()=>{let F=ht=new Worker(_t);function H(G){ht===F&&(F.terminate(),ht=null,tt=!1,$=G.error||"",C=G.data||null,$?vt($):mt(!0),Jt(),z())}F.onmessage=G=>H(G.data),F.onerror=G=>H({error:G.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),F.postMessage({kind:"show",p:f})},95)}function ut(){bt?.terminate(),bt=null,d("task").hidden=!0,Jt()}function yt(F,H){return new Promise(async(G,st)=>{let ft=bt=new Worker(_t);Jt(),ft.onmessage=({data:lt})=>{if(bt===ft){if(lt.status){h(lt.status,lt.progress);return}ft.terminate(),lt.error?st(Error(lt.error)):G(lt)}},ft.onerror=lt=>{bt===ft&&(ft.terminate(),st(Error(lt.message||"Export failed. Try a coarser image spacing.")))};try{if(await u(),bt!==ft)return;if(F==="save"){O(),ft.postMessage({kind:F,p:f,photo:Z,photos:w.map(Rt=>Rt.src),checks:e,waitingForPhoto:D});return}if(F==="bundle"){ft.postMessage({kind:F,p:H,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},H.files.map(Rt=>Rt.data));return}let lt=null;if(!["test","frame","standmf","stand","fantest"].includes(F)&&!(F==="3mf"&&f.colour)){let Rt=St(!1);for(;;){let Gt=Rt.next();if(Gt.done){lt=Gt.value;break}if(h("Sampling image",Math.round(3+9*Gt.value)),await u(),bt!==ft)return}}!lt&&ct()&&["frame","3mf"].includes(F)&&(lt={top:at(!1),p:new Uint8Array}),ft.postMessage({p:f,img:lt,kind:F,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},lt?[lt.p.buffer,...lt.rgb?[lt.rgb.buffer]:[]]:[])}catch(lt){bt===ft&&st(lt)}})}async function Et(F){if(!bt){h(F==="save"?"Collecting settings":"Preparing export",2);try{let H=await yt(F);ut(),p(H.name,H.file)}catch(H){ut(),vt(H.message)}}}async function xt(){if(!bt){if(D){vt("Choose the original photo first.");return}if(tt||$||C?.issues?.length||v.cutError){vt("Check the layout before downloading everything.");return}h("Preparing export",2);try{let F=globalThis.LumaSettings.slicer==="stl",H=v.fan?["fan"]:[F?"stl":"3mf",...f.colour?["photo3mf"]:[]],G=[];for(let Rt of H){let Gt=await yt(Rt);G.push({name:"Print files/"+Gt.name,data:await Gt.file.arrayBuffer()})}let st=await yt("save");G.push({name:"Design/Luma_"+st.name,data:await st.file.arrayBuffer()});let ft=cn[f.shape],lt=await yt("bundle",{files:G,photos:w.map(Rt=>Rt.src),title:ft,readme:globalThis.LumaSettings.everythingNotes(ft+" \xB7 Simple DIY",!0,w.length)});ut(),p(lt.name,lt.file)}catch(F){ut(),vt(F.message)}}}function Nt(){if(!w.length)return"";let F=(f.photoEdits||[]).map((H,G)=>G===P?{zoom:f.zoom,rotation:f.rotation}:H);return LumaPhoto.softNote(w.map(H=>H.img),F,v.lightWidth,v.lightHeight,f.photoLayout,"box warn")}let Ut=()=>'<div id="lowRes">'+Nt()+"</div>",$t=()=>globalThis.LumaSettings.everything();function j(){let F=globalThis.LumaSettings.slicer==="stl",H=[["Picture",f.colour?"Separate colour file":"Included"],[v.tea?f.frame?"Frame":"No frame":v.globe?"Base and diffuser":"Housing, diffuser and rim",v.tea?"":(C?.parts?.length||"")+" parts"],["Stand",v.tea?"LED tea-light":(v.tube?Pn:Cn)[f.stand]]];return ct()&&H.push(["Top photo","White disc \xB7 included"]),globalThis.LumaSettings.fileList(H,F?"ZIP with one STL per part and the build guide":Ai(f).large?"ZIP with one 3MF per part":"One ready 3MF project, one plate per part")}function Tt(){d("return").hidden=N===0,d("light").hidden=![0,1,4,6,7].includes(N),d("views").innerHTML=Fa(!!v.tea,v.tube,!!v.fan).map(([G,st])=>'<button data-mode="'+G+'"'+R(N===G)+">"+st+"</button>").join(""),d("tabs").innerHTML=ro.map(([G,st])=>'<button data-tab="'+G+'" aria-pressed="'+(I===G)+'"'+R(I===G)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[ro.findIndex(([ft])=>ft===G)][0])+"<span>"+st+"</span></button>").join(""),d("eyebrow").textContent="0"+(f.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE","FOLDING FAN"][f.shape],d("family").textContent=cn[f.shape]+"  \xB7  "+(v.fan?$s[v.fan.tip]:bn[f.style]),d("light").setAttribute("aria-pressed",String(M)),d("light").lastElementChild.textContent=M?"Lamp on":"Lamp off";let F=et(),H=[["Assembled lamp",v.globe?"One continuous shell rests in the bottom seat. Lift the globe straight up to access the light.":ct()?"The photo disc rests in the top ring. Lift it out before moving the lamp.":v.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",v.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],f.fastener?["Five recessed M3 screws",v.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",v.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(v.route)+" \xB7 "+globalThis.Wind.details(v.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(v.route)+(f.kit?" \xB7 Check the plug and cable bend before fixing the disc.":v.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(v.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",v.globe?"Seat the diffuser over the light, then lower the globe onto its base.":ct()?"Seat the diffuser and cylinder. Fit the top ring and place the disc relief up.":v.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",M?"Simulated backlight through the relief and "+(f.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",v.globe?"Print opening down. Check supports inside the crown and under the lower curve before slicing.":v.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":f.colour&&!f.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":f.vertical?f.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(v.tube?Pn:Cn)[f.stand]+(v.tube?" base":" stand"),pn()+" Drag to rotate. Select Lamp to return."]][N];v.tea&&N!==7&&N!==8&&(H=[N===9?"LED tea-light "+(v.tube?"base":"stand"):f.frame?"Open-frame picture":"Frameless picture",(f.frame?"The open frame sits in its matching tea-light stand.":v.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+v.route.name+". "+Kn]),v.fan&&(H={0:["Folding fan",v.fan.n+" separate blades turn on one pin. No frame. Drag to rotate."],1:["The picture side","Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line."],6:["Fan parts","Blades, pin, snap-on cap, open-angle clip"+(v.fan.stand?" and stand":"")+", laid out beside each other."],7:["Picture relief",M?"Simulated light from behind the blades. Switch off to inspect the surface.":"Dark areas print thicker. Switch on the light to see the picture."]}[N]||["Folding fan",""]),d("viewTitle").textContent=H[0],d("caption").textContent=H[1],d("metric").textContent=v.fan?"R "+v.fan.R+" mm \xB7 "+v.fan.n+" blades":v.tea?dt()+" mm":N===9?"Fits "+F+" mm":(N>=7?dt():F)+" mm"}function et(){return v.globe?"\xD8 "+ve(Math.max(v.w,2*v.A))+" \xD7 "+ve(v.zt):v.fan?[v.fan.width,v.fan.height,v.fan.thick].map(ve).join(" \xD7 "):(v.round?"\xD8 ":"")+[2*v.A,...v.round?[]:[2*v.B],v.tube?v.zt+3.75:v.F].map(ve).join(" \xD7 ")}function dt(){return(v.round?"\xD8 ":"")+v.w+(v.circle?"":" \xD7 "+v.h)}let Dt=(F,H,G)=>'<button data-key="'+F+'" data-val="'+H+'"'+R(f[F]===H)+">"+G+"</button>",gt=(F,H,G=st=>st)=>'<div class="segment">'+H.map(st=>Dt(F,st,G(st))).join("")+"</div>";function At(F,H,G="mm"){let[st,ft,lt]=wt[F];return F==="band"&&v.tube&&(st=5),"<label>"+H+'<div class="num"><input type="number" id="'+F+'" min="'+st+'" max="'+ft+'" step="'+lt+'" value="'+f[F]+'"><span>'+G+"</span></div></label>"}let ne=(...F)=>'<div class="two">'+F.join("")+"</div>",Lt=(F,H)=>'<label class="field"><span>'+H+'</span><input type="range" id="'+F+'" min="'+wt[F][0]+'" max="'+wt[F][1]+'" step="'+wt[F][2]+'" value="'+f[F]+'"><output id="o'+F+'">'+f[F]+"</output></label>",Ot=(F,H,G,st=ft=>ft)=>'<label class="field">'+G+'<select id="'+F+'">'+H.map(ft=>'<option value="'+ft+'"'+g(f[F]===ft)+">"+st(ft)+"</option>").join("")+"</select></label>",Yt=(F,H)=>'<div class="result"><span>'+F+"</span><b>"+H+"</b></div>",Pt=(F,H,G)=>'<div class="between"><h3>'+F+"</h3>"+(H?'<button class="link" id="'+G+'">'+H+"</button>":"")+"</div>",It=F=>'<p class="note">'+F+"</p>",Ne=(F,H,G=!1)=>'<button class="full '+(G?"primary":"secondary")+'" data-dl="'+F+'">'+H+" \u2193</button>",Ae=(F,H)=>'<label class="checkline"><input type="checkbox" id="'+F+'" '+(f[F]?"checked":"")+">"+H+"</label>";function Ze(){let F=Ai(f);return F.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':F.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function pn(){return f.stand===11?v.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+ve(v.circle?1.3*v.A:1.97*v.A)+" mm wide \xD7 "+ve(Math.max(v.F+10,(v.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":f.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][f.stand-8]+" Check balance at the chosen dimensions.":(v.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[f.stand]}function Xi(){let F=v.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return F.push(...v.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(H,G)=>"M"+(7+G*6)+" 9q"+(G<4?5:-5)+" 9 0 17h3q"+(G<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((H,G)=>"M"+(5+5*G)+" 27v-"+H+"h3v"+H+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),F.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),F.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+F.map((H,G)=>Dt("stand",G,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+H+'"/></svg>'+(v.tube?Pn:Cn)[G])).join("")+"</div>"}function qn(){return globalThis.LumaSettings.colourControls(f,{heading:F=>Pt(F,"Reset","resetColour"),segments:(F,H)=>gt(F,H.map(([,G])=>G),G=>H.find(([,st])=>st===G)[0]),range:(F,H)=>F==="pitch"?Ot(F,W.pitch,H,G=>G.toFixed(2)+" mm"):Lt(F,H),checkbox:Ae,note:It,proof:'<div class="box"><b>Try all three on one strip</b>'+Ne("proof","Colour test strip \xB7 3MF")+"</div>"})}function Zn(){return Pt("Choose picture type","Reference settings","preset")+'<div class="segment">'+Dt("colour",0,"Monochrome")+Dt("colour",1,"Full colour")+"</div>"+(f.colour&&(v.tube||f.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(f.colour?qn():It(v.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function En(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+Lt("exposure","Intensity")+Lt("scatter","Scattering")+It("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function Yi(){return Pt("Picture setup","Print view \u2197","bed")+(v.tube?It("Upright on the bottom ring. Check brim and seam placement.")+(f.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):f.colour&&!f.vertical?It("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):gt("vertical",[!0,!1],F=>F?"Vertical":"Flat")+(f.vertical?Ae("brace","Include four removable braces")+It("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Un(){return Pt("File size")+gt("compact",[!0,!1],F=>F?"Compact":"Original")+It(f.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(f.colour&&f.compact?Ae("cluster","Group colour dots for smaller files")+It(f.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function _r(){return globalThis.LumaSettings.slicer==="stl"&&!f.colour?"":Ne("photo3mf",f.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function br(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!r+'">Print files</button><button id="printAssembly" aria-pressed="'+r+'">Assembly</button></div>'}function va(F){let H=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',F];return Pt("Lamp shape")+'<div class="cards">'+cn.map((G,st)=>Dt("shape",st,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+H[st]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+G+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][st]+"</small>")).join("")+"</div><hr>"}function k(){let F=v.fan,H=globalThis.LumaSettings.slicer==="stl";return globalThis.LumaSettings.fileList([["Blades",F.n+" \xB7 numbered"],["Pin, cap and clip","One plate"],["Stand",F.stand?"Fan stand":"No stand"]],H?"ZIP with one STL per plate and the build notes":"One ready 3MF project, one plate per group")}function K(){return Pt("Light preview")+'<div class="segment" role="group" aria-label="Light preview">'+[["Daylight",0],["Warm white",1],["Off",2]].map(([F,H])=>'<button data-glow="'+H+'"'+R(H===2?!M:M&&f.glow===H)+">"+F+"</button>").join("")+"</div>"+It("The preview colour is an estimate. Your lamp or bulb decides the real colour.")}function nt(){let F=v.fan,H=globalThis.LumaSettings.slicer;return I===0?Pt("Fan size")+ne(At("fanR","Fan radius"),At("fanBlades","Blades",""))+ne(At("fanAngle","Opening","\xB0"),"<div>"+It("10\u201315 blades \xB7 120\u2013160\xB0.")+"</div>")+Pt("Blade tip")+gt("fanTip",[0,1,2,3],G=>$s[G])+'<div class="box">'+Yt("Open fan",ve(F.W)+" \xD7 "+ve(F.H)+" mm")+Yt("One blade",ve(F.bladeW)+" \xD7 "+ve(F.bladeL)+" mm")+Yt("Stack on the pin",ve(F.S)+" mm")+Yt("Frame","None \xB7 frameless")+"</div>"+It("The blades are the picture. They fold together on one pin and open again in the same order.")+Ze()+Pt("Stand","Edit stand \u2197","standSettings")+It(F.stand?"Two-arm fan stand":"No stand")+"<hr>"+Pt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(Z?"Add photos":"Add your own photo")+"</button>":I===2?Pt("Frame")+It("The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.")+"<hr>"+Pt("Colours")+'<div class="colors"><label><input id="col3" type="color" value="'+f.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+f.cols[0]+'">Pin, clip and stand</label></div>'+It("Use translucent white for the blades."):I===6?Pt("Stand")+gt("fanStand",[!0,!1],G=>G?"Fan stand":"No stand")+It(F.stand?"A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base "+ve(2*(F.ra+30))+" \xD7 "+ve(F.depth)+" mm. Check that it stands firmly.":"No stand: lean the open fan safely or hold it against the light."):I===4?K()+Pt("Lighting")+It("The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+Lt("dimmer","Preview brightness"):r?br()+Pt("Fan assembly")+["Print the fit test first: two plain blades, the pin and the cap.","Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.","Press the cap onto the split end of the pin until it snaps.","Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.",...F.stand?["Lower the open fan into the stand: the two outer blades sit in the two arms."]:[]].map((G,st)=>"<p><b>"+(st+1)+".</b> "+G+"</p>").join("")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes \u2193</button>':br()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Pt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+k()+Ze()+Ne("fan",H==="stl"?"Fan STL kit + notes (ZIP)":"Fan kit 3MF",!0)+Ne("fantest",H==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF")+$t()+It("Monochrome \xB7 blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.")+It("These parts have not been test printed for your printer. Print the fit test first.")+'<button id="fanNotes" class="link">Save the build notes \u2193</button>'}function it(F){return Pt("Picture",Z||D?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(D?"Choose original photo":Z?"Add photos":"Upload a photo")+"</button>"+V()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+It("The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.")+Ut()+"<hr>"+Pt("Crop","Reset crop","resetCrop")+Lt("zoom","Zoom")+Lt("dx","Horizontal")+Lt("dy","Vertical")+gt("rotation",W.rotation,H=>H+"\xB0")+'<div class="two">'+["mirror","invert"].map((H,G)=>'<button data-key="'+H+'" data-val="'+!f[H]+'"'+R(f[H])+">"+["Mirror","Invert tones"][G]+"</button>").join("")+"</div>"+Pt("Image tones","Reset this photo","resetPhoto")+Lt("brightness","Brightness")+Lt("contrast","Contrast")+Lt("gamma","Gamma")+"<hr>"+Pt("Thickness")+ne(At("lo","Lightest"),At("hi","Darkest"))+It("Thinner blades keep the stack on the pin short. Dark pixels print thicker.")+'<button id="review" class="primary full">Review print files \u2192</button>'}function q(F=!1){U();let H=F?0:_.scrollTop,G=F?[]:[..._.querySelectorAll("details[open] summary")].map(Gt=>Gt.textContent);Tt();let st=On(f,!1),ft=hn(f),lt="",Rt='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';if(v.fan&&I!==1)lt=(I===0&&!t?va(Rt):"")+nt();else if(v.fan)lt=it(st);else if(I===0){let Gt=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',Rt];lt=(t?"":Pt("Lamp shape")+'<div class="cards">'+cn.map((se,ie)=>Dt("shape",ie,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Gt[ie]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+se+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][ie]+"</small>")).join("")+"</div><hr>")+Pt("Lithophane size",v.round?"":f.lock?"Unlock ratio":"Lock ratio","lock")+(v.globe?At("diam","Globe diameter")+Xt():v.tube?ne(At("diam","Edge diameter"),At("tall","Height")):v.circle?'<div class="two">'+At("d","Diameter")+"<div>"+It("The image crops to a circle.")+"</div></div>":ne(At("w","Width"),At("h","Height")))+(f.shape===2&&!v.tea?Qt():"")+(v.cutError?'<div class="box warn">'+v.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+It("80\u2013350 mm per picture dimension."+(v.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(v.tea?Yt("Frame",f.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):Yt("Housing, no stand",et()+" mm"))+Yt("Picture edge",f.edge+" mm")+(v.tube?Yt("Wrap length",ve(v.lightWidth)+" mm"):"")+"</div>"+Ze()+(v.tea?"":ln())+Pt("Lighting","Change lighting \u2197","cutEdit")+It(globalThis.Wind.label(v.route))+Pt("Stand","Edit stand \u2197","standSettings")+It(v.tea?v.tube?"LED tea-light ring base":"LED tea-light stand":(v.tube?Pn:Cn)[f.stand])+"<hr>"+Pt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(Z?"Add photos":"Add your own photo")+"</button>"+(v.tea?"":"<details><summary>Light and cable fit</summary>"+de()+"</details>")}else if(I===1)lt=Pt("Picture",Z||D?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(D?"Choose original photo":Z?"Add photos":"Upload a photo")+"</button>"+V()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Ut()+Zn()+En()+It((v.globe?"Keep faces near the equator. The photo narrows towards the crown. ":v.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(f.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+Vt(st)+"<hr>"+Pt("Crop","Reset crop","resetCrop")+Lt("zoom","Zoom")+Lt("dx","Horizontal")+Lt("dy","Vertical")+gt("rotation",W.rotation,Gt=>Gt+"\xB0")+'<div class="two">'+["mirror","invert"].map((Gt,se)=>'<button data-key="'+Gt+'" data-val="'+!f[Gt]+'"'+R(f[Gt])+">"+["Mirror","Invert tones"][se]+"</button>").join("")+"</div>"+Pt("Image tones","Reset this photo","resetPhoto")+(f.colour?Lt("blend","Colour dither")+It("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+Lt("brightness","Brightness")+Lt("contrast","Contrast")+Lt("gamma","Gamma")+"<hr>"+Pt("Thickness and border")+ne(At("lo","Lightest"),At("hi","Darkest"))+ne(At("edge","Edge thickness"),At("band","Flat border"))+It(v.tea&&f.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":v.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+Yi(),lt+='<button id="review" class="primary full">Review print files \u2192</button>';else if(I===6)lt=Pt("Stand",N===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(v.tea?'<div class="box"><b>'+(v.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(f.frame?"The stand seat follows the selected open frame.":v.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+It("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Xi()+Ie()+It(pn()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(I===2&&v.tea){let Gt=f.matchBase?0:f.standInk;lt=Pt(f.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...f.frame?[0]:[],Gt,3])].map(se=>'<label><input id="col'+se+'" type="color" value="'+f.cols[se]+'">'+(se===3?"Picture":se===0&&f.frame?Gt===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+It("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+It("Use translucent white for the picture.")}else if(I===2){let Gt=f.style===1?f.pin:f.style===2?f.tide:1,se=["","","","wood","metal","marble"][f.style],ie=[f.cols[0],"linear-gradient(0deg,"+f.cols[0]+" 40%,"+f.cols[1]+" 40% 53%,"+f.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+f.cols[0]+" 42%,"+f.cols[1]+" 44% 64%,"+(f.tide>2?f.cols[2]:f.cols[0])+" 66% 80%,"+f.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],ae=fe=>'<div class="grid">'+fe.map(Ce=>Dt("style",Ce,'<i style="background:'+ie[Ce]+'"></i>'+bn[Ce])).join("")+"</div>";lt=Pt("Colour patterns")+ae([0,1,2])+Pt("Material finishes")+ae([3,4,5])+"<hr>",Gt>1&&(lt+=Pt("Frame colours")+gt(f.style===1?"pin":"tide",[2,3,4],fe=>fe+" colours")+It(Gt===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),se&&(lt+=Pt(bn[f.style]+" texture")+gt("grain",[0,1,2],fe=>Js[f.style-3][fe])+Ot("texture",[.65,1,1.35],"Cut depth",fe=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(fe)])+Ae("smoothBack","Smooth rear face \xB7 faster slicing")+(f.shape===2?Ae("smoothCap","Smooth cap face \xB7 faster slicing"):"")+It(f.shape===2?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":f.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+Pt(bn[f.style]+" finish")+gt(se,[0,1,2],fe=>ds[f.style-3][fe][0])+Ae("monoView","Use a single custom filament colour")+It("Custom colour turns off the simulated material and keeps the printed relief.")),se||(lt+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+Wt.map(([fe],Ce)=>'<option value="'+Ce+'">'+fe+"</option>").join("")+"</select></label>"),lt+='<div class="colors">'+[0,1,2,3].filter(fe=>fe===3||(!se||f.monoView)&&fe<Gt).map(fe=>'<label><input id="col'+fe+'" type="color" value="'+f.cols[fe]+'">'+["Body","Accent","Outer band",Gt===4?"Light + stripe":"Light parts"][fe]+"</label>").join("")+"</div>"+It("Use translucent white for the picture and diffuser.")+Ae("matchBase","Match stand to frame")+(f.matchBase?"":Ot("standInk",[1,2,3],"Stand filament",fe=>"Slot "+(fe+1)+" \xB7 "+f.cols[fe])+(f.standInk>=Gt&&f.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+f.standInk+'" value="'+f.cols[f.standInk]+'"></label>':"")+It("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+Yt("Distinct filaments",new Set(ft).size+" of 4")+Yt("Frame finish",bn[f.style])+"</div>"}else I===4?lt=K()+de():I===3&&r?lt=br()+c():lt=br()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Pt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+Nt()+a()+((v.tube||f.vertical)&&f.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+Pt(f.colour?v.tube||f.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+Yi()+Un()+Ze()+j()+(globalThis.LumaSettings.slicer==="stl"?Ne("stl","Complete STL kit + guide",!0):Ne("3mf",Ai(f).large?"Individual 3MFs \xB7 ZIP":v.tea?f.frame?"Frame + stand"+(f.colour?"":" + picture")+" 3MF":f.colour?"Stand 3MF":"Stand + picture 3MF":f.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0))+$t()+Pt("Single parts and tests")+_r()+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':f.colour||v.tea?"":Ne("frame",Ai(f).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+(v.tea?"":Ne("test",globalThis.LumaSettings.slicer==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF"))+(!v.tea&&f.style>=3?It(f.shape===2?"If slicing is slow, use Finish to smooth the cap or rear face.":f.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(qa(f)?It("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Ya(f)?It("The Simple stand uses automatic "+(v.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+Pt("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF \u2193</button>')+It("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(Ai(f).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(f.colour?It("Selected colour profile \xB7 "+fs[f.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(v.tube||f.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+It(v.tea&&f.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":v.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+Vt(st)+"<hr>"+de()+"<hr>"+Pt("Assembly notes")+(v.tea?"":It("Print the 3.6 mm back in opaque filament with solid infill. Align the overlapping edge and keep the cable in the exit."))+It(v.tea?(f.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Kn:f.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';D&&[0,1,3].includes(I)&&(lt='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(I===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+lt),I===6&&v.globe&&(lt=Pt("Globe seat")+Xt()+lt),I===2&&v.globe&&(lt=Pt("Frameless globe")+It("The shell closes at the crown and lifts out of its base.")+lt),I===2&&!v.fan&&!v.globe&&(lt=Pt("Frame")+gt("frame",[!0,!1],Gt=>Gt?"Frame":"Frameless")+It(f.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+lt),_.innerHTML=lt+globalThis.LumaSettings.stepNav(ro,I);for(let Gt of _.querySelectorAll("details"))G.includes(Gt.querySelector("summary")?.textContent)&&(Gt.open=!0);_.scrollTop=H,Bt(),I===1&&(J(!0),Ct()),(C||tt||$)&&Jt()}function Ct(){let F=d("thumb");F&&LumaPhoto.bind(F,()=>({zoom:f.zoom,xOffset:f.dx,yOffset:f.dy}),H=>{f.photoEdits?.[P]&&(f.photoEdits[P].auto=!1),H.x!==void 0&&(f.dx=y(H.x,-1,1)),H.y!==void 0&&(f.dy=y(H.y,-1,1)),H.zoom!==void 0&&(f.zoom=y(H.zoom,.05,5)),O();for(let G of["zoom","dx","dy"])d(G)&&(d(G).value=f[G]),d("o"+G)&&(d("o"+G).textContent=f[G].toFixed(2));mt()})}function Bt(){let F=d("sourceNote");if(!F)return;let H=On(f);if(!Z){F.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let G=f.rotation%180!==0?X.height:X.width,st=f.rotation%180!==0?X.width:X.height,ft=Math.max(H.m/G,H.n/st)*f.zoom;F.classList.toggle("short",ft>1.003),F.textContent="Photo after crop \xB7 "+Math.round(H.m/ft)+" \xD7 "+Math.round(H.n/ft)+" px. "+(ft>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function Vt(F){let H=W.pitch,G=Rt=>Rt.toFixed(2)+" mm"+(Rt===.06?" \xB7 Finest":Rt===.08?" \xB7 Very fine":Rt===.1?" \xB7 Fine":f.colour&&Rt===.22?" \xB7 Reference":""),st=F.m*F.n,ft=f.colour?ci(f):null,lt=ft?uo(f,ft)[0]*ft.u/ft.m:0;return Pt("Image resolution")+gt("nozzle",[.4,.2],Rt=>Rt.toFixed(1)+" mm nozzle")+Ot("pitch",H,"Sample spacing",G)+'<div class="box hdBox"><div class="result"><span>'+(f.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+F.m+" \xD7 "+F.n+"</span></div>"+Yt("Image samples",(st/1e6).toFixed(2)+" million")+(ft?Yt("Colour patch","\u2248 "+lt.toFixed(2)+" mm"):"")+Yt("Effective spacing","\u2248 "+F.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(f.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(I===1?a():"")+It("0.06 mm is the finest image spacing. Layer height is separate."+(f.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(st>35e5?" Large files can take several minutes to build and slice.":""))+(f.nozzle===.2?Ae("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(f.nozzle!==.2||!f.x1?It("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Xt(){return Lt("globeBase","Base opening \xB7 % of globe")+It("Seat \xD8 "+ve(2*v.R)+" mm \xB7 base \xD8 "+ve(2*(v.tea?v.R+5:v.A))+" mm. The light sets the minimum opening. A wider base improves stability. Use removable supports under the sphere and inside the crown. Check access through the opening.")}function Qt(){return Pt("Cylinder top")+gt("lunaTop",[0,1],F=>F?"Photo disc":"Solid cap")+(f.lunaTop?(w.length>1?gt("lunaPhoto",w.map((F,H)=>H),F=>"Photo "+(F+1)):"")+It("The round top prints separately in white. "+(w.length>1?"The selected photo goes on top. The others wrap the side.":"Add a second photo for a different top.")):"")}function te(){return'<div class="segment">'+[0,1,2].map(F=>!v.globe&&f.frame===!1&&F<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][F]+"</button>":Dt("kit",F,["USB strip","USB puck","LED tea light"][F])).join("")+"</div>"}function qt(){return Pt("Lighting")+te()+'<div class="box warn"><b>'+(f.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Kn+"</p></div>"+It(f.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(v.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+Pt("LED tea lights")+gt("teaCount",[0,1,2,3,4],F=>F||"Auto")+It(v.cutError||v.tea.count+" LED tea light"+(v.tea.count===1?"":"s")+" \xB7 "+v.tea.max+(v.tea.max===1?" fits":" fit")+" by width."+(v.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(v.tube?At("teaD","LED diameter"):ne(At("teaD","LED diameter"),At("teaGap","Rear spacing")))+It("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(v.w,v.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+Lt("dimmer","Preview brightness")}function me(){let F=new Map;return'<label class="field">Cut interval<select id="cut">'+W.cut.map(H=>'<option value="'+H+'"'+g(!f.manualCut&&f.cut===H)+">"+H+" mm</option>").join("")+'<option value="custom"'+g(f.manualCut)+">Custom</option></select></label>"+(f.manualCut?At("customCut","Distance between cut marks")+It("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+v.route.capacity+" mm."):"")+(v.cutError?'<div class="box warn">'+v.cutError+"</div>":"")}function we(){return v.route.sparse||!f.kit&&!v.tube&&Math.max(v.w,v.h)>2.8*v.route.outer?It("The edges may look dim. Check illumination before printing the final picture."):""}function Ie(){return f.stand<8||f.stand===11?"":'<div class="box">'+(v.tube?Lt("baseWidth","Foot spread \xB7 %"):Lt("baseWidth","Width \xB7 %")+Lt("baseDepth","Foot depth \xB7 mm"))+(f.stand===8?"":Lt("baseRise","Stand height \xB7 mm")+Lt("stem","Stem thickness \xB7 mm")+Lt("lean","Lean \xB7 %")+(f.stand===9?Lt("branch","Branch spread \xB7 %"):""))+"</div>"}function ln(){return Pt("Back attachment")+It("M3 screws \xB7 required for LED-lit frames")+It("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function pe(){if(v.tube)return"";let F=globalThis.Wind,H=v.route;return Pt("LED layout")+Ot("routing",W.routing,"Route",G=>F.layouts[G])+It("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(f.routing===0||f.routing>=3?Ot("axis",W.axis,"Direction",G=>["Auto","Vertical","Horizontal"][G])+At("spacing","Target row spacing")+(f.routing===3?F.stripButtons(!0,!0):""):"")+At("margin","Top / bottom clearance")+At("sideMargin","Left / right clearance")+(f.routing===4?Pt("Electrical connection")+gt("join",[0,1],G=>G?"Solderless":"Solder wires")+It("Unplug and check polarity. "+F.alt)+(f.join?ne(At("plugW","Connector width"),At("plugL","Connector length"))+At("plugH","Connector height"):"")+Ot("wireHold",W.wireHold,"Wire retention",G=>F.wireNames[G])+At("wireD","One insulated wire \xD8"):"")+(f.routing===4||f.mounts?At("slack","Print clearance"):"")+(H.error?It(H.error):'<div class="box"><b>'+F.label(H)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-v.A,-v.B,2*v.A,2*v.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+F.diagram(H,v.tape)+'<path d="M0 '+-H.lead.at(-1)[1]+"V"+v.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+F.details(H)+"</div>")}function Zt(){return Pt("Strip mounting")+Ot("mounts",v.tube?[1,0]:[1,2,3,0],"Retention",F=>globalThis.Wind.mountNames[F])+(f.mounts?Lt("clipStep","Clip spacing \xB7 mm")+Lt("clipLift","Height above strip \xB7 mm")+Lt("grip","Edge grip \xB7 mm")+It("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):It("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function Ge(){return!v.tube&&f.routing===4?"":Pt("Turn count")+gt("turnCount",[0,f.turnCount||(!v.tube&&f.routing===3?Math.max(1,v.route.turns||1):3)],F=>F?"Choose count":"Auto count")+(f.turnCount?At("turnCount","Selected turns",""):"")+It(!v.tube&&f.routing===3?"Choose a bend count or leave it on Auto for the most turns. The strip radius and clip clearance set the minimum spacing.":"Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function de(){return v.tea?qt():Pt("USB lighting","See inside \u2197","inside")+te()+It("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(f.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+Lt("dimmer","Preview brightness")+At("fit","Fit per side")+Ot("gap",W.gap,"Light gap",F=>F+" mm"):'<div class="box"><b>'+Ji(v.tube)+"</b>"+globalThis.Wind.supplies(v.tube).map(([F,H,G])=>'<p><a class="link" href="'+F+'" target="_blank" rel="noopener noreferrer">'+H+" \u2197</a><br>"+G+"</p>").join("")+"</div>"+Lt("dimmer","Preview level \xB7 1\u201310")+It("The slider simulates the light. Use the inline dimmer on the actual strip.")+we()+(v.tube?"":globalThis.Wind.stripButtons(!0))+ne(At(v.tube?"tape":"flatW","Strip width"),At(v.tube?"ledH":"flatH","Mounted height"))+At("fit","Fit per side")+me()+Ot("gap",W.gap,"Minimum light gap",F=>F+" mm")+ne(At("length","Available strip"),At("bend","Min. bend radius"))+pe()+Ge()+Zt()+Ne("test","Print a small fit test")+'<div class="box">'+Yt(v.route.joins?.length?"Total cut length":"One continuous piece",v.cutError?"Check fit":v.total+" mm")+Yt("Full intervals",Math.round(v.total/f.cut))+Yt("Mounts",v.route.clips.length)+Yt("Turns",v.route.turns)+Yt("Pitch",v.route.pitch+" mm")+Yt("Unused",ve(f.length-v.total)+" mm")+(v.tube?"":Yt("Actual clearance to diffuser",ve(v.dz-2.1-v.thick)+" mm"))+"</div>"+It(globalThis.Wind.caution+" "+globalThis.Wind.note)+It(v.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(f,v.route)))}function De(F,H){if(F==="turnCount"&&(H=Math.round(H)),(F==="w"||F==="h")&&f.lock){let st=F==="w"?"h":"w",ft=f[st]/f[F],lt=y(H*ft,wt[st][0],wt[st][1]);f[st]=Math.round(10*lt)/10,H=Math.round(lt/ft*10)/10}if(F==="kit"&&H<2&&!v.globe&&f.frame===!1)return;let G=f[F];if(f[F]=H,re.includes(F)&&(f.photoEdits?.[P]&&(f.photoEdits[P].auto=!1),O()),F==="frame"&&H===!1&&(f.kit=2),F==="nozzle"&&f.pitch!==.06&&(f.pitch=f.colour?H===.2?.1:.2:H===.2?.12:.2),F==="colour"&&(f.nozzle=.2,f.x1=!0,f.hi=H?2.5:3.2,f.lo=1,f.edge=f.hi,f.pitch=Math.min(f.pitch,H?.1:.12),f.vertical=Zi(f)||!H,f.brace=!H,N!==7&&(N=0),M=!0),F==="style"&&(f.grain=0),F==="shape"&&(G===3&&(f.frame=!0),O(),S.active=P,H===4?Object.assign(f,{colour:0,lo:.6,hi:2.2}):G===4&&Object.assign(f,{lo:1,hi:3.2,edge:3.2,vertical:!0,brace:!0})),F==="shape"&&(H===2||H===3)&&f.mounts>1&&(f.mounts=1),F==="routing"&&(N=3),F==="shape"&&H<2&&f.band===5&&(f.band=2),F==="shape"&&f.colour&&(f.lo=1),(F==="wood"||F==="metal"||F==="marble")&&(f.monoView=!1),(F==="shape"||F==="stand"||F==="style")&&(N=N===9?9:0),(F==="shape"||F==="style")&&(M=!0),F==="dimmer"){f.dimmer=Math.round(H),M=!0,Tt(),mt();return}[...re,"pitch","nozzle","lock","x1","glow"].includes(F)||(e.fill(!1),i=-1),L(),q(),[...re,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock","glow"].includes(F)?mt():rt()}let mn=null,Ke=1,Si=null,Se=null,jn=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function Ti(F){if(!Si)return;let{m:H,n:G,rgba:st,doses:ft,round:lt}=Si,Rt=+d("layer").value,Gt=Rt-3;for(let Ce of["layer","layerNumber","layerLegend"])d(Ce).hidden=!F;for(let[Ce,Fn]of[["whole",!F],["layerMode",F]])d(Ce).setAttribute("aria-pressed",String(Fn)),d(Ce).classList.toggle("active",Fn);d("inspectTitle").textContent=(F?"Material map":"Backlit detail")+" \xB7 "+H+" \xD7 "+G,d("layerNumber").textContent="Layer "+Rt+" \xB7 top Z "+(Rt*.1).toFixed(2)+" mm",d("inspectNote").textContent=F?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let se=tn.getContext("2d");if(!F){se.putImageData(new ImageData(st,H,G),0,0);return}Se||(Se=se.createImageData(H,G));let ie=Se.data,ae=[0,0,0,0];for(let Ce=0;Ce<G;Ce++){let Fn=lt?((Math.abs(Ce+.5-G/2)+.5)*2/G)**2:0;for(let xe=0;xe<H;xe++){let Be=3*(Ce*H+xe),gn=4*((G-Ce-1)*H+xe);if(!st[gn+3])continue;let ue=0;if(Gt>=0&&Gt<7&&(!lt||((Math.abs(xe+.5-H/2)+.5)*2/H)**2+Fn<=1)){let Nn=ft[Be],ee=Nn+ft[Be+1];ue=Gt<Nn?1:Gt<ee?2:Gt<ee+ft[Be+2]?3:0}ae[ue]++;let He=jn[ue];ie[gn]=He[0],ie[gn+1]=He[1],ie[gn+2]=He[2],ie[gn+3]=255}}let fe=ae.reduce((Ce,Fn)=>Ce+Fn,0);d("inspectNote").textContent="Before slicing \xB7 "+ae.map((Ce,Fn)=>["White","Cyan","Magenta","Yellow"][Fn]+" "+(100*Ce/fe).toFixed(1)+"%").join(" \xB7 ")+". "+(Rt<=2?"White foundation.":Rt<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),se.putImageData(Se,0,0)}d("layer").oninput=()=>Ti(!0),d("whole").onclick=()=>Ti(!1),d("layerMode").onclick=()=>Ti(!0);let ze=d("detailArea"),tn=d("detailCanvas"),ls=d("inspect");function qi(F,H=!1){let G=ze,st=tn,ft=H?.5:(G.scrollLeft+G.clientWidth/2)/Math.max(G.clientWidth,st.offsetWidth),lt=H?.5:(G.scrollTop+G.clientHeight/2)/Math.max(G.clientHeight,st.offsetHeight);Ke=F;let Rt=F||Math.min((G.clientWidth-16)/st.width,(G.clientHeight-16)/st.height,1);st.style.width=st.width*Rt+"px",st.style.height=st.height*Rt+"px",st.style.imageRendering=F===2?"pixelated":"auto",G.scrollLeft=ft*st.offsetWidth-G.clientWidth/2,G.scrollTop=lt*st.offsetHeight-G.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Gt,se)=>{d(Gt).classList.toggle("active",F===se),d(Gt).setAttribute("aria-pressed",String(F===se))})}function $d(){if(!f.colour)return;let F=mn=new Worker(_t);tn.style.display="none",d("detailStatus").hidden=!1,d("detailStatus").textContent="Building full-resolution preview\u2026",d("inspectTitle").textContent="Backlit detail",ze.setAttribute("aria-busy","true"),d("layer").value="3",d("whole").disabled=d("layerMode").disabled=!0;for(let G of["layer","layerNumber","layerLegend"])d(G).hidden=!0;ls.showModal(),Ke=1;function H(G){if(F!==mn)return;if(F.terminate(),mn=null,ze.setAttribute("aria-busy","false"),G.error){d("detailStatus").textContent=G.error;return}d("detailStatus").hidden=!0,tn.style.display="block";let{m:st,n:ft,rgba:lt}=G;tn.width=st,tn.height=ft,Si={...G,round:v.circle},d("whole").disabled=d("layerMode").disabled=!1,Ti(!1),qi(Ke,!0)}F.onmessage=G=>H(G.data),F.onerror=G=>H({error:G.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(mn===F)try{let G=St(!1);for(;;){let st=G.next();if(st.done){let ft=st.value;d("detailStatus").textContent="Simulating the backlight\u2026",F.postMessage({kind:"inspect",p:f,img:ft},[ft.p.buffer,ft.rgb.buffer]);break}if(d("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*st.value)+"%",await u(),mn!==F)return}}catch(G){H({error:G.message})}},0))}ls.addEventListener("close",()=>{mn?.terminate(),mn=null,Si=Se=null,tn.width=tn.height=1});let cs=null;tn.onpointerdown=F=>{F.pointerType!=="touch"&&(tn.setPointerCapture(F.pointerId),cs=[F.clientX+ze.scrollLeft,F.clientY+ze.scrollTop])},tn.onpointermove=F=>{cs&&(ze.scrollLeft=cs[0]-F.clientX,ze.scrollTop=cs[1]-F.clientY)},tn.onlostpointercapture=()=>cs=null;let nh=!0;function Ue(F,H){N===0&&F!==0&&(nh=M),F===7&&(M=H===!0),F===0&&N!==0&&(M=nh),N=Na(F,!!v.tea,v.tube,!!v.fan),Tt(),mt(!0)}n.addEventListener("keydown",F=>{F.key==="Escape"&&!n.querySelector("dialog[open]")&&N!==0&&Ue(0)});function Zs(){for(let F of re)f[F]=oi[F]}function ih(F){return new Promise((H,G)=>{let st=new FileReader;st.onload=()=>H(st.result),st.onerror=G,st.readAsDataURL(F)})}function rh(F){return new Promise((H,G)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(F)){G(Error("Please use PNG, JPG or WebP."));return}let st=new Image;st.onload=()=>H(st),st.onerror=()=>G(Error("Could not decode the picture.")),st.src=F})}async function _a(F,H,G){if(F)try{if(H){let st=Array.isArray(F)?F:[F],ft=D?[]:w,lt=ft.length;LumaPhoto.checkCount(lt+st.length),O();let Rt=[];for(let ae of st){let fe=await ih(ae),Ce=await rh(fe);Rt.push({src:fe,img:Ce,file:ae})}let Gt=D,se=Gt&&f.photoEdits?.length?f.photoEdits.map(LumaPhoto.fromDIY):S.edits.slice(0,ft.length);w.splice(0,w.length,...ft,...Rt),S.photos=w,P=lt,S.active=P,X=w[P].img,Z=w[P].src;let ie=()=>LumaPhoto.fromDIY({auto:!0});S.edits=Gt&&se.length===w.length?se:[...se.slice(0,lt),...Rt.map(ie)],f.photoEdits=S.edits.map(LumaPhoto.toDIY),f.photoLayout=S.layout,x(),e.fill(!1),i=-1,D=!1,I=1,N=0,M=!0,q(!0),mt(!0)}else{let st=JSON.parse(await F.text());if(st.luma!==1||!st.settings)throw Error("Choose a Luma design JSON file.");let ft=T();for(let[ie,ae]of Object.entries(st.settings))ie==="margin"&&!Object.hasOwn(st.settings,"sideMargin")&&Number.isFinite(ae)&&ae>=2&&ae<=30&&(ft.sideMargin=ae),Object.hasOwn(wt,ie)&&Number.isFinite(ae)&&(ft[ie]=y(ie==="dimmer"||ie==="turnCount"?Math.round(ae):ae,wt[ie][0],wt[ie][1])),Object.hasOwn(W,ie)&&W[ie].includes(ae)&&(ft[ie]=ae),ie==="pitch"&&typeof ae=="number"&&ae<.06&&(ft[ie]=.06),typeof oi[ie]=="boolean"&&typeof ae=="boolean"&&(ft[ie]=ae),ie==="cols"&&Array.isArray(ae)&&ae.length===4&&ae.every(fe=>typeof fe=="string"&&/^#[a-f0-9]{6}$/i.test(fe))&&(ft.cols=ae);if(Object.hasOwn(st.settings,"routing")||(ft.routing=1),Zi(ft)&&ft.mounts>1&&(ft.mounts=1),Object.hasOwn(st.settings,"frame")||(ft.frame=ft.kit!==2),Object.hasOwn(st.settings,"fastener")||(ft.fastener=1),st.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let lt=st.purpose==="quote";if(G&&!lt)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");ft.photoEdits=LumaPhoto.readEdits(st.settings.photoEdits);let Rt=G?[G].flat():[];if(Rt.length&&ft.photoEdits.length>1&&Rt.length!==ft.photoEdits.length)throw Error("Choose all original photos with the design JSON.");let Gt=lt?await Promise.all(Rt.map(ih)):st.photos?.length?st.photos:st.photo?[st.photo]:[],se=Gt[0]||"";if(LumaPhoto.clearSession(),w=S.photos,P=0,Gt.length){LumaPhoto.checkCount(Gt.length);for(let ie of Gt)w.push({src:ie,img:await rh(ie),file:Rt[w.length]});X=w[0].img}S.photos=w,S.layout=ft.photoLayout??0,S.layoutAuto=!1,S.edits=w.length?ft.photoEdits.length===w.length?ft.photoEdits.map(LumaPhoto.fromDIY):w.map(()=>LumaPhoto.fromDIY({auto:!0})):[],w.length&&ft.photoEdits.length!==w.length&&(ft.photoEdits=w.map(()=>Object.fromEntries(re.map(ie=>[ie,ft[ie]])))),D=lt&&!se,e=Array.from({length:10},(ie,ae)=>!lt&&st.version>=13&&st.checks?.[ae]===!0),i=-1,Z=w[0]?.src||se,f=ft,f.photoEdits=S.edits.map(LumaPhoto.toDIY),f.photoLayout=S.layout,x(),I=lt?1:0,N=0,M=!0,L(),q(!0),rt()}}catch(st){vt(st.message)}}d("photo").onchange=F=>{_a(Array.from(F.target.files),!0),F.target.value=""},d("project").onchange=F=>{let H=Array.from(F.target.files);F.target.value="";let G=H.filter(st=>/\.json$/i.test(st.name)||st.type==="application/json");if(G.length!==1||H.length>2){vt("Select one design JSON and optionally its original photo.");return}_a(G[0],!1,H.find(st=>st!==G[0]))};let sh=0;_.addEventListener("input",F=>{let H=F.target,G=H.id;if(H.type==="range")f[G]=+H.value,G==="zoom"&&d("lowRes")&&(d("lowRes").innerHTML=Nt()),re.includes(G)&&(f.photoEdits?.[P]&&(f.photoEdits[P].auto=!1),O()),d("o"+G).textContent=H.value,G==="zoom"&&Bt(),G==="dimmer"&&(M=!0,[0,1,7].includes(N)?Tt():Ue(1));else if(H.type==="color")f.cols[+G[3]]=H.value;else return;cancelAnimationFrame(sh),sh=requestAnimationFrame(()=>mt())}),_.addEventListener("change",F=>{let H=F.target,G=H.id;if(H.type==="range"&&["globeBase","grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(G)){let st=H.closest("details")?.open;De(G,+H.value),st&&d(G)?.closest("details")&&(d(G).closest("details").open=!0);return}if(H.dataset.check!==void 0){e[+H.dataset.check]=H.checked,q();return}if(H.type==="checkbox"){De(G,H.checked);return}if(H.type==="number"){let[st,ft]=wt[G],lt=H.valueAsNumber;if(!Number.isFinite(lt)){H.value=f[G];return}if(G==="customCut"&&(lt<st||lt>ft)){H.value=f[G],vt("Enter a cut interval from 0.01 to 350 mm.");return}let Rt=y(ve(lt),st,ft);G==="customCut"&&lt!==Rt?vt("Cut interval rounded to "+Rt+" mm."):Rt!==lt&&vt("Allowed range is "+st+"\u2013"+ft+" mm."),De(G,Rt)}else if(H.type==="select-one"){if(G==="cut"){f.manualCut=H.value==="custom",De("cut",f.manualCut?f.customCut:+H.value),f.manualCut&&(d("customCut").focus(),d("customCut").select());return}G==="palette"?+H.value>=0&&(f.cols=Wt[+H.value].slice(1),q(),mt()):De(G,+H.value)}else H.type==="color"&&q()}),n.addEventListener("click",F=>{let H=F.target.closest("button");if(!H||H.disabled)return;let G=H.dataset;if(G.diyStrip&&!v.tube&&f.kit===0){Object.assign(f,globalThis.Wind.stripPreset(f,G.diyStrip,!0)),De("routing",f.routing);return}if(G.glow!==void 0){let st=+G.glow;st===2?M=!1:(f.glow=st,M=!0),[0,1,7].includes(N)||Ue(N===6?6:0),q(),Tt(),mt();return}if(G.photoLayout!==void 0){f.photoLayout=+G.photoLayout,S.layout=f.photoLayout,S.layoutAuto=!1,q(),mt();return}if(G.photoAction){E(G.photoAction);return}if(G.photoIndex!==void 0){O(),P=+G.photoIndex,S.active=P,X=w[P].img,Z=w[P].src,x(),q(),mt();return}if(!(G.key==="colour"&&+G.val===f.colour)){if(G.key)return De(G.key,G.val==="true"?!0:G.val==="false"?!1:+G.val);if(G.tab!==void 0){I=+G.tab,I===6?Ue(9):I===4?Ue(4):I===3&&r?Ue(i<0?6:Cs(f)[i][1]):(I===2||I===1&&N!==7)&&Ue(0),q(!0);return}if(G.step!==void 0){i=i===+G.step?-1:+G.step,Ue(i<0?6:Cs(f)[i][1]),q();return}if(["getParts","getManual"].includes(H.id))return m(H.id);if(G.mode!==void 0){Ue(+G.mode===N?0:+G.mode),d("isolate")&&(d("isolate").textContent=N===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(G.slicer){globalThis.LumaSettings.setSlicer(G.slicer),q(!0);return}if(G.dl)return Et(G.dl);if(G.everything!==void 0)return xt();switch(H.id){case"printDownloads":r=!1,q(!0);break;case"printAssembly":r=!0,q(!0);break;case"resetColour":Object.assign(f,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),q(),mt();break;case"explode":Ue(6);break;case"recommend":De("pitch",Xa(f).optimum);break;case"isolate":Ue(N===9?0:9),q();break;case"cutEdit":I=4,Ue(4),q(!0);break;case"standSettings":I=6,Ue(9),q(!0);break;case"standFinish":I=2,Ue(9),q(!0);break;case"reset":{let ft=f.shape;D=!1,e.fill(!1),i=-1,f=T(),f.shape=ft,ft===4&&Object.assign(f,{lo:.6,hi:2.2});for(let lt of S.edits)Object.assign(lt,LumaPhoto.fromDIY({auto:!0}));S.layoutAuto=!0,N=0,M=!0,I=0,L(),U(),q(!0),rt(),vt(w.length?"Settings reset. Your photos are kept.":"Settings reset.");break}case"resetPhoto":Zs(),S.edits[P]&&Object.assign(S.edits[P],LumaPhoto.fromDIY({auto:!0})),U(),q(),mt(),vt(w.length>1?"Photo "+(P+1)+" reset. Your other photos are unchanged.":"Photo edits reset.");break;case"fitWholePhoto":case"fillShapePhoto":let st=LumaPhoto.slots(w.length||1,f.photoLayout)[P]||LumaPhoto.slots(1)[0];f.photoEdits?.[P]&&(f.photoEdits[P].auto=!1),f.zoom=H.id==="fillShapePhoto"?1:LumaPhoto.fit(X,v.lightWidth*st.w,v.lightHeight*st.h,f.rotation),f.dx=f.dy=0,O(),q(),mt();break;case"inspectBtn":$d();break;case"closeImage":ls.close();break;case"fitImage":qi(0);break;case"actualSize":qi(1);break;case"twiceSize":qi(2);break;case"load":d("project").click();break;case"save":Et("save");break;case"sample":LumaPhoto.clearSession(),w=S.photos,P=0,f.photoEdits=[],D=!1,Z&&(Z=""),Zs(),q(),mt();break;case"resetCrop":f.photoEdits?.[P]&&(f.photoEdits[P].auto=!1);for(let ft of["zoom","rotation","dx","dy","mirror"])f[ft]=oi[ft];O(),q(),mt();break;case"edit":I=1,q(!0),Ue(0);break;case"review":case"printFiles":case"check":I=3,r=!1,q(!0),d("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":d("photo").click();break;case"lock":De("lock",!f.lock);break;case"inside":Ue(3);break;case"strips":Ue(4);break;case"seeRelief":Ue(7);break;case"bed":Ue(8);break;case"return":Ue(0);break;case"litPhoto":Ue(7,!0);break;case"preset":f.shape||(f.w=108,f.h=144),f.band=v.tube?5:2,Object.assign(f,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),f.ink=1,f.blend=.78,f.nozzle=.2,f.x1=!0,f.lo=1,f.hi=f.edge=f.colour?2.5:3.2,f.pitch=f.colour?.22:.12,f.vertical=f.brace=!f.colour,L(),q(),rt();break;case"light":M=!M,Tt(),mt();break;case"guide":case"showGuide":I=3,r=!0,i=-1,Ue(6),q(!0);break;case"close":d("manual").close();break;case"notes":case"notes2":m("notes2");break;case"fanNotes":{let ft=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null,lt=ph(f);Ft("Fan_Build_Notes.txt",new Blob([ft?ft.doc(lt):lt],{type:"text/plain;charset=utf-8"}));break}case"cancel":ut(),vt("Cancelled");break}}});for(let F of n.querySelectorAll("header .action"))F.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return L(),q(),rt(),{load:_a,syncPhotos:()=>{b(),L(),q(!0),mt(!0)},photos:()=>w.map(F=>F.src),saved:()=>JSON.stringify({luma:1,version:14,settings:f,photos:w.map(F=>F.src),photo:Z,checks:e}),action:F=>d(F).click(),family:F=>De("shape",F),state:Ht,photo:()=>Z||"",originals:()=>w.map(({src:F,file:H},G)=>({src:F,file:H,role:ct()?w.length===1?"Side + top":G===f.lunaPhoto?"Top":"Side":"Picture"}))}}document.getElementById("diy-source")?globalThis.lumaTools={mount:jd,orderUI:Ua,designFile:Tr,colourSample:hu}:jd(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
