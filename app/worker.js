"use strict";(()=>{var os=Object.create;var qr=Object.defineProperty;var ls=Object.getOwnPropertyDescriptor;var us=Object.getOwnPropertyNames;var cs=Object.getPrototypeOf,ds=Object.prototype.hasOwnProperty;var hs=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ms=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of us(t))!ds.call(e,s)&&s!==n&&qr(e,s,{get:()=>t[s],enumerable:!(a=ls(t,s))||a.enumerable});return e};var ps=(e,t,n)=>(n=e!=null?os(cs(e)):{},ms(t||!e||!e.__esModule?qr(n,"default",{value:e,enumerable:!0}):n,e));(()=>{let e=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},n=k=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[k]+'"/></svg>',a={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},u=k=>k.i===5||k.i>=8&&k.i<=14&&k.i!==9;function p(k,F){for(let[C,[b,w,z]]of Object.entries(s)){let E=Object.hasOwn(k,C)?k[C]:a[C];if(!Number.isFinite(E)||E<b||E>w||C==="look"&&!Number.isInteger(E)||C==="nozzle"&&![.2,.4].includes(E))throw Error("Invalid colour settings.");F[C]=E}for(let C of["strongDots","cluster"]){if(Object.hasOwn(k,C)&&typeof k[C]!="boolean")throw Error("Invalid colour settings.");F[C]=k[C]??!1}F.colour=u(F)&&k.colour===!0}function o(k,{heading:F,segments:C,range:b,checkbox:w,note:z,proof:E,spacing:I}){return F("Backlit colour")+C("look",[["Classic",0],["Balanced",1],["Rich",2]])+z(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][k.look])+b("ink","Colour dose")+"<details><summary>Filament balance</summary>"+b("cyan","Cyan")+b("magenta","Magenta")+b("yellow","Yellow")+z("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+w("strongDots","Use wider colour patches")+"</details>"+b("blend","Colour dither")+C("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(I||b("pitch","Image spacing"))+(E||"")+z("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let l=(k,F)=>k.map(C=>Math.round(Math.max(0,Math.min(1,(C/255-.5)*F+.5))*255));function g(k,F){let C=k.findIndex(([w])=>w===F);if(C<0)return"";let b=(w,z,E)=>k[w]?'<button class="'+E+'" data-tab="'+k[w][0]+'">'+z+": "+k[w][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+b(C-1,"Previous","stepBack")+"<small>Step "+(C+1)+" of "+k.length+"</small>"+b(C+1,"Next","stepNext")+"</nav>"}let f=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],d="bambu";try{let k=localStorage.getItem("lumaSlicer");f.some(([F])=>F===k)&&(d=k)}catch{}let v={project:{bambu:["Download the 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project.","Select your installed printer and filament. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the complete STL kit and import the parts at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};function T(k){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+f.map(([F,C])=>'<button data-slicer="'+F+'" aria-pressed="'+(F===d)+'">'+C+"</button>").join("")+'</div><ol class="slicerSteps">'+v[k][d].map(F=>"<li>"+F+"</li>").join("")+"</ol>"+(d==="orca"&&k==="project"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let M=k=>'<ul class="readyList" aria-label="Before you download">'+k.map(([F,C])=>'<li class="'+(F?"ok":"todo")+'"><span aria-hidden="true">'+(F?"\u2713":"!")+"</span>"+C+"</li>").join("")+"</ul>";globalThis.LumaSettings={exportCentre:T,checklist:M,get slicer(){return d},setSlicer(k){if(f.some(([F])=>F===k)){d=k;try{localStorage.setItem("lumaSlicer",k)}catch{}}},stepNav:g,adjustedRgb:l,sections:e,icon:n,colourDefaults:a,colourBounds:s,supportsColour:u,readColour:p,colourControls:o}})();globalThis.Wind=(()=>{let e=2*Math.PI,t=h=>Math.round(h*100)/100,n=(h,S,P)=>{let V=U=>.5*(U*Math.hypot(U,P)+P*P*Math.asinh(U/P));return(V(S)-V(h))/P};function a(h){let{radius:S,core:P,height:V,tape:U,cut:X,bend:ee,cy:te=0,mounts:ae=1,clipStep:re=40,clear:ze=5.25,turnCount:xe,sx:nt=1,sy:Re=1}=h,Ie=P!=null,He=xe,Pe=Ie?P:ee+U/2+1,$e=U+(ae?Ie?5:ze:3),Ue=Ie?(V-U)/He:(S-Pe)/He,Te=Ee=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:Ie,error:Ee});if(!Number.isInteger(He)||He<1||He>30)return Te("Choose a whole turn count from 1 to 30.");if(P!=null&&P<ee||Ue<$e)return Te("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Ne=Math.max(256,256*He),Ae=Ee=>Array.from({length:Ne+1},(Se,Ve)=>{let Je=Ve/Ne,mt=-Math.PI/2+e*He*(Ie?Je:Je-1),be=Ie?Pe:Pe+He*Ee*Je;return[nt*be*Math.cos(mt),te+Re*be*Math.sin(mt),Ie?He*Ee*Je:0,mt,Ie?mt:mt-Math.atan2(Ee/e,be)]}),pt=Ee=>Ee.slice(1).reduce((Se,Ve,Je)=>Se+Math.hypot(...Ve.slice(0,3).map((mt,be)=>mt-Ee[Je][be])),0),Ye=Math.min(1e4,h.length),Ct=pt(Ae($e)),rt=pt(Ae(Ue)),it=t(Math.floor((Math.min(Ye,rt)+1e-7)/X)*X);if(!Number.isFinite(it)||it<Ct-1e-4)return Te("Selected turns need at least "+Math.ceil(Ct/X)*X+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let vt=$e,Dt=Ue;for(let Ee=0;Ee<38;Ee++){let Se=(vt+Dt)/2;pt(Ae(Se))<it?vt=Se:Dt=Se}let Be=(vt+Dt)/2,et=Ae(Be),tt=[],Qe=Math.min(13,it/6);if(ae){let Ee=Math.max(2,Math.ceil(it/re)),Se=1,Ve=0;for(let Je=0;Je<Ee;Je++){let mt=Qe+Je*(it-2*Qe)/(Ee-1);for(;Se<et.length-1&&Ve+Math.hypot(...et[Se].slice(0,3).map((_e,Le)=>_e-et[Se-1][Le]))<mt;)Ve+=Math.hypot(...et[Se].slice(0,3).map((_e,Le)=>_e-et[Se-1][Le])),Se++;let be=et[Se-1],ht=et[Se],At=Math.hypot(...ht.slice(0,3).map((_e,Le)=>_e-be[Le])),Xe=(mt-Ve)/At;tt.push([be[0]+Xe*(ht[0]-be[0]),be[1]+Xe*(ht[1]-be[1]),be[4]+Xe*(ht[4]-be[4]),be[2]+Xe*(ht[2]-be[2])])}}return{points:et,clips:tt,tower:Ie,total:it,capacity:Math.floor(rt),turns:He,pitch:t(Be),inner:Pe,outer:Ie?Pe:Pe+He*Be,cy:te,rise:Ie?He*Be:0,error:"",sparse:Be>30,name:Ie?"Continuous helix":nt!==1||Re!==1?"Oval":"Centre-out spiral"}}function s(h){if(h.turnCount)return a(h);let{radius:S,core:P,height:V,tape:U,thick:X,length:ee=2e3,cut:te=25,bend:ae=20,cy:re=0,clear:ze=5.25,mounts:xe=1,clipStep:nt=40}=h,Re=P!=null,Ie=ae+U/2+1,He=U+(xe?ze:3),Pe=Math.max(0,S||0),$e=Re?P:Ie,Ue=Math.max(0,V-U),Te=U+(xe?5:3),Ne=Math.max(0,Math.floor(Re?P<ae||!Ue?0:Ue*Math.hypot(e*$e,Te)/Te:Pe<=Ie?0:n(Ie,Pe,He/e))),Ae=Math.round(100*te),pt=Ae>0?Math.floor(Math.min(1e4,ee,Ne)*100/Ae)*Ae/100:0,Ye=pt===0||pt>Ne?"Space for "+Ne+" mm. "+(pt?"A "+pt+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!Re&&Pe<=Ie&&(Ye="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),Re&&P<ae&&(Ye="Core radius "+t(P)+" mm is below the selected "+ae+" mm minimum. Increase the diameter or change the light."),!Ye&&Re&&pt<e*$e*.94&&(Ye="Too short for one wrap. Choose at least "+Math.ceil(e*$e)+" mm."),!Ye&&!Re&&pt<Math.PI*Ie*1.18&&(Ye="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Ct=[],rt=Ye?0:pt,it=0,vt=0,Dt=0,Be=0;if(rt&&Re)Be=Math.min(Ue,rt*.29),vt=Math.sqrt(rt*rt-Be*Be)/(e*$e),it=Be/vt,Dt=$e;else if(rt){let Qe=He,Ee=32;for(let Se=0;Se<28;Se++){let Ve=(Qe+Ee)/2;n(Ie,Pe,Ve/e)>=rt?Qe=Ve:Ee=Ve}it=Qe,Qe=Ie,Ee=Pe;for(let Se=0;Se<29;Se++){let Ve=(Qe+Ee)/2;n(Ie,Ve,it/e)<rt?Qe=Ve:Ee=Ve}Dt=(Qe+Ee)/2,vt=(Dt-Ie)/it}if(rt){let Qe=Math.max(96,Math.ceil(vt*130),Math.ceil(rt/3.2));for(let Ee=0;Ee<=Qe;Ee++){let Se=Ee/Qe,Ve=-Math.PI/2+e*vt*(Re?Se:Se-1),Je=Re?$e:Ie+(Dt-Ie)*Se;Ct.push([Je*Math.cos(Ve),re+Je*Math.sin(Ve),Se*Be,Ve,Re?Ve:Ve-Math.atan2(it/e,Je)])}}let et=[];if(xe&&Ct.length){let Qe=Math.max(2,Math.ceil(rt/nt)),Ee=Math.min(13,rt/6);for(let Se=0;Se<Qe;Se++){let Ve=Ee+Se*(rt-2*Ee)/(Qe-1),Je=it/e;if(Re){let Xe=Ve/rt,_e=-Math.PI/2+e*vt*Xe;et.push([P*Math.cos(_e),P*Math.sin(_e),_e,Xe*Be]);continue}let mt=Ie,be=Dt;for(let Xe=0;Xe<30;Xe++){let _e=(mt+be)/2;n(Ie,_e,Je)<Ve?mt=_e:be=_e}let ht=(mt+be)/2,At=-Math.PI/2+(ht-Dt)/Je;et.push([ht*Math.cos(At),re+ht*Math.sin(At),At-Math.atan2(Je,ht)])}}let tt=!Ye&&(vt<1.2||it>30||!Re&&Dt<Pe*.78||Re&&Be<Ue*.78);return{points:Ct,clips:et,tower:Re,total:pt,capacity:Ne,turns:t(vt),pitch:t(it),inner:$e,outer:Dt,cy:re,rise:Be,error:Ye,sparse:tt,name:Re?"Continuous helix":"Centre-out spiral"}}function u(h,S,P){let V=(U,X)=>[U[0]+Math.cos(U[4])*X,U[1]+Math.sin(U[4])*X];return[...h.map(U=>V(U,P)),...h.slice().reverse().map(U=>V(U,S))]}let p={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},o={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},g=["Auto","Spiral","Oval","Serpentine","Cut & Join"],f=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],d=["No wire clips","Press-in clips","Locking covers"],v="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",T=h=>h?.joins?.length?h.runs.map((S,P)=>P+1+" \xB7 "+S.mm+" mm").join("   /   ")+". "+h.joins.length+" two-wire links \xB7 "+h.joins.map(S=>Math.ceil(M(S.path)-(h.join?2*h.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(h.join?2*h.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+d[h.wireHold]+".":"",M=h=>h.slice(1).reduce((S,P,V)=>S+Math.hypot(P[0]-h[V][0],P[1]-h[V][1]),0);function k(h,S){for(let P=1;P<h.length;P++){let V=h[P-1],U=h[P],X=Math.hypot(U[0]-V[0],U[1]-V[1]);if(S<=X&&X>1e-8){let ee=Math.atan2(V[0]-U[0],U[1]-V[1]);return[V[0]+(U[0]-V[0])*S/X,V[1]+(U[1]-V[1])*S/X,0,ee,ee]}S-=X}return h.at(-1)}function F(h,S){let P=[h[0]];for(let V=1;V<h.length;V++){let U=h[V-1],X=h[V],ee=Math.hypot(X[0]-U[0],X[1]-U[1]);if(S<ee+1e-6){S>1e-4&&P.push(k([U,X],S));break}P.push(X),S-=ee}return P}function C(h,S){if(S.error||S.tower)return S;S.runs??=[{points:S.points,mm:S.total}],S.joins??=[],S.plugW=h.plugW,S.plugL=h.plugL,S.join=h.join,S.wireHold=h.wireHold,S.mounts=h.mounts,S.clips=[];for(let P of S.runs){let V=P.mm,U=V<23?1:Math.max(2,Math.ceil(V/h.clipStep)),X=Math.min(13,V/4);if(h.mounts)for(let ee=0;ee<U;ee++){let[te,ae,,,re]=k(P.points,U===1?V/2:X+(V-2*X)*ee/(U-1));S.clips.push([te,ae,re])}}return S.entry=S.runs[0].points[0].slice(0,2),S.lead??=[S.entry,[0,S.entry[1]-h.tape/2-2]],S}function b(h,S,P){let{w:V,h:U,tape:X,bend:ee,cut:te,spacing:ae,margin:re,length:ze,join:xe,plugW:nt,plugL:Re}=h,Ie=P?([Be,et])=>[-et,Be]:Be=>Be,He=h.outline?.map(Ie),Pe=(P?U:V)/2,$e=(P?V:U)/2,Ue=re+Math.max(X/2+(h.mounts===2?4:h.mounts?2.45:.5),S&&xe?nt/2+2:0),Te=S?(xe?Re:0)+Math.max(8,h.wireD+5+(h.wireHold===2?1.5:0)):0,Ne=2*(Pe-Ue-1),Ae=Math.max(ae,S?Math.max(16,2*(Ue-re)+3):2*ee);if(Ne<Ae)return;let pt=new Map;function Ye(Be){if(pt.has(Be))return pt.get(Be);let et=-$e,tt=$e;if(He){let Ee=[];for(let Se=0;Se<He.length;Se++){let Ve=He[Se],Je=He[(Se+1)%He.length];(Ve[0]<=Be&&Be<Je[0]||Je[0]<=Be&&Be<Ve[0])&&Ee.push(Ve[1]+(Je[1]-Ve[1])*(Be-Ve[0])/(Je[0]-Ve[0]))}Ee.sort((Se,Ve)=>Se-Ve),et=tt=0;for(let Se=1;Se<Ee.length;Se+=2)Ee[Se]-Ee[Se-1]>tt-et&&(et=Ee[Se-1],tt=Ee[Se])}let Qe=[et+Ue+Te+(P?0:5),tt-Ue-Te];return pt.set(Be,Qe),Qe}function Ct(Be,et){let tt=-1/0,Qe=1/0;for(let Ee=Math.floor(Be-Ue);Ee<=Math.ceil(et+Ue);Ee++){let[Se,Ve]=Ye(Ee);tt=Math.max(tt,Se),Qe=Math.min(Qe,Ve)}return[tt,Qe]}let rt=(Be,et,tt=0)=>P?[et,-Be,0,tt-Math.PI/2,tt-Math.PI/2]:[Be,et,0,tt,tt],it=Math.min(1e4,ze),vt=!S&&h.turnCount?h.turnCount+1:0,Dt=Math.floor(Ne/Ae)+1;if(!(vt>Dt))for(let Be=vt||Dt;Be>=(vt||2);Be--){let et=Math.min(Ne/(Be-1),Ae*1.17),tt=et/2,Qe=Array.from({length:Be},(_e,Le)=>{let j=(Be-1-2*Le)*tt,[B,q]=Ct(j,j);return{x:j,lo:B,hi:q}}),Ee=0,Se=[],Ve=[],Je,mt=!1;if(S){if(xe&&h.plugH>h.clearHeight-.5)return;for(let B=0;B<Be-1;B++){let q=Qe[B],ie=Qe[B+1],Z=Ct(ie.x,q.x);B%2?q.lo=ie.lo=Z[0]:q.hi=ie.hi=Z[1]}let _e=Math.floor((it+1e-5)/te);if(_e<Be)continue;let Le=Qe.map(B=>Math.floor((B.hi-B.lo+1e-5)/te));if(Le.some(B=>B*te<Math.max(12,xe?16:10))||(Ee=Le.reduce((B,q)=>B+q,0)*te,Ee>it*1.3&&Be>2))continue;let j=_e;for(let B=0;B<Be;B++){let q=Qe[B],ie=Math.min(Le[B],Math.floor(j/(Be-B)));j-=ie;let Z=t(ie*te);if(Z<12){mt=!0;break}let Q=(q.hi+q.lo-Z)/2,ce=[rt(q.x,Q),rt(q.x,Q+Z)];if(B%2){ce.reverse();for(let lt of ce)lt[4]+=Math.PI}if(Se.push({points:ce,mm:Z}),!B)continue;let ue=Se[B-1].points.at(-1),ge=ce[0],we=B%2?1:-1,Oe=(xe?Re:0)+5.5,pe=(lt,le)=>[lt[0]+(P?le*we:0),lt[1]+(P?0:le*we)],We=pe(ue,Oe),Ze=pe(ge,Oe),Lt=[(We[0]+Ze[0])/2,(We[1]+Ze[1])/2,Math.atan2(Ze[1]-We[1],Ze[0]-We[0])-Math.PI/2];Ve.push({path:[ue.slice(0,2),We,Ze,ge.slice(0,2)],mid:Lt,sockets:xe?[ue,ge].map(lt=>[...pe(lt,Re/2),P?-Math.PI/2:0]):[]})}if(mt)continue}else{let _e=[],Le=0;for(let B=0;B<Be;B++){let q=Qe[B],ie=Qe[B+1],Z=B%2?-1:1,Q=B?_e.at(-1):rt(q.x,q.lo),ce=Z===1?q.hi:q.lo;if(ie){let[ue,ge]=Ct(ie.x,q.x);ce=Z===1?ge-tt:ue+tt}if(Z*(ce-(P?Q[0]:Q[1]))<4){mt=!0;break}if(B||_e.push(Q),_e.push(rt(q.x,ce,B%2?Math.PI:0)),ie)for(let ue=1;ue<=96;ue++){let ge=Math.PI*ue/96;_e.push(rt(q.x-tt+tt*Math.cos(ge),ce+Z*tt*Math.sin(ge),Z*ge+(Z===1?0:Math.PI)))}ie&&(Le=M(_e))}if(mt)continue;Ee=M(_e);let j=t(Math.floor((Math.min(it,Ee)+1e-7)/te)*te);if(vt?j<Le+4:j<Math.max(20,Ee*.56)||Be>2&&it<Ee*.92)continue;Se=[{points:F(_e,j),mm:j}]}let be=t(Se.reduce((_e,Le)=>_e+Le.mm,0)),ht=Se[0].points[0];Je=[ht.slice(0,2)];let At=Math.max(1,Math.ceil(Math.abs(ht[0])/3));for(let _e=0;_e<=At;_e++){let Le=ht[0]*(1-_e/At),j=-h.h/2;if(h.outline){let B=1/0;for(let q=0;q<h.outline.length;q++){let ie=h.outline[q],Z=h.outline[(q+1)%h.outline.length];ie[0]!==Z[0]&&(Le-ie[0])*(Le-Z[0])<=0&&(B=Math.min(B,ie[1]+(Z[1]-ie[1])*(Le-ie[0])/(Z[0]-ie[0])))}Number.isFinite(B)&&(j=B)}Je.push([Le,j+4.4])}h.outline||(Je=[Je[0],Je[1],Je.at(-1)]);let Xe=Math.max(...Se.flatMap(_e=>_e.points.map(Le=>Math.max(Math.abs(Le[0]),Math.abs(Le[1])))));return{runs:Se,joins:Ve,lead:Je,total:be,points:Se[0].points,clips:[],capacity:t(Ee),outer:Xe,inner:0,cy:0,turns:S?0:Be-1,pitch:t(et),horizontal:P,rows:Be,error:"",sparse:et>45||Ne-(Be-1)*et>et||be<Ee*.83,name:S?"Cut & Join":"Serpentine"}}}function w(h){let S={...p,...h},P=S.bend,V=S.cy||0;if(!Number.isInteger(S.turnCount)||S.turnCount<0||S.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(S.core!=null)return s(S);let U=S.margin-4+(S.mounts===2?2:0),X=S.radius-U;function ee(re){let ze=re?Math.max(1.05,Math.max(S.w,S.h)/Math.min(S.w,S.h)):1,xe=Math.min(ze,Math.max(1,(X-3)/(P+1))),nt=S.w>=S.h?xe:1,Re=S.h>S.w?xe:1;if(re&&xe<1.03)return;let Ie=re?(P+1)*xe:P,He=re?Math.min(X,(S.w/2-S.tape/2-5-U)/nt,(S.h/2-S.tape/2-5-U)/Re):X;if(re&&S.outline){let $e=5+U+S.tape/2;for(let[Ue,Te]of S.outline)He=Math.min(He,Math.hypot(Ue/nt,(Te-V)/Re)-$e)}let Pe=s({...S,bend:Ie,radius:He,clear:S.mounts===2?9:5.25,...S.turnCount?{sx:nt,sy:Re}:{}});if(!Pe.error){if(re&&!S.turnCount){let $e=Pe.points.map(([Ne,Ae])=>[nt*Ne,Re*(Ae-V)+V,0,0,0]),Ue=M($e),Te=M(Pe.points);if(Pe.total=t(Math.floor(Math.min(S.length,1e4,Ue)/S.cut)*S.cut),!Pe.total||Pe.total<Ue*.5)return;Pe.points=F($e.reverse(),Pe.total);for(let Ne=0;Ne<Pe.points.length;Ne++){let Ae=Pe.points[Math.max(0,Ne-1)],pt=Pe.points[Math.min(Ne+1,Pe.points.length-1)];Pe.points[Ne][4]=Math.atan2(Ae[0]-pt[0],pt[1]-Ae[1])}return Pe.capacity=Math.floor(Pe.capacity*Ue/Te),Pe.outer=Math.max(...Pe.points.map(Ne=>Math.hypot(Ne[0],Ne[1]-V))),Pe.name="Oval",Pe.turns=t(Pe.turns*Pe.total/Ue),Pe}Pe.points.reverse();for(let $e of Pe.points)$e[4]+=Math.PI;if(S.turnCount)for(let $e=0;$e<Pe.points.length;$e++){let Ue=Pe.points[Math.max(0,$e-1)],Te=Pe.points[Math.min(Pe.points.length-1,$e+1)];Pe.points[$e][4]=Math.atan2(Ue[0]-Te[0],Te[1]-Ue[1])}return Pe}}let te=S.kind==="round"?1:S.kind==="oval"?2:3,ae=S.routing?[S.routing]:[...new Set([te,3,1])];for(let re of ae){let ze=S.axis?[S.axis===2]:[S.w>S.h*1.25,S.w<=S.h*1.25];for(let xe of re<3?[!1]:ze){let nt=re<3?ee(re===2):b(S,re===4,xe);if(nt)return nt.style=re,C(S,nt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:S.turnCount&&S.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":S.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let z=new WeakMap;function E(h,S,P,V){let U=z.get(h);if(!U){U=[];for(let ee of h.runs){let te=Math.ceil(ee.mm/3);for(let ae=0;ae<te;ae++)U.push([...k(ee.points,(ae+.5)*ee.mm/te).slice(0,2),ee.mm/te])}z.set(h,U)}let X=0;for(let[ee,te,ae]of U){let re=V+(S-ee)**2+(P-te)**2;X+=ae/(re*Math.sqrt(re))}return X}function I(h){return h.error||h.puck?h.error||h.name:h.name+" \xB7 "+h.total+" mm"+(h.joins?.length?" \xB7 "+h.runs.length+" sections":" in one piece")+(h.rows?" \xB7 "+h.rows+(h.horizontal?" rows":" columns"):" \xB7 "+h.turns+" turns")+" \xB7 "+h.pitch+" mm pitch"+(h.clips.length?" \xB7 "+h.clips.length+" mounts":" \xB7 adhesive only")}function N(h,S){return(S?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+T(S)+" "+v+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(h.mounts?f[h.mounts]+". Test a sample first. "+(h.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+h.clipLift+" mm headroom and "+h.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function R(h,S,P=1){if(!h.runs?.length)return"";let V=(X,ee,te)=>'<polyline points="'+X.map(([ae,re])=>t(ae)+","+t(-re)).join(" ")+'" fill="none" stroke="'+ee+'" stroke-width="'+te+'" stroke-linejoin="round"/>',U=V(h.lead,"#1ea7a4",2.7);for(let X of h.joins){U+=V(X.path,"#1ea7a4",2.8);for(let[ee,te,ae]of X.sockets)U+='<rect x="'+-h.plugW/2+'" y="'+-h.plugL/2+'" width="'+h.plugW+'" height="'+h.plugL+'" fill="#758ca8" transform="translate('+ee+" "+-te+") rotate("+-ae*180/Math.PI+')"/>';h.wireHold&&(U+='<circle cx="'+X.mid[0]+'" cy="'+-X.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let X of h.runs)U+=V(X.points,"#efaf50",S)+V(X.points,"#ffde95",S*.55);for(let[X,[ee,te,ae]]of h.clips.entries())for(let re of h.mounts===3?[X%2?-1:1]:[-1,1]){let ze=[h.mounts===2?0:S/2-.45,S/2+1.6].map(xe=>[ee+re*xe*Math.cos(ae),te+re*xe*Math.sin(ae)]);U+=V(ze,"#7893aa",2.1)}return h.joins.length&&h.runs.forEach((X,ee)=>{let te=X.points[0],ae=X.points.at(-1),re=Math.min(8,Math.max(4,6/P));U+='<g transform="translate('+(te[0]+ae[0])/2+" "+-(te[1]+ae[1])/2+')"><circle r="'+re+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+re*1.35+'" y="'+.45*re+'">'+(ee+1)+"</text></g>"}),U}let $="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",O={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function H(h){return h?[[O.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[O.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[O.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[O.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let G="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",A="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function L(h,S,P=.32,V=.38){let U=h/2+.38,X=.1+S+P;return[[U,0],[U,X],[U-.38-V,X+.38+V],[U-.38-V,X+.63+V],[U+.08,X+1.8]].map(([ee,te])=>[ee,U+1.35,te])}return{flux:E,options:p,limits:o,stripLimits:l,layouts:g,mountNames:f,wireNames:d,details:T,diagram:R,alt:v,flat:w,plan:s,stripPoly:u,label:I,note:$,hardware:O,supplies:H,guide:G,caution:A,tab:L,fitting:N}})();var Rn={...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},Yt=["Halo","Orbit","Luna"],tn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],Un=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],nn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"];var fs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function Gr(e){let t=e.kit===2||e.style>2&&e.monoView?e.cols[0]:e.style>2?fs[e.style-3][[e.wood,e.metal,e.marble][e.style-3]][1]:e.cols[0],n=e.style===1?e.pin:e.style===2?e.tide:1;return[t,n>1||!e.matchBase&&e.standInk===1?e.cols[1]:t,n>2||!e.matchBase&&e.standInk===2?e.cols[2]:t,e.cols[3]]}var dt=Math.PI,An=e=>e*dt/180,Kt=(e,t)=>[e*Math.cos(An(t)),e*Math.sin(An(t))],Jt=e=>+e.toFixed(2),Hr="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function gs(e,t,n){let a=e.teaD/2+.4,s=e.teaD+7.8,u=Math.max(0,Math.min(4,Math.floor((n-12+1e-6)/s))),p=Math.max(1,Math.min(4,Math.ceil(t/100))),o=Math.max(1,Math.min(u,e.teaCount||p)),l=o>1?Math.max(s,Math.min(100,t/o,(n-12-s)/(o-1))):0;return{r:a,pitch:s,max:u,count:o,clipped:e.teaCount>u,centres:Array.from({length:o},(g,f)=>(2*f+1-o)*l/2)}}function gt(e){let t=e.shape===2,n=e.shape===1,a=t||n,s=t?e.diam:n?e.d:e.w,u=t?e.tall:n?s:e.h,p=s/2,o=p+9,l=a?Math.max(58,p+(t?9:13)):Math.max(55,p+13),g=a?l:Math.max(56,u/2+13),f=l,d=-12.5,v=a?[53,115,180,245,307].map(H=>Kt(l-(t?5.8:6.45),H)):[[-l+16,g-6.5],[l-16,g-6.5],[-l+16,-g+6.5],[l-16,-g+6.5],[-l+6.5,0]],T=a?(t?[45,135,225,315]:[52,118,180,244,308]).map(H=>[...Kt(l-5.8,H),H]):[[l-5.8,g-20,0],[l-5.8,-g+20,0],[-l+5.8,g-20,180],[-l+5.8,-g+20,180],[-l*.5,g-5.8,90],[l*.59,-g+5.8,270]];e.fastener||(v=[]);let M=t?e.tape:e.flatW,k=t?e.ledH:e.flatH,F=2.1+(e.kit||t?8:Math.max(8,k))+e.gap,C=F+1,b=C+e.edge+.23,w=b+3.45,z=26+d,E=z+u,I=p-e.edge,N=I-1.6,R=N-1-e.gap-e.ledH,$=e.kit===2?gs(e,t?2*I:s,t?2*(I-5):s):null,O=$?{puck:!0,tea:!0,name:$.count+" \xD7 LED tea light"+($.count===1?"":"s")+(e.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:$.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:e.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&N-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...e,w:s,h:u,kind:n?"round":"rect",outline:n?Array.from({length:180},(H,G)=>Kt(p,2*G)):null,clearHeight:F-2,radius:Math.min(s,u)/2-5-M/2,core:t?R+.21:null,height:u-24,tape:M,thick:k,mounts:e.mounts,clipStep:e.clipStep,length:e.length,bend:e.bend,cut:e.cut});return{tea:$,latches:T,tape:M,thick:k,lift:d,route:O,w:s,h:u,A:l,B:g,X:f,R:p,capA:o,tube:t,circle:n,round:a,posts:v,dz:F,D:C,C:b,F:w,zi:z,zt:E,ri:I,rd:N,rt:R,total:O.total,cutError:O.error,lightWidth:t?2*dt*I:s,lightHeight:u}}function jn(e,t=!1){let n=gt(e),{tube:a,circle:s,A:u,B:p,w:o,h:l,zt:g}=n,f=!a&&e.vertical&&!e.colour,d=a?o:f?Math.max(o,l+(s&&e.brace?3:0)):Math.max(o,l),v=a?Math.max(2*u+(e.stand===7?20:e.stand===1?17:e.stand===6?12:8),g-21-n.lift+.3):Math.max(2*u+(e.stand===7?s?16:24:0),2*p),T=e.stand>=8&&e.stand!==11?a?2*(u+4+(e.baseWidth-72)*.32):Math.max(e.baseDepth,e.baseRise+8):0,M=Math.ceil(Math.max(d,t?0:Math.max(v,T))),k=M>256,F=M>244||e.colour&&l>144&&!s;return{large:k,near:F,span:M}}var bs=["Classic","Balanced","Rich"];function $r(e){return bs[e.look??0]+" | dose "+e.ink+" | C \xD7 "+e.cyan+" \xB7 M \xD7 "+e.magenta+" \xB7 Y \xD7 "+e.yellow+" | patch "+(e.strongDots?"wide":"fine")}function nr(e){let t=e.look??0,n=e.cyan??1,a=e.magenta??1,s=e.yellow??1,u=[5.16,6.65,8.35][t],p=[2.98,3.8,4.7][t],o=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(f,d,v,T){let M=Math.max(f,d,v),k=e.ink,F=Math.pow(Math.max(0,1-M/207),1.48),C=u*Math.log((M+l)/(f+l)),b=p*Math.log((M+l)/(d+l)),w=o*Math.log((M+l)/(v+l));if(!t)C=Math.min(5,(F*4+C)*k*n),b=(F*2+b)*k*a,w=(F+w)*k*s;else{C=Math.min(5,C*k*n),b=Math.min(7,b*k*a),w=Math.min(7,w*k*s);let R=Math.max(0,7-C-b-w),$=Math.min(F*k,R/(4*n+2*a+s));C=Math.min(5,C+4*$*n),b+=2*$*a,w+=$*s}let z=7/Math.max(7,C+b+w),E=Math.min(5,Math.floor(C*z+T)),I=Math.max(E,Math.floor((C+b)*z+T)),N=Math.min(7,Math.floor((C+b+w)*z+T));return E+8*(I-E)+64*(N-I)}}function In(e,t,n,a,s,u,p){let o=n,l=1;for(p[t+o]=1;o<a;){let g=Math.min(a,o+u),f=e[t+o],d=o+1,v=-1/0,T=1/0;for(let M=d;M<=g;M++){let k=M-o,F=e[t+M]-f,C=F/k;if(C>=v&&C<=T&&(d=M),v=Math.max(v,(F-s)/k),T=Math.min(T,(F+s)/k),v>T)break}p[t+d]=1,l++,o=d}return l}function Zr(e,t,n,a){let{m:s,n:u,doses:p}=e,o=Math.max(1,Math.floor(s/n)),l=Math.max(1,Math.floor(u/a)),g=new Uint8Array(o*l);for(let d=0;d<l;d++)for(let v=0;v<o;v++){let T=3*(d*a*s+v*n),M=p[T+t];M&&(g[d*o+v]=8*((t?p[T]:0)+(t>1?p[T+1]:0))+M)}let f=null;for(let d=0;d<5;d++){let v=g.slice(),T=[];for(let M=0;M<l;M++)for(let k=0;k<o;k++){let F=M*o+k,C=v[F];if(C===0)continue;let b=1;for(;k+b<o&&v[F+b]===C;)b++;let w=b,z=1,E=b;for(let I=1;M+I<l&&v[F+I*o]===C;I++){let N=1;for(;N<b&&v[F+I*o+N]===C;)N++;if(d===0&&N<b)break;b=N;let R=(I+1)*b;(d===1||R>E||R===E&&d===3)&&(w=b,z=I+1,E=R)}if(d===4){for(w=1;k+w<o&&v[F+w]===C;)w++;for(z=1;M+z<l;){let I=F+z*o;if(k&&v[I-1]===C||k+w<o&&v[I+w]===C)break;let N=0;for(;N<w&&v[I+N]===C;)N++;if(N<w)break;z++}}for(let I=0;I<z;I++)v.fill(0,F+I*o,F+I*o+w);T.push(k*n,k+w===o?s:(k+w)*n,M*a,M+z===l?u:(M+z)*a,C)}(f===null||T.length<f.length)&&(f=T)}return f}function pn(e,t,n,a){let{m:s,n:u,u:p,v:o,z:l}=t,g=e.shape===1,f=s+1,d=p/s,v=Math.max(2,Math.floor(.62/d)),T=.006,M=new Uint8Array(l.length),k=new Int32Array(u+1),F=new Int32Array(u+1),C=G=>g?p*.5*Math.sqrt(Math.max(0,1-(2*G/u-1)**2)):p*.5,b=0;for(let G=0;G<=u;G++){let A=C(G),L=G*f;if(k[G]=b,A<1e-5){F[G]=b++;continue}let h=g?Math.floor((.5-A/p)*s+1e-4):0,S=s-h;if(e.compact){let ee=g&&S-h>2?1:0;ee&&(M[L+h]=M[L+S]=1,b+=2),b+=In(l,L,h+ee,S-ee,.01,Math.max(1,Math.floor(1.6/d)),M),F[G]=b-1;continue}let P=h,V=0,U=-1/0,X=1/0;M[L+h]=1,b++;for(let ee=h+1;ee<=S;ee++){let te=ee-P,ae=l[L+ee]-l[L+P],re=ae/te;te>1&&(re<U||re>X||te>v||g&&(ee===h+2||ee===S))&&(P=ee-1,M[L+P]=1,b++,U=-1/0,X=1/0),V=l[L+ee]-l[L+P],U=Math.max(U,(V-T)/(ee-P)),X=Math.min(X,(V+T)/(ee-P))}M[L+S]=1,F[G]=b++}let w=[];for(let G=k[0];G<=F[0];G++)w.push(G);for(let G=1;G<u;G++)w.push(F[G]);for(let G=F[u];G>=k[u];G--)w.push(G);for(let G=u-1;G>0;G--)w.push(k[G]);let z=w.length,E=new Float32Array(3*(b+(a?3:1)*z+1)),I=new Uint32Array(3*(2*b+(a?6:2)*z-2)),N=0,R=0;function $(G,A,L){E[N++]=G,E[N++]=A,E[N++]=n+L}function O(G,A,L){I[R++]=G,I[R++]=A,I[R++]=L}for(let G=0;G<=u;G++){let A=C(G),L=o*(G/u-.5),h=G*f;if(A<1e-5)$(0,L,l[h+(s>>1)]);else for(let X=0;X<=s;X++){if(!M[h+X])continue;let ee=Math.max(-A,Math.min(A,(X/s-.5)*p));$(ee,L,l[h+X])}if(G===0)continue;let S=k[G-1],P=k[G],V=F[G-1],U=F[G];for(;S<V||P<U;)P===U||S<V&&E[3*(S+1)]-E[3*P]<=E[3*(P+1)]-E[3*S]?(O(S,S+1,P),S++):(O(S,P+1,P),P++)}if(a){let G=0;for(let A of[Math.min(.11,e.band*.25),e.band]){let L=N/3;for(let h=0;h<z;h++){let S=3*w[h];$(E[S]*((p+2*A)/(p+2*G)),E[S+1]*((o+2*A)/(o+2*G)),e.edge)}for(let h=0;h<z;h++){let S=(h+1)%z;O(w[h],L+h,L+S),O(w[h],L+S,w[S])}for(let h=0;h<z;h++)w[h]=L+h;G=A}}let H=N/3;for(let G of w)$(E[3*G],E[3*G+1],0);$(0,0,0);for(let G=0;G<z;G++){let A=(G+1)%z;O(w[G],H+G,H+A),O(w[G],H+A,w[A]),O(H+z,H+A,H+G)}if(N!==E.length||R!==I.length)throw Error("Relief triangulation failed.");return{v:E,t:I}}function Yr(e,t,n,a,s){if(t.tube)return vs(e,t,n,a,s);let{w:u,h:p,R:o,circle:l,D:g}=t,f=new Float32Array((n+1)*(a+1));for(let d=0;d<=a;d++){let v=d/a;for(let T=0;T<=n;T++){let M=T/n,k=l?o-Math.hypot((M-.5)*u,(v-.5)*p):Math.min(u*Math.min(M,1-M),p*Math.min(v,1-v));f[d*(n+1)+T]=s(M,v,k)}}return pn(e,{m:n,n:a,u,v:p,z:f},g,!1)}function vs(e,t,n,a,s){let{ri:u,zi:p,h:o}=t,l=a+1,g=new Float32Array(n*l),f=new Uint8Array(g.length),d=new Uint32Array(n+1),v=Math.max(2,Math.floor(.82*a/o)),T=.006,M=0;for(let z=0;z<n;z++){let E=z*l;d[z]=M;let I=0,N=-1/0,R=1/0;f[E]=1,M++,g[E]=e.edge;for(let $=1;$<=a;$++){let O=$/a,H=s(z/n,O,o*Math.min(O,1-O)),G=Math.max(0,o*(1-O)-e.band);if(g[E+$]=$===a?e.edge:Math.min(g[E+$-1]+.92*o/a,Math.max(H,e.edge-.92*G)),e.compact)continue;let A=$-I,L=(g[E+$]-g[E+I])/A;A>1&&(L<N||L>R||A>v)&&(I=$-1,f[E+I]=1,M++,N=-1/0,R=1/0);let h=g[E+$]-g[E+I];N=Math.max(N,(h-T)/($-I)),R=Math.min(R,(h+T)/($-I))}e.compact?M+=In(g,E,0,a,.01,Math.max(1,Math.floor(1.6*a/o)),f)-1:(f[E+a]=1,M++)}d[n]=M;let k=new Float32Array(3*(M+2*n)),F=new Uint32Array(3*(2*M+4*n)),C=0,b=0,w=(z,E,I)=>{F[b++]=z,F[b++]=E,F[b++]=I};for(let z=0;z<n;z++){let E=2*Math.PI*(z/n-.5),I=Math.sin(E),N=-Math.cos(E);for(let R=0;R<=a;R++)if(f[z*l+R]){let $=u+g[z*l+R];k[C++]=$*I,k[C++]=$*N,k[C++]=p+o*R/a}for(let R=0;R<2;R++){let $=3*(M+z+n*R);k[$]=u*I,k[$+1]=u*N,k[$+2]=p+R*o}}for(let z=0;z<n;z++){let E=(z+1)%n,I=d[z+1]-1,N=d[E+1]-1,R=M+z,$=M+E,O=d[z],H=d[E];for(w(O,R,$),w(O,$,H),w(N,$+n,R+n),w(N,R+n,I),w(R,R+n,$),w($,R+n,$+n);O<I||H<N;)H===N||O<I&&k[3*(O+1)+2]-k[3*H+2]<=k[3*(H+1)+2]-k[3*O+2]?(w(O,H,O+1),O++):(w(O,H,H+1),H++)}if(b!==F.length)throw Error("Sleeve triangulation failed.");return{v:k,t:F}}function cn(e,t=!1){let n=gt(e),a=n.w-2*e.band,s=n.h-2*e.band,u=Math.max(.06,e.pitch,t?Math.sqrt(a*s/75e4):0);return{u:a,v:s,m:Math.max(4,2*Math.floor(a/(2*u)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*u)+1e-6))}}function Vn(e,t){let n=(a,s)=>Math.max(1,Math.ceil((e.strongDots?2:1.4)*e.nozzle*a/s-1e-6));return[n(t.m,t.u),n(t.n,t.v)]}function Ss(e,t,n,a,s){let u=(d,v)=>{let T=!1;for(let M=0,k=e.length-1;M<e.length;k=M++){let[F,C]=e[M],[b,w]=e[k];C>v!=w>v&&d<(b-F)*(v-C)/(w-C)+F&&(T=!T)}return T};if(![[t,n],[a,n],[a,s],[t,s]].every(([d,v])=>u(d,v)))return!1;let p=1e-8,o=t+p,l=a-p,g=n+p,f=s-p;for(let d=0,v=e.length-1;d<e.length;v=d++){let[T,M]=e[v],[k,F]=e[d];if(Math.max(T,k)<=o||Math.min(T,k)>=l||Math.max(M,F)<=g||Math.min(M,F)>=f)continue;let C=0,b=1;for(let[w,z,E,I]of[[T,k,o,l],[M,F,g,f]]){let N=z-w;if(N===0){if(w<=E||w>=I){b=-1;break}}else{let R=(E-w)/N,$=(I-w)/N;C=Math.max(C,Math.min(R,$)),b=Math.min(b,Math.max(R,$))}}if(C<b)return!1}return!0}function dn(e,t,n=!1,a=null){if(e.shape===2||e.vertical)throw Error("Colour pictures must be flat.");let s=a||cn(e,n),{m:u,n:p,u:o,v:l}=s,[g,f]=Vn(e,s),d=new Uint8Array(u*p*3),v=t.rgb,T=new Float32Array((u+1)*(p+1));if(!v)throw Error("Choose a colour picture.");let M=nr(e),{ox:k=0,oy:F=0,full:C=s}=s,b=(t.w-1)/C.m,w=(t.h-1)/C.n,z=Int32Array.from({length:u+1},(R,$)=>3*Math.round(($+k)*b)),E=Int32Array.from({length:p+1},(R,$)=>3*t.w*Math.round((C.n-$-F)*w));for(let R=0;R<=p;R++)for(let $=0;$<=u;$++){let O=E[R]+z[$],H=v[O],G=v[O+1],A=v[O+2],L=(.72*Math.max(H,G,A)+.28*(.2126*H+.7152*G+.0722*A))/255;T[R*(u+1)+$]=e.lo+(e.hi-e.lo)*(1-L)}let I=e.blend??.78;function N(R,$){R+=k,$+=F;let O=e.cluster?2:1,H=Math.imul(Math.floor(R/(g*O))+4099*Math.floor($/(f*O))+57,73244475);return H=Math.imul(H^H>>>16,73244475),.5+((H>>>0)/4294967296-.5)*I}for(let R=0,$;R<p;R=$){$=R+2*f>p?p:R+f;let O=e.shape===1?(Math.max(Math.abs(R-p/2),Math.abs($-p/2))*2/p)**2:0;for(let H=0,G;H<u;H=G){if(G=H+2*g>u?u:H+g,e.colourOutline&&!Ss(e.colourOutline,o*(H/u-.5),l*(R/p-.5),o*(G/u-.5),l*($/p-.5))||e.shape===1&&(Math.max(Math.abs(H-u/2),Math.abs(G-u/2))*2/u)**2+O>1)continue;let A=0,L=0,h=0;for(let ee=R;ee<=$;ee++){let te=ee===R||ee===$?.5:1;for(let ae=H;ae<=G;ae++){let re=ae===H||ae===G?te*.5:te,ze=E[ee]+z[ae];A+=v[ze]*re,L+=v[ze+1]*re,h+=v[ze+2]*re}}let S=1/((G-H)*($-R));A*=S,L*=S,h*=S;let P=M(A,L,h,N(H,R)),V=P&7,U=P>>3&7,X=P>>6;for(let ee=R;ee<$;ee++)for(let te=H;te<G;te++){let ae=(ee*u+te)*3;d[ae]=V,d[ae+1]=U,d[ae+2]=X}}}return{m:u,n:p,u:o,v:l,z:T,doses:d}}function Xr(e,t,n,a,s){let u=Math.min(e.m,Math.max(0,e.m*t)),p=Math.min(e.n,Math.max(0,e.n*n)),o=Math.min(e.m-1,Math.floor(u)),l=Math.min(e.n-1,Math.floor(p)),g=(l*e.m+o)*3;a[s]=e.doses[g],a[s+1]=e.doses[g+1],a[s+2]=e.doses[g+2];let f=l*(e.m+1)+o,d=u-o,v=p-l,T=e.m+1,M=e.z;return(M[f]*(1-d)+M[f+1]*d)*(1-v)+(M[f+T]*(1-d)+M[f+T+1]*d)*v}function ws(e,t){let n=e.w/2,a=e.h/2,s=e.band,u=[],p=[];for(let l of[t,t+e.edge])for(let g of[0,s])u.push(-n+g,-a+g,l,n-g,-a+g,l,n-g,a-g,l,-n+g,a-g,l);function o(l,g,f,d){p.push(l,g,f,f,d,l)}for(let l=0;l<4;l++){let g=(l+1)%4;o(l,g,g+8,l+8),o(l+4,l+12,g+12,g+4),o(l,l+4,g+4,g),o(l+8,g+8,g+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(u),t:Uint32Array.from(p)}}function Jr(e,t,n,a){let{m:s,n:u,u:p,v:o,doses:l}=e,g=t.compact?Zr(e,n,...Vn(t,e)):[],f=t.shape===1;if(!t.compact){let k=new Map;for(let F=0;F<u;F++){let C=new Map,b=-1,w=-1;for(let z=0;z<=s;z++){let E=(z+F*s)*3,I=0;if(z<s&&l[E+n]&&(!f||((Math.abs(z+.5-s/2)+.5)*2/s)**2+((Math.abs(F+.5-u/2)+.5)*2/u)**2<=1)&&(I=8*((n?l[E]:0)+(n>1?l[E+1]:0))+l[E+n]),w!==I){if(b>=0&&w>0){let N=(b*(s+1)+z)*64+w,R=k.get(N);R!==void 0?g[R+3]=F+1:(R=g.length,g.push(b,z,F,F+1,w)),C.set(N,R)}w=I,b=z}}k=C}}let d=g.length/5;if(!d)return null;let v=new Float32Array(d*24),T=new Uint32Array(d*36),M=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let k=0;k<d;k++){let F=k*5,C=p*(g[F]/s-.5),b=p*(g[F+1]/s-.5),w=o*(g[F+2]/u-.5),z=o*(g[F+3]/u-.5),E=g[F+4],I=a+.2+(E>>3)*.1,N=I+E%8*.1;v.set([C,w,I,b,w,I,b,z,I,C,z,I,C,w,N,b,w,N,b,z,N,C,z,N],24*k);for(let R=0;R<36;R++)T[k*36+R]=8*k+M[R]}return{name:["Cyan","Magenta","Yellow"][n],idx:n+1,v,t:T}}function Wn(e,t,n,a){let s=[{idx:0,name:"White relief",v:n.v,t:n.t}];e.shape||s.push(ws(e,a));for(let u=0;u<3;u++)if(e.lazy){let p=u;for(;p<t.doses.length&&!t.doses[p];)p+=3;p<t.doses.length&&s.push({idx:u+1,make:()=>Jr(t,e,u,a)})}else{let p=Jr(t,e,u,a);p&&s.push(p)}return s}function _n(e,t=!1){if(e.colour&&!t){let f=cn(e);return{m:f.m,n:f.n,step:f.u/f.m,limited:!1}}let n=gt(e),a=n.lightWidth,s=n.lightHeight,u=t?355e3:1/0,p=Math.max(.06,e.pitch),o=Math.max(p,Math.sqrt(a*s*(n.circle?.8:1)/u)),l=Math.max(16,Math.floor(a/o)),g=Math.max(16,Math.floor(s/o));return n.tube&&(l=Math.max(16,Math.floor(l/4)*4)),n.circle&&(l=g=2*Math.floor(l/2)),{m:l,n:g,step:a/l,limited:o>p+5e-6}}function On(e,t,n=!1,a=!0){let{h:s,w:u,R:p,ri:o,D:l,zi:g,circle:f,tube:d}=gt(e),{m:v,n:T}=_n(e,n),M,k,F=0,C=0,b=!!e.colour;if(b&&!n){let A=dn(e,t),L=pn(e,A,l,f||!a),h=a?Wn(e,A,L,l):[{idx:3,...L}];return{name:"Lithophane",idx:a?0:3,zone:"picture",orient:"z",mono:L,pieces:h}}let w=b?new Uint8Array((v+1)*(T+1)*3):null,z=(A,L)=>Math.max(0,Math.min(t.w-1,Math.round(A*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-L)*(t.h-1)))),E=b?dn(e,t,!0):null;if(b&&(e.shape===2||e.vertical))throw Error("Colour is available for flat prints only.");function I(A,L,h){if(h<=e.band+1e-4)return e.edge;if(b)return Xr(E,(A-.5)*u/E.u+.5,(L-.5)*s/E.v+.5,w,F);let S=t.p[z(A,L)]/255,P=e.lo+(1-S)*(e.hi-e.lo);return e.edge+(P-e.edge)*Math.min(1,(h-e.band)/(d?.85:Math.max(.115,e.pitch)))}if(!b&&!n&&(e.compact||v*T>36e5)){let A=Yr(e,gt(e),v,T,I);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:A,pieces:[{idx:3,...A}]}}let N=(A,L,h)=>(M[F++]=A,M[F++]=L,M[F++]=h,F/3-1),R=(A,L,h)=>{k[C++]=A,k[C++]=L,k[C++]=h},$=(A,L,h,S)=>{R(A,h,S),R(A,S,L)},O=[];if(f){let A=Math.ceil(v/2),L=Array.from({length:A},(U,X)=>4*Math.ceil(dt*(X+1)*.5)),h=L.reduce((U,X)=>U+X,0),S=L[A-1];M=new Float32Array(3*(2+h+S)),k=new Uint32Array(3*(2*h+2*S)),N(0,0,l+I(.5,.5,p));let P=0,V=0;for(let U=0;U<A;U++){let X=F/3,ee=p*(U+1)/A,te=L[U];for(let ae=0;ae<te;ae++){let re=2*dt*ae/te,ze=ee*Math.cos(re),xe=ee*Math.sin(re);N(ze,xe,l+I(ze/u+.5,xe/u+.5,p-ee))}if(U){let ae=0,re=0;for(;ae<V||re<te;)(re+1)*V<=(ae+1)*te?(R(P+ae%V,X+re%te,X+(re+1)%te),re++):(R(P+ae%V,X+re%te,P+(ae+1)%V),ae++)}else for(let ae=0;ae<te;ae++)R(0,X+ae,X+(ae+1)%te);V=te,P=X}for(let U=0;U<S;U++)O.push(P+U)}else{let A=d?new Float64Array(v):null,L=d?v:v+1,h=2*(v+T),S=L*(T+1)+(d?2*v:h+1);M=new Float32Array(S*3),k=new Uint32Array(3*(2*v*T+(d?6*v:3*h)));for(let P=0;P<=T;P++)for(let V=0;V<L;V++){let U=V/v,X=P/T;if(d){let ee=I(U,X,s*Math.min(X,1-X)),te=Math.max(0,s*(1-X)-e.band),ae=P?Math.min(A[V]+.92*s/T,Math.max(ee,e.edge-.92*te)):e.edge;A[V]=ae;let re=2*dt*(U-.5),ze=o+ae;N(ze*Math.sin(re),-ze*Math.cos(re),g+X*s)}else N((U-.5)*u,(X-.5)*s,l+I(U,X,Math.min(u*Math.min(U,1-U),s*Math.min(X,1-X))));if(P<T&&V<v){let ee=P*L+V,te=P*L+(V+1)%L;R(ee,te,ee+L),R(te,te+L,ee+L)}}if(d){let P=F/3;for(let V=0;V<2;V++)for(let U=0;U<v;U++){let X=2*dt*(U/v-.5);N(o*Math.sin(X),-o*Math.cos(X),g+V*s)}for(let V=0;V<v;V++){let U=(V+1)%v,X=P+V,ee=P+U;$(V,U,X,ee),$(T*v+U,T*v+V,ee+v,X+v),R(X,X+v,ee),R(ee,X+v,ee+v)}}else{for(let P=0;P<v;P++)O.push(P);for(let P=0;P<T;P++)O.push(P*L+v);for(let P=v;P>0;P--)O.push(T*L+P);for(let P=T;P>0;P--)O.push(P*L)}}if(!d){let A=F/3;for(let h of O)N(M[3*h],M[3*h+1],l);let L=N(0,0,l);for(let h=0;h<O.length;h++){let S=(h+1)%O.length;$(O[h],O[S],A+h,A+S),R(L,A+S,A+h)}}if(F!==M.length||C!==k.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:M,t:k,ink:w},pieces:[{idx:3,v:M,t:k}]}}function rr(e){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...zs(e)].map(t=>t.map(n=>'"'+String(n).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Qr="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",ir=e=>e?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function zs(e){let t=gt(e);return t.tea?[["Printed",1,"Lithophane",e.colour?"CMY + white, flat":t.tube?"Upright sleeve":e.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",e.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...e.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+e.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",Un[e.style]],["Printed",1,"Lithophane",e.colour?"CMY + white, flat":t.tube?"Upright sleeve":e.vertical?"Upright":"Flat"],["Printed",!t.tube&&e.stand===1?2:1,"Stand pieces",(t.tube?nn:tn)[e.stand]],...e.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...e.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[e.mounts],e.mounts?e.clipStep+" mm target spacing, "+e.clipLift+" mm headroom, "+e.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",e.wireD+" mm insulated diameter per wire"],...e.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[e.plugW,e.plugL,e.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!e.kit&&!t.tube&&(e.mounts===2||t.route.joins?.length&&e.wireHold===2)?[["Printed",(e.mounts===2?t.route.clips.length:0)+(e.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...e.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,ir(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+e.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([n,a,s])=>["Reference","",a,s+" "+n])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}var bt=Uint8Array,jt=Uint16Array,fr=Int32Array,Nn=new bt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Kn=new bt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),lr=new bt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),oi=function(e,t){for(var n=new jt(31),a=0;a<31;++a)n[a]=t+=1<<e[a-1];for(var s=new fr(n[30]),a=1;a<30;++a)for(var u=n[a];u<n[a+1];++u)s[u]=u-n[a]<<5|a;return{b:n,r:s}},li=oi(Nn,2),ui=li.b,ur=li.r;ui[28]=258,ur[258]=28;var ci=oi(Kn,0),ys=ci.b,ei=ci.r,cr=new jt(32768);for(ot=0;ot<32768;++ot)Xt=(ot&43690)>>1|(ot&21845)<<1,Xt=(Xt&52428)>>2|(Xt&13107)<<2,Xt=(Xt&61680)>>4|(Xt&3855)<<4,cr[ot]=((Xt&65280)>>8|(Xt&255)<<8)>>1;var Xt,ot,Gt=(function(e,t,n){for(var a=e.length,s=0,u=new jt(t);s<a;++s)e[s]&&++u[e[s]-1];var p=new jt(t);for(s=1;s<t;++s)p[s]=p[s-1]+u[s-1]<<1;var o;if(n){o=new jt(1<<t);var l=15-t;for(s=0;s<a;++s)if(e[s])for(var g=s<<4|e[s],f=t-e[s],d=p[e[s]-1]++<<f,v=d|(1<<f)-1;d<=v;++d)o[cr[d]>>l]=g}else for(o=new jt(a),s=0;s<a;++s)e[s]&&(o[s]=cr[p[e[s]-1]++]>>15-e[s]);return o}),an=new bt(288);for(ot=0;ot<144;++ot)an[ot]=8;var ot;for(ot=144;ot<256;++ot)an[ot]=9;var ot;for(ot=256;ot<280;++ot)an[ot]=7;var ot;for(ot=280;ot<288;++ot)an[ot]=8;var ot,Ln=new bt(32);for(ot=0;ot<32;++ot)Ln[ot]=5;var ot,ks=Gt(an,9,0),Ls=Gt(an,9,1),Ms=Gt(Ln,5,0),Ds=Gt(Ln,5,1),ar=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Ot=function(e,t,n){var a=t/8|0;return(e[a]|e[a+1]<<8)>>(t&7)&n},sr=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},gr=function(e){return(e+7)/8|0},Mn=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new bt(e.subarray(t,n))};var Ps=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],zt=function(e,t,n){var a=new Error(t||Ps[e]);if(a.code=e,Error.captureStackTrace&&Error.captureStackTrace(a,zt),!n)throw a;return a},Es=function(e,t,n,a){var s=e.length,u=a?a.length:0,p=s*8,o=!n,l=t.i,g=o||l!=2,f=t.f||0,d=t.p||0,v=t.b||0,T=t.l,M=t.d,k=t.m,F=t.n;if(!s||f&&!T)return o?new bt(0):n.subarray(0,t.b||0);o&&(n=new bt(s*3));var C=function(Pe){var $e=n.length;if(Pe>$e){var Ue=new bt(Math.max($e*2,Pe));Ue.set(n),n=Ue}};do{if(!T){f=Ot(e,d,1);var b=Ot(e,d+1,3);if(d+=3,b)if(b==1)T=Ls,M=Ds,k=9,F=5;else if(b==2){var I=Ot(e,d,31)+257,N=Ot(e,d+10,15)+4,R=I+Ot(e,d+5,31)+1;d+=14;for(var $=new bt(R),O=new bt(19),H=0;H<N;++H)O[lr[H]]=Ot(e,d+H*3,7);d+=N*3;for(var G=ar(O),A=(1<<G)-1,L=Gt(O,G,1),H=0;H<R;){var h=L[Ot(e,d,A)];d+=h&15;var w=h>>4;if(w<16)$[H++]=w;else{var S=0,P=0;for(w==16?(P=3+Ot(e,d,3),d+=2,S=$[H-1]):w==17?(P=3+Ot(e,d,7),d+=3):w==18&&(P=11+Ot(e,d,127),d+=7);P--;)$[H++]=S}}var V=$.subarray(0,I),U=$.subarray(I);k=ar(V),F=ar(U),T=Gt(V,k,1),M=Gt(U,F,1)}else zt(1);else{var w=gr(d)+4,z=e[w-4]|e[w-3]<<8,E=w+z;if(E>s){l&&zt(0);break}g&&C(v+z),n.set(e.subarray(w,Math.min(E,w+n.length-v)),v),t.b=v+=z,t.p=d=E*8,t.f=f;continue}if(d>p){l&&zt(0);break}}g&&C(v+131072);for(var X=(1<<k)-1,ee=(1<<F)-1,te=d;;te=d){var S=T[sr(e,d)&X],ae=S>>4;if(d+=S&15,d>p){l&&zt(0);break}if(S||zt(2),ae<256)n[v++]=ae;else if(ae==256){te=d,T=null;break}else{var re=ae-254;if(ae>264){var H=ae-257,ze=Nn[H];re=Ot(e,d,(1<<ze)-1)+ui[H],d+=ze}var xe=M[sr(e,d)&ee],nt=xe>>4;xe||zt(3),d+=xe&15;var U=ys[nt];if(nt>3){var ze=Kn[nt];U+=sr(e,d)&(1<<ze)-1,d+=ze}if(d>p){l&&zt(0);break}g&&C(v+131072);var Re=v+re;if(v<U){var Ie=u-U,He=Math.min(U,Re);for(Ie+v<0&&zt(3);v<He;++v)n[v]=a[Ie+v]}for(;v<Re;++v)n[v]=n[v-U]}}t.l=T,t.p=te,t.b=v,t.f=f,T&&(f=1,t.m=k,t.d=M,t.n=F)}while(!f&&(g||v<n.length));return v!=n.length&&o?Mn(n,0,v):n.subarray(0,v)},Qt=function(e,t,n){n<<=t&7;var a=t/8|0;e[a]|=n,e[a+1]|=n>>8},zn=function(e,t,n){n<<=t&7;var a=t/8|0;e[a]|=n,e[a+1]|=n>>8,e[a+2]|=n>>16},or=function(e,t){for(var n=[],a=0;a<e.length;++a)e[a]&&n.push({s:a,f:e[a]});var s=n.length,u=n.slice();if(s<=1){var p=s&&n[0].s,o=new bt(p+1);return o[p]=1,{t:o,l:1}}n.sort(function(I,N){return I.f-N.f}),n.push({s:-1,f:25001});var l=n[0],g=n[1],f=0,d=1,v=2;for(n[0]={s:-1,f:l.f+g.f,l,r:g};d!=s-1;)l=n[n[f].f<n[v].f?f++:v++],g=n[f!=d&&n[f].f<n[v].f?f++:v++],n[d++]={s:-1,f:l.f+g.f,l,r:g};for(var T=u[0].s,a=1;a<s;++a)u[a].s>T&&(T=u[a].s);var M=new jt(T+1),k=dr(n[d-1],M,0);if(k>t){var a=0,F=0,C=k-t,b=1<<C;for(u.sort(function(N,R){return M[R.s]-M[N.s]||N.f-R.f});a<s;++a){var w=u[a].s;if(M[w]>t)F+=b-(1<<k-M[w]),M[w]=t;else break}for(F>>=C;F>0;){var z=u[a].s;M[z]<t?F-=1<<t-M[z]++-1:++a}for(;a>=0&&F;--a){var E=u[a].s;M[E]==t&&(--M[E],++F)}k=t}return{t:new bt(M),l:k}},dr=function(e,t,n){return e.s==-1?Math.max(dr(e.l,t,n+1),dr(e.r,t,n+1)):t[e.s]=n},ti=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new jt(++t),a=0,s=e[0],u=1,p=function(l){n[a++]=l},o=1;o<=t;++o)if(e[o]==s&&o!=t)++u;else{if(!s&&u>2){for(;u>138;u-=138)p(32754);u>2&&(p(u>10?u-11<<5|28690:u-3<<5|12305),u=0)}else if(u>3){for(p(s),--u;u>6;u-=6)p(8304);u>2&&(p(u-3<<5|8208),u=0)}for(;u--;)p(s);u=1,s=e[o]}return{c:n.subarray(0,a),n:t}},yn=function(e,t){for(var n=0,a=0;a<t.length;++a)n+=e[a]*t[a];return n},br=function(e,t,n){var a=n.length,s=gr(t+2);e[s]=a,e[s+1]=a>>8,e[s+2]=e[s]^255,e[s+3]=e[s+1]^255;for(var u=0;u<a;++u)e[s+u+4]=n[u];return(s+4+a)*8},ni=function(e,t,n,a,s,u,p,o,l,g,f){Qt(t,f++,n),++s[256];for(var d=or(s,15),v=d.t,T=d.l,M=or(u,15),k=M.t,F=M.l,C=ti(v),b=C.c,w=C.n,z=ti(k),E=z.c,I=z.n,N=new jt(19),R=0;R<b.length;++R)++N[b[R]&31];for(var R=0;R<E.length;++R)++N[E[R]&31];for(var $=or(N,7),O=$.t,H=$.l,G=19;G>4&&!O[lr[G-1]];--G);var A=g+5<<3,L=yn(s,an)+yn(u,Ln)+p,h=yn(s,v)+yn(u,k)+p+14+3*G+yn(N,O)+2*N[16]+3*N[17]+7*N[18];if(l>=0&&A<=L&&A<=h)return br(t,f,e.subarray(l,l+g));var S,P,V,U;if(Qt(t,f,1+(h<L)),f+=2,h<L){S=Gt(v,T,0),P=v,V=Gt(k,F,0),U=k;var X=Gt(O,H,0);Qt(t,f,w-257),Qt(t,f+5,I-1),Qt(t,f+10,G-4),f+=14;for(var R=0;R<G;++R)Qt(t,f+3*R,O[lr[R]]);f+=3*G;for(var ee=[b,E],te=0;te<2;++te)for(var ae=ee[te],R=0;R<ae.length;++R){var re=ae[R]&31;Qt(t,f,X[re]),f+=O[re],re>15&&(Qt(t,f,ae[R]>>5&127),f+=ae[R]>>12)}}else S=ks,P=an,V=Ms,U=Ln;for(var R=0;R<o;++R){var ze=a[R];if(ze>255){var re=ze>>18&31;zn(t,f,S[re+257]),f+=P[re+257],re>7&&(Qt(t,f,ze>>23&31),f+=Nn[re]);var xe=ze&31;zn(t,f,V[xe]),f+=U[xe],xe>3&&(zn(t,f,ze>>5&8191),f+=Kn[xe])}else zn(t,f,S[ze]),f+=P[ze]}return zn(t,f,S[256]),f+P[256]},Fs=new fr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),hr=new bt(0),xs=function(e,t,n,a,s,u){var p=u.z==null?e.length:u.z,o=new bt(a+p+5*(1+Math.ceil(p/7e3))+s),l=o.subarray(a,o.length-s),g=u.l,f=(u.r||0)&7,d=u.w||0;if(t){f&&(l[0]=u.r>>3);for(var v=Fs[t-1],T=v>>13,M=v&8191,k=(1<<n)-1,F=u.p||new jt(32768),C=u.h||new jt(k+1),b=Math.ceil(n/3),w=2*b,z=function(Ne){return(e[Ne]^e[Ne+1]<<b^e[Ne+2]<<w)&k},E=new fr(25e3),I=new jt(288),N=new jt(32),R=0,$=0,O=u.i||0,H=0,G=d;O+2<p;++O){var A=z(O),L=O&32767,h=C[A];if(F[L]=h,C[A]=L,d<=O){var S=p-O;if((R>7e3||H>24576)&&(S>423||!g)){f=ni(e,l,0,E,I,N,$,H,G,O-G,f),H=R=$=0,G=O;for(var P=0;P<286;++P)I[P]=0;for(var P=0;P<30;++P)N[P]=0}var V=2,U=0,X=M,ee=L-h&32767;if(S>2&&A==z(O-ee))for(var te=Math.min(T,S)-1,ae=Math.min(32767,O),re=Math.min(258,S);ee<=ae&&--X&&L!=h;){if(e[O+V]==e[O+V-ee]){for(var ze=0;ze<re&&e[O+ze]==e[O+ze-ee];++ze);if(ze>V){if(V=ze,U=ee,ze>te)break;for(var xe=Math.min(ee,ze-2),nt=0,P=0;P<xe;++P){var Re=O-ee+P&32767,Ie=F[Re],He=Re-Ie&32767;He>nt&&(nt=He,h=Re)}}}L=h,h=F[L],ee+=L-h&32767}if(U){E[H++]=268435456|ur[V]<<18|ei[U];var Pe=ur[V]&31,$e=ei[U]&31;$+=Nn[Pe]+Kn[$e],++I[257+Pe],++N[$e],d=O+V,++R}else E[H++]=e[O],++I[e[O]]}}for(O=Math.max(O,d);O<p;++O)E[H++]=e[O],++I[e[O]];f=ni(e,l,g,E,I,N,$,H,G,O-G,f),g||(u.r=f&7|l[f/8|0]<<3,f-=7,u.h=C,u.p=F,u.i=O)}else{for(var Ue=Math.max(p,d+g),O=d;O<Ue;O+=65535){var Te=O+65535;Te>=p&&(l[f/8|0]=g,Te=p),f=br(l,f+1,e.subarray(O,Te))}u.i=p}return Mn(o,0,a+gr(f)+s)},Ts=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,a=9;--a;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),di=function(){var e=-1;return{p:function(t){for(var n=e,a=0;a<t.length;++a)n=Ts[n&255^t[a]]^n>>>8;e=n},d:function(){return~e}}};var hi=function(e,t,n,a,s){if(!s&&(s={l:1},t.dictionary)){var u=t.dictionary.subarray(-32768),p=new bt(u.length+e.length);p.set(u),p.set(e,u.length),e=p,s.w=u.length}return xs(e,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,a,s)},vr=function(e,t){var n={};for(var a in e)n[a]=e[a];for(var a in t)n[a]=t[a];return n};var qt=function(e,t){return e[t]|e[t+1]<<8},Vt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},kn=function(e,t){return Vt(e,t)+Vt(e,t+4)*4294967296},Ft=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},rn=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};var Bs=(function(){function e(t,n){if(typeof t=="function"&&(n=t,t={}),this.ondata=n,this.o=t||{},this.s={l:0,z:0},this.b=new bt(98304),this.o.dictionary){var a=this.o.dictionary.subarray(-32768);this.b.set(a),this.s.z=this.s.w=a.length}}return e.prototype.p=function(t,n){this.ondata(hi(t,this.o,0,0,this.s),n)},e.prototype.push=function(t,n){this.ondata||zt(5),this.s.l&&zt(4);var a=t.length+this.s.z;if(a>this.b.length){if(a>2*this.b.length-32768){var s=new bt(a&-32768);s.set(this.b.subarray(0,this.s.z)),this.b=s}var u=this.b.length-this.s.z;this.b.set(t.subarray(0,u),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(u),32768),this.s.z=t.length-u+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=n&1,(this.s.z>this.s.w+8191||n)&&(this.p(this.b,n||!1),this.s.w=this.s.i,this.s.i-=2),n&&(this.s=this.o={l:1},this.b=hr)},e.prototype.flush=function(t){if(this.ondata||zt(5),this.s.l&&zt(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var n=new bt(6);n[0]=this.s.r>>3;var a=br(n,(this.s.r&7)+1,hr);this.s.r=0,this.ondata(n.subarray(0,a>>3),!1)}},e})();function Cs(e,t){return hi(e,t||{},0,0)}function As(e,t){return Es(e,{i:2},t&&t.out,t&&t.dictionary)}var mi=function(e,t,n,a){for(var s in e){var u=e[s],p=t+s,o=a;Array.isArray(u)&&(o=vr(a,u[1]),u=u[0]),ArrayBuffer.isView(u)?n[p]=[u,o]:(n[p+="/"]=[new bt(0),o],mi(u,p,n,a))}},ri=typeof TextEncoder<"u"&&new TextEncoder,mr=typeof TextDecoder<"u"&&new TextDecoder,Rs=0;try{mr.decode(hr,{stream:!0}),Rs=1}catch{}var Us=function(e){for(var t="",n=0;;){var a=e[n++],s=(a>127)+(a>223)+(a>239);if(n+s>e.length)return{s:t,r:Mn(e,n-1)};s?s==3?(a=((a&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|a>>10,56320|a&1023)):s&1?t+=String.fromCharCode((a&31)<<6|e[n++]&63):t+=String.fromCharCode((a&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(a)}};function Wt(e,t){if(t){for(var n=new bt(e.length),a=0;a<e.length;++a)n[a]=e.charCodeAt(a);return n}if(ri)return ri.encode(e);for(var s=e.length,u=new bt(e.length+(e.length>>1)),p=0,o=function(f){u[p++]=f},a=0;a<s;++a){if(p+5>u.length){var l=new bt(p+8+(s-a<<1));l.set(u),u=l}var g=e.charCodeAt(a);g<128||t?o(g):g<2048?(o(192|g>>6),o(128|g&63)):g>55295&&g<57344?(g=65536+((g&1023)<<10)|e.charCodeAt(++a)&1023,o(240|g>>18),o(128|g>>12&63),o(128|g>>6&63),o(128|g&63)):(o(224|g>>12),o(128|g>>6&63),o(128|g&63))}return Mn(u,0,p)}function ii(e,t){if(t){for(var n="",a=0;a<e.length;a+=16384)n+=String.fromCharCode.apply(null,e.subarray(a,a+16384));return n}else{if(mr)return mr.decode(e);var s=Us(e),u=s.s,n=s.r;return n.length&&zt(8),u}}var js=function(e){return e==1?3:e<6?2:e==9?1:0},Is=function(e,t){return t+30+qt(e,t+26)+qt(e,t+28)},Vs=function(e,t,n){return t?ii(e):n?n(e):ii(e,!0)},Ws=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},_s=function(e,t,n){var a=qt(e,t+28),s=qt(e,t+30),u=Vs(e.subarray(t+46,t+46+a),qt(e,t+8)&2048,n),p=t+46+a,o=Os(e,p,s,Vt(e,t+20),Vt(e,t+24),Vt(e,t+42)),l=o[0],g=o[1],f=o[2];return[qt(e,t+10),Ws(Vt(e,t+12)),l,g,u,p+s+qt(e,t+32),Vt(e,t+38),f]},Os=function(e,t,n,a,s,u){var p=a==4294967295,o=s==4294967295,l=u==4294967295,g=t+n,f=p+o+l;if(f){for(;t+4<g;t+=4+qt(e,t+2))if(qt(e,t)==1)return[p?kn(e,t+4+8*o):a,o?kn(e,t+4):s,l?kn(e,t+4+8*(o+p)):u,1]}return[a,s,u,0]},pi=function(e){var t=0;if(e)for(var n in e){var a=e[n].length;t+=a+4}return t>65535&&zt(9),t},pr=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},ai=function(e,t,n,a,s,u,p,o){var l=a.length,g=o&&o.length,f=n.extra,d=n.size;f&&f[1]&&zt(9),Ft(e,t,p>=0?33639248:67324752),t+=4,p>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(u<0&&8),e[t++]=s&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var v=new Date(n.mtime==null?Date.now():n.mtime),T=v.getFullYear()-1980;if((T<0||T>119)&&zt(10),Ft(e,t,T<<25|v.getMonth()+1<<21|v.getDate()<<16|v.getHours()<<11|v.getMinutes()<<5|v.getSeconds()>>1),t+=4,u>=0){var M=pr(d,u,p);if(M){var k=new bt(M-4);f=vr(f||{},{1:k}),rn(k,0,d),rn(k,8,u),p>=0&&(rn(k,16,p),p=4294967295),d=u=4294967295}Ft(e,t,n.crc),Ft(e,t+4,u),Ft(e,t+8,d)}Ft(e,t+12,l),Ft(e,t+14,pi(f)),t+=16,p>=0&&(Ft(e,t,g),Ft(e,t+6,n.attrs),Ft(e,t+10,p),t+=14),e.set(a,t),t+=l;for(var F in f){var C=f[F],b=C.length;Ft(e,t,+F),Ft(e,t+2,b),e.set(C,t+4),t+=4+b}return g&&(e.set(o,t),t+=g),t},Ns=function(e,t){return e>65535||t>4294967295?98:22},Ks=function(e,t,n,a,s,u){(a>65535||u>4294967295)&&(Ft(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,rn(e,t+24,a),rn(e,t+32,a),rn(e,t+40,s),rn(e,t+48,u),Ft(e,t+56,117853008),rn(e,t+64,t+n),e[t+72]=1,a=65535,s=u=4294967295,t+=76),Ft(e,t,101010256),Ft(e,t+8,a),Ft(e,t+10,a),Ft(e,t+12,s),Ft(e,t+16,u)},si=(function(){function e(t){this.filename=t,this.c=di(),this.size=0,this.compression=0}return e.prototype.process=function(t,n){this.ondata(null,t,n)},e.prototype.push=function(t,n){this.ondata||zt(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},e})();var fi=(function(){function e(t,n){var a=this;n||(n={}),si.call(this,t),this.d=new Bs(n,function(s,u){a.ondata(null,s,u)}),this.compression=8,this.flag=js(n.level)}return e.prototype.process=function(t,n){try{this.d.push(t,n)}catch(a){this.ondata(a,null,null)}},e.prototype.push=function(t,n){si.prototype.push.call(this,t,n)},e})();function Sr(e,t){t||(t={});var n=Object.create(null),a=[];mi(e,"",n,t);var s=0,u=0;for(var p in n){var o=n[p],l=o[0],g=o[1],f=g.level==0?0:8,d=Wt(p),v=d.length,T=g.comment,M=T&&Wt(T),k=M?M.length:0,F=pi(g.extra);v>65535&&zt(11),k>65535&&zt(15);var C=f?Cs(l,g):l,b=C.length,w=di();w.p(l),a.push(vr(g,{size:l.length,crc:w.d(),c:C,f:d,m:M,u:v!=p.length||M&&T.length!=k,o:s,compression:f}));var z=30+v+F+pr(l.length,b,-1)+b;u+=z+46+v+F+pr(l.length,b,s)+k,s+=z}for(var E=new bt(u+Ns(a.length,s)),I=s,N=u-s,R=0;R<a.length;++R){var d=a[R];E.set(d.c,ai(E,d.o,d,d.f,d.u,d.c.length,-1)),s=ai(E,s,d,d.f,d.u,d.c.length,d.o,d.m)}return Ks(E,s,0,a.length,N,I),E}function gi(e,t){for(var n=Object.create(null),a=e.length,s=a-22;Vt(e,s)!=101010256;--s)(s<0||a-s>65558)&&zt(13);var u=qt(e,s+8),p=Vt(e,s+16);if(Vt(e,s-20)==117853008){var o=kn(e,s-12);Vt(e,o)==101075792&&(u=Vt(e,o+32),p=kn(e,o+48))}if(!u)return n;for(var l=t&&t.filter,g=t&&t.filenameDecoder,f=0;f<u;++f){var d=_s(e,p,g),v=d[0],T=d[1],M=d[2],k=d[3],F=d[4],C=d[5],b=d[6],w=d[7],z=Is(e,w);p=C,(p>a||z+M>a||v==8&&k>M*1032)&&zt(13),(!l||l({name:F,compression:v,mtime:T,attrs:b,size:M,originalSize:k}))&&(v?v==8?n[F]=As(e.subarray(z,z+M),{out:new bt(k)}):zt(14,"unknown compression type "+v):n[F]=Mn(e,z,z+M))}return n}function wr(e){return e.kit===2||e.stand!==0?"":e.shape===1||e.shape===0&&e.style===5&&e.grain===2?"tree(auto)":e.shape===2&&e.style===5&&e.grain>0?"normal(auto)":""}function vi(e){return e.shape===2&&!e.kit&&!!e.mounts&&!e.calibration}var qn=e=>Math.round(e*1e6)/1e6,yr=e=>e.toLowerCase().replaceAll(" ","_");function zr({v:e},t){if(t==="z")return e;let n=e.slice();for(let a=0;a<e.length;a+=3){if(t==="up"){n[a]=e[a+2],n[a+1]=e[a],n[a+2]=e[a+1];continue}n[a+1]=t==="flip"?-e[a+1]:-e[a+2],n[a+2]=t==="flip"?-e[a+2]:e[a+1]}return n}function Si(e){let t=1/0,n=1/0,a=1/0,s=-1/0,u=-1/0;for(let p=0;p<e.length;p+=3)t=Math.min(e[p],t),s=Math.max(e[p],s),n=Math.min(e[p+1],n),u=Math.max(e[p+1],u),a=Math.min(e[p+2],a);return[-(t+s)/2,-(u+n)/2,-a]}function hn(e,t){let n=zr(e.mono,e.orient),a=e.mono.t,s=Si(n),u=new Uint8Array(84+50*a.length/3),p=new DataView(u.buffer);u.set(Wt("LUMA / "+e.name+" / millimetres")),p.setUint32(80,a.length/3,!0);let o=84;function l(g){p.setFloat32(o,g,!0),o+=4}for(let g=0;g<a.length;g+=3){t&&g%15e4===0&&t(g/a.length);let f=a[g]*3,d=a[g+1]*3,v=a[g+2]*3,T=n[d]-n[f],M=n[d+1]-n[f+1],k=n[d+2]-n[f+2],F=n[v]-n[f],C=n[v+1]-n[f+1],b=n[v+2]-n[f+2],w=M*b-k*C,z=k*F-T*b,E=T*C-M*F,I=Math.sqrt(w*w+z*z+E*E);if(!I)throw Error("Collapsed triangle on "+e.name+". Try changing the fit by 0.02 mm.");l(w/I),l(z/I),l(E/I);for(let N=g;N<g+3;N++){let R=a[N]*3;l(n[R]+s[0]),l(n[R+1]+s[1]),l(n[R+2]+s[2])}o+=2}return u}function bi(e){let t=gt(e),n=_n(e),a=new Map;if(e.colour){let s=cn(e);n.m=s.m,n.n=s.n,n.step=s.u/s.m}return t.tea?`LUMA    /    ${Yt[e.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${e.lo}\u2013${e.hi} relief | ${e.edge} edge | ${e.band} border
Light     ${t.route.name} | \xD8${e.teaD} body | ${t.tube?"lights inside the ring":e.teaGap+" behind the picture"}

1    Print
${e.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${e.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Hr}
`:e.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Yt[e.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${e.lo}\u2013${e.hi} relief | ${e.edge} edge | ${e.band} border
${e.colour?"CMY grid":"Sampling"}  ${n.m} \xD7 ${n.n} intervals, approx. ${n.step.toFixed(3)} mm | nozzle selection ${e.nozzle} mm
Mesh      ${e.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${e.colour?e.cluster?" | clustered colour dither":" | standard colour dither":""}
${e.colour?"Colour    "+$r(e)+`
White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.
`:""}Housing   ${t.tube?"\xD8"+Jt(t.A*2)+" \xD7 "+Jt(t.zt+3.75):Jt(t.A*2)+" \xD7 "+Jt(t.B*2)+" \xD7 "+Jt(t.F)} without stand
Pattern   ${Un[e.style]} | ${(t.tube?nn:tn)[e.stand]} ${t.tube?"base":"stand"} | clearance ${e.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${e.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+e.cut+" mm marks. "+Math.round(t.total/e.cut)+" intervals. "+Jt(e.length-t.total)+" mm unused. Bend limit "+e.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${jn(e).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${e.x1&&e.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${e.style>=3?(e.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(e.shape===2&&e.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${wr(e)?"The Simple stand requests "+(e.shape===2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${vi(e)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":e.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":e.vertical?"Print upright along the bed Y axis. "+(e.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${e.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${e.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(e,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${e.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":ir(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,u])=>u+" "+s).join(`
`)}
${Qr}
Seat the lead in the bottom notch of the 8.5 mm cover. ${e.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${e.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function kr(){let e=[],t=[],n=0;function a(o){let l=new Uint8Array(o),g=new DataView(l.buffer);return{a:l,int:(f,d)=>g.setUint32(f,d,!0),short:(f,d)=>g.setUint16(f,d,!0)}}function s(o){let l=new fi(o,{level:o.endsWith(".3mf")?1:5}),g=[],f=0;return l.ondata=(d,v,T)=>{if(d)throw d;if(l.size>41e8)throw Error("This mesh exceeds the ZIP entry size. Choose a wider sample spacing.");if(f+=v.length,g.push(v),!T)return;let M=Wt(o);for(let k of[!1,!0]){let F=k?2:0,C=k?46:30,{a:b,int:w,short:z}=a(C+M.length);w(0,k?33639248:67324752),z(4,20),z(4+F,20),z(8+F,8),z(12+F,23952),w(14+F,l.crc),w(18+F,f),w(22+F,l.size),z(26+F,M.length),b.set(M,C),k?(w(42,n),t.push(b)):e.push(b,...g)}n+=30+M.length+f},(d,v=!1)=>l.push(typeof d=="string"?Wt(d):d,v)}let u=(o,l)=>s(o)(l,!0);function p(){let{a:o,int:l,short:g}=a(22);return l(0,101010256),g(8,t.length),g(10,t.length),l(12,t.reduce((f,d)=>f+d.length,0)),l(16,n),new Blob([...e,...t,o],{type:"application/zip"})}return{start:s,add:u,finish:p}}function wi(e){let t=kr();if(e.standOnly)return t;t.add("Assembly.txt",bi(e));let n=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;if(n&&t.add("Assembly_"+n.lang+".txt",n.doc(bi(e))),e.calibration)return t;t.add("Parts.csv",rr(e)),n&&t.add("Parts_"+n.lang+".csv",n.table(rr(e)));let{route:a,tape:s,A:u,B:p}=gt(e);if(a.runs?.length){let o=Math.max(u,p)+3,l='<path d="M0 '+-a.lead.at(-1)[1]+"V"+p+'" stroke="#148881" stroke-width="3"/>';t.add("Installation.svg",'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="'+[-o,-o,2*o,2*o].join(" ")+'">'+globalThis.Wind.diagram(a,s)+l+"</svg>")}return t}function zi(e,t,n){let a=wi(t),s=e.reduce((p,o)=>p+o.mono.t.length,0),u=0;for(let p of e){let o=p.mono.t.length,l="STL \xB7 "+p.name;n(l,u/s);let g=hn(p,d=>n(l,(u+o*.45*d)/s)),f=a.start(yr(p.name)+".stl");for(let d=0;d<g.length;d+=2e6){let v=Math.min(g.length,d+2e6);f(g.subarray(d,v),v===g.length),n("Compressing \xB7 "+p.name,(u+o*(.45+.55*v/g.length))/s)}u+=o}return a.finish()}function qs(e,t){let n=e.nozzle===.2?"0.22":"0.42",a=e.nozzle===.2?"0.25":"0.50",s=u=>t.map(()=>u);return{filament_colour:t,filament_multi_colour:t,filament_colour_type:s("1"),filament_type:s("PLA"),filament_diameter:s("1.75"),filament_is_support:s("0"),filament_soluble:s("0"),filament_map:s("1"),filament_extruder_compatibility:s("0"),filament_settings_id:s("Generic PLA"),filament_density:s(e.x1&&e.nozzle===.2?"1.26":"1.24"),nozzle_diameter:[String(e.nozzle)],extruder_nozzle_diameter:[String(e.nozzle)],single_extruder_multi_material:t.length>1?"1":"0",printer_technology:"FFF",print_sequence:"by layer",layer_height:e.nozzle===.2?"0.1":"0.12",initial_layer_print_height:e.nozzle===.2?"0.1":"0.2",line_width:n,inner_wall_line_width:n,outer_wall_line_width:n,initial_layer_infill_line_width:a,initial_layer_line_width:a,top_surface_line_width:n,internal_solid_infill_line_width:n,sparse_infill_line_width:n,skin_infill_line_width:n,skeleton_infill_line_width:n,support_line_width:n,...t.length>1?{filament_start_gcode:s(""),enable_prime_tower:"1",prime_tower_width:"35",flush_into_infill:"0"}:{},...e.separations&&(e.shape===1||e.h<=144)?{wipe_tower_x:["8"],wipe_tower_y:["206"]}:{}}}function Gs(e,t){if(e.nozzle!==.2||!e.x1){let n=e.nozzle===.2,a=String(e.nozzle);return{printer_model:"Bambu Lab X1 Carbon",printer_variant:a,printer_settings_id:"Bambu Lab X1 Carbon "+a+" nozzle",print_settings_id:n?"0.10mm Standard @BBL X1C 0.2 nozzle":"0.12mm Fine @BBL X1C",filament_ids:t.map(()=>"GFL99"),min_layer_height:[n?"0.04":"0.08"],max_layer_height:[n?"0.14":"0.28"],bed_exclude_area:["0x0","18x0","18x28","0x28"],resolution:"0.012"}}return{printer_model:"Bambu Lab X1 Carbon",printer_variant:"0.2",printer_settings_id:"Bambu Lab X1 Carbon 0.2 nozzle",filament_settings_id:t.map(()=>"Bambu PLA Basic @BBL X1C 0.2 nozzle"),filament_ids:t.map(()=>"GFA00"),print_settings_id:"0.10mm Standard @BBL X1C 0.2 nozzle",min_layer_height:["0.04"],max_layer_height:["0.14"],initial_layer_print_height:"0.1",layer_height:"0.1",outer_wall_line_width:"0.22",inner_wall_line_width:"0.22",line_width:"0.22",top_surface_line_width:"0.22",initial_layer_line_width:"0.25",top_shell_layers:"7",bottom_shell_layers:"5",wall_generator:"classic",bed_exclude_area:["0x0","18x0","18x28","0x28"],resolution:"0.012"}}var Dn=`<?xml version="1.0" encoding="UTF-8"?>
`,yt=(e,t)=>'<metadata key="'+e+'" value="'+t+`"/>
`,Lr=()=>["orca","stl"].includes(globalThis.LumaTarget)?globalThis.LumaTarget:"bambu",Hs=()=>Lr()==="orca"?"OrcaSlicer-2.3.0":"BambuStudio-02.03.00.70";function sn(e,t,n){let a=kr(),s=t.separations?["#FFFFFF","#0086D6","#EC008C","#F4EE2A"]:Gr(t),u="",p=e.find(z=>z.zone==="picture"),o=[...new Set(e.flatMap(z=>z.pieces.map(E=>E.idx)))].sort(),l=t.separations?s:[...new Set(o.map(z=>s[z].toUpperCase()))],g=z=>l.indexOf(s[z].toUpperCase())+1;a.add("[Content_Types].xml",Dn+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="application/octet-stream"/></Types>'),a.add("_rels/.rels",Dn+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),t.standard||a.add("Metadata/project_settings.config",JSON.stringify({name:t.title||"Luma "+Yt[t.shape],printable_area:["0x0","256x0","256x256","0x256"],printable_height:"256",...qs(t,l),...p&&e.length===1?{initial_layer_print_height:"0.1",layer_height:"0.1",wall_loops:"4",enable_support:"0",sparse_infill_density:"100%",sparse_infill_pattern:"zig-zag",line_width:t.nozzle===.2?"0.22":"0.42"}:{},...Gs(t,l)},null,2));let f=a.start("3D/3dmodel.model"),d=t.separations?["White","Cyan","Magenta","Yellow"]:l.map((z,E)=>"Colour "+(E+1));f(Dn+'<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"'+(t.standard?'><metadata name="Application">Luma Studio</metadata>':' xmlns:BambuStudio="http://schemas.bambulab.com/package/2021"><metadata name="Application">'+Hs()+'</metadata><metadata name="BambuStudio:3mfVersion">1</metadata>')+'<metadata name="Title">'+(t.title||"Luma "+Yt[t.shape])+'</metadata><metadata name="Designer">Luma offline studio</metadata><resources><basematerials id="1">'+l.map((z,E)=>'<base name="'+d[E]+'" displaycolor="'+z+'"/>').join("")+`</basematerials>
`);let v=z=>z.make?Math.max(5e4,p?.mono.t.length*.33||1):z.t.length+z.v.length,T=e.reduce((z,E)=>z+E.pieces.reduce((I,N)=>I+v(N),0),0),M=0,k=2,F="",C="",b="",w=Math.ceil(Math.sqrt(e.length));for(let[z,E]of e.entries()){n("3MF \xB7 "+E.name+"  ("+(z+1)+"/"+e.length+")");let I="",N="";for(let L of E.pieces){let h=v(L);L.make&&n("Separating pigments",M/T);let S=L.make?L.make():L;if(!S){M+=h;continue}t.separations&&n("3MF \xB7 "+S.name+" \xB7 "+Math.round(S.t.length/3).toLocaleString()+" triangles");let P=zr(S,E.orient),V=S.t,U="",X=S.name||E.name+" "+g(S.idx),ee=te=>n("Compressing \xB7 "+X,(M+h*te/(P.length+V.length))/T);t.eachPiece?.(S,P,X,g(S.idx)),ee(0),f('<object id="'+k+'" name="'+X+'" type="model" pid="1" pindex="'+(g(S.idx)-1)+`"><mesh><vertices>
`);for(let te=0;te<P.length;te+=3)te&&te%12e4===0&&ee(te),U+='<vertex x="'+qn(P[te])+'" y="'+qn(P[te+1])+'" z="'+qn(P[te+2])+`"/>
`,U.length>256e3&&(f(U),U="");f(U+`</vertices><triangles>
`),U="";for(let te=0;te<V.length;te+=3)te%12e4===0&&ee(P.length+te),U+='<triangle v1="'+V[te]+'" v2="'+V[te+1]+'" v3="'+V[te+2]+`"/>
`,U.length>256e3&&(f(U),U="");f(U+`</triangles></mesh></object>
`),M+=h,I+='<component objectid="'+k+'"/>',N+='<part id="'+k+'" subtype="normal_part">'+yt("name",X)+yt("matrix","1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1")+yt("extruder",g(S.idx))+'<mesh_stat face_count="'+V.length/3+`" edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/></part>
`,k++}f('<object id="'+k+'" type="model" name="'+E.name+'"><components>'+I+`</components></object>
`);let R="";if(t.style>=3&&!t.calibration&&(E.zone==="rim"&&!(t.shape===2&&t.smoothCap)||E.zone==="rear"&&!t.smoothBack)&&(R+=yt("bridge_angle","45")),E.zone==="foot"&&wr(t)&&(R+=yt("enable_support","1")+yt("support_type",wr(t))),E.zone==="light"&&vi(t)&&(R+=yt("enable_support","1")+yt("support_type","normal(auto)")),E.zone==="picture"){let L=t.shape===2||E.orient==="up";R=yt("layer_height",L?"0.12":"0.1")+yt("sparse_infill_density","100%")+yt("sparse_infill_pattern","zig-zag")+yt("seam_position",t.separations&&t.shape!==2?"aligned":"back")+yt("enable_support","0"),E.orient==="up"&&t.brace&&(R+=yt("brim_type","no_brim")),t.separations&&t.shape!==2&&t.nozzle===.2&&(u+='<object id="'+(z+1)+'"><range min_z="1" max_z="'+Math.max(t.hi,t.edge)+'"><option opt_key="extruder">1</option><option opt_key="layer_height">0.04</option></range></object>')}F+='<object id="'+k+'">'+yt("name",E.name)+yt("extruder",g(E.idx))+R+N+`</object>
`;let[$,O,H]=Si(zr(E.mono,E.orient)),G=128+$+z%w*307.2,A=128+O-Math.floor(z/w)*307.2;b+='<item objectid="'+k+'" transform="1 0 0 0 1 0 0 0 1 '+[G,A,H].map(qn).join(" ")+`"/>
`,C+="<plate>"+yt("plater_id",z+1)+yt("plater_name",E.name)+yt("locked","false")+yt("filament_map_mode","Auto For Flush")+"<model_instance>"+yt("object_id",k)+yt("instance_id",0)+yt("identify_id",z+21)+`</model_instance></plate>
`,k++}return f("</resources><build>"+b+"</build></model>",!0),t.standard||(u&&a.add("Metadata/layer_config_ranges.xml",Dn+"<objects>"+u+"</objects>"),a.add("Metadata/model_settings.config",Dn+"<config>"+F+C+"</config>")),a.finish()}function $s(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=t.length>=84?n.getUint32(80,!0):0;if(!a||t.length<84+50*a)throw Error("Empty part.");let s=new Map,u=[],p=new Uint32Array(a*3);for(let o=0,l=84;o<a;o++,l+=50)for(let g=0;g<3;g++){let f=l+12+g*12,d=n.getFloat32(f,!0),v=n.getFloat32(f+4,!0),T=n.getFloat32(f+8,!0),M=d+","+v+","+T,k=s.get(M);k===void 0&&(k=u.length/3,s.set(M,k),u.push(d,v,T)),p[o*3+g]=k}return{v:new Float32Array(u),t:p}}function Mr(e,t,n){let a=e.map(({name:s,zone:u,data:p})=>{let o=$s(p);return{name:s,zone:u==="picture"?"picture":"part",idx:0,orient:"z",mono:o,pieces:[{...o,idx:0}]}});return sn(a,{...Rn,kit:0,style:0,matchBase:!0,brace:!1,title:"Luma "+t},n)}var Zs=`LUMA / colour picture set

STL files hold no colour. This set gives two ways to print the picture in colour in any multi-material slicer.

1. Luma_Colour_Picture.3mf
A standard 3MF with four named colours: White, Cyan, Magenta, Yellow. Open or import it, keep all parts together as one object and assign one filament to each colour.

2. One STL per colour part
Every STL uses the same position. Import all of them together as ONE object with several parts (PrusaSlicer: "multi-part object"; Cura: select all, then Merge models). Assign the filament named in each file name. Do not move a single part.

Printing
Print flat with the smooth side on the bed at 100% scale, in millimetres. 0.10 mm layers, 100% infill. Slot 1 white, 2 cyan, 3 magenta, 4 yellow. The first two layers are white, colour sits in layers 3 to 9, the white relief is above.
Check the sliced layers and the purge tower before printing. No print settings or G-code are included.
`;async function Gn(e,t,n){let a=kr(),s={};a.add("Read_me.txt",Zs);let p=sn(e,{...t,separations:!0,standard:!0,eachPiece:(o,l,g,f)=>{let d=o.t,v=["White","Cyan","Magenta","Yellow"][f-1],T=f+"_"+v+(g===v?"":"_"+yr(g));s[T]=(s[T]||0)+1;let M=new Uint8Array(84+50*d.length/3),k=new DataView(M.buffer);M.set(Wt("LUMA / "+v+" / millimetres")),k.setUint32(80,d.length/3,!0);let F=84;for(let b=0;b<d.length;b+=3){let w=d[b]*3,z=d[b+1]*3,E=d[b+2]*3,I=l[z]-l[w],N=l[z+1]-l[w+1],R=l[z+2]-l[w+2],$=l[E]-l[w],O=l[E+1]-l[w+1],H=l[E+2]-l[w+2],G=N*H-R*O,A=R*$-I*H,L=I*O-N*$,h=Math.sqrt(G*G+A*A+L*L)||1;for(let S of[G/h,A/h,L/h,l[w],l[w+1],l[w+2],l[z],l[z+1],l[z+2],l[E],l[E+1],l[E+2]])k.setFloat32(F,S,!0),F+=4;F+=2}let C=a.start(T+(s[T]>1?"_"+s[T]:"")+".stl");for(let b=0;b<M.length;b+=2e6){let w=Math.min(M.length,b+2e6);C(M.subarray(b,w),w===M.length)}}},n);return a.add("Luma_Colour_Picture.3mf",new Uint8Array(await p.arrayBuffer())),a.finish()}async function yi(e,t,n){let a=wi(t);for(let[s,u]of e.entries()){n("Packing "+u.name,s/e.length);let p=new Uint8Array(await sn([u],{...t,separations:!1},(o,l=0)=>n(o,(s+l)/e.length)).arrayBuffer());a.add(yr(u.name)+".3mf",p)}return a.finish()}function Ys(e){if(!globalThis.LumaSettings.supportsColour(e))throw Error("Colour needs a flat print. Choose a flat Photo art shape or Portal.");let t={...e};if(globalThis.LumaSettings.readColour({...e,colour:!0},t),!Number.isFinite(e.w)||!Number.isFinite(e.h)||e.w<80||e.w>350||e.h<80||e.h>350||e.low<1||e.high<e.low+.4)throw Error("Review colour thickness and dimensions.");return{...Rn,...t,shape:0,w:e.w,h:e.h,colour:1,vertical:!1,brace:!1,lo:e.low,hi:e.high,edge:e.high,band:2,compact:!0,cluster:!1,separations:!0}}function Js(e,t,n,a){let s=Ys(t);if(!Array.isArray(n)||n.length<4||n.length>1200||n.some(g=>g.length!==2||g.some(f=>!Number.isFinite(f))))throw Error("Invalid picture outline.");let u=new Uint8Array(a.w*a.h*3);for(let g=0;g<a.h;g++)for(let f=0;f<a.w;f++){let d=2/s.w+f/(a.w-1)*(1-4/s.w),v=2/s.h+g/(a.h-1)*(1-4/s.h),T=4*(Math.round(d*(a.w-1))+a.w*Math.round(v*(a.h-1)));u.set(a.rgba.subarray(T,T+3),3*(f+g*a.w))}let p=On({...s,colourOutline:n},{w:a.w,h:a.h,rgb:u},!1,!0),o=new e.CrossSection([n],"EvenOdd").extrude(s.high+2).translate([0,0,gt(s).D-1]),l=[];for(let g of p.pieces){if(g.idx!==0){l.push(g);continue}let f=new e.Manifold(new e.Mesh({numProp:3,vertProperties:g.v,triVerts:g.t})),d=f.intersect(o);if(d.status()!=="NoError")throw Error("Unable to trim the white relief. Review the outline.");if(d.volume()>0){let v=d.getMesh();l.push({...g,v:v.vertProperties,t:v.triVerts})}d.delete(),f.delete()}if(o.delete(),!l.some(g=>g.idx===0))throw Error("Empty picture outline.");return{p:s,q:{...p,name:"Gallery lithophane",pieces:l}}}function ki(e,t,n,a,s){let{p:u,q:p}=Js(e,t,n,a);return Lr()==="stl"?Gn([p],u,s):sn([p],u,s)}globalThis.LUMA_LANG=String.raw`
Share|Partager|Teilen
Share and my designs|Partager et mes designs|Teilen und meine Designs
Share and keep|Partager et conserver|Teilen und behalten
Close share|Fermer le partage|Teilen schließen
Share this design|Partager ce design|Dieses Design teilen
The link opens this design in the studio. Your photo is not included.|Le lien ouvre ce design dans le studio. Votre photo n’est pas incluse.|Der Link öffnet dieses Design im Studio. Ihr Foto ist nicht enthalten.
Copy share link|Copier le lien de partage|Link zum Teilen kopieren
Share link|Lien de partage|Link zum Teilen
My designs|Mes designs|Meine Designs
Kept on this device only, without photos. Up to 12 designs.|Conservés uniquement sur cet appareil, sans photos. Jusqu’à 12 designs.|Nur auf diesem Gerät gespeichert, ohne Fotos. Bis zu 12 Designs.
Keep this design|Conserver ce design|Dieses Design behalten
No designs kept yet.|Aucun design conservé pour l’instant.|Noch keine Designs gespeichert.
Link copied. Your photo is not included.|Lien copié. Votre photo n’est pas incluse.|Link kopiert. Ihr Foto ist nicht enthalten.
Copy the link above. Your photo is not included.|Copiez le lien ci-dessus. Votre photo n’est pas incluse.|Kopieren Sie den Link oben. Ihr Foto ist nicht enthalten.
Kept on this device.|Conservé sur cet appareil.|Auf diesem Gerät gespeichert.
This browser could not keep the design.|Ce navigateur n’a pas pu conserver le design.|Dieser Browser konnte das Design nicht speichern.
Shared design opened. Add your own photo under Picture.|Design partagé ouvert. Ajoutez votre photo sous Image.|Geteiltes Design geöffnet. Fügen Sie unter Bild Ihr eigenes Foto hinzu.
This shared link could not be opened.|Ce lien de partage n’a pas pu être ouvert.|Dieser geteilte Link konnte nicht geöffnet werden.
Wait for the preview to finish, then try again.|Attendez la fin de l’aperçu, puis réessayez.|Warten Sie, bis die Vorschau fertig ist, und versuchen Sie es erneut.
Delete|Supprimer|Löschen
Skip to settings|Aller aux réglages|Zu den Einstellungen springen
Send your order request|Envoyez votre demande de commande|Senden Sie Ihre Bestellanfrage
Your name|Votre nom|Ihr Name
Email address|Adresse e-mail|E-Mail-Adresse
Message (optional)|Message (facultatif)|Nachricht (optional)
Which files help us most?|Quels fichiers nous aident le plus ?|Welche Dateien helfen uns am meisten?
Best: your final design as a Bambu Studio project (.3mf). A print-ready file speeds up production.|L’idéal : votre design final sous forme de projet Bambu Studio (.3mf). Un fichier prêt à imprimer accélère la production.|Am besten: Ihr fertiges Design als Bambu-Studio-Projekt (.3mf). Eine druckfertige Datei beschleunigt die Fertigung.
Not sure? Send us your original photo and we prepare the design for you.|Un doute ? Envoyez-nous votre photo originale et nous préparons le design pour vous.|Nicht sicher? Senden Sie uns Ihr Originalfoto und wir bereiten das Design für Sie vor.
We always send you the final design to approve before we print.|Nous vous envoyons toujours le design final pour validation avant d’imprimer.|Wir senden Ihnen das endgültige Design immer zur Freigabe, bevor wir drucken.
Attached to this request|Joint à cette demande|Dieser Anfrage beigefügt
Your design settings|Les réglages de votre design|Ihre Designeinstellungen
Attached automatically.|Joints automatiquement.|Automatisch beigefügt.
Your original photo|Votre photo originale|Ihr Originalfoto
Attached. Untick to keep it on your device.|Jointe. Décochez pour la garder sur votre appareil.|Beigefügt. Haken entfernen, um es auf Ihrem Gerät zu behalten.
Bambu Studio project (.3mf)|Projet Bambu Studio (.3mf)|Bambu-Studio-Projekt (.3mf)
Optional. Download it in the Print step, then add it here.|Facultatif. Téléchargez-le à l’étape Impression, puis ajoutez-le ici.|Optional. Laden Sie es im Schritt Drucken herunter und fügen Sie es hier hinzu.
Add file|Ajouter un fichier|Datei hinzufügen
Remove file|Retirer le fichier|Datei entfernen
Please choose a .3mf project file.|Veuillez choisir un fichier de projet .3mf.|Bitte wählen Sie eine .3mf-Projektdatei.
This file is larger than 25 MB. Please send it by email instead.|Ce fichier dépasse 25 Mo. Veuillez plutôt l’envoyer par e-mail.|Diese Datei ist größer als 25 MB. Bitte senden Sie sie stattdessen per E-Mail.
I have read the privacy policy and agree that my details and files are used to answer my request.|J’ai lu la politique de confidentialité et j’accepte que mes coordonnées et mes fichiers soient utilisés pour répondre à ma demande.|Ich habe die Datenschutzerklärung gelesen und bin einverstanden, dass meine Angaben und Dateien zur Beantwortung meiner Anfrage verwendet werden.
I accept the order terms. My request is free and non-binding.|J’accepte les conditions de commande. Ma demande est gratuite et sans engagement.|Ich akzeptiere die Bestellbedingungen. Meine Anfrage ist kostenlos und unverbindlich.
Privacy policy ↗|Politique de confidentialité ↗|Datenschutzerklärung ↗
Order terms ↗|Conditions de commande ↗|Bestellbedingungen ↗
Imprint ↗|Mentions légales ↗|Impressum ↗
Tick both boxes to continue.|Cochez les deux cases pour continuer.|Bitte beide Kästchen ankreuzen, um fortzufahren.
Your details and the files listed above are sent to us and stored to answer your request. Nothing is charged.|Vos coordonnées et les fichiers indiqués ci-dessus nous sont envoyés et conservés pour répondre à votre demande. Rien n’est facturé.|Ihre Angaben und die oben genannten Dateien werden an uns gesendet und gespeichert, um Ihre Anfrage zu beantworten. Es wird nichts berechnet.
Send order request|Envoyer la demande de commande|Bestellanfrage senden
Request sent|Demande envoyée|Anfrage gesendet
Your reference is|Votre référence est|Ihre Referenz lautet
. Keep it for your records. We will reply by email with your personal quote.|. Conservez-la. Nous vous répondrons par e-mail avec votre devis personnel.|. Bewahren Sie sie auf. Wir antworten per E-Mail mit Ihrem persönlichen Angebot.
Or use an email draft ↗|Ou utiliser un brouillon d’e-mail ↗|Oder einen E-Mail-Entwurf verwenden ↗
The email draft opens in your mail program. Add your files yourself.|Le brouillon s’ouvre dans votre messagerie. Ajoutez vos fichiers vous-même.|Der Entwurf öffnet sich in Ihrem E-Mail-Programm. Fügen Sie Ihre Dateien selbst hinzu.
Please enter your name.|Veuillez saisir votre nom.|Bitte geben Sie Ihren Namen ein.
Please enter a valid email address.|Veuillez saisir une adresse e-mail valide.|Bitte geben Sie eine gültige E-Mail-Adresse ein.
We could not send the request. Please try again, or use the email draft below.|Nous n’avons pas pu envoyer la demande. Réessayez ou utilisez le brouillon d’e-mail ci-dessous.|Die Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder nutzen Sie den E-Mail-Entwurf unten.
Export centre|Centre d’export|Export-Zentrale
Choose your slicer. The steps and the main download follow it.|Choisissez votre trancheur. Les étapes et le téléchargement principal s’y adaptent.|Wählen Sie Ihren Slicer. Die Schritte und der Hauptdownload richten sich danach.
Slicer|Trancheur|Slicer
Other slicer|Autre trancheur|Anderer Slicer
Before you download|Avant de télécharger|Vor dem Herunterladen
Download the 3MF project and open it with File → Open Project.|Téléchargez le projet 3MF et ouvrez-le avec Fichier → Ouvrir un projet.|Laden Sie das 3MF-Projekt herunter und öffnen Sie es über Datei → Projekt öffnen.
Select your installed printer and filament. Keep the scale at 100%.|Sélectionnez votre imprimante et votre filament. Conservez l’échelle à 100 %.|Wählen Sie Ihren Drucker und Ihr Filament. Behalten Sie den Maßstab 100 % bei.
Slice the plate and check the preview layer by layer before printing.|Tranchez le plateau et vérifiez l’aperçu couche par couche avant d’imprimer.|Slicen Sie die Platte und prüfen Sie die Vorschau Schicht für Schicht vor dem Druck.
Download the same 3MF project and open it in OrcaSlicer with File → Open Project.|Téléchargez le même projet 3MF et ouvrez-le dans OrcaSlicer avec Fichier → Ouvrir un projet.|Laden Sie dasselbe 3MF-Projekt herunter und öffnen Sie es in OrcaSlicer über Datei → Projekt öffnen.
The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.|Le projet demande les réglages de la Bambu Lab X1 Carbon. Sélectionnez votre imprimante et votre filament, puis confirmez la hauteur de couche et les supports.|Das Projekt fordert Einstellungen für den Bambu Lab X1 Carbon an. Wählen Sie Ihren eigenen Drucker und Ihr Filament und bestätigen Sie Schichthöhe und Stützen.
Download the complete STL kit and import the parts at 100% scale in millimetres.|Téléchargez le kit STL complet et importez les pièces à l’échelle 100 % en millimètres.|Laden Sie das vollständige STL-Kit herunter und importieren Sie die Teile im Maßstab 100 % in Millimetern.
Use the settings in the build notes. Enable supports where the notes ask for them.|Utilisez les réglages des notes de montage. Activez les supports là où les notes le demandent.|Verwenden Sie die Einstellungen aus den Bauhinweisen. Aktivieren Sie Stützen, wo die Hinweise es verlangen.
Print the fit test first, then the remaining parts.|Imprimez d’abord le test d’ajustement, puis les autres pièces.|Drucken Sie zuerst die Passprobe, dann die übrigen Teile.
Download the STL parts and add them to a plate. A colour picture 3MF opens with File → Open Project.|Téléchargez les pièces STL et ajoutez-les à un plateau. Un 3MF d’image couleur s’ouvre avec Fichier → Ouvrir un projet.|Laden Sie die STL-Teile herunter und legen Sie sie auf eine Platte. Ein Farbbild-3MF öffnen Sie über Datei → Projekt öffnen.
Print the picture with 100% infill and fine layers. Keep the scale at 100%.|Imprimez l’image avec un remplissage de 100 % et des couches fines. Conservez l’échelle à 100 %.|Drucken Sie das Bild mit 100 % Füllung und feinen Schichten. Behalten Sie den Maßstab 100 % bei.
Download the STL parts and add them to a plate. A colour picture 3MF opens in OrcaSlicer with File → Open Project.|Téléchargez les pièces STL et ajoutez-les à un plateau. Un 3MF d’image couleur s’ouvre dans OrcaSlicer avec Fichier → Ouvrir un projet.|Laden Sie die STL-Teile herunter und legen Sie sie auf eine Platte. Ein Farbbild-3MF öffnen Sie in OrcaSlicer über Datei → Projekt öffnen.
Select your own printer and filament. Print the picture with 100% infill and fine layers.|Sélectionnez votre imprimante et votre filament. Imprimez l’image avec un remplissage de 100 % et des couches fines.|Wählen Sie Ihren eigenen Drucker und Ihr Filament. Drucken Sie das Bild mit 100 % Füllung und feinen Schichten.
Download the STL parts and import them at 100% scale in millimetres.|Téléchargez les pièces STL et importez-les à l’échelle 100 % en millimètres.|Laden Sie die STL-Teile herunter und importieren Sie sie im Maßstab 100 % in Millimetern.
Print the picture with 100% infill and fine layers. Colour pictures need a 3MF project and four filament slots.|Imprimez l’image avec un remplissage de 100 % et des couches fines. Les images couleur nécessitent un projet 3MF et quatre emplacements de filament.|Drucken Sie das Bild mit 100 % Füllung und feinen Schichten. Farbbilder benötigen ein 3MF-Projekt und vier Filament-Slots.
Download the 3MF project. It is prepared for Bambu Studio: open it with File → Open Project.|Téléchargez le projet 3MF. Il est préparé pour Bambu Studio : ouvrez-le avec Fichier → Ouvrir un projet.|Laden Sie das 3MF-Projekt herunter. Es ist für Bambu Studio vorbereitet: Öffnen Sie es über Datei → Projekt öffnen.
Download the 3MF project. It is prepared for OrcaSlicer: open it with File → Open Project.|Téléchargez le projet 3MF. Il est préparé pour OrcaSlicer : ouvrez-le avec Fichier → Ouvrir un projet.|Laden Sie das 3MF-Projekt herunter. Es ist für OrcaSlicer vorbereitet: Öffnen Sie es über Datei → Projekt öffnen.
Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.|Utilisez les réglages des notes de montage. Activez les supports là où les notes le demandent. Le STL ne contient pas de couleur : une image couleur se télécharge comme un lot couleur avec un 3MF standard et un STL par couleur.|Verwenden Sie die Einstellungen aus den Bauhinweisen. Aktivieren Sie Stützen, wo die Hinweise es verlangen. STL enthält keine Farbe: Ein Farbbild wird als Farbset mit einem Standard-3MF und einer STL je Farbe heruntergeladen.
Download the STL parts and add them to a plate. A colour picture 3MF is prepared for Bambu Studio: open it with File → Open Project.|Téléchargez les pièces STL et ajoutez-les à un plateau. Un 3MF d’image couleur est préparé pour Bambu Studio : ouvrez-le avec Fichier → Ouvrir un projet.|Laden Sie die STL-Teile herunter und legen Sie sie auf eine Platte. Ein Farbbild-3MF ist für Bambu Studio vorbereitet: Öffnen Sie es über Datei → Projekt öffnen.
Download the STL parts and add them to a plate. A colour picture 3MF is prepared for OrcaSlicer and opens in OrcaSlicer with File → Open Project.|Téléchargez les pièces STL et ajoutez-les à un plateau. Un 3MF d’image couleur est préparé pour OrcaSlicer et s’ouvre dans OrcaSlicer avec Fichier → Ouvrir un projet.|Laden Sie die STL-Teile herunter und legen Sie sie auf eine Platte. Ein Farbbild-3MF ist für OrcaSlicer vorbereitet und lässt sich in OrcaSlicer über Datei → Projekt öffnen öffnen.
Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.|Imprimez l’image avec un remplissage de 100 % et des couches fines. Le STL ne contient pas de couleur : une image couleur se télécharge comme un lot couleur avec un 3MF standard et un STL par couleur.|Drucken Sie das Bild mit 100 % Füllung und feinen Schichten. STL enthält keine Farbe: Ein Farbbild wird als Farbset mit einem Standard-3MF und einer STL je Farbe heruntergeladen.
Colour picture set (ZIP)|Lot image couleur (ZIP)|Farbbild-Set (ZIP)
Download colour set|Télécharger le lot couleur|Farbset herunterladen
Preparing colour set…|Préparation du lot couleur…|Farbset wird vorbereitet…
A standard 3MF with four named colours and one STL per colour part, with a read-me. Import the parts together as one object and assign white, cyan, magenta and yellow.|Un 3MF standard avec quatre couleurs nommées et un STL par pièce de couleur, avec une notice. Importez les pièces ensemble comme un seul objet et attribuez blanc, cyan, magenta et jaune.|Ein Standard-3MF mit vier benannten Farben und eine STL je Farbteil, mit Hinweisen. Importieren Sie die Teile gemeinsam als ein Objekt und weisen Sie Weiß, Cyan, Magenta und Gelb zu.
Checked with OrcaSlicer 2.4.2. No G-code is included.|Vérifié avec OrcaSlicer 2.4.2. Aucun G-code n’est inclus.|Geprüft mit OrcaSlicer 2.4.2. Es ist kein G-Code enthalten.
A sample picture is in use. Add your own photo under Picture.|Une image d’exemple est utilisée. Ajoutez votre photo sous Image.|Ein Beispielbild wird verwendet. Fügen Sie unter Bild Ihr eigenes Foto hinzu.
Reopen your original photo under Picture.|Rouvrez votre photo d’origine sous Image.|Öffnen Sie Ihr Originalfoto unter Bild erneut.
Your photo is in place.|Votre photo est en place.|Ihr Foto ist eingesetzt.
A fit warning is open. Review it before printing.|Un avertissement d’ajustement est ouvert. Vérifiez-le avant d’imprimer.|Eine Passwarnung ist offen. Prüfen Sie sie vor dem Druck.
No fit warnings.|Aucun avertissement d’ajustement.|Keine Passwarnungen.
Size {}|Taille {}|Größe {}
Luma Studio home|Accueil Luma Studio|Luma Studio Startseite
Next: {}|Suivant : {}|Weiter: {}
Previous: {}|Précédent : {}|Zurück: {}
Steps|Étapes|Schritte
Continue where you left off?|Reprendre là où vous vous étiez arrêté ?|Dort weitermachen, wo Sie aufgehört haben?
Start new|Nouveau design|Neu beginnen
Continue|Continuer|Weiter
Saved design|Design enregistré|Gespeichertes Design
Dark mode|Mode sombre|Dunkler Modus
Light mode|Mode clair|Heller Modus
Image spacing|Espacement de l’image|Bildabstand
CMY + white picture 3MF|Image CMY + blanc 3MF|CMY + Weiß Bild-3MF
Print sections|Sections d’impression|Druckbereiche
Print files|Fichiers d’impression|Druckdateien
Assembly|Montage|Zusammenbau
Colour print ready|Impression couleur prête|Farbdruck bereit
Close colour download|Fermer le téléchargement couleur|Farbdownload schließen
Download colour 3MF|Télécharger le 3MF couleur|Farb-3MF herunterladen
Picture test STL|STL de test de l’image|Bild-Test-STL
Download the complete 3MF project. It is prepared for Bambu Studio: open it with File → Open Project. Every part download is a 3MF too.|Téléchargez le projet 3MF complet. Il est préparé pour Bambu Studio : ouvrez-le avec Fichier → Ouvrir un projet. Chaque pièce se télécharge aussi en 3MF.|Laden Sie das vollständige 3MF-Projekt herunter. Es ist für Bambu Studio vorbereitet: Öffnen Sie es mit Datei → Projekt öffnen. Auch jedes Einzelteil wird als 3MF geladen.
Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File → Open Project. Every part download is a 3MF too.|Téléchargez le projet 3MF complet. Il est préparé pour OrcaSlicer : ouvrez-le avec Fichier → Ouvrir un projet. Chaque pièce se télécharge aussi en 3MF.|Laden Sie das vollständige 3MF-Projekt herunter. Es ist für OrcaSlicer vorbereitet: Öffnen Sie es mit Datei → Projekt öffnen. Auch jedes Einzelteil wird als 3MF geladen.
Complete 3MF project for Bambu Studio|Projet 3MF complet pour Bambu Studio|Vollständiges 3MF-Projekt für Bambu Studio
Complete 3MF project for OrcaSlicer|Projet 3MF complet pour OrcaSlicer|Vollständiges 3MF-Projekt für OrcaSlicer
Preparing 3MF project…|Préparation du projet 3MF…|3MF-Projekt wird vorbereitet…
Preparing 3MF project|Préparation du projet 3MF|3MF-Projekt wird vorbereitet
Unable to prepare the 3MF project. Review the design and try again.|Impossible de préparer le projet 3MF. Vérifiez le design et réessayez.|Das 3MF-Projekt konnte nicht vorbereitet werden. Prüfen Sie das Design und versuchen Sie es erneut.
3MF project saved. Open it in Bambu Studio with File → Open Project.|Projet 3MF enregistré. Ouvrez-le dans Bambu Studio avec Fichier → Ouvrir un projet.|3MF-Projekt gespeichert. Öffnen Sie es in Bambu Studio mit Datei → Projekt öffnen.
3MF project saved. Open it in OrcaSlicer with File → Open Project.|Projet 3MF enregistré. Ouvrez-le dans OrcaSlicer avec Fichier → Ouvrir un projet.|3MF-Projekt gespeichert. Öffnen Sie es in OrcaSlicer mit Datei → Projekt öffnen.
One plate: the picture.|Un plateau : l’image.|Eine Platte: das Bild.
Two plates: picture and frame.|Deux plateaux : image et cadre.|Zwei Platten: Bild und Rahmen.
Two plates: picture and stand.|Deux plateaux : image et support.|Zwei Platten: Bild und Ständer.
Three plates: picture, frame and stand.|Trois plateaux : image, cadre et support.|Drei Platten: Bild, Rahmen und Ständer.
One plate: the stand.|Un plateau : le support.|Eine Platte: der Ständer.
Two plates: frame and stand.|Deux plateaux : cadre et support.|Zwei Platten: Rahmen und Ständer.
One plate: the frame.|Un plateau : le cadre.|Eine Platte: der Rahmen.
The picture is set to fine layers and 100% infill.|L’image est réglée sur des couches fines et un remplissage à 100 %.|Das Bild ist auf feine Schichten und 100 % Füllung eingestellt.
The LED screw frame and back plate download as their own 3MF project under Frame.|Le cadre vissé LED et la plaque arrière se téléchargent comme projet 3MF séparé sous Cadre.|LED-Schraubrahmen und Rückplatte werden unter Rahmen als eigenes 3MF-Projekt geladen.
Picture test 3MF|3MF de test de l’image|Bild-Test-3MF
Download test 3MF|Télécharger le 3MF de test|Test-3MF herunterladen
Export insert 3MF|Exporter le 3MF de l’image|3MF des Einsatzes exportieren
Preparing 3MF…|Préparation du 3MF…|3MF wird vorbereitet…
Export shade test 3MF|Exporter le test 3MF de l’abat-jour|Schirm-Test-3MF exportieren
Frame files and settings|Fichiers et réglages du cadre|Rahmendateien und Einstellungen
Stand files and settings|Fichiers et réglages du support|Ständerdateien und Einstellungen
Lighting fit tests|Tests d’ajustement de l’éclairage|Beleuchtungs-Passtests
Frame settings|Réglages du cadre|Rahmeneinstellungen
Stand settings|Réglages du support|Ständereinstellungen
Lighting settings|Réglages de l’éclairage|Beleuchtungseinstellungen
Shape settings|Réglages de la forme|Formeinstellungen
Colour needs a flat print|La couleur nécessite une impression à plat|Farbe erfordert einen flachen Druck
Colour needs a flat print. Choose a flat Photo art shape or Portal. Curved shades and Bend stay monochrome.|La couleur nécessite une impression à plat. Choisissez une forme plate d’Art photo ou Portal. Les abat-jour courbes et Courbe restent monochromes.|Farbe erfordert einen flachen Druck. Wählen Sie eine flache Fotokunst-Form oder Portal. Gekrümmte Schirme und Bend bleiben einfarbig.
This lamp has no separate printable frame. Its silhouette is edited under Shape.|Cette lampe n’a pas de cadre imprimable séparé. Modifiez sa silhouette dans Forme.|Diese Lampe hat keinen separat druckbaren Rahmen. Ihre Silhouette wird unter Form bearbeitet.
A separate stand is not available for this hanging or wall-mounted design.|Ce modèle suspendu ou mural ne propose pas de support séparé.|Für diesen Hänge- oder Wandentwurf ist kein separater Ständer verfügbar.
Print the picture, frame and stand separately. Test fit and stability before installing the light.|Imprimez l’image, le cadre et le support séparément. Testez l’ajustement et la stabilité avant d’installer la lumière.|Bild, Rahmen und Ständer separat drucken. Passung und Stabilität vor Einbau des Lichts prüfen.
For LED-lit Photo art, use the matching M3 screw frame and LED back plate. Keep the rear open for daylight and LED tea lights.|Pour Art photo éclairé par LED, utilisez le cadre vissé M3 et la plaque arrière LED correspondants. Laissez le dos ouvert pour la lumière du jour et les bougies LED.|Für LED-beleuchtete Fotokunst den passenden M3-Schraubrahmen und die LED-Rückplatte verwenden. Bei Tageslicht und LED-Teelichtern die Rückseite offen lassen.
Print flat. White, cyan, magenta and yellow use four filament slots. Open the 3MF as a project and keep all parts together. Check sliced layers and purge tower space at 100% scale. STL retains only the monochrome relief.|Imprimez à plat. Blanc, cyan, magenta et jaune utilisent quatre emplacements de filament. Ouvrez le 3MF comme projet et gardez les pièces ensemble. Vérifiez les couches et la tour de purge à l’échelle 100 %. Le STL conserve uniquement le relief monochrome.|Flach drucken. Weiß, Cyan, Magenta und Gelb verwenden vier Filamentplätze. 3MF als Projekt öffnen und alle Teile zusammenhalten. Schichten und Platz für den Spülturm bei 100 % Maßstab prüfen. STL enthält nur das einfarbige Relief.
Open as a project. White, cyan, magenta and yellow use four slots. Keep all parts together and check sliced layers and the purge tower before printing.|Ouvrez comme projet. Blanc, cyan, magenta et jaune utilisent quatre emplacements. Gardez les pièces ensemble et vérifiez les couches et la tour de purge avant d’imprimer.|Als Projekt öffnen. Weiß, Cyan, Magenta und Gelb verwenden vier Plätze. Alle Teile zusammenhalten und Schichten sowie Spülturm vor dem Druck prüfen.
Portal offers a flat colour picture 3MF. Its decorative frame is a preview concept, not a printable assembly.|Portal propose une image couleur plate en 3MF. Son cadre décoratif est un concept de prévisualisation, pas un ensemble imprimable.|Portal bietet ein flaches Farbbild als 3MF. Sein dekorativer Rahmen ist ein Vorschaukonzept, keine druckbare Baugruppe.
Use Edit as a custom shade for a monochrome shell test STL.|Utilisez Modifier comme abat-jour personnalisé pour un STL de test monochrome.|Für ein einfarbiges Schirm-Test-STL „Als individuellen Schirm bearbeiten“ verwenden.
Test with the actual filament and light. Physical fit, electrical and thermal safety require hands-on checks.|Testez avec le filament et la lumière réels. L’ajustement et la sécurité électrique et thermique nécessitent des contrôles pratiques.|Mit tatsächlichem Filament und Licht testen. Physische Passung sowie elektrische und thermische Sicherheit erfordern praktische Prüfungen.
Turn count|Nombre de tours|Anzahl der Windungen
Auto count|Nombre automatique|Automatische Anzahl
Choose count|Choisir le nombre|Anzahl wählen
Selected turns|Tours choisis|Gewählte Windungen
Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.|Les spirales comptent des tours complets. Le serpentin compte les virages aller-retour. Le nombre choisi doit tenir dans le modèle et la longueur disponible.|Spiral- und Turmverläufe zählen volle Windungen. Serpentinen zählen die Wendebögen. Die gewählte Anzahl muss zum Streifen und Entwurf passen.
Frameless|Sans cadre|Rahmenlos
Frame and stand colour|Couleur du cadre et du support|Rahmen- und Ständerfarbe
Frame + stand|Cadre + support|Rahmen + Ständer
Open · M3 screws|Ouvert · vis M3|Offen · M3-Schrauben
Open frame · LED tea light|Cadre ouvert · bougie LED|Offener Rahmen · LED-Teelicht
Open-frame picture|Image avec cadre ouvert|Bild mit offenem Rahmen
Frameless uses LED tea lights. USB lights require a frame.|Sans cadre, utilisez des bougies LED. Les lumières USB nécessitent un cadre.|Ohne Rahmen werden LED-Teelichter verwendet. USB-Lichter benötigen einen Rahmen.
The selected frame stays in place when you change lighting.|Le cadre choisi est conservé lorsque vous changez l’éclairage.|Der gewählte Rahmen bleibt beim Wechsel der Beleuchtung erhalten.
USB lights require a frame|Les lumières USB nécessitent un cadre|USB-Lichter benötigen einen Rahmen
The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.|Le cadre ouvert maintient l’image avec des vis M3. Sans capot USB ni câble. Le support pour bougie LED s’adapte au cadre.|Der offene Rahmen hält das Bild mit M3-Schrauben. Keine USB-Abdeckung oder Kabel. Der Teelichtständer passt zum Rahmen.
The stand seat follows the selected open frame.|Le logement du support suit le cadre ouvert choisi.|Der Ständersitz folgt dem ausgewählten offenen Rahmen.
The open frame sits in its matching tea-light stand.|Le cadre ouvert repose dans son support adapté pour bougie LED.|Der offene Rahmen sitzt im passenden Teelichtständer.
The open frame and stand follow the picture size. Reprint matching parts after changing the edge.|Le cadre ouvert et le support suivent la taille de l’image. Réimprimez les pièces correspondantes après toute modification du bord.|Offener Rahmen und Ständer folgen der Bildgröße. Nach einer Randänderung passende Teile neu drucken.
Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.|Imprimez le cadre et le support, posez les inserts et vérifiez les vis. Contrôlez la stabilité avant utilisation.|Rahmen und Ständer drucken, Einsätze montieren und Schraubeneingriff prüfen. Vor Gebrauch Stabilität prüfen.
Frame + stand + picture 3MF|Cadre + support + image 3MF|Rahmen + Ständer + Bild 3MF
Frame + stand 3MF|Cadre + support 3MF|Rahmen + Ständer 3MF
Edit stand ↗|Modifier le support ↗|Ständer bearbeiten ↗
Edit stand finish ↗|Modifier la finition du support ↗|Ständeroberfläche bearbeiten ↗
Stand colour|Couleur du support|Ständerfarbe
LED tea-light ring base|Base annulaire pour bougie LED|Ringfuß für LED-Teelicht
The ring seat follows the picture diameter.|Le logement annulaire suit le diamètre de l’image.|Der Ringsitz folgt dem Bilddurchmesser.
The slot follows the picture width and edge thickness.|La rainure suit la largeur de l’image et l’épaisseur de son bord.|Die Nut folgt der Bildbreite und Randstärke.
The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.|Le porte-bougie remplace le support USB. Réglez sa taille dans Forme et les lumières dans Éclairage.|Der Teelichthalter ersetzt den USB-Ständer. Größe unter Form und Lichter unter Beleuchtung einstellen.
The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.|Le support pour bougie LED utilise une couleur unie de filament. Les textures du cadre et les réglages du capot arrière ne s’appliquent pas.|Der Teelichtständer verwendet eine einfarbige Filamentfarbe. Rahmentexturen und Rückwand-Einstellungen gelten hier nicht.
Use translucent white for the picture.|Utilisez du blanc translucide pour l’image.|Für das Bild durchscheinendes Weiß verwenden.
The stand seat follows the picture edge thickness. Reprint the stand after changing it.|Le logement du support suit l’épaisseur du bord de l’image. Réimprimez le support après toute modification.|Der Ständersitz folgt der Bildrandstärke. Nach einer Änderung den Ständer neu drucken.
Estimate|Estimation|Kostenschätzung
Rough estimate|Estimation approximative|Grobe Schätzung
Rough estimate – {}|Estimation approximative – {}|Grobe Schätzung – {}
Known subtotal|Sous-total connu|Bekannte Zwischensumme
Parts|Pièces|Teile
Guide|Guide|Anleitung
Open|Ouvrir|Öffnen
Save design|Enregistrer|Entwurf speichern
Lamps|Lampes|Lampen
Photo art|Art photo|Fotokunst
Simple DIY|DIY simple|Einfach selbermachen
Shape|Forme|Form
Picture|Image|Bild
Frame|Cadre|Rahmen
Stand|Support|Ständer
Lighting|Éclairage|Beleuchtung
Made to order|Fabriqué sur commande|Auf Bestellung gefertigt
Designed by you, handmade by us.|Conçu par vous, fabriqué à la main par nous.|Von Ihnen entworfen, von uns handgefertigt.
This is a rough, non-binding estimate. Send us your files: we check them and then give you the final cost, before you decide. Shipping is extra.|Ceci est une estimation approximative et sans engagement. Envoyez-nous vos fichiers : nous les vérifions puis vous indiquons le prix final avant que vous décidiez. Frais de port en sus.|Dies ist eine grobe, unverbindliche Schätzung. Schicken Sie uns Ihre Dateien: Wir prüfen sie und nennen Ihnen dann den Endpreis, bevor Sie sich entscheiden. Versand kommt hinzu.
Have a different budget? Your suggested price in € (optional)|Un autre budget ? Votre prix proposé en € (facultatif)|Anderes Budget? Ihr Preisvorschlag in € (optional)
Too big to order|Trop grand pour être commandé|Zu groß zum Bestellen
See size limit|Voir la taille maximale|Größenlimit ansehen
Checking size|Vérification de la taille|Größe wird geprüft
Checking the size of your design…|Vérification de la taille de votre modèle…|Die Größe Ihres Entwurfs wird geprüft…
We print orders up to {} cm in any direction. This design is {} cm (width × height × depth). Make it smaller to order it. Your own DIY files have no size limit.|Nous imprimons les commandes jusqu’à {} cm dans chaque direction. Ce modèle mesure {} cm (largeur × hauteur × profondeur). Réduisez-le pour le commander. Vos propres fichiers DIY n’ont aucune limite de taille.|Wir drucken Bestellungen bis {} cm in jeder Richtung. Dieser Entwurf misst {} cm (Breite × Höhe × Tiefe). Verkleinern Sie ihn, um ihn zu bestellen. Ihre eigenen DIY-Dateien haben keine Größenbegrenzung.
Individual quote|Devis personnalisé|Individuelles Angebot
Request an individual quote|Demander un devis personnalisé|Individuelles Angebot anfragen
View estimate|Voir l’estimation|Schätzung ansehen
← Keep designing|← Continuer la conception|← Weiter gestalten
Hello,|Bonjour,|Hallo,
Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?|Pourriez-vous vérifier mes fichiers et confirmer le prix final, les frais de livraison et le délai pour ce modèle Luma ?|Können Sie bitte meine Dateien prüfen und den Endpreis, die Versandkosten und die Lieferzeit für diesen Luma-Entwurf bestätigen?
My suggested price – {} excluding shipping|Mon prix proposé – {} hors frais de port|Mein Preisvorschlag – {} ohne Versand
Bare insert|Image seule|Einsatz ohne Rahmen
No stand|Sans support|Ohne Ständer
Stand – {}|Support – {}|Ständer – {}
Lighting – {}|Éclairage – {}|Beleuchtung – {}
Monochrome|Monochrome|Einfarbig
Full colour|Polychrome|Vollfarbe
Daylight|Lumière du jour|Tageslicht
LED tea light|Bougie LED|LED-Teelicht
{} × LED tea light|{} × bougie LED|{} × LED-Teelicht
{} × LED tea lights|{} × bougies LED|{} × LED-Teelichter
Lithophane & assembly|Lithophanie et assemblage|Lithophanie und Montage
{} stand|Support {}|Ständer {}
Up to {} mm|Jusqu’à {} mm|Bis {} mm
{} ({})|{} ({})|{} ({})
Discount|Remise|Rabatt
{}% off printing and assembly|{} % sur l’impression et l’assemblage|{} % auf Druck und Montage
Minimum price adjustment|Ajustement au prix minimum|Anpassung an den Mindestpreis
Rounding|Arrondi|Rundung
{} each|{} pièce|je {}
flameless|sans flamme|flammenlos
LED tea-light stand|Support pour bougies LED|Ständer für LED-Teelichter
With frame|Avec cadre|Mit Rahmen
Stand only|Support seul|Nur Ständer
The picture insert sits directly in the stand slot, without a frame.|L’image se place directement dans la fente du support, sans cadre.|Der Bildeinsatz steckt ohne Rahmen direkt im Schlitz des Ständers.
Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.|Uniquement des bougies LED sans flamme. Ne placez jamais de bougie allumée, de chauffe-plat en cire ni de flamme nue dans ce support imprimé.|Nur flammenlose LED-Teelichter verwenden. Niemals eine brennende Kerze, ein Wachsteelicht oder eine offene Flamme in diesen gedruckten Halter stellen.
A curved insert cannot stand without its frame. Add a frame.|Une image courbée ne tient pas sans cadre. Ajoutez un cadre.|Ein gebogener Einsatz kann ohne Rahmen nicht stehen. Fügen Sie einen Rahmen hinzu.
None|Aucun|Keiner
Pedestal|Piédestal|Sockel
Arch|Arche|Bogen
Design a stand|Créer un support|Ständer gestalten
LED tea lights|Bougies LED|LED-Teelichter
Luma Studio · Lamps & lithophanes|Luma Studio · Lampes et lithophanies|Luma Studio · Lampen und Lithophanien
Design files|Fichiers de conception|Entwurfsdateien
Estimate price|Estimer le prix|Preis schätzen
Estimate price · €42.44|Estimer le prix · €42.44|Preis schätzen · €42.44
Parts and links|Pièces et liens|Teile und Links
Open design|Ouvrir un modèle|Entwurf öffnen
Save design settings|Enregistrer les réglages|Entwurfseinstellungen speichern
Collections|Collections|Sammlungen
Add picture|Ajouter une image|Bild hinzufügen
Create shade|Créer un abat-jour|Schirm erstellen
Print files ↓|Fichiers d’impression ↓|Druckdateien ↓
Designs|Modèles|Entwürfe
Pendant|Suspension|Hängelampe
Wall|Applique|Wand
Table|Table|Tisch
Bedside|Chevet|Nachttisch
Desk|Bureau|Schreibtisch
Simple DIY designs|Modèles DIY simple|Vorlagen zum Selbermachen
Rectangle|Rectangle|Rechteck
Circle|Cercle|Kreis
Cylinder|Cylindre|Zylinder
Reset design|Réinitialiser le modèle|Entwurf zurücksetzen
Selected design|Modèle sélectionné|Gewählter Entwurf
3D design, drag to rotate|Modèle 3D, faites glisser pour tourner|3D-Entwurf, zum Drehen ziehen
Live 3D|3D en direct|Live-3D
Inside|Intérieur|Innen
Expand design|Agrandir le modèle|Entwurf vergrößern
Faceted pendant|Suspension à facettes|Facettierte Hängelampe
Reset view|Réinitialiser la vue|Ansicht zurücksetzen
Light on|Lumière allumée|Licht an
Drag to rotate · Pinch to zoom|Glissez pour tourner · Pincez pour zoomer|Zum Drehen ziehen · Zum Zoomen zusammenziehen
Controls|Réglages|Bedienelemente
Reset|Réinitialiser|Zurücksetzen
A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds.|Une silhouette en losange à six larges faces. Choisissez une image qui reste lisible sur les plis.|Eine klare Rautenform mit sechs breiten Flächen. Wählen Sie ein Bild, das auch über die Kanten gut wirkt.
Hanging lamp|Lampe suspendue|Hängelampe
E14 · Ø42 mm shade · Change|E14 · abat-jour Ø42 mm · Modifier|E14 · Schirm Ø42 mm · Ändern
Dimensions|Dimensions|Maße
Width|Largeur|Breite
Height|Hauteur|Höhe
Facets|Facettes|Facetten
Edit as a custom shade|Personnaliser cet abat-jour|Als eigenen Schirm bearbeiten
Start from this silhouette and shape a new open-ended shell.|Partez de cette silhouette et façonnez une nouvelle coque ouverte.|Gehen Sie von dieser Silhouette aus und formen Sie eine neue, offene Hülle.
Check each fit before printing|Vérifiez chaque ajustement avant d’imprimer|Vor dem Drucken jede Passung prüfen
Your pictures stay on your device.|Vos images restent sur votre appareil.|Ihre Bilder bleiben auf Ihrem Gerät.
Explore Luma Studio|Découvrir Luma Studio|Luma Studio entdecken
Close guide|Fermer le guide|Anleitung schließen
Concept & Live 3D|Concept et 3D en direct|Konzept und Live-3D
Concept shows a fixed design illustration. Live 3D wraps your picture around an approximate model. Drag to turn it, pinch to zoom, or use the arrow and plus or minus keys. The glow is illustrative.|Concept montre une illustration fixe du modèle. La 3D en direct enveloppe votre image autour d’un modèle approximatif. Faites glisser pour tourner, pincez pour zoomer, ou utilisez les flèches et les touches plus ou moins. La lueur est illustrative.|Konzept zeigt eine feste Entwurfsillustration. Live-3D legt Ihr Bild um ein angenähertes Modell. Ziehen Sie zum Drehen, ziehen Sie zum Zoomen zusammen oder nutzen Sie die Pfeiltasten sowie Plus und Minus. Das Leuchten dient nur der Veranschaulichung.
Open Simple DIY for Halo, Orbit and Luna, with monochrome and colour lithophanes, printable stands, assembly instructions and STL or 3MF downloads. New frames start with five M3 rear screws and inserts. Choose snap-in in Build if preferred. Change the back and the light housing together. Switch collections at any time. Your edits stay in this tab. Choose Estimate for an itemised price.|Ouvrez DIY simple pour Halo, Orbit et Luna, avec lithophanies monochromes et couleur, supports imprimables, notices de montage et téléchargements STL ou 3MF. Les nouveaux cadres commencent avec cinq vis M3 arrière et leurs inserts. Choisissez le dos clipsé dans Build si vous le préférez. Changez le dos et le boîtier lumineux ensemble. Changez de collection à tout moment. Vos modifications restent dans cet onglet. Choisissez Estimation pour un prix détaillé.|Öffnen Sie „Einfach selbermachen“ für Halo, Orbit und Luna mit ein- und mehrfarbigen Lithophanien, druckbaren Ständern, Montageanleitungen sowie STL- oder 3MF-Downloads. Neue Rahmen beginnen mit fünf rückseitigen M3-Schrauben und Einsätzen. Wählen Sie unter Build die Rastbefestigung, wenn Sie diese bevorzugen. Tauschen Sie Rückwand und Lichtgehäuse gemeinsam. Sie können jederzeit die Sammlung wechseln. Ihre Änderungen bleiben in diesem Tab. Unter „Kostenschätzung“ finden Sie den aufgeschlüsselten Preis.
Wired USB strip|Ruban USB câblé|Kabelgebundener USB-Streifen
Use a 5 V USB strip with a dimmer. For continuous paths on flat plates, choose a side-bending light with an adhesive base and forward emission. For towers, choose wrap tape. Check the real strip dimensions, lead and cut intervals. Auto fits a continuous route to the frame. Choose Serpentine for U-turns, Oval for elongated pictures or Spiral for round ones. For separate straight sections, choose Cut & Join. Set the direction and spacing, then check Inside. Use adhesive alone, snap-in clips, locking bridges or side retainers. Print a sample to check grip and clearance. The USB puck is a separate option.|Utilisez un ruban USB 5 V avec variateur. Pour des parcours continus sur plaques planes, choisissez un ruban à pliage latéral, adhésif, émettant vers l’avant. Pour les tours, choisissez un ruban enroulable. Vérifiez les dimensions réelles du ruban, son câble et les intervalles de coupe. Auto ajuste un parcours continu au cadre. Choisissez Serpentin pour des demi-tours, Ovale pour les images allongées ou Spirale pour les rondes. Pour des segments droits séparés, choisissez Couper et raccorder. Réglez le sens et l’espacement, puis vérifiez dans Intérieur. Fixez à l’adhésif seul, avec des clips, des ponts de verrouillage ou des retenues latérales. Imprimez un échantillon pour vérifier le maintien et le jeu. La pastille USB est une option distincte.|Verwenden Sie einen 5-V-USB-Streifen mit Dimmer. Für durchgehende Wege auf flachen Platten wählen Sie einen seitlich biegbaren Streifen mit Klebefläche, der nach vorn leuchtet. Für Türme wählen Sie ein Wickelband. Prüfen Sie die tatsächlichen Maße, die Zuleitung und die Schnittabstände. „Auto“ passt einen durchgehenden Weg in den Rahmen ein. Wählen Sie Serpentine für Kehren, Oval für längliche oder Spirale für runde Bilder. Für getrennte gerade Stücke wählen Sie „Schneiden und verbinden“. Stellen Sie Richtung und Abstand ein und prüfen Sie dann die Innenansicht. Befestigen Sie nur mit Klebstoff, mit Rastclips, Sperrbügeln oder Seitenhaltern. Drucken Sie ein Muster, um Halt und Spiel zu prüfen. Das USB-Licht (Puck) ist eine eigene Option.
Use a bare insert, design a frame or fit a rectangular frame you already own. Match photo ratio uses the whole image’s proportions. In Fit my frame, the measured back recess minus twice the per-side gap sets the Tile dimensions. Check the visible window and the space behind the relief. The Stand tab offers ten stand presets including Minimal, which adjusts to the frame. Choose a stand in Lighting for a desk lamp. Select Lighting to choose daylight, the USB strip or USB puck. Inside shows the proposed light position and the cable route. Open Picture to try a sample or choose your own image. For a circle, set Oval to equal width and height.|Utilisez l’image seule, créez un cadre ou adaptez un cadre rectangulaire que vous possédez. Adapter au ratio de la photo conserve les proportions de toute l’image. Dans Adapter mon cadre, la feuillure arrière mesurée moins deux fois le jeu par côté donne les dimensions de la plaque. Vérifiez la fenêtre visible et l’espace derrière le relief. L’onglet Support propose dix préréglages, dont Minimal, qui s’adapte au cadre. Pour une lampe de bureau, choisissez un support dans Éclairage. Dans Éclairage, choisissez la lumière du jour, le ruban USB ou la pastille USB. Intérieur montre la position de la lumière et le passage du câble. Ouvrez Image pour essayer un exemple ou choisir la vôtre. Pour un cercle, donnez à Ovale la même largeur et la même hauteur.|Nutzen Sie den Einsatz ohne Rahmen, entwerfen Sie einen Rahmen oder passen Sie einen rechteckigen Rahmen an, den Sie schon haben. „Fotoverhältnis übernehmen“ behält die Proportionen des ganzen Bildes. Bei „Meinen Rahmen anpassen“ ergeben sich die Plattenmaße aus dem gemessenen Falz minus zweimal das Spiel je Seite. Prüfen Sie das sichtbare Fenster und den Platz hinter dem Relief. Im Tab „Ständer“ gibt es zehn Vorlagen, darunter „Minimal“, das sich an den Rahmen anpasst. Für eine Tischlampe wählen Sie den Ständer unter „Beleuchtung“. Dort wählen Sie auch Tageslicht, USB-Streifen oder USB-Puck. Die Innenansicht zeigt Lichtposition und Kabelführung. Unter „Bild“ können Sie ein Beispiel testen oder ein eigenes Bild wählen. Für einen Kreis setzen Sie bei „Oval“ Breite und Höhe gleich.
LED tea-light stands|Supports pour bougies LED|Ständer für LED-Teelichter
In Photo art, select Stand and LED tea-light stand. Choose a base, move the dots, then match the diameter and total height to your LED tea light. Auto places up to four lights behind the picture according to its width and the LED diameter. The height alert is a planning estimate. More lights across the base will not necessarily brighten the top. Keep the rear open. Only use a flameless LED tea light. Never use a real candle or open flame.|Dans Art photo, choisissez Support puis Support pour bougies LED. Choisissez un socle, déplacez les points, puis réglez le diamètre et la hauteur totale selon votre bougie LED. Auto place jusqu’à quatre bougies derrière l’image selon sa largeur et le diamètre. L’alerte de hauteur est une estimation. Plus de bougies à la base n’éclaireront pas forcément mieux le haut. Laissez l’arrière ouvert. N’utilisez que des bougies LED sans flamme. Jamais de vraie bougie ni de flamme nue.|Wählen Sie in „Fotokunst“ den Tab „Ständer“ und dann „Ständer für LED-Teelichter“. Wählen Sie eine Grundform, verschieben Sie die Punkte und passen Sie Durchmesser und Gesamthöhe an Ihr LED-Teelicht an. „Auto“ stellt je nach Bildbreite und LED-Durchmesser bis zu vier Lichter hinter das Bild. Der Höhenhinweis ist eine Schätzung. Mehr Lichter am Boden machen den oberen Bereich nicht unbedingt heller. Lassen Sie die Rückseite offen. Nur flammenlose LED-Teelichter verwenden. Niemals echte Kerzen oder offenes Feuer.
Create shade carries over your selected light. Edit as a custom shade also copies the profile and picture. Drag the profile handles to change diameters. Change the section and twist, then choose a picture. Select Lighting to place the opening at the top for hanging, or below for the USB light or the dimmable USB strip. The strip is the only adjustable light source. In Create shade, switch to Section to inspect the opening and profile as you edit.|Créer un abat-jour reprend la lumière choisie. Modifier comme abat-jour personnalisé copie aussi le profil et l’image. Déplacez les poignées du profil pour changer les diamètres. Changez la section et la torsion, puis choisissez une image. Dans Éclairage, placez l’ouverture en haut pour une suspension, ou en bas pour la lampe USB ou le ruban USB à variateur. Le ruban est la seule source réglable. Dans Créer un abat-jour, passez en Coupe pour contrôler l’ouverture et le profil.|„Schirm erstellen“ übernimmt das gewählte Licht. „Als eigenen Schirm bearbeiten“ kopiert auch Profil und Bild. Ziehen Sie die Profilgriffe, um die Durchmesser zu ändern. Ändern Sie Querschnitt und Drehung und wählen Sie dann ein Bild. Unter „Beleuchtung“ legen Sie die Öffnung nach oben zum Aufhängen oder nach unten für das USB-Licht oder den dimmbaren USB-Streifen. Nur der Streifen ist regelbar. Wechseln Sie beim Erstellen zur Schnittansicht, um Öffnung und Profil zu prüfen.
Inside the lamp|Intérieur de la lampe|Im Inneren der Lampe
Choose Inside for a view of the lighting path. The layout uses the cut interval you select. Check the physical markings and bend limit on your strip before trimming. Unplug first. For continuous paths, keep the USB end and trim only the unused tail. Cut & Join needs a strip approved for reconnection. Keep the lead on section 1. Match polarity, insulate each connection and retain the insulated wires with press-in clips or locking covers. You can find solderless connectors online. Confirm the contact layout and measure the actual connectors before printing their seats. Wrap towers from the bottom up. Light distribution, heat and clearances still need testing.|Choisissez Intérieur pour voir le chemin de la lumière. La disposition utilise l’intervalle de coupe choisi. Vérifiez les repères et la limite de pliage sur votre ruban avant de couper. Débranchez d’abord. Pour un parcours continu, gardez le côté USB et ne coupez que l’excédent. Couper et raccorder exige un ruban prévu pour être reconnecté. Gardez le câble sur le segment 1. Respectez la polarité, isolez chaque connexion et maintenez les fils avec des clips ou des caches. Des connecteurs sans soudure se trouvent en ligne. Vérifiez les contacts et mesurez les connecteurs avant d’imprimer leurs logements. Enroulez les tours de bas en haut. La répartition de la lumière, la chaleur et les jeux restent à tester.|Die Innenansicht zeigt den Lichtweg. Das Layout nutzt den gewählten Schnittabstand. Prüfen Sie vor dem Kürzen die Markierungen und den Biegeradius Ihres Streifens. Zuerst ausstecken. Bei durchgehenden Wegen bleibt das USB-Ende, gekürzt wird nur der ungenutzte Rest. „Schneiden und verbinden“ braucht einen Streifen, der neu verbunden werden darf. Die Zuleitung bleibt an Abschnitt 1. Achten Sie auf die Polung, isolieren Sie jede Verbindung und halten Sie die Kabel mit Clips oder Abdeckungen. Lötfreie Verbinder gibt es online. Prüfen Sie die Kontaktbelegung und messen Sie die Verbinder, bevor Sie ihre Sitze drucken. Türme von unten nach oben umwickeln. Lichtverteilung, Wärme und Abstände müssen noch getestet werden.
Light fit|Ajustement de la lumière|Passung des Lichts
Bloom and shades derived from its narrow neck exclude strip towers. For custom shades, planning clearance includes the loaded round tower, cable space and assembly allowance. These are design allowances. They do not establish thermal or electrical safety.|Bloom et les abat-jour dérivés de son col étroit excluent les tours à ruban. Pour les formes personnalisées, le jeu prévu inclut la tour équipée, le câble et la tolérance de montage. Ce sont des marges de conception. Elles ne garantissent pas la sécurité thermique ou électrique.|Bloom und davon abgeleitete Schirme mit engem Hals eignen sich nicht für Streifentürme. Bei eigenen Formen berücksichtigt der Abstand den bestückten Turm, den Kabelraum und eine Montagezugabe. Das sind Planungswerte. Sie belegen keine thermische oder elektrische Sicherheit.
Save and reopen|Enregistrer et rouvrir|Speichern und wieder öffnen
Save design downloads a gallery JSON with your settings. Your photo is excluded. Open the JSON here and select the original again to restore the crop. Open gallery files here and Simple DIY files inside Simple DIY.|Enregistrer télécharge un fichier JSON avec vos réglages. Votre photo n’est pas incluse. Ouvrez ce JSON ici et resélectionnez l’original pour retrouver le cadrage. Ouvrez les fichiers de la galerie ici et ceux de DIY simple dans DIY simple.|Beim Speichern wird eine JSON-Datei mit Ihren Einstellungen geladen. Ihr Foto ist nicht enthalten. Öffnen Sie die Datei hier und wählen Sie das Original erneut, um den Ausschnitt wiederherzustellen. Galeriedateien öffnen Sie hier, DIY-Dateien unter „Einfach selbermachen“.
Printing|Impression|Drucken
The original lamp presets are visual concepts. Aura, Pebble and Reed add bedside lithophane shade test STLs and a Free bedside design starting point. Their stands are separate fit tests; light holders and retention are not supplied. Desk lights offer separate stand fit tests in Lighting. Use Create shade or Photo art for monochrome test STLs. Separate frame and stand test STLs are available in their respective tabs. Lighting offers a clip sample and a separate plate test for flat layouts. In Photo art, choose Design and a USB light, then open Frame for the matching snap-in or screw-back ZIP. The standalone open frame has no attachment sockets. Keep the rear open for daylight and LED tea lights. Test each mount before use. The USB lead exits at the bottom and follows the stand groove to the rear. Keep any inline dimmer outside. Lighting layouts are illustrative. No powered assemblies are supplied. Check its dimensions, thickness, slopes, bed fit and supports in the slicer. Keep prototypes unpowered until mounting, electrical and thermal checks are complete.|Les lampes originales sont des concepts visuels. Aura, Pebble et Reed proposent des STL de test d’abat-jour lithophane de chevet et une création libre. Leurs supports sont des tests séparés ; les porte-lampes et la fixation ne sont pas fournis. Les lampes de bureau ont des tests d’ajustement de support dans Éclairage. Utilisez Créer un abat-jour ou Art photo pour des STL de test monochromes. Les STL de test du cadre et du support sont dans leurs onglets. Éclairage propose un échantillon de clip et une plaque d’essai. Dans Art photo, choisissez Créer et une lumière USB, puis ouvrez Cadre pour le ZIP clipsé ou vissé. Le cadre ouvert seul n’a pas de logements de fixation. Laissez l’arrière ouvert pour la lumière du jour et les bougies LED. Testez chaque fixation. Le câble USB sort en bas et suit la rainure du support vers l’arrière. Gardez le variateur à l’extérieur. Les schémas d’éclairage sont illustratifs. Aucun ensemble sous tension n’est fourni. Vérifiez dimensions, épaisseur, pentes, plateau et supports dans le slicer. Ne mettez pas de prototype sous tension avant les contrôles mécaniques, électriques et thermiques.|Die ursprünglichen Lampenvorlagen sind optische Konzepte. Aura, Pebble und Reed bieten Lithophan-Nachttischschirme als Test-STL und einen freien Entwurf. Ständer sind separate Passtests; Leuchtenhalter und Befestigung werden nicht geliefert. Für Tischlampen gibt es unter „Beleuchtung“ eigene Passtests für den Ständer. Einfarbige Test-STLs erhalten Sie über „Schirm erstellen“ oder „Fotokunst“. Test-STLs für Rahmen und Ständer liegen in den jeweiligen Tabs. „Beleuchtung“ bietet ein Clipmuster und einen Plattentest. Wählen Sie in „Fotokunst“ einen eigenen Rahmen und ein USB-Licht und laden Sie dann unter „Rahmen“ das ZIP zum Einrasten oder Verschrauben. Der offene Rahmen allein hat keine Befestigungen. Lassen Sie die Rückseite bei Tageslicht und LED-Teelichtern offen. Testen Sie jede Halterung. Das USB-Kabel tritt unten aus und läuft durch die Nut des Ständers nach hinten. Ein Kabeldimmer bleibt außen. Lichtdarstellungen sind nur Illustrationen. Es werden keine betriebsfertigen Elektrobaugruppen geliefert. Prüfen Sie Maße, Dicke, Schrägen, Druckbett und Stützen im Slicer. Prototypen erst nach Prüfung von Montage, Elektrik und Wärme unter Strom setzen.
Parts & links|Pièces et liens|Teile und Links
Close parts|Fermer les pièces|Teile schließen
Choose a light under Lighting to see how it fits your design. Check the dimensions of the exact variant before buying.|Choisissez une lumière dans Éclairage pour voir comment elle s’intègre. Vérifiez les dimensions de la variante exacte avant d’acheter.|Wählen Sie unter „Beleuchtung“ ein Licht, um die Passung zu sehen. Prüfen Sie vor dem Kauf die Maße der genauen Variante.
Lighting references & Amazon.de|Références d’éclairage et Amazon.de|Lichtempfehlungen und Amazon.de
The reducer link opens a search. A specific reducer and the Behogan ring fit still need verification.|Le lien du réducteur ouvre une recherche. Le réducteur exact et l’ajustement de la bague Behogan restent à vérifier.|Der Link zum Reduzierring öffnet eine Suche. Ein passender Ring und der Sitz bei Behogan müssen noch geprüft werden.
Use printed parts for unpowered tests only. Have a qualified professional verify the suspension, electrical safety and heat clearances.|N’utilisez les pièces imprimées que pour des essais hors tension. Faites vérifier la suspension, la sécurité électrique et les distances thermiques par un professionnel.|Gedruckte Teile nur für Tests ohne Strom verwenden. Lassen Sie Aufhängung, elektrische Sicherheit und Wärmeabstände von einer Fachkraft prüfen.
Custom shade test|Test d’abat-jour personnalisé|Testdruck eigener Schirm
Close|Fermer|Schließen
Download test STL|Télécharger le STL de test|Test-STL herunterladen
Close estimate|Fermer l’estimation|Schätzung schließen
3D printing & assembly|Impression 3D et assemblage|3D-Druck und Montage
USB lighting|Éclairage USB|USB-Beleuchtung
Selected light kit|Kit d’éclairage choisi|Gewähltes Lichtset
Please attach two files to your email|Veuillez joindre deux fichiers à votre e-mail|Bitte hängen Sie zwei Dateien an Ihre E-Mail an
Design JSON|JSON du modèle|Entwurfs-JSON
Settings and crop only|Réglages et cadrage uniquement|Nur Einstellungen und Ausschnitt
Export JSON ↓|Exporter le JSON ↓|JSON exportieren ↓
Original photo|Photo originale|Originalfoto
Use the full-size JPG, PNG or WebP from your device.|Utilisez le JPG, PNG ou WebP en pleine taille de votre appareil.|Nehmen Sie das JPG, PNG oder WebP in voller Größe von Ihrem Gerät.
Review or copy the request|Relire ou copier la demande|Anfrage ansehen oder kopieren
Copy request|Copier la demande|Anfrage kopieren
Save as .txt ↓|Enregistrer en .txt ↓|Als .txt speichern ↓
Free DIY files →|Fichiers DIY gratuits →|Kostenlose DIY-Dateien →
Shade & assembly|Abat-jour et assemblage|Schirm und Montage
E14 cord set|Cordon E14|E14-Kabelfassung
Bulb and installation excluded|Ampoule et installation non comprises|Ohne Leuchtmittel und Installation
Request a quote by email ↗|Demander un devis par e-mail ↗|Angebot per E-Mail anfragen ↗
Opens an email draft to kontakt@revo3dprint.com. Add both files yourself. Nothing is attached or sent automatically.|Ouvre un brouillon d’e-mail vers kontakt@revo3dprint.com. Ajoutez les deux fichiers vous-même. Rien n’est joint ni envoyé automatiquement.|Öffnet einen E-Mail-Entwurf an kontakt@revo3dprint.com. Fügen Sie beide Dateien selbst an. Nichts wird automatisch angehängt oder gesendet.
5 V dimmable wrap tape · Amazon.de search|Ruban enroulable 5 V à variateur · recherche Amazon.de|Dimmbares 5-V-Wickelband · Suche auf Amazon.de
Choose adhesive tape that wraps a tower and emits outwards.|Choisissez un ruban adhésif qui entoure une tour et émet vers l’extérieur.|Wählen Sie ein Klebeband, das um einen Turm passt und nach außen leuchtet.
USB light · 001 compatible|Lumière USB · compatible 001|USB-Licht · 001-kompatibel
Table light · listed as Ø60 × 8 mm|Lampe de table · annoncée Ø60 × 8 mm|Tischlicht · angegeben mit Ø60 × 8 mm
White · 3.4 m · plug and switch · 28 mm|Blanc · 3,4 m · fiche et interrupteur · 28 mm|Weiß · 3,4 m · Stecker und Schalter · 28 mm
Black · 1 m adjustable · pack of five|Noir · 1 m réglable · lot de cinq|Schwarz · 1 m verstellbar · Fünferpack
Find a 42 → 28 mm reducer|Trouver un réducteur 42 → 28 mm|Reduzierring 42 → 28 mm suchen
Amazon.de search · verify both openings|Recherche Amazon.de · vérifiez les deux ouvertures|Suche auf Amazon.de · beide Öffnungen prüfen
Size reference|Référence de taille|Größenreferenz
Alternative holder specifying a 42 mm opening|Autre douille indiquant une ouverture de 42 mm|Alternative Fassung mit angegebener Öffnung von 42 mm
Saved design settings without the image.|Réglages enregistrés sans l’image.|Einstellungen ohne Bild gespeichert.
Reset edits|Annuler les modifications|Änderungen zurücksetzen
View your photo as a backlit relief.|Voyez votre photo en relief rétroéclairé.|Sehen Sie Ihr Foto als hinterleuchtetes Relief.
Choose a photo|Choisir une photo|Foto wählen
JPG, PNG or WebP · Stays on this device|JPG, PNG ou WebP · Reste sur cet appareil|JPG, PNG oder WebP · Bleibt auf diesem Gerät
Alpine lake panorama|Panorama de lac alpin|Alpensee-Panorama
Alpine lake · Panorama|Lac alpin · Panorama|Alpensee · Panorama
Peony|Pivoine|Pfingstrose
Crane|Grue|Kranich
Lemon courtyard|Cour aux citrons|Zitronenhof
Hummingbird|Colibri|Kolibri
Owlets|Petites chouettes|Eulenküken
Horse|Cheval|Pferd
Photo crop|Cadrage de la photo|Fotoausschnitt
Zoom|Zoom|Zoom
Horizontal|Horizontal|Horizontal
Vertical|Vertical|Vertikal
Images around shade|Images autour de l’abat-jour|Bilder rund um den Schirm
Contrast|Contraste|Kontrast
The glow approximates light transmission. Colour printing is intended for flat inserts.|La lueur simule la transmission de la lumière. L’impression couleur est destinée aux plaques planes.|Das Leuchten nähert den Lichtdurchlass an. Farbdruck ist für flache Einsätze gedacht.
Tile|Plaque|Fliese
Flat|Plate|Flach
Bend|Courbe|Bogenform
Curved|Courbée|Gebogen
Heart|Cœur|Herz
Hex|Hexagone|Sechseck
Oval|Ovale|Oval
Freeform|Forme libre|Freiform
Custom|Personnalisé|Eigene Form
Curved panorama|Panorama courbe|Gebogenes Panorama
Daylight on|Lumière du jour activée|Tageslicht an
Daylight · framed|Lumière du jour · encadré|Tageslicht · mit Rahmen
Wrap a landscape across a gentle arc. Width measures the straight line between the two ends.|Déployez un paysage sur un arc doux. La largeur mesure la ligne droite entre les deux extrémités.|Legen Sie eine Landschaft über einen sanften Bogen. Die Breite misst die gerade Linie zwischen den Enden.
Custom frame · Daylight ↗|Cadre personnalisé · Lumière du jour ↗|Eigener Rahmen · Tageslicht ↗
Match photo ratio|Adapter au ratio de la photo|Fotoverhältnis übernehmen
Fit my frame ↗|Adapter mon cadre ↗|Meinen Rahmen anpassen ↗
Curve angle|Angle de courbure|Biegewinkel
Relief thickness|Épaisseur du relief|Reliefstärke
Highlights|Hautes lumières|Lichter
Shadows|Ombres|Schatten
Choose picture|Choisir une image|Bild wählen
Export insert STL|Exporter le STL de l’image|STL des Einsatzes exportieren
Lithophane lamps|Lampes lithophanes|Lithophanie-Lampen
← Lamps & photo art|← Lampes et art photo|← Lampen und Fotokunst
Save|Enregistrer|Speichern
Print files →|Fichiers d’impression →|Druckdateien →
Ways to make your lamp|Façons d’obtenir votre lampe|Wege zu Ihrer Lampe
Free DIY files|Fichiers DIY gratuits|Kostenlose DIY-Dateien
Minimise|Réduire|Minimieren
Minimise made-to-order banner|Réduire la bannière sur commande|Banner zur Auftragsfertigung minimieren
Interactive lamp model. Drag to rotate and scroll to zoom.|Modèle de lampe interactif. Glissez pour tourner, défilez pour zoomer.|Interaktives Lampenmodell. Zum Drehen ziehen, zum Zoomen scrollen.
← Back to lamp|← Retour à la lampe|← Zurück zur Lampe
Lamp on|Lampe allumée|Lampe an
Drag to rotate · Scroll to zoom|Glissez pour tourner · Défilez pour zoomer|Zum Drehen ziehen · Zum Zoomen scrollen
Zoom out|Dézoomer|Verkleinern
Reset camera|Réinitialiser la caméra|Kamera zurücksetzen
Zoom in|Zoomer|Vergrößern
Model views|Vues du modèle|Modellansichten
Lamp|Lampe|Lampe
Front|Face|Vorne
Back|Arrière|Rückseite
Cable exit|Sortie du câble|Kabelausgang
Exploded|Vue éclatée|Explosionsansicht
Relief|Relief|Relief
Print view|Vue d’impression|Druckansicht
Assembled lamp|Lampe assemblée|Montierte Lampe
Lift the lamp out of its stand and release the snap bezel to change your picture.|Sortez la lampe de son support et libérez la lunette clipsée pour changer d’image.|Heben Sie die Lampe aus dem Ständer und lösen Sie die Rastblende, um das Bild zu wechseln.
Photo|Photo|Foto
Finish|Finition|Oberfläche
Light|Lumière|Licht
Build|Montage|Aufbau
Print|Imprimer|Drucken
Lithophane size|Taille de la lithophanie|Größe der Lithophanie
Lock ratio|Verrouiller les proportions|Seitenverhältnis sperren
80–350 mm per picture dimension. The bottom cable exit stays the same size.|80–350 mm par dimension d’image. La sortie de câble inférieure garde la même taille.|80–350 mm je Bildmaß. Der Kabelausgang unten bleibt gleich groß.
Picture edge|Bord de l’image|Bildrand
Back attachment|Fixation arrière|Rückwandbefestigung
Snap-in|Clipsé|Eingerastet
M3 screws|Vis M3|M3-Schrauben
6 release tabs hold the cover. Print the two rear latch samples to check the fit first.|6 languettes retiennent le capot. Imprimez d’abord les deux échantillons de loquet pour vérifier l’ajustement.|6 Rastnasen halten die Abdeckung. Drucken Sie zuerst die zwei Rastmuster, um die Passung zu prüfen.
See inside ↗|Voir l’intérieur ↗|Innen ansehen ↗
USB strip|Ruban USB|USB-Streifen
USB puck|Pastille USB|USB-Puck
Inspect stand ↗|Voir le support ↗|Ständer ansehen ↗
Simple|Simple|Schlicht
Blade|Lame|Klinge
Tulip|Tulipe|Tulpe
Cross|Croix|Kreuz
Loop|Boucle|Schlaufe
Reed|Roseau|Schilf
Eclipse|Éclipse|Eklipse
Line|Ligne|Linie
Grove|Bosquet|Hain
Trunk|Tronc|Stamm
Minimal|Minimal|Minimal
Your lithophane|Votre lithophanie|Ihre Lithophanie
Edit photo ↗|Modifier la photo ↗|Foto bearbeiten ↗
Add your own photo|Ajoutez votre propre photo|Eigenes Foto hinzufügen
Light and cable fit|Ajustement lumière et câble|Passung von Licht und Kabel
8.5 mm rear cover · Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.|Capot arrière de 8,5 mm · Placez le câble dans l’encoche du bas, puis suivez la rainure vers l’arrière du support. Le guide turquoise représente un câble de 3 mm.|8,5 mm Rückabdeckung · Legen Sie das Kabel in die untere Kerbe und führen Sie es durch die Nut zur Rückseite des Ständers. Die türkise Führung steht für ein 3-mm-Kabel.
5 V USB side-bending strip · inline dimmer|Ruban USB 5 V à pliage latéral · variateur en ligne|5-V-USB-Streifen, seitlich biegbar · Kabeldimmer
5 V USB dimmer kit · 6 × 12 mm · 25 mm marks. Verify the bend direction and radius.|Kit USB 5 V à variateur · 6 × 12 mm · repères de 25 mm. Vérifiez le sens et le rayon de pliage.|Dimmbares 5-V-USB-Set · 6 × 12 mm · 25-mm-Markierungen. Biegerichtung und Radius prüfen.
XSTRON N5V-02 · size reference ↗|XSTRON N5V-02 · référence de taille ↗|XSTRON N5V-02 · Größenreferenz ↗
Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant.|Simple suggestion. Confirmez le pliage latéral à plat, l’adhésif, les repères de coupe et la gradation sur votre variante exacte.|Nur ein Vorschlag. Prüfen Sie bei Ihrer Variante seitliches Biegen, Klebefläche, Schnittmarken und Dimmbarkeit.
Only for compatible bare 5 V strips within the current rating. Use one controller only.|Uniquement pour des rubans 5 V nus compatibles, dans la limite de courant. Un seul contrôleur.|Nur für passende, blanke 5-V-Streifen innerhalb der Stromgrenze. Nur einen Regler verwenden.
USB inline dimmer · Amazon.de search ↗|Variateur USB en ligne · recherche Amazon.de ↗|USB-Kabeldimmer · Suche auf Amazon.de ↗
Preview level · 1–10|Niveau d’aperçu · 1–10|Vorschaustufe · 1–10
The slider simulates the light. Use the inline dimmer on the actual strip.|Le curseur simule la lumière. Utilisez le variateur en ligne sur le vrai ruban.|Der Regler simuliert das Licht. Am echten Streifen nutzen Sie den Kabeldimmer.
Strip width|Largeur du ruban|Streifenbreite
Mounted height|Hauteur montée|Höhe montiert
Fit per side|Jeu par côté|Spiel je Seite
Cut interval|Intervalle de coupe|Schnittabstand
Minimum light gap|Écart minimal à la lumière|Mindestabstand zum Licht
Available strip|Ruban disponible|Vorhandener Streifen
Min. bend radius|Rayon de pliage min.|Min. Biegeradius
LED layout|Disposition des LED|LED-Anordnung
Route|Parcours|Verlauf
Auto|Auto|Auto
Spiral|Spirale|Spirale
Serpentine|Serpentin|Serpentine
Cut & Join|Couper et raccorder|Schneiden und verbinden
Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.|Auto essaie d’abord des parcours continus. Ne choisissez Couper et raccorder que si votre ruban permet d’être reconnecté.|„Auto“ versucht zuerst durchgehende Wege. Wählen Sie „Schneiden und verbinden“ nur, wenn Ihr Streifen neu verbunden werden darf.
Direction|Sens|Richtung
Target row spacing|Espacement visé des rangées|Gewünschter Reihenabstand
Edge clearance|Marge au bord|Randabstand
Print clearance|Jeu d’impression|Druckspiel
LED layout from inside|Disposition des LED vue de l’intérieur|LED-Anordnung von innen
Strip mounting|Fixation du ruban|Befestigung des Streifens
Retention|Maintien|Halterung
Snap-in clips|Clips|Rastclips
Locking bridges|Ponts de verrouillage|Sperrbügel
Side retainers|Retenues latérales|Seitenhalter
Adhesive only|Adhésif seul|Nur Klebstoff
Clip spacing · mm|Espacement des clips · mm|Clipabstand · mm
Height above strip · mm|Hauteur au-dessus du ruban · mm|Höhe über dem Streifen · mm
Edge grip · mm|Prise du bord · mm|Kantengriff · mm
Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample.|Un espacement plus petit ajoute des paires. La hauteur du clip suit le ruban plus le jeu. La prise est le débord de la lèvre sur chaque bord. Vérifiez l’échantillon.|Kleinere Abstände ergeben mehr Paare. Die Cliphöhe folgt dem Streifen plus dem Spiel darüber. Der Griff gibt an, wie weit die Lippe über die Kante reicht. Prüfen Sie das Muster.
Print a small fit test ↓|Imprimer un petit test ↓|Kleinen Passtest drucken ↓
One continuous piece|Une seule pièce continue|Ein durchgehendes Stück
Full intervals|Intervalles entiers|Ganze Abschnitte
Mounts|Fixations|Halterungen
Turns|Tours|Windungen
Pitch|Pas|Teilung
Unused|Inutilisé|Ungenutzt
Actual clearance to diffuser|Distance réelle au diffuseur|Tatsächlicher Abstand zum Diffusor
The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length. With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.|Le rayon initial de 20 mm est une estimation. Saisissez le rayon minimal réel, l’intervalle de coupe et les dimensions montées avant d’imprimer. Vérifiez l’alimentation 5 V et le courant du variateur pour toute la longueur. Hors tension, coupez uniquement sur un repère du fabricant. Gardez le côté USB. Ne pliez jamais brusquement le ruban, ne superposez pas les tours et ne tassez pas l’excédent à l’intérieur. Vérifiez pliage, adhésif, chaleur et diffusion avant usage.|Der Startradius von 20 mm ist ein Schätzwert. Geben Sie vor dem Drucken den echten Mindestradius, den Schnittabstand und die Einbaumaße ein. Prüfen Sie 5-V-Netzteil und Dimmer für die gesamte Länge. Nur stromlos und an einer Herstellermarke kürzen. Das USB-Ende behalten. Den Streifen nie knicken, Windungen nicht überlappen und Überstand nicht hineinstopfen. Vor Gebrauch Biegegrenze, Klebung, Wärme und Lichtverteilung prüfen.
Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. Snap-in clips. Test a sample first. Allow 0.32 mm headroom and 0.38 mm grip.|Gardez le côté USB en bas. Essayez tout le parcours à blanc. Vérifiez le sens de pliage, le rayon et l’adhésif. Clips. Testez d’abord un échantillon. Prévoyez 0,32 mm de jeu et 0,38 mm de prise.|Das USB-Ende bleibt unten. Legen Sie den ganzen Weg erst probeweise aus. Prüfen Sie Biegerichtung, Radius und Klebung. Rastclips: zuerst ein Muster testen, mit 0,32 mm Luft und 0,38 mm Griff.
Checking part fit…|Vérification de l’ajustement…|Passung wird geprüft…
Details ↗|Détails ↗|Details ↗
Runs offline · Your photos stay on this device.|Fonctionne hors ligne · Vos photos restent sur cet appareil.|Läuft offline · Ihre Fotos bleiben auf diesem Gerät.
Prototype geometry · Test the fit before a full print.|Géométrie prototype · Testez l’ajustement avant une impression complète.|Prototyp-Geometrie · Vor dem vollständigen Druck die Passung testen.
Cancel|Annuler|Abbrechen
Export progress|Progression de l’export|Exportfortschritt
Backlit detail|Détail rétroéclairé|Hinterleuchtetes Detail
Fit|Ajuster|Einpassen
Backlit|Rétroéclairé|Hinterleuchtet
Filament layers|Couches de filament|Filamentschichten
Layer number|Numéro de couche|Schichtnummer
1 White|1 Blanc|1 Weiß
2 Cyan|2 Cyan|2 Cyan
3 Magenta|3 Magenta|3 Magenta
4 Yellow|4 Jaune|4 Gelb
Building full-resolution preview…|Création de l’aperçu en pleine résolution…|Vorschau in voller Auflösung wird erstellt…
Drag to pan. At 100%, each image sample occupies one screen pixel at standard browser scale. Colours and light transmission are estimates.|Glissez pour déplacer. À 100 %, chaque échantillon occupe un pixel à l’échelle standard du navigateur. Couleurs et transmission sont des estimations.|Zum Verschieben ziehen. Bei 100 % belegt jeder Bildpunkt ein Bildschirmpixel bei Standardzoom. Farben und Lichtdurchlass sind Schätzungen.
Assembly guide|Notice de montage|Montageanleitung
Download instructions ↓|Télécharger la notice ↓|Anleitung herunterladen ↓
Light placement|Placement de la lumière|Position des Lichts
Assembly order|Ordre de montage|Montagereihenfolge
From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently.|De gauche à droite : le dos amovible, le puits de lumière, la plaque opale, l’image et la lunette clipsée. Le support se retire séparément.|Von links nach rechts: abnehmbare Rückwand, Lichtschacht, Opalplatte, Bild und Rastblende. Der Ständer wird separat abgenommen.
Made to order ·|Sur commande ·|Auf Bestellung ·
Prefer a finished lamp?|Vous préférez une lampe finie ?|Lieber eine fertige Lampe?
Free DIY print files|Fichiers d’impression DIY gratuits|Kostenlose DIY-Druckdateien
Assembly ↗|Montage ↗|Montage ↗
Standard export|Export standard|Standardexport
Recommended|Recommandé|Empfohlen
Size and memory estimate|Estimation de taille et de mémoire|Schätzung zu Größe und Speicher
Dense surface STL|STL à surface dense|Dichtes Oberflächen-STL
Working memory scale|Ordre de grandeur de la mémoire|Benötigter Arbeitsspeicher
Planning estimates for the picture only. Assumes two triangles per grid cell and 80–115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.|Estimations pour l’image seule. Base : deux triangles par cellule et 80–115 octets par échantillon plus 48 Mo. Compact peut réduire les triangles. Compression, couleur, supports et navigateur influent sur la taille réelle et la mémoire.|Planungswerte nur für das Bild. Annahme: zwei Dreiecke je Rasterzelle und 80–115 Byte je Bildpunkt plus 48 MB. „Kompakt“ kann Dreiecke sparen. Kompression, Farbe, Stützen und Browser beeinflussen Größe und Speicherbedarf.
Picture setup|Réglage de l’image|Bildeinrichtung
Print view ↗|Vue d’impression ↗|Druckansicht ↗
Include four removable braces|Inclure quatre étais amovibles|Vier abnehmbare Stützstreben mitdrucken
0.12 mm layers · full infill. Remove the braces after printing.|Couches de 0,12 mm · remplissage complet. Retirez les étais après impression.|0,12-mm-Schichten · voll gefüllt. Streben nach dem Druck entfernen.
File size|Taille du fichier|Dateigröße
Compact|Compact|Kompakt
Original|Original|Original
Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.|Conserve l’espacement choisi. Les parties droites utilisent moins de triangles, avec au plus 0,01 mm d’écart en hauteur aux points omis de chaque rangée ou colonne.|Behält den gewählten Punktabstand. Gerade Bereiche nutzen weniger Dreiecke, mit höchstens 0,01 mm Höhenabweichung an ausgelassenen Punkten je Zeile oder Spalte.
Monochrome picture 3MF ↓|3MF image monochrome ↓|Einfarbiges Bild-3MF ↓
Lamp + picture 3MF ↓|3MF lampe + image ↓|3MF Lampe + Bild ↓
Frame only · 3MF ↓|Cadre seul · 3MF ↓|Nur Rahmen · 3MF ↓
Complete STL kit + guide ↓|Kit STL complet + notice ↓|Komplettes STL-Set + Anleitung ↓
Picture STL ↓|STL de l’image ↓|Bild-STL ↓
Fit test ↓|Test d’ajustement ↓|Passtest ↓
Stand 3MF ↓|Support 3MF ↓|Ständer 3MF ↓
Stand STL ↓|Support STL ↓|Ständer STL ↓
Check sliced layers for gaps or floating areas. The starting profile uses 256 × 256 mm plates. Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.|Recherchez les trous ou zones flottantes dans les couches tranchées. Le profil de départ utilise des plateaux de 256 × 256 mm. Choisissez votre imprimante et vos filaments. Vérifiez buse, plateau, supports et tour de purge dans votre trancheur. Aucun G-code.|Prüfen Sie die geslicten Schichten auf Lücken oder schwebende Bereiche. Das Startprofil nutzt Platten mit 256 × 256 mm. Wählen Sie Ihren Drucker und Ihre Filamente. Prüfen Sie Düse, Druckbett, Stützen und Spülturm in Ihrem Slicer. Kein G-Code.
Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.|Testez le câble USB, la rainure du support et les fixations avec les échantillons. Vérifiez le mou du câble, la stabilité et la température avant usage.|Testen Sie USB-Kabel, Ständernut und Befestigungen mit den Passmustern. Vor Gebrauch Kabelspiel, Standfestigkeit und Temperatur prüfen.
Image resolution|Résolution de l’image|Bildauflösung
0.4 mm nozzle|Buse 0,4 mm|0,4-mm-Düse
0.2 mm nozzle|Buse 0,2 mm|0,2-mm-Düse
Sample spacing|Espacement des échantillons|Punktabstand
0.06 mm · Finest|0,06 mm · Le plus fin|0,06 mm · Am feinsten
0.08 mm · Very fine|0,08 mm · Très fin|0,08 mm · Sehr fein
0.10 mm · Fine|0,10 mm · Fin|0,10 mm · Fein
Export grid|Grille d’export|Exportraster
Image samples|Échantillons d’image|Bildpunkte
1.08 million|1,08 million|1,08 Millionen
Effective spacing|Espacement effectif|Effektiver Abstand
Sample landscape. Upload your original photo to use all available detail.|Paysage d’exemple. Importez votre photo originale pour profiter de tous les détails.|Beispiellandschaft. Laden Sie Ihr Originalfoto hoch, um alle Details zu nutzen.
0.06 mm is the finest image spacing. Layer height is separate.|0,06 mm est l’espacement d’image le plus fin. La hauteur de couche est indépendante.|0,06 mm ist der feinste Punktabstand. Die Schichthöhe ist davon unabhängig.
X1 Carbon · PLA Basic reference profile|Profil de référence X1 Carbon · PLA Basic|Referenzprofil X1 Carbon · PLA Basic
Assembly notes|Notes de montage|Montagehinweise
Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.|Placez d’abord le câble. Appuyez uniformément sur le capot jusqu’à l’enclenchement. Gardez le contrôleur à l’extérieur.|Zuerst das Kabel einlegen. Die Abdeckung gleichmäßig andrücken, bis die Rasten greifen. Der Regler bleibt außen.
Save the build notes ↓|Enregistrer les notes de montage ↓|Bauhinweise speichern ↓
Plain|Uni|Glatt
Printed frame|Cadre imprimé|Gedruckter Rahmen
Diffuser and snap-in back|Diffuseur et dos clipsé|Diffusor und Rastrückwand
Assembly checklist|Liste de montage|Montage-Checkliste
Exploded ↗|Vue éclatée ↗|Explosionsansicht ↗
Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.|Choisissez une étape pour voir la vue correspondante. Cochez au fur et à mesure. Enregistrer conserve la liste dans le fichier du modèle.|Wählen Sie einen Schritt, um die passende Ansicht zu sehen. Haken Sie jeden Schritt ab. Beim Speichern bleibt die Liste in der Entwurfsdatei.
Completed|Terminé|Erledigt
Measure the light|Mesurer la lumière|Licht ausmessen
Test the fit|Tester l’ajustement|Passung testen
Print the parts|Imprimer les pièces|Teile drucken
Try the rear latches|Essayer les loquets arrière|Hintere Rasten ausprobieren
Prepare the light|Préparer la lumière|Licht vorbereiten
Mount the light|Monter la lumière|Licht montieren
Route the lead|Passer le câble|Kabel verlegen
Close the cover|Fermer le capot|Abdeckung schließen
Fit the picture|Placer l’image|Bild einsetzen
Check the assembled lamp|Vérifier la lampe assemblée|Montierte Lampe prüfen
Illustrated build guide ↓|Notice de montage illustrée ↓|Bebilderte Bauanleitung ↓
Parts CSV ↓|CSV des pièces ↓|Teile-CSV ↓
Text notes ↓|Notes en texte ↓|Textnotizen ↓
Bill of materials|Liste du matériel|Stückliste
7.2 × 6.5 mm bottom exit|Sortie inférieure 7,2 × 6,5 mm|Ausgang unten 7,2 × 6,5 mm
1 × USB cable cover|1 × cache-câble USB|1 × USB-Kabelabdeckung
1 × Light well|1 × puits de lumière|1 × Lichtschacht
Translucent white|Blanc translucide|Transluzentes Weiß
1 × Opal plate|1 × plaque opale|1 × Opalplatte
1 × Snap bezel|1 × lunette clipsée|1 × Rastblende
Upright|Debout|Aufrecht
1 × Lithophane|1 × lithophanie|1 × Lithophanie
1 × Stand pieces|1 × pièces du support|1 × Ständerteile
Integral to cover, with side release windows|Intégrées au capot, avec fenêtres d’ouverture latérales|In die Abdeckung integriert, mit seitlichen Lösefenstern
6 × Rear snap tabs|6 × languettes arrière|6 × hintere Rastnasen
1 × 5 V USB side-bending strip · inline dimmer|1 × ruban USB 5 V à pliage latéral · variateur en ligne|1 × 5-V-USB-Streifen, seitlich biegbar · Kabeldimmer
Match the rating of your light.|Selon les valeurs nominales de votre lumière.|Passend zu den Angaben Ihres Lichts.
1 × 5 V USB supply|1 × alimentation USB 5 V|1 × 5-V-USB-Netzteil
Before fitting the light|Avant de monter la lumière|Vor dem Einbau des Lichts
Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.|Débranchez avant le montage. Coupez le ruban uniquement aux repères prévus. Gardez la fiche et le contrôleur à l’extérieur. N’alimentez jamais une bobine enroulée ni un ruban superposé. Vérifiez les limites de pliage, l’alimentation 5 V et la température avec la lumière réelle.|Vor der Montage ausstecken. Band nur an zugelassenen Marken kürzen. Stecker und Regler bleiben außen. Niemals eine aufgerollte Spule oder überlappendes Band betreiben. Biegegrenzen, 5-V-Netzteil und Temperatur mit dem echten Licht prüfen.
Estimate price · {}|Estimer le prix · {}|Preis schätzen · {}
{} · Change|{} · Modifier|{} · Ändern
{} · unavailable|{} · indisponible|{} · nicht verfügbar
E{} · Ø42 mm shade|E{} · abat-jour Ø42 mm|E{} · Schirm Ø42 mm
{} · top opening Ø42 mm|{} · ouverture haute Ø42 mm|{} · obere Öffnung Ø42 mm
{} · base Ø{} mm|{} · base Ø{} mm|{} · Fuß Ø{} mm
{} LED tea light · {} fits by width. {}|{} bougie LED · {} tient en largeur. {}|{} LED-Teelicht · {} passt in die Breite. {}
{} LED tea light · {} fit by width. {}|{} bougie LED · {} tiennent en largeur. {}|{} LED-Teelicht · {} passen in die Breite. {}
{} LED tea lights · {} fit by width. {}|{} bougies LED · {} tiennent en largeur. {}|{} LED-Teelichter · {} passen in die Breite. {}
{} LED tea lights · {} fits by width. {}|{} bougies LED · {} tient en largeur. {}|{} LED-Teelichter · {} passt in die Breite. {}
{} × LED · dim areas|{} × LED · zones sombres|{} × LED · dunkle Bereiche
{} fit checks · No overlaps found|{} contrôles d’ajustement · aucun chevauchement|{} Passprüfungen · keine Überschneidungen
Download ready · {}|Téléchargement prêt · {}|Download bereit · {}
Complete {}|Terminer : {}|Abschließen: {}
{} mm in one piece|{} mm d’une seule pièce|{} mm in einem Stück
{} columns|{} colonnes|{} Spalten
{} rows|{} rangées|{} Reihen
{} turns|{} tours|{} Windungen
{} mm pitch|pas de {} mm|{} mm Teilung
{} mounts|{} fixations|{} Halterungen
Auto places or plans {}|Auto : {}|Auto: {}
{} mm minimum rear depth.|profondeur arrière minimale {} mm.|mindestens {} mm Tiefe hinten.
Outside {}|Extérieur {}|Außenmaß {}
Frame finish|Finition du cadre|Rahmenoberfläche
Stand finish|Finition du support|Ständeroberfläche
Snap-in back|dos clipsé|Rastrückwand
M3 hardware|visserie M3|M3-Schrauben
snap-in back|dos clipsé|Rastrückwand
Use existing frame|Utiliser un cadre existant|Vorhandenen Rahmen nutzen
Excluding shipping|hors frais de port|ohne Versand
{} excluding shipping|{} hors frais de port|{} ohne Versand
Picture – {}|Image – {}|Bild – {}
Finish – {}|Finition – {}|Oberfläche – {}
Back – {}|Dos – {}|Rückwand – {}
Relief – {}|Relief – {}|Relief – {}
{} cord set|Cordon {}|{}-Kabelfassung
For my custom design, please confirm you received both files (design JSON and original photo).|Pour mon modèle personnalisé, merci de confirmer la réception des deux fichiers (JSON du modèle et photo originale).|Bitte bestätigen Sie für meinen eigenen Entwurf den Erhalt beider Dateien (Entwurfs-JSON und Originalfoto).
Spiral pendant|Suspension en spirale|Spiral-Hängelampe
Wall sconce|Applique murale|Wandleuchte
Table lamp|Lampe de table|Tischlampe
Fluted pendant|Suspension cannelée|Geriffelte Hängelampe
Bedside lamp|Lampe de chevet|Nachttischlampe
Desk lamp|Lampe de bureau|Schreibtischlampe
Window tile|Vitrail plat|Fensterbild
BUILD NOTES|NOTICE DE MONTAGE|BAUHINWEISE
All dimensions are in mm.|Toutes les cotes sont en mm.|Alle Maße in mm.
Prototype design.|Conception prototype.|Prototyp-Entwurf.
Test the fit samples first.|Testez d’abord les échantillons d’ajustement.|Zuerst die Passmuster testen.
{} relief|relief {}|{} Relief
{} edge|bord {}|{} Rand
{} border|bordure {}|{} Einfassung
Sampling {} intervals, approx. {} mm|Échantillonnage {} intervalles, env. {} mm|Abtastung {} Intervalle, ca. {} mm
CMY grid {} intervals, approx. {} mm|Grille CMY {} intervalles, env. {} mm|CMY-Raster {} Intervalle, ca. {} mm
nozzle selection {} mm|buse choisie {} mm|gewählte Düse {} mm
Mesh|Maillage|Netz
Compact, 0.010 mm threshold along sampled lines|Compact, seuil de 0,010 mm le long des lignes échantillonnées|Kompakt, 0,010 mm Schwellwert entlang der Abtastlinien
Original Studio 6 mesh|Maillage d’origine Studio 6|Originalnetz Studio 6
standard colour dither|tramage couleur standard|Standard-Farbraster
clustered colour dither|tramage couleur groupé|gebündeltes Farbraster
Pattern|Motif|Muster
clearance {} per side|jeu {} par côté|Spiel {} je Seite
{} mm strip, {} mm thick.|Ruban de {} mm, épaisseur {} mm.|{}-mm-Streifen, {} mm dick.
Verify {} mm marks.|Vérifiez les repères de {} mm.|{}-mm-Markierungen prüfen.
{} intervals.|{} intervalles.|{} Abschnitte.
{} mm unused.|{} mm inutilisés.|{} mm ungenutzt.
Bend limit {} mm.|Limite de pliage {} mm.|Biegegrenze {} mm.
Print and dry-fit|Imprimer et assembler à blanc|Drucken und probeweise zusammensetzen
STLs are single-material solids.|Les STL sont des volumes mono-matière.|STL-Dateien sind Körper aus einem Material.
The lamp 3MF keeps the frame colours on separate plates by part.|Le 3MF de la lampe répartit les couleurs par pièce sur des plateaux séparés.|Die Lampen-3MF legt die Farben je Teil auf getrennte Platten.
In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project.|En image couleur, exportez un 3MF CMY + blanc séparé pour rester à quatre bobines par projet.|Bei Farbbildern das Bild als eigene CMY-+-Weiß-3MF exportieren, damit je Projekt vier Spulen reichen.
A picture STL only retains the surface shape.|Un STL d’image ne garde que la forme de la surface.|Ein Bild-STL enthält nur die Oberflächenform.
The layout assumes 256 × 256 mm plates.|La disposition suppose des plateaux de 256 × 256 mm.|Die Anordnung geht von 256 × 256 mm großen Platten aus.
The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.|Le profil choisi demande une X1 Carbon, une buse de 0,2 mm et du Bambu PLA Basic.|Das gewählte Profil verlangt X1 Carbon, eine 0,2-mm-Düse und Bambu PLA Basic.
The project requests X1 Carbon with the selected nozzle and Generic PLA.|Le projet demande une X1 Carbon avec la buse choisie et un PLA générique.|Das Projekt verlangt X1 Carbon mit der gewählten Düse und Generic PLA.
Select your installed printer and filament presets in Bambu Studio.|Choisissez votre imprimante et vos filaments dans Bambu Studio.|Wählen Sie in Bambu Studio Ihren Drucker und Ihre Filamentprofile.
Confirm the nozzle, build plate, filament mapping and purge tower location.|Vérifiez la buse, le plateau, l’affectation des filaments et la place de la tour de purge.|Prüfen Sie Düse, Druckplatte, Filamentzuordnung und Position des Spülturms.
Slice the plate and check Preview by filament before printing.|Tranchez et contrôlez l’aperçu par filament avant d’imprimer.|Vor dem Drucken slicen und die Vorschau nach Filament prüfen.
No print speeds or G-code are supplied.|Aucune vitesse d’impression ni G-code n’est fourni.|Druckgeschwindigkeiten und G-Code werden nicht mitgeliefert.
Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand.|Bois, métal et marbre sont rendus par un relief réel sur la bordure, les parois extérieures, le dos et le support.|Holz, Metall und Marmor entstehen als echtes Relief auf Rand, Außenwänden, Rückseite und Ständer.
Fit surfaces are protected.|Les surfaces d’ajustement sont préservées.|Passflächen bleiben glatt.
Their appearance depends on filament.|Le rendu dépend du filament.|Die Wirkung hängt vom Filament ab.
Use a translucent neutral material for both image and diffuser.|Utilisez une matière translucide neutre pour l’image et le diffuseur.|Für Bild und Diffusor ein neutrales, transluzentes Material verwenden.
Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet.|Imprimez le boîtier arrière et la pièce d’éclairage ouverture vers le haut, la bordure ou le chapeau lisse face vers le bas et le support sur ses pieds.|Rückgehäuse und Lichtteil mit der Öffnung nach oben drucken, glatten Rand oder Deckel mit der Sichtseite nach unten und den Ständer auf den Füßen.
Check the stand for bridges and overhangs.|Vérifiez les ponts et porte-à-faux du support.|Den Ständer auf Brücken und Überhänge prüfen.
Loop, Helix, Orrery and other open designs may need local supports.|Loop, Helix, Orrery et les autres formes ouvertes peuvent demander des supports locaux.|Loop, Helix, Orrery und andere offene Formen brauchen eventuell örtliche Stützen.
Keep supports clear of the seats and check stability before fitting the lamp.|Gardez les logements sans supports et vérifiez la stabilité avant de poser la lampe.|Stützen von den Sitzflächen fernhalten und vor dem Einsetzen die Standfestigkeit prüfen.
For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim.|Pour les pièces texturées, dos compris, contrôlez les appuis et ponts de la première couche, ou placez la face texturée vers le haut avec un support local sous la bordure.|Bei strukturierten Teilen samt Rückseite die Auflageflächen und Brücken der ersten Schicht prüfen oder die Struktur nach oben legen und den Rand örtlich stützen.
Check the latch windows and lead guides.|Vérifiez les fenêtres des loquets et les guides du câble.|Rastfenster und Kabelführungen prüfen.
Print upright along the bed Y axis.|Imprimez debout, le long de l’axe Y du plateau.|Aufrecht entlang der Y-Achse drucken.
Four sacrificial side ribs are included.|Quatre nervures latérales sacrificielles sont incluses.|Vier abtrennbare Seitenrippen sind enthalten.
Keep aligned as one assembly.|Gardez l’ensemble aligné.|Als eine Baugruppe ausgerichtet lassen.
Remove ribs and any arc cradle after cooling and trim the contact points before fitting.|Après refroidissement, retirez les nervures et le berceau éventuel, puis ébarbez les points de contact avant montage.|Nach dem Abkühlen Rippen und Bogenauflage entfernen und die Kontaktstellen vor dem Einbau versäubern.
Check 100% infill on the picture.|Vérifiez un remplissage de 100 % sur l’image.|Beim Bild 100 % Füllung prüfen.
CMY + white is a simulated colour separation.|CMY + blanc est une séparation des couleurs simulée.|CMY + Weiß ist eine simulierte Farbtrennung.
Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief.|La conversion locale utilise une base blanche de 0,2 mm, jusqu’à sept paliers de pigment de 0,1 mm et un relief blanc.|Die lokale Umwandlung nutzt 0,2 mm weißen Grund, bis zu sieben Farbstufen zu 0,1 mm und ein weißes Relief.
Keep all colour inserts assembled in the white relief.|Gardez tous les volumes de couleur assemblés dans le relief blanc.|Alle Farbkörper im weißen Relief zusammengesetzt lassen.
Check the actual sliced paths and use a test image to calibrate the colour dose.|Contrôlez les trajectoires tranchées et calibrez le dosage des couleurs avec une image test.|Die geslicten Bahnen prüfen und die Farbmenge mit einem Testbild abstimmen.
For upright monochrome use 0.12 mm layers.|En monochrome debout, utilisez des couches de 0,12 mm.|Bei aufrechtem Einfarbdruck 0,12-mm-Schichten verwenden.
Inspect the sliced preview and test exposure with your filament.|Inspectez l’aperçu et testez la luminosité avec votre filament.|Vorschau prüfen und die Helligkeit mit Ihrem Filament testen.
Deburr all mating surfaces and check snap flex before installing the strip.|Ébarbez les surfaces de contact et vérifiez la flexion des clips avant de poser le ruban.|Alle Passflächen entgraten und die Federung der Rasten prüfen, bevor der Streifen eingebaut wird.
Install the lighting|Installer l’éclairage|Beleuchtung einbauen
Try the rear latch and release-window samples.|Essayez les échantillons de loquet arrière et de fenêtre d’ouverture.|Die Muster für Rastnase und Lösefenster ausprobieren.
The printed tabs flex inward during assembly.|Les languettes imprimées fléchissent vers l’intérieur au montage.|Die gedruckten Rastnasen federn beim Zusammenbau nach innen.
Check the latch for damage after release.|Après ouverture, vérifiez que le loquet n’est pas abîmé.|Nach dem Lösen die Rastnase auf Schäden prüfen.
With power disconnected, trim only at a manufacturer cut mark.|Hors tension, coupez uniquement sur un repère du fabricant.|Nur stromlos und an einer Herstellermarke kürzen.
Keep the USB end.|Gardez le côté USB.|Das USB-Ende behalten.
Never kink the strip, overlap turns or pack loose excess inside.|Ne pliez jamais brusquement le ruban, ne superposez pas les tours et ne tassez pas l’excédent à l’intérieur.|Den Streifen nie knicken, Windungen nicht überlappen und Überstand nicht hineinstopfen.
Check the actual bend limit, adhesive, heat and diffusion before use.|Avant usage, vérifiez la limite de pliage réelle, l’adhésif, la chaleur et la diffusion.|Vor Gebrauch echte Biegegrenze, Klebung, Wärme und Lichtverteilung prüfen.
Keep the USB end at the bottom.|Gardez le côté USB en bas.|Das USB-Ende bleibt unten.
Dry-fit the entire path.|Essayez tout le parcours à blanc.|Den ganzen Weg zuerst probeweise auslegen.
Check the bend direction, radius and adhesive.|Vérifiez le sens de pliage, le rayon et l’adhésif.|Biegerichtung, Radius und Klebung prüfen.
Snap-in clips.|Clips.|Rastclips.
Test a sample first.|Testez d’abord un échantillon.|Zuerst ein Muster testen.
Allow {} mm headroom and {} mm grip.|Prévoyez {} mm de jeu et {} mm de prise.|{} mm Luft und {} mm Griff vorsehen.
The 20 mm starting radius is a design estimate.|Le rayon initial de 20 mm est une estimation.|Der Startradius von 20 mm ist ein Schätzwert.
Enter the actual minimum bend radius, cut interval and mounted dimensions before printing.|Saisissez le rayon minimal réel, l’intervalle de coupe et les dimensions montées avant d’imprimer.|Vor dem Drucken echten Mindestradius, Schnittabstand und Einbaumaße eingeben.
Verify the 5 V supply and dimmer current ratings for the full selected length.|Vérifiez l’alimentation 5 V et le courant du variateur pour toute la longueur choisie.|5-V-Netzteil und Dimmer für die gesamte gewählte Länge prüfen.
Route the USB cable|Passer le câble USB|USB-Kabel verlegen
inline dimmer|variateur en ligne|Kabeldimmer
size reference {}|référence de taille {}|Größenreferenz {}
Amazon.de search {}|recherche Amazon.de {}|Suche auf Amazon.de {}
USB inline dimmer|Variateur USB en ligne|USB-Kabeldimmer
Seat the lead in the bottom notch of the 8.5 mm cover.|Logez le câble dans l’encoche inférieure du capot de 8,5 mm.|Das Kabel in die untere Kerbe der 8,5-mm-Abdeckung legen.
Align the edges.|Alignez les bords.|Kanten ausrichten.
Press gradually until all {} tabs engage.|Appuyez progressivement jusqu’à l’enclenchement des {} languettes.|Nach und nach andrücken, bis alle {} Rastnasen greifen.
Release by pushing the tongues inward through the side windows, one at a time.|Pour ouvrir, poussez les languettes vers l’intérieur par les fenêtres latérales, une à une.|Zum Lösen die Zungen nacheinander durch die Seitenfenster nach innen drücken.
Engage the opal plate under the four small tabs.|Glissez la plaque opale sous les quatre petites pattes.|Die Opalplatte unter die vier kleinen Laschen einsetzen.
Lay the picture in the locating rim with the relief facing the display side.|Posez l’image dans la bordure de guidage, relief vers le côté visible.|Das Bild mit dem Relief zur Sichtseite in den Führungsrand legen.
Bring the lighting well down onto the face-down rim, align the hooks and press evenly.|Abaissez le puits de lumière sur la bordure posée face contre table, alignez les crochets et appuyez uniformément.|Den Lichtschacht auf den mit der Sichtseite unten liegenden Rand setzen, die Haken ausrichten und gleichmäßig drücken.
To change the picture, lift the lamp from the base and release each hook through its side window.|Pour changer d’image, soulevez la lampe du socle et libérez chaque crochet par sa fenêtre latérale.|Zum Bildwechsel die Lampe vom Sockel heben und jeden Haken durch sein Seitenfenster lösen.
Lower into the stand, routing the cable back through the centred groove.|Posez dans le support en faisant passer le câble vers l’arrière par la rainure centrale.|In den Ständer setzen und das Kabel durch die mittlere Nut nach hinten führen.
Keep the cable off the bearing faces.|Le câble ne doit pas passer sur les surfaces d’appui.|Das Kabel darf nicht auf den Auflageflächen liegen.
The groove guides the cable and provides no pull protection.|La rainure guide le câble mais ne le protège pas contre la traction.|Die Nut führt das Kabel nur und ist keine Zugentlastung.
Confirm the strip, marked interval, cut permission and bend radius.|Confirmez le ruban, l’intervalle marqué, la possibilité de coupe et le rayon de pliage.|Streifen, markierten Abstand, Kürzbarkeit und Biegeradius klären.
Check any strip clips with the actual light.|Vérifiez les clips avec le ruban réel.|Clips mit dem echten Licht prüfen.
Try the cable notch and stand groove.|Essayez l’encoche du câble et la rainure du support.|Kabelkerbe und Ständernut ausprobieren.
Check both mating fastener samples.|Vérifiez les deux échantillons de fixation.|Beide zusammengehörigen Befestigungsmuster prüfen.
Keep mating faces clean.|Gardez les surfaces de contact propres.|Passflächen sauber halten.
Inspect your sliced picture and check bed size before printing.|Contrôlez l’image tranchée et la taille du plateau avant d’imprimer.|Vor dem Drucken das geslicte Bild und die Plattengröße prüfen.
Fit the rear latch test to its window sample.|Assemblez le test de loquet avec son échantillon de fenêtre.|Das Rastmuster in das Fenstermuster einsetzen.
Press the tongue through the side opening to release.|Poussez la languette par l’ouverture latérale pour libérer.|Zum Lösen die Zunge durch die Seitenöffnung drücken.
Check for cracking.|Vérifiez l’absence de fissures.|Auf Risse prüfen.
Unplug the reel.|Débranchez la bobine.|Die Rolle ausstecken.
Trim at one approved mark, keeping the USB end.|Coupez sur un repère autorisé en gardant le côté USB.|An einer zugelassenen Marke kürzen und das USB-Ende behalten.
Lay the cord in the open lower notch.|Posez le câble dans l’encoche inférieure ouverte.|Das Kabel in die offene untere Kerbe legen.
Align the stand groove and leave slack.|Alignez la rainure du support et laissez du mou.|Ständernut ausrichten und etwas Kabelspiel lassen.
Align the cable opening.|Alignez le passage du câble.|Kabelöffnung ausrichten.
Press the edges in sequence and verify all {} tabs click into their windows.|Appuyez sur les bords à tour de rôle et vérifiez que les {} languettes s’enclenchent.|Die Ränder nacheinander andrücken und prüfen, dass alle {} Rastnasen einrasten.
To open, press the tabs inwards one at a time.|Pour ouvrir, poussez les languettes vers l’intérieur une à une.|Zum Öffnen die Nasen nacheinander nach innen drücken.
Seat the diffuser, align the image and snap on the rim.|Placez le diffuseur, alignez l’image et clipsez la bordure.|Diffusor einlegen, Bild ausrichten und den Rand aufrasten.
Check stability and cable slack before connecting a suitable 5 V USB supply.|Vérifiez la stabilité et le mou du câble avant de brancher une alimentation USB 5 V adaptée.|Standfestigkeit und Kabelspiel prüfen, dann erst ein passendes 5-V-USB-Netzteil anschließen.
Test brightness and heat.|Testez la luminosité et l’échauffement.|Helligkeit und Wärme testen.
Printed|Imprimé|Gedruckt
USB cable cover|Cache-câble USB|USB-Kabelabdeckung
Light well|Puits de lumière|Lichtschacht
Opal plate|Plaque opale|Opalplatte
Snap bezel|Lunette clipsée|Rastblende
Lithophane|Lithophanie|Lithophanie
Stand pieces|Pièces du support|Ständerteile
Printed feature|Détail imprimé|Angedrucktes Detail
Rear snap tabs|Languettes arrière|Hintere Rastnasen
Mounting|Fixation|Befestigung
{} mm target spacing, {} mm headroom, {} mm grip per edge|espacement visé {} mm, jeu {} mm, prise {} mm par bord|{} mm Sollabstand, {} mm Luft, {} mm Griff je Kante
verify {} mm cut pitch.|vérifiez le pas de coupe de {} mm.|Schnittraster {} mm prüfen.
Reference|Référence|Referenz
5 V USB dimmer kit|Kit USB 5 V à variateur|Dimmbares 5-V-USB-Set
25 mm marks.|repères de 25 mm.|25-mm-Markierungen.
Verify the bend direction and radius.|Vérifiez le sens et le rayon de pliage.|Biegerichtung und Radius prüfen.
Candidate only.|Simple suggestion.|Nur ein Vorschlag.
Confirm flat side bending, adhesive, cut marks and dimming for your exact variant.|Confirmez le pliage latéral à plat, l’adhésif, les repères de coupe et la gradation sur votre variante exacte.|Bei Ihrer Variante seitliches Biegen, Klebefläche, Schnittmarken und Dimmbarkeit prüfen.
Only for compatible bare 5 V strips within the current rating.|Uniquement pour des rubans 5 V nus compatibles, dans la limite de courant.|Nur für passende, blanke 5-V-Streifen innerhalb der Stromgrenze.
Use one controller only.|Un seul contrôleur.|Nur einen Regler verwenden.
5 V USB supply|Alimentation USB 5 V|5-V-USB-Netzteil
Unplug before assembly.|Débranchez avant le montage.|Vor der Montage ausstecken.
Trim tape only at approved marks.|Coupez le ruban uniquement aux repères prévus.|Band nur an zugelassenen Marken kürzen.
Keep the plug and controller outside.|Gardez la fiche et le contrôleur à l’extérieur.|Stecker und Regler bleiben außen.
Never power a wound reel or overlapping tape.|N’alimentez jamais une bobine enroulée ni un ruban superposé.|Niemals eine aufgerollte Spule oder überlappendes Band betreiben.
Verify bend limits, the 5 V supply and temperature with the actual light.|Vérifiez les limites de pliage, l’alimentation 5 V et la température avec la lumière réelle.|Biegegrenzen, 5-V-Netzteil und Temperatur mit dem echten Licht prüfen.
5 V USB wrap tape|Ruban USB 5 V enroulable|5-V-USB-Wickelband
5 V dimmable wrap tape|Ruban enroulable 5 V à variateur|Dimmbares 5-V-Wickelband
Print all fit samples.|Imprimez tous les échantillons d’ajustement.|Alle Passmuster drucken.
Test any strip clips with the actual light and adhesive.|Testez les clips avec le ruban et l’adhésif réels.|Clips mit dem echten Licht und Klebstoff testen.
Check the 7.2 × 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners.|Vérifiez l’encoche de 7,2 × 6,5 mm, le canal ouvert du support, l’enclenchement et les fixations arrière choisies.|Die 7,2 × 6,5-mm-Kerbe, den offenen Ständerkanal, die Rastung und die gewählten Rückwandbefestigungen prüfen.
Test your own cable without squeezing it.|Testez votre propre câble sans l’écraser.|Mit dem eigenen Kabel testen, ohne es zu quetschen.
Check puck and cable fit.|Vérifiez l’ajustement de la pastille et du câble.|Passung von Puck und Kabel prüfen.
Seat the puck with the lead aligned to the bottom.|Placez la pastille avec le câble vers le bas.|Den Puck mit dem Kabel nach unten einsetzen.
Ø60 × 8 mm USB disc|Disque USB Ø60 × 8 mm|USB-Scheibe Ø60 × 8 mm
Verify the Ø60 × 8 mm puck and lead.|Vérifiez la pastille Ø60 × 8 mm et son câble.|Puck Ø60 × 8 mm und Zuleitung prüfen.
Seat the puck with the cable at the bottom.|Placez la pastille avec le câble en bas.|Den Puck mit dem Kabel unten einsetzen.
Check adhesive and fit.|Vérifiez l’adhésif et l’ajustement.|Klebung und Passung prüfen.
Verify actual dimensions|Vérifiez les dimensions réelles|Tatsächliche Maße prüfen
Centre-out spiral|Spirale depuis le centre|Spirale von der Mitte
Continuous helix|Hélice continue|Durchgehende Wendel
{} base|socle {}|Sockel {}
The light tower requests normal supports under the clip pairs.|La tour lumineuse demande des supports normaux sous les paires de clips.|Der Lichtturm verlangt normale Stützen unter den Clippaaren.
Remove supports carefully and check each lip before installing the strip.|Retirez les supports avec soin et vérifiez chaque lèvre avant de poser le ruban.|Stützen vorsichtig entfernen und vor dem Einbau jede Lippe prüfen.
Print both sleeves upright.|Imprimez les deux manchons debout.|Beide Hülsen aufrecht drucken.
The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes.|Le modèle limite l’avancée du relief à 0,92 mm par mm de hauteur, ce qui peut adoucir les contrastes nets.|Das Modell begrenzt den Reliefanstieg auf 0,92 mm je mm Höhe, wodurch harte Tonwechsel weicher werden können.
Use a brim if needed.|Ajoutez une bordure d’impression si nécessaire.|Bei Bedarf einen Brim verwenden.
The image joins at the back.|L’image se raccorde à l’arrière.|Das Bild stößt hinten zusammen.
Feed the free tip through the base.|Passez l’extrémité libre par le socle.|Das freie Ende durch den Fuß führen.
Wind from the USB end at the foot upwards.|Enroulez du côté USB, en bas, vers le haut.|Vom USB-Ende am Fuß nach oben wickeln.
Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside.|Glissez le manchon opale dans le canal intérieur et l’image dans le canal extérieur, relief vers l’extérieur.|Die Opalhülse in den inneren und das Bild mit dem Relief nach außen in den äußeren Kanal schieben.
Align the cap with the four tower windows and engage evenly.|Alignez le chapeau sur les quatre fenêtres de la tour et enclenchez uniformément.|Den Deckel auf die vier Turmfenster ausrichten und gleichmäßig einrasten.
The sleeve hides these catches.|Le manchon cache ces crochets.|Die Hülse verdeckt diese Rasten.
Check that the cap can pull free during a dry fit before installing the sleeves.|Lors d’un essai à blanc, vérifiez que le chapeau se retire avant de poser les manchons.|Vor dem Einsetzen der Hülsen probeweise prüfen, ob sich der Deckel wieder abziehen lässt.
Feed the free end up through the base slot.|Faites monter l’extrémité libre par la fente du socle.|Das freie Ende durch den Schlitz im Fuß nach oben führen.
Wind from the powered end at the base to the free end at the top.|Enroulez du côté alimenté, en bas, vers l’extrémité libre, en haut.|Vom Einspeiseende am Fuß zum freien Ende oben wickeln.
Fit both sleeves and seat the top cap.|Placez les deux manchons et le chapeau.|Beide Hülsen einsetzen und den Deckel aufsetzen.
Light tower|Tour lumineuse|Lichtturm
Opal sleeve|Manchon opale|Opalhülse
Top cap|Chapeau|Deckel
Upright sleeve|Manchon debout|Aufrechte Hülse
Check the five 4 mm insert bores and 5.6 mm depth before fitting.|Avant le montage, vérifiez les cinq perçages de 4 mm et la profondeur de 5,6 mm.|Vor dem Einbau die fünf 4-mm-Bohrungen und 5,6 mm Tiefe prüfen.
Test your inserts first.|Testez d’abord vos inserts.|Zuerst Ihre Gewindeeinsätze testen.
Check slack and close with five M3 × 10 round head screws.|Vérifiez le mou et fermez avec cinq vis M3 × 10 à tête ronde.|Kabelspiel prüfen und mit fünf M3-×-10-Halbrundschrauben schließen.
Verify engagement and clearance before tightening.|Vérifiez la prise et le dégagement avant de serrer.|Vor dem Festziehen Gewindeeingriff und Freiraum prüfen.
Fit five inserts|Poser cinq inserts|Fünf Gewindeeinsätze setzen
Check the insert sample first.|Vérifiez d’abord l’échantillon d’insert.|Zuerst das Einsatzmuster prüfen.
Install from the rear of the lighting part.|Posez-les par l’arrière de la pièce d’éclairage.|Von der Rückseite des Lichtteils einsetzen.
Use five M3 × 10 screws.|Utilisez cinq vis M3 × 10.|Fünf M3-×-10-Schrauben verwenden.
Check engagement.|Vérifiez la prise.|Gewindeeingriff prüfen.
Keep the plug and any inline control outside.|Gardez la fiche et tout variateur en ligne à l’extérieur.|Stecker und Kabelregler bleiben außen.
Hardware|Quincaillerie|Kleinteile
M3 × 10 mm round head screws|Vis M3 × 10 mm à tête ronde|M3-×-10-mm-Halbrundschrauben
Check head in 6.5 mm recess|Vérifiez la tête dans le lamage de 6,5 mm|Sitz des Kopfs in der 6,5-mm-Senkung prüfen
M3 heat-set inserts|Inserts M3 à chaud|M3-Einschmelzgewinde
4 mm printed bore, 5.6 mm deep.|Perçage imprimé de 4 mm, profondeur 5,6 mm.|Gedruckte 4-mm-Bohrung, 5,6 mm tief.
Check insert spec.|Vérifiez la fiche de l’insert.|Daten des Einsatzes prüfen.
White base 0–0.20 mm|Base blanche 0–0,20 mm|Weißer Grund 0–0,20 mm
CMY in layers 3–9|CMY dans les couches 3–9|CMY in den Schichten 3–9
white relief above 0.90 mm.|relief blanc au-dessus de 0,90 mm.|weißes Relief über 0,90 mm.
Colour|Couleur|Farbe
Inspect sliced layers by filament under the intended lighting.|Contrôlez les couches par filament sous l’éclairage prévu.|Geslicte Schichten nach Filament unter der vorgesehenen Beleuchtung prüfen.
Print the CMY + white picture flat.|Imprimez l’image CMY + blanc à plat.|Das CMY-+-Weiß-Bild flach drucken.
In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm.|Dans l’aperçu tranché, cherchez du blanc jusqu’à 0,20 mm, du pigment seulement entre 0,20 et 0,90 mm et un relief blanc au-dessus de 0,90 mm.|In der Filamentvorschau sollten Weiß bis 0,20 mm, Farbe nur zwischen 0,20 und 0,90 mm und weißes Relief über 0,90 mm liegen.
Individual pigment layers depend on the picture.|Les couches de pigment dépendent de l’image.|Die einzelnen Farbschichten hängen vom Bild ab.
Use white in slot 1 and C, M, Y in slots 2, 3, 4.|Mettez le blanc en emplacement 1 et C, M, Y en 2, 3, 4.|Weiß in Schacht 1, C, M, Y in die Schächte 2, 3, 4.
The colour zones are quantized at 0.10 mm.|Les zones de couleur sont arrondies à 0,10 mm.|Die Farbzonen sind auf 0,10 mm gerastert.
With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.|Avec une buse 0,2, vérifiez dans Bambu Studio les couches de 0,04 au-dessus de 1 mm.|Mit 0,2-Düse in Bambu Studio die 0,04-Schichtvorgabe über 1 mm prüfen.
CMY + white, flat|CMY + blanc, à plat|CMY + Weiß, flach
Adhesive only.|Adhésif seul.|Nur Klebstoff.
Check the bond before closing.|Vérifiez le collage avant de fermer.|Vor dem Schließen die Klebung prüfen.
adhesive only|adhésif seul|nur Klebstoff
Use the strip adhesive on a clean plate|Collez l’adhésif du ruban sur une plaque propre|Die Klebefläche des Streifens auf eine saubere Platte kleben
Locking bridges.|Ponts de verrouillage.|Sperrbügel.
Print caps flat face down, then press them over the rails.|Imprimez les caches face plate vers le bas, puis enfoncez-les sur les rails.|Kappen mit der flachen Seite nach unten drucken und auf die Schienen drücken.
Lock caps|Caches de verrouillage|Sperrkappen
Print flat side down|Imprimer face plate vers le bas|Mit der flachen Seite nach unten drucken
Side retainers.|Retenues latérales.|Seitenhalter.
Wood|Bois|Holz
Metal|Métal|Metall
Marble|Marbre|Marmor
The outside rear face is smooth for faster slicing.|La face arrière extérieure est lisse pour accélérer le tranchage.|Die äußere Rückseite ist glatt, damit das Slicen schneller geht.
The 3MF sets a 45° bridge angle on any textured rim, cap or cover face.|Le 3MF règle un angle de pont de 45° sur les bordures, chapeaux ou capots texturés.|Die 3MF setzt bei strukturiertem Rand, Deckel oder Abdeckung einen Brückenwinkel von 45°.
For STL, set this angle on those parts in the slicer.|En STL, réglez cet angle dans le slicer pour ces pièces.|Bei STL diesen Winkel für diese Teile im Slicer einstellen.
If slicing is slow, enable Smooth rear face in Finish.|Si le tranchage est lent, activez la face arrière lisse dans Finition.|Wenn das Slicen langsam ist, unter „Oberfläche“ die glatte Rückseite aktivieren.
The outside cap face is smooth.|La face extérieure du chapeau est lisse.|Die äußere Deckelfläche ist glatt.
Print flat with the relief up.|Imprimez à plat, relief vers le haut.|Flach mit dem Relief nach oben drucken.
Add slicer supports for the upright plate.|Ajoutez des supports dans le slicer pour la plaque debout.|Für die aufrechte Platte Stützen im Slicer hinzufügen.
LARGE DESIGN.|GRAND MODÈLE.|GROSSER ENTWURF.
One full-size 3MF per part in the ZIP.|Un 3MF en taille réelle par pièce dans le ZIP.|Im ZIP liegt je Teil eine 3MF in Originalgröße.
Some parts can exceed 256 mm.|Certaines pièces peuvent dépasser 256 mm.|Einige Teile können größer als 256 mm sein.
Select a printer with enough XY and Z travel, centre each object at 100% and check for errors.|Choisissez une imprimante au volume suffisant, centrez chaque objet à 100 % et vérifiez les erreurs.|Einen Drucker mit genügend XY- und Z-Weg wählen, jedes Objekt bei 100 % zentrieren und auf Fehler prüfen.
No panel splitting.|Les pièces ne sont pas découpées.|Die Teile werden nicht geteilt.
{} sections|{} sections|{} Abschnitte
{} two-wire links|{} liaisons à deux fils|{} zweiadrige Verbindungen
{} mm between ends, plus slack|{} mm entre les extrémités, plus du mou|{} mm zwischen den Enden, plus Reserve
{} strip-to-wire ends|{} raccords ruban-fil|{} Streifen-Kabel-Anschlüsse
Locking covers.|Caches de verrouillage.|Sperrabdeckungen.
Unplug first.|Débranchez d’abord.|Zuerst ausstecken.
Only use a strip approved for cutting and reconnecting.|N’utilisez qu’un ruban prévu pour être coupé et reconnecté.|Nur einen Streifen verwenden, der gekürzt und neu verbunden werden darf.
Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity.|Suivez la liste numérotée, coupez sur les repères, gardez le côté USB sur la section 1 et respectez la polarité.|Der nummerierten Liste folgen, an den Marken schneiden, das USB-Ende an Abschnitt 1 lassen und die Polung beachten.
Prefer a solder-free connection?|Une connexion sans soudure ?|Lieber ohne Löten?
Look online for compatible solderless LED strip connectors.|Cherchez en ligne des connecteurs de ruban LED sans soudure compatibles.|Online nach passenden lötfreien LED-Streifenverbindern suchen.
Check the strip dimensions, contact layout, polarity and current rating before buying.|Avant d’acheter, vérifiez dimensions, contacts, polarité et courant.|Vor dem Kauf Maße, Kontaktbelegung, Polung und Strombelastbarkeit prüfen.
Insulate connections.|Isolez les connexions.|Verbindungen isolieren.
Lock the insulated wires behind the joints, leaving slack.|Bloquez les fils isolés derrière les jonctions en laissant du mou.|Die isolierten Kabel hinter den Verbindungen sichern und etwas Spiel lassen.
Printed holders provide mechanical retention only.|Les supports imprimés ne font qu’un maintien mécanique.|Gedruckte Halter dienen nur der mechanischen Befestigung.
Numbered cuts|Coupes numérotées|Nummerierte Schnitte
Two-wire links|Liaisons à deux fils|Zweiadrige Verbindungen
{} mm insulated diameter per wire|diamètre isolé {} mm par fil|{} mm Außendurchmesser je Ader
Compatible connector ends|Embouts de connecteurs compatibles|Passende Steckverbinder
{} mm, verify fit|{} mm, vérifiez l’ajustement|{} mm, Passung prüfen
Set the lift-off cap on both sleeves.|Posez le chapeau amovible sur les deux manchons.|Den abnehmbaren Deckel auf beide Hülsen setzen.
Slide the opal sleeve and picture into their bottom seats.|Glissez le manchon opale et l’image dans leurs logements du bas.|Opalhülse und Bild in ihre unteren Sitze schieben.
Check stability before use.|Vérifiez la stabilité avant usage.|Vor Gebrauch die Standfestigkeit prüfen.
The Simple stand requests tree supports in the 3MF.|Le support Simple demande des supports arborescents dans le 3MF.|Der Ständer „Schlicht“ verlangt in der 3MF Baumstützen.
The Simple stand requests normal supports in the 3MF.|Le support Simple demande des supports normaux dans le 3MF.|Der Ständer „Schlicht“ verlangt in der 3MF normale Stützen.
For STL, enable supports on this stand.|En STL, activez les supports sur ce support.|Bei STL Stützen für diesen Ständer aktivieren.
Arcade|Arcade|Arkade
Lattice|Treillis|Gitter
Helix|Hélice|Helix
Flute|Cannelure|Kannelur
Orrery|Planétaire|Orrery
Group|Groupe|Gruppe
Quantity|Quantité|Anzahl
Part|Pièce|Teil
Specification|Caractéristiques|Angaben
Print and assembly details|Détails d’impression et de montage|Hinweise zu Druck und Montage
Puck and cable|Pastille et câble|Puck und Kabel
Tower wrap|Enroulement de la tour|Turmwicklung
Strip path|Parcours du ruban|Streifenverlauf
8.5 mm rear cover|capot arrière de 8,5 mm|8,5-mm-Rückabdeckung
bottom cable groove|rainure de câble en bas|Kabelnut unten
{} build guide|notice de montage {}|Bauanleitung {}
Luma Studio · Photo art · test fit in millimetres|Luma Studio · Art photo · test d’ajustement en millimètres|Luma Studio · Fotokunst · Passtest in Millimetern
Use these two parts together.|Utilisez ces deux pièces ensemble.|Diese zwei Teile gehören zusammen.
The separate open frame has no fastener sockets.|Le cadre ouvert séparé n’a pas de logements de fixation.|Der einzelne offene Rahmen hat keine Befestigungen.
Export your picture insert and optional stand separately with the same measurements.|Exportez la plaque image et le support éventuel séparément, avec les mêmes dimensions.|Bildeinsatz und optionalen Ständer getrennt mit denselben Maßen exportieren.
Print flat backs down.|Imprimez les dos plats contre le plateau.|Die flachen Rückseiten nach unten drucken.
Review bridges, overhangs and the release windows in your slicer.|Contrôlez ponts, porte-à-faux et fenêtres d’ouverture dans le slicer.|Brücken, Überhänge und Lösefenster im Slicer prüfen.
Keep supports clear of the snap fingers.|Pas de supports sur les clips.|Die Rastfinger frei von Stützen halten.
Try the fit unpowered.|Essayez l’ajustement hors tension.|Die Passung ohne Strom testen.
Check insert clearance, tab flexibility and cable space before installation.|Avant montage, vérifiez le jeu de la plaque, la souplesse des languettes et la place du câble.|Vor dem Einbau Spiel des Einsatzes, Federung der Nasen und Platz fürs Kabel prüfen.
Use four M3 heat-set inserts for 4 mm bores (5.6 mm deep).|Utilisez quatre inserts M3 à chaud pour des perçages de 4 mm (profondeur 5,6 mm).|Vier M3-Einschmelzgewinde für 4-mm-Bohrungen (5,6 mm tief) verwenden.
Confirm the insert maker’s dimensions first.|Vérifiez d’abord les cotes du fabricant d’inserts.|Zuerst die Herstellermaße der Einsätze prüfen.
Fit M3 × 7 mm pan heads from behind.|Vissez par l’arrière des vis M3 × 7 mm à tête cylindrique.|Von hinten M3-×-7-mm-Flachkopfschrauben einsetzen.
Check the screw length before tightening.|Vérifiez la longueur des vis avant de serrer.|Vor dem Festziehen die Schraubenlänge prüfen.
Press the four tabs into their windows.|Enclenchez les quatre languettes dans leurs fenêtres.|Die vier Rastnasen in ihre Fenster drücken.
To open, gently depress the tabs through the side windows, one side at a time.|Pour ouvrir, enfoncez doucement les languettes par les fenêtres latérales, un côté à la fois.|Zum Öffnen die Nasen vorsichtig durch die Seitenfenster drücken, eine Seite nach der anderen.
Seat the USB puck on its adhesive in the locating ring with the wire facing down.|Collez la pastille USB dans la bague de guidage, câble vers le bas.|Den USB-Puck mit der Klebefläche in den Führungsring setzen, Kabel nach unten.
Place the picture against the front ledge.|Posez l’image contre le rebord avant.|Das Bild an die vordere Auflage legen.
Run the wire out through the bottom notch and the stand groove.|Faites sortir le câble par l’encoche du bas et la rainure du support.|Das Kabel durch die untere Kerbe und die Ständernut führen.
Keep the dimmer outside.|Gardez le variateur à l’extérieur.|Der Dimmer bleibt außen.
Never pinch the cable.|Ne pincez jamais le câble.|Das Kabel niemals einklemmen.
{} ↗|{} ↗|{} ↗
size reference|référence de taille|Größenreferenz
Amazon.de search|recherche Amazon.de|Suche auf Amazon.de
0.06 mm is the finest image spacing.|0,06 mm est l’espacement d’image le plus fin.|0,06 mm ist der feinste Punktabstand.
Layer height is separate.|La hauteur de couche est indépendante.|Die Schichthöhe ist davon unabhängig.
The white relief uses the full grid.|Le relief blanc utilise toute la grille.|Das weiße Relief nutzt das volle Raster.
Colour samples are grouped so the nozzle can print small patches.|Les échantillons de couleur sont groupés pour que la buse imprime de petites zones.|Farbpunkte werden gebündelt, damit die Düse kleine Flächen drucken kann.
{} mm is suggested for this nozzle and picture type.|{} mm est conseillé pour cette buse et ce type d’image.|Für diese Düse und Bildart werden {} mm empfohlen.
Adjust spacing without changing layer height.|Réglez l’espacement sans changer la hauteur de couche.|Der Abstand lässt sich ohne Änderung der Schichthöhe anpassen.
{} million|{} million|{} Millionen
01 / RECTANGLE|01 / RECTANGLE|01 / RECHTECK
02 / CIRCLE|02 / CERCLE|02 / KREIS
03 / CYLINDER|03 / CYLINDRE|03 / ZYLINDER
1 × USB strip kit|1 × kit ruban USB|1 × USB-Streifenset
10 × Snap-in clips|10 × clips|10 × Rastclips
2 m per kit with dimmer · {} used|2 m par kit avec variateur · {} utilisés|2 m je Set mit Dimmer · {} verbraucht
2 m per kit with dimmer|2 m par kit avec variateur|2 m je Set mit Dimmer
{} used|{} utilisés|{} verbraucht
{} release tabs hold the cover.|{} languettes retiennent le capot.|{} Rastnasen halten die Abdeckung.
Print the two rear latch samples to check the fit first.|Imprimez d’abord les deux échantillons de loquet pour vérifier l’ajustement.|Zuerst die zwei Rastmuster drucken und die Passung prüfen.
{} printable parts.|{} pièces imprimables.|{} druckbare Teile.
{} pair checks passed.|{} contrôles par paires réussis.|{} Paarprüfungen bestanden.
Includes housing, light and cable and picture envelope.|Inclut le boîtier, la lumière, le câble et l’espace image.|Umfasst Gehäuse, Licht und Kabel sowie den Bildraum.
Test cable bends, adhesive and snap forces on a print.|Testez pliage du câble, adhésif et force des clips sur une impression.|Kabelbiegung, Klebung und Rastkräfte am Druck testen.
{} release windows.|{} fenêtres d’ouverture.|{} Lösefenster.
Unplug the lamp and gently press each tab inwards while lifting the edge.|Débranchez la lampe et enfoncez doucement chaque languette en soulevant le bord.|Lampe ausstecken und jede Nase vorsichtig nach innen drücken, während Sie den Rand anheben.
A broad flared shade for a continuous landscape.|Un large abat-jour évasé pour un paysage continu.|Ein breiter, ausgestellter Schirm für eine durchgehende Landschaft.
The narrow end keeps the same opening as Kite and Twist.|Le côté étroit garde la même ouverture que Kite et Twist.|Das schmale Ende hat dieselbe Öffnung wie Kite und Twist.
A fixed border locates the picture.|Une bordure fixe positionne l’image.|Ein fester Rand führt das Bild.
Resizing changes the viewing area while preserving the thickness and snap fit.|Redimensionner change la zone visible sans toucher à l’épaisseur ni aux clips.|Beim Skalieren ändert sich die Sichtfläche, Dicke und Rastung bleiben.
Align the open 7.2 mm bottom notch with the recessed stand groove.|Alignez l’encoche ouverte de 7,2 mm avec la rainure du support.|Die offene 7,2-mm-Kerbe unten auf die vertiefte Ständernut ausrichten.
Test the actual lead and allow slack.|Testez votre câble et laissez du mou.|Mit dem echten Kabel testen und etwas Spiel lassen.
The plug stays outside.|La fiche reste à l’extérieur.|Der Stecker bleibt außen.
Backlight simulation|Simulation du rétroéclairage|Simulation der Hinterleuchtung
Backlit colour|Couleur rétroéclairée|Farbe mit Hinterleuchtung
Balanced|Équilibré|Ausgewogen
Base|Socle|Sockel
Body|Corps|Körper
Bottom exit|Sortie par le bas|Ausgang unten
Brightness|Luminosité|Helligkeit
Centre a colourful detail.|Centrez un détail coloré.|Ein farbiges Detail mittig setzen.
A small 3MF repeats the centre crop at print scale.|Un petit 3MF reprend le centre à l’échelle d’impression.|Eine kleine 3MF wiederholt den mittleren Ausschnitt in Druckgröße.
Left to right, Classic · Balanced · Rich.|De gauche à droite : Classique · Équilibré · Intense.|Von links nach rechts: Klassisch · Ausgewogen · Kräftig.
All three use your current dose, channel balance and patch width.|Les trois utilisent votre dosage, votre balance et votre largeur de zone.|Alle drei nutzen Ihre Farbmenge, Kanalbalance und Flächenbreite.
Choose palette|Choisir une palette|Palette wählen
Choose picture type|Choisir le type d’image|Bildart wählen
Classic|Classique|Klassisch
Rich|Intense|Kräftig
Clay|Argile|Ton
Colour dither|Tramage couleur|Farbraster
Colour dose|Dosage des couleurs|Farbmenge
Colour grid|Grille couleur|Farbraster-Auflösung
Colour patch|Zone de couleur|Farbfläche
Colour patterns|Motifs de couleur|Farbmuster
Colour test strip · 3MF ↓|Bande test couleur · 3MF ↓|Farbteststreifen · 3MF ↓
Crop|Cadrage|Ausschnitt
Cropped image|Image recadrée|Zugeschnittenes Bild
Cyan|Cyan|Cyan
Magenta|Magenta|Magenta
Yellow|Jaune|Gelb
Darkest|Le plus sombre|Am dunkelsten
Lightest|Le plus clair|Am hellsten
Diameter|Diamètre|Durchmesser
Distinct filaments|Filaments distincts|Einzelne Filamente
Drag to pan.|Glissez pour déplacer.|Zum Verschieben ziehen.
This view estimates light transmission through the white relief and colour layers.|Cette vue estime la transmission de la lumière à travers le relief blanc et les couches de couleur.|Diese Ansicht schätzt den Lichtdurchlass durch weißes Relief und Farbschichten.
For individual materials, choose Filament layers.|Pour voir chaque matière, choisissez Couches de filament.|Für einzelne Materialien „Filamentschichten“ wählen.
Drag to see the modeled height changes.|Glissez pour voir les variations de hauteur.|Ziehen Sie, um die Höhenunterschiede zu sehen.
Switch on the light to simulate transmission through the same relief.|Allumez la lumière pour simuler la transmission à travers ce relief.|Schalten Sie das Licht ein, um den Durchlass durch dasselbe Relief zu simulieren.
Edge diameter|Diamètre du bord|Randdurchmesser
Edge thickness|Épaisseur du bord|Randdicke
Feed the loose tape end through the base slot first.|Passez d’abord l’extrémité libre du ruban par la fente du socle.|Zuerst das lose Bandende durch den Schlitz im Fuß führen.
Wind upwards from the USB end.|Enroulez vers le haut depuis le côté USB.|Vom USB-Ende aus nach oben wickeln.
Filament balance|Balance des filaments|Filamentbalance
Fits {} mm|Tient dans {} mm|Passt in {} mm
Flutes|Cannelures|Kanneluren
Full-colour lithophane|Lithophanie en couleurs|Vollfarb-Lithophanie
Gamma|Gamma|Gamma
Gold marks the removable print aids.|Les aides d’impression amovibles sont en doré.|Gold markiert die abnehmbaren Druckhilfen.
They print in the same filament as the picture.|Elles s’impriment avec le même filament que l’image.|Sie werden mit demselben Filament wie das Bild gedruckt.
Graphite|Graphite|Graphit
Image tones|Tons de l’image|Bildtöne
Increase to soften colour bands.|Augmentez pour adoucir les bandes de couleur.|Höher stellen, um Farbstreifen zu glätten.
Reduce for smoother solid areas and smaller files.|Réduisez pour des aplats plus lisses et des fichiers plus petits.|Niedriger für glattere Flächen und kleinere Dateien.
Ink|Encre|Tinte
Inspect at full resolution ↗|Voir en pleine résolution ↗|In voller Auflösung ansehen ↗
Intensity|Intensité|Intensität
Invert tones|Inverser les tons|Töne umkehren
Lamp off|Lampe éteinte|Lampe aus
Layer {} · top Z {} mm|Couche {} · Z haut {} mm|Schicht {} · Oberkante Z {} mm
Layer {}|Couche {}|Schicht {}
top Z {} mm|Z haut {} mm|Oberkante Z {} mm
Light parts|Pièces d’éclairage|Lichtteile
Linen|Lin|Leinen
Lithophane maker|Créateur de lithophanies|Lithophanie-Werkstatt
Low rounded ring with a rear cable exit.|Anneau bas arrondi avec sortie de câble à l’arrière.|Niedriger runder Ring mit Kabelausgang hinten.
Test balance with the actual lamp.|Testez l’équilibre avec la vraie lampe.|Die Standfestigkeit mit der echten Lampe testen.
Match stand to frame|Support assorti au cadre|Ständer passend zum Rahmen
Material finishes|Finitions matière|Materialoptik
Midnight graphite|Graphite nuit|Mitternachtsgraphit
Minimal · {} mm wide × {} mm deep.|Minimal · {} mm de large × {} mm de profondeur.|Minimal · {} mm breit × {} mm tief.
{} mm wide × {} mm deep.|{} mm de large × {} mm de profondeur.|{} mm breit × {} mm tief.
A recessed seat and bottom cable groove keep the profile low.|Une assise encastrée et une rainure pour le câble gardent un profil bas.|Eingelassener Sitz und Kabelnut unten halten das Profil flach.
Test stability with the installed cable.|Testez la stabilité avec le câble installé.|Standfestigkeit mit eingelegtem Kabel testen.
Drag to rotate.|Glissez pour tourner.|Zum Drehen ziehen.
Select Lamp to return.|Choisissez Lampe pour revenir.|Zurück mit „Lampe“.
Mirror|Miroir|Spiegeln
Moderate colour boost for natural skin tones.|Couleurs modérément renforcées pour des carnations naturelles.|Leicht verstärkte Farben für natürliche Hauttöne.
Night|Nuit|Nacht
Original colour separation.|Séparation des couleurs d’origine.|Ursprüngliche Farbtrennung.
For an exact older design, also switch off wider patches.|Pour un ancien modèle identique, désactivez aussi les zones élargies.|Für einen exakten älteren Entwurf auch die breiteren Flächen ausschalten.
Palette|Palette|Palette
Picture on the bed|Image sur le plateau|Bild auf dem Druckbett
Pinstripe|Fines rayures|Nadelstreifen
Plum|Prune|Pflaume
Porcelain|Porcelaine|Porzellan
Preview only.|Aperçu uniquement.|Nur Vorschau.
Light passes through the modelled thickness and pigment layers.|La lumière traverse l’épaisseur et les couches de pigment modélisées.|Das Licht durchläuft die modellierte Dicke und die Farbschichten.
Actual results vary with filament, LEDs and diffuser.|Le résultat réel dépend du filament, des LED et du diffuseur.|Das echte Ergebnis hängt von Filament, LEDs und Diffusor ab.
Print flat.|Imprimez à plat.|Flach drucken.
Slot 1 is white, followed by cyan, magenta and yellow.|L’emplacement 1 est le blanc, puis cyan, magenta et jaune.|Schacht 1 ist Weiß, danach Cyan, Magenta und Gelb.
Use the picture 3MF for the colour layers.|Utilisez le 3MF de l’image pour les couches de couleur.|Für die Farbschichten die Bild-3MF verwenden.
Print upright with removable braces or choose flat below.|Imprimez debout avec étais amovibles ou choisissez à plat ci-dessous.|Aufrecht mit abnehmbaren Streben drucken oder unten „flach“ wählen.
Radio Kölsch · E27 reference|Radio Kölsch · référence E27|Radio Kölsch · E27-Referenz
Reference settings|Réglages de référence|Referenzeinstellungen
Reset crop|Réinitialiser le cadrage|Ausschnitt zurücksetzen
Review print files →|Voir les fichiers d’impression →|Druckdateien ansehen →
Sampling picture · 100%|Échantillonnage de l’image · 100 %|Bild wird abgetastet · 100 %
Scattering|Diffusion|Streuung
Show lamp ↗|Voir la lampe ↗|Lampe zeigen ↗
Simulated backlight through the relief and CMY layers.|Rétroéclairage simulé à travers le relief et les couches CMY.|Simulierte Hinterleuchtung durch Relief und CMY-Schichten.
LED placement and scattering affect brightness.|La position des LED et la diffusion influent sur la luminosité.|LED-Position und Streuung beeinflussen die Helligkeit.
Switch off to inspect the surface.|Éteignez pour examiner la surface.|Ausschalten, um die Oberfläche zu prüfen.
Simulating the backlight…|Simulation du rétroéclairage…|Hinterleuchtung wird simuliert…
Snap-in cover|Capot clipsé|Rastabdeckung
Start at 1.00.|Commencez à 1,00.|Bei 1,00 beginnen.
Change one channel by 0.05 at a time.|Modifiez un canal de 0,05 à la fois.|Immer nur einen Kanal um 0,05 ändern.
If the print looks too red, raise cyan.|Si le tirage paraît trop rouge, augmentez le cyan.|Ist der Druck zu rot, Cyan erhöhen.
For green, raise magenta.|S’il est trop vert, augmentez le magenta.|Bei Grünstich Magenta erhöhen.
For blue, raise yellow.|S’il est trop bleu, augmentez le jaune.|Bei Blaustich Gelb erhöhen.
Check light and neutral areas.|Contrôlez les zones claires et neutres.|Helle und neutrale Bereiche prüfen.
Stronger colour for pale prints.|Couleurs plus fortes pour les tirages pâles.|Kräftigere Farben für blasse Drucke.
Check a small sample under your lamp.|Vérifiez un petit échantillon sous votre lampe.|Ein kleines Muster unter Ihrer Lampe prüfen.
Tape thickness|Épaisseur du ruban|Banddicke
The crop shows the image inside the border.|Le cadrage montre l’image à l’intérieur de la bordure.|Der Ausschnitt zeigt das Bild innerhalb des Rands.
The display side|Le côté visible|Die Sichtseite
The fine line marks the border.|Le trait fin marque la bordure.|Die feine Linie markiert den Rand.
Dark pixels print thicker.|Les pixels sombres s’impriment plus épais.|Dunkle Bildpunkte werden dicker gedruckt.
The image crops to a circle.|L’image est recadrée en cercle.|Das Bild wird rund zugeschnitten.
The seat follows the edge thickness.|Le logement suit l’épaisseur du bord.|Der Sitz richtet sich nach der Randdicke.
Regenerate the light housing and bezel after changing it.|Régénérez le boîtier et la lunette après modification.|Nach einer Änderung Lichtgehäuse und Blende neu erzeugen.
Keep the same edge size for interchangeable pictures.|Gardez le même bord pour des images interchangeables.|Für austauschbare Bilder dieselbe Randgröße beibehalten.
The wraparound picture slides over a separate opal sleeve under the cap.|L’image enveloppante glisse sur un manchon opale séparé sous le chapeau.|Das Rundum-Bild gleitet unter dem Deckel über eine eigene Opalhülse.
Try all three on one strip|Essayer les trois sur une bande|Alle drei auf einem Streifen testen
Two white base layers, colour in layers 3–9, then white relief.|Deux couches de base blanches, couleur aux couches 3–9, puis relief blanc.|Zwei weiße Grundschichten, Farbe in den Schichten 3–9, dann weißes Relief.
Compare with light behind the flat side.|Comparez avec la lumière derrière la face plate.|Mit Licht hinter der flachen Seite vergleichen.
Use the same backlight and brightness for each test.|Utilisez le même éclairage et la même intensité à chaque test.|Für jeden Test dasselbe Licht und dieselbe Helligkeit verwenden.
Upload a photo|Importer une photo|Foto hochladen
Use translucent white for the picture and diffuser.|Utilisez un blanc translucide pour l’image et le diffuseur.|Für Bild und Diffusor transluzentes Weiß verwenden.
Use wider colour patches|Utiliser des zones de couleur plus larges|Breitere Farbflächen verwenden
Wider patches span at least two nozzle diameters to help retain pigment when slicing.|Les zones larges couvrent au moins deux diamètres de buse pour conserver le pigment au tranchage.|Breite Flächen sind mindestens zwei Düsendurchmesser groß, damit beim Slicen keine Farbe verloren geht.
Switch off for finer colour boundaries.|Désactivez pour des contours de couleur plus fins.|Für feinere Farbgrenzen ausschalten.
Wrap length|Longueur d’enroulement|Wickellänge
X1 Carbon · Generic PLA.|X1 Carbon · PLA générique.|X1 Carbon · Generic PLA.
Generic PLA.|PLA générique.|Generic PLA.
Select your printer and filament before slicing.|Choisissez imprimante et filament avant de trancher.|Vor dem Slicen Drucker und Filament wählen.
Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.|Les grands maillages peuvent mettre des minutes à exporter et trancher. Une grille plus fine ne garantit pas plus de détails imprimables.|Große Netze brauchen beim Export und Slicen oft Minuten. Ein feineres Raster bringt nicht unbedingt mehr druckbare Details.
The 3D preview could not start in this browser. File exports still work.|L’aperçu 3D n’a pas pu démarrer dans ce navigateur. Les exports fonctionnent toujours.|Die 3D-Vorschau konnte in diesem Browser nicht starten. Der Dateiexport funktioniert trotzdem.
Luna prints upright. The photo is preserved in monochrome.|Luna s’imprime debout. La photo est conservée en monochrome.|Luna wird aufrecht gedruckt. Das Foto bleibt einfarbig erhalten.
Preview failed.|L’aperçu a échoué.|Vorschau fehlgeschlagen.
Rebuilding geometry…|Reconstruction de la géométrie…|Geometrie wird neu berechnet…
Geometry worker stopped. Open the saved file in a desktop browser.|Le calcul de géométrie s’est arrêté. Ouvrez le fichier enregistré sur un ordinateur.|Die Geometrieberechnung wurde beendet. Öffnen Sie die gespeicherte Datei in einem Desktop-Browser.
Export failed. Try a coarser image spacing.|L’export a échoué. Essayez un espacement d’image plus grand.|Export fehlgeschlagen. Versuchen Sie einen gröberen Punktabstand.
The picture wraps once around the tower. Its seam faces the back.|L’image fait une fois le tour de la tour. La jointure est à l’arrière.|Das Bild läuft einmal um den Turm. Die Naht liegt hinten.
Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.|Sortez la lampe du support pour accéder aux vis du dessous. Le cache-câble se sépare de la tour lumineuse.|Heben Sie die Lampe aus dem Ständer, um an die Schrauben unten zu kommen. Die Kabelabdeckung lässt sich vom Lichtturm lösen.
The screws engage heat-set inserts in the lighting housing.|Les vis s’engagent dans les inserts du boîtier d’éclairage.|Die Schrauben greifen in die Gewindeeinsätze im Lichtgehäuse.
The teal cable leaves through the bottom of the cover and runs back through the stand.|Le câble turquoise sort par le bas du capot et repart par le support.|Das türkise Kabel tritt unten aus der Abdeckung aus und läuft durch den Ständer zurück.
Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.|Retirez le chapeau, l’image puis le diffuseur. Les deux manchons sont montrés à côté de la tour pour plus de clarté.|Deckel abnehmen, dann Bild und Diffusor abheben. Beide Hülsen werden zur Übersicht neben dem Turm gezeigt.
CMY layers.|Couches CMY.|CMY-Schichten.
The sleeve stands on its full circular edge. Check a brim in your slicer.|Le manchon repose sur tout son bord circulaire. Vérifiez une bordure d’impression dans le slicer.|Die Hülse steht auf ihrem ganzen runden Rand. Prüfen Sie im Slicer, ob ein Brim nötig ist.
Upright without braces. Add your own support in the slicer.|Debout sans étais. Ajoutez vos propres supports dans le slicer.|Aufrecht ohne Streben. Fügen Sie im Slicer eigene Stützen hinzu.
The smooth side rests on the bed. The image relief faces up.|La face lisse repose sur le plateau. Le relief est vers le haut.|Die glatte Seite liegt auf dem Druckbett. Das Bildrelief zeigt nach oben.
A slim plinth and recessed foot create a fine shadow line.|Un socle fin sur pied en retrait dessine une ligne d’ombre délicate.|Ein schmaler Sockel mit zurückgesetztem Fuß erzeugt eine feine Schattenfuge.
The trunk divides into branches beneath the seat. Adjust their spread and lean.|Le tronc se divise en branches sous l’assise. Réglez leur écartement et leur inclinaison.|Der Stamm teilt sich unter dem Sitz in Äste. Spreizung und Neigung sind einstellbar.
A sculpted stem rises into the cradle. Adjust the height, thickness and lean.|Une tige sculptée monte dans le berceau. Réglez hauteur, épaisseur et inclinaison.|Ein geformter Stiel führt in die Schale. Höhe, Dicke und Neigung sind einstellbar.
Check balance at the chosen dimensions.|Vérifiez l’équilibre aux dimensions choisies.|Prüfen Sie die Standfestigkeit bei den gewählten Maßen.
A low ring seats the cable base.|Un anneau bas accueille la base du câble.|Ein niedriger Ring nimmt den Kabelfuß auf.
Three splayed legs under one ring.|Trois pieds écartés sous un anneau.|Drei gespreizte Beine unter einem Ring.
Eight open arches run around the base.|Huit arches ouvertes entourent la base.|Acht offene Bögen umlaufen den Sockel.
A continuous hourglass profile.|Un profil continu en sablier.|Ein durchgehendes Sanduhrprofil.
Diagonal struts form an open lattice.|Des montants diagonaux forment un treillis ouvert.|Schräge Streben bilden ein offenes Gitter.
Twelve swept vanes link two rings. Check bridges below the upper ring.|Douze ailettes courbes relient deux anneaux. Vérifiez les ponts sous l’anneau supérieur.|Zwölf geschwungene Lamellen verbinden zwei Ringe. Prüfen Sie die Brücken unter dem oberen Ring.
A ripple of vertical fins around a flared foot.|Une ondulation d’ailettes verticales autour d’un pied évasé.|Eine Welle senkrechter Rippen um einen ausgestellten Fuß.
Two tilted rings cross over a recessed drum. Use local supports under the rings.|Deux anneaux inclinés se croisent sur un tambour en retrait. Supports locaux sous les anneaux.|Zwei geneigte Ringe kreuzen sich über einer eingelassenen Trommel. Unter den Ringen örtlich stützen.
A continuous shallow groove runs along the rounded base.|Une rainure continue peu profonde suit la base arrondie.|Eine flache, durchgehende Rille läuft um den runden Sockel.
Two separate angled feet. Fit one under each side.|Deux pieds inclinés séparés. Placez-en un de chaque côté.|Zwei getrennte schräge Füße. Je einen unter jede Seite setzen.
The arch supports the lamp in a saddle across its crown.|L’arche porte la lampe dans une selle au sommet.|Der Bogen trägt die Lampe in einem Sattel auf seinem Scheitel.
A flared pedestal cups the lower edge.|Un piédestal évasé enserre le bord inférieur.|Ein ausgestellter Sockel umfasst die untere Kante.
The crossed beams terminate in slotted tips.|Les barres croisées se terminent par des embouts rainurés.|Die gekreuzten Balken enden in geschlitzten Spitzen.
The lamp drops directly into the oval. Check support under the upper curve.|La lampe se pose directement dans l’ovale. Vérifiez le support sous la courbe supérieure.|Die Lampe setzt direkt im Oval ein. Prüfen Sie die Stützen unter der oberen Rundung.
The grooved fins support the lamp directly.|Les ailettes rainurées portent directement la lampe.|Die genuteten Lamellen tragen die Lampe direkt.
Slide the edge into the crescent with its long arm opposite the cable exit.|Glissez le bord dans le croissant, son long bras à l’opposé de la sortie du câble.|Schieben Sie die Kante in die Sichel, der lange Arm gegenüber dem Kabelausgang.
Luna prints upright in monochrome. Choose Halo or Orbit for flat colour printing.|Luna s’imprime debout en monochrome. Choisissez Halo ou Orbit pour la couleur à plat.|Luna wird aufrecht und einfarbig gedruckt. Für flachen Farbdruck wählen Sie Halo oder Orbit.
Upright on the bottom ring. Check brim and seam placement.|Debout sur l’anneau du bas. Vérifiez bordure d’impression et jointure.|Aufrecht auf dem unteren Ring. Brim und Nahtposition prüfen.
Uses the Studio 6 triangulation. Large files can take longer to open and slice.|Utilise la triangulation Studio 6. Les gros fichiers sont plus longs à ouvrir et trancher.|Nutzt die Studio-6-Triangulation. Große Dateien brauchen länger zum Öffnen und Slicen.
Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.|Les zones voisines partagent un seuil de tramage. De petits points peuvent fusionner et le grain changer. Vérifiez les trous dans les couches couleur. Le relief blanc ne change pas.|Benachbarte Flächen teilen sich einen Rasterschwellwert. Kleine Punkte können verschmelzen und die Körnung sich ändern. Prüfen Sie die Farbschichten auf Lücken. Das weiße Relief bleibt gleich.
Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time.|La couleur standard garde chaque zone de pigment. Grouper les points change le motif et peut réduire le temps de tranchage.|Die Standardfarbe behält jede Farbfläche. Das Bündeln der Punkte ändert das Muster und kann das Slicen verkürzen.
Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs.|Utilisez un panorama. Les deux côtés se rejoignent à l’arrière. Le manchon limite les pentes pour réduire les porte-à-faux.|Nehmen Sie ein Panorama. Beide Seiten treffen sich hinten. Die Hülse begrenzt Schrägen, um Überhänge zu verringern.
The fourth accent uses the same filament as the picture and diffuser.|La quatrième teinte utilise le même filament que l’image et le diffuseur.|Der vierte Akzent nutzt dasselbe Filament wie Bild und Diffusor.
The picture and diffuser share the light parts swatch below.|L’image et le diffuseur partagent la couleur des pièces d’éclairage ci-dessous.|Bild und Diffusor verwenden die Farbe der Lichtteile unten.
Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.|Lissez le chapeau ou la face arrière séparément pour accélérer le tranchage. Texture latérale, ajustement et détails restent identiques.|Deckel oder Rückseite lassen sich einzeln glätten, um das Slicen zu beschleunigen. Seitenstruktur, Passung und Fotodetails bleiben gleich.
Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.|Seule la face côté plateau du capot est lissée. Bordure, côtés, support et image gardent leurs détails.|Nur die auf dem Druckbett liegende Seite der Abdeckung wird geglättet. Rand, Seiten, Ständer und Bild behalten ihre Details.
The 3MF uses a 45° bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.|Le 3MF utilise un angle de pont de 45° sur le capot et la bordure ou le chapeau texturés. Si le tranchage bloque à 25 %, essayez une face arrière lisse.|Die 3MF nutzt 45° Brückenwinkel bei strukturierter Abdeckung sowie Rand oder Deckel. Hängt das Slicen bei 25 %, versuchen Sie eine glatte Rückseite.
Custom colour turns off the simulated material and keeps the printed relief.|La couleur personnalisée désactive la matière simulée et garde le relief imprimé.|Eine eigene Farbe schaltet das simulierte Material aus, das gedruckte Relief bleibt.
Stand uses the selected slot. Shared accents use the same filament.|Le support utilise l’emplacement choisi. Les accents communs utilisent le même filament.|Der Ständer nutzt den gewählten Schacht. Gemeinsame Akzente nutzen dasselbe Filament.
If slicing is slow, use Finish to smooth the cap or rear face.|Si le tranchage est lent, lissez le chapeau ou la face arrière dans Finition.|Ist das Slicen langsam, glätten Sie unter „Oberfläche“ Deckel oder Rückseite.
Smooth rear face enabled.|Face arrière lisse activée.|Glatte Rückseite aktiviert.
Textured cover and rim or cap · 45° bridge angle in 3MF. For faster slicing, choose Finish → Smooth rear face.|Capot et bordure ou chapeau texturés · angle de pont 45° dans le 3MF. Pour trancher plus vite : Finition → face arrière lisse.|Abdeckung und Rand oder Deckel strukturiert · 45° Brückenwinkel in der 3MF. Schneller slicen: Oberfläche → glatte Rückseite.
The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip.|La tour à ruban de Luna demande des supports normaux sous les clips dans le 3MF. Retirez-les avec soin avant de poser le ruban.|Der Luna-Streifenturm verlangt in der 3MF normale Stützen unter den Clips. Entfernen Sie sie vorsichtig, bevor Sie den Streifen montieren.
Check sliced layers for gaps or floating areas. The starting profile uses 256 × 256 mm plates.|Recherchez trous ou zones flottantes dans les couches tranchées. Le profil de départ utilise des plateaux de 256 × 256 mm.|Prüfen Sie die geslicten Schichten auf Lücken oder schwebende Bereiche. Das Startprofil nutzt Platten mit 256 × 256 mm.
Switch to a suitable printer before slicing. Keep the scale at 100%.|Passez à une imprimante adaptée avant de trancher. Gardez l’échelle à 100 %.|Vor dem Slicen auf einen passenden Drucker wechseln. Maßstab bei 100 % lassen.
Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.|Choisissez votre imprimante et vos filaments. Vérifiez buse, plateau, supports et tour de purge dans votre trancheur. Aucun G-code.|Wählen Sie Drucker- und Filamentprofile. Prüfen Sie Düse, Druckbett, Stützen und Spülturm in Ihrem Slicer. Kein G-Code.
Five M3 × 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.|Cinq vis arrière M3 × 10 et cinq inserts. Vérifiez longueur et assise des têtes. Gardez le contrôleur à l’extérieur.|Fünf M3-×-10-Schrauben hinten und fünf Einsätze. Schraubenlänge und Kopfsitz prüfen. Der Regler bleibt außen.
The export enlarges the crop. A larger original or less zoom can reveal more detail.|L’export agrandit le cadrage. Un original plus grand ou moins de zoom révèle plus de détails.|Der Export vergrößert den Ausschnitt. Ein größeres Original oder weniger Zoom zeigt mehr Details.
Your photo covers the export grid.|Votre photo couvre la grille d’export.|Ihr Foto deckt das Exportraster ab.
Large files can take several minutes to build and slice.|Les gros fichiers peuvent mettre plusieurs minutes à se créer et se trancher.|Große Dateien können beim Erstellen und Slicen mehrere Minuten brauchen.
The edges may look dim. Check illumination before printing the final picture.|Les bords peuvent paraître sombres. Vérifiez l’éclairage avant d’imprimer l’image finale.|Die Ränder können dunkel wirken. Prüfen Sie die Ausleuchtung, bevor Sie das fertige Bild drucken.
Five rear screws and inserts. Reprint both mating parts after changing the attachment.|Cinq vis arrière et inserts. Réimprimez les deux pièces jointives après changement de fixation.|Fünf Schrauben hinten mit Einsätzen. Nach einem Wechsel der Befestigung beide Gegenstücke neu drucken.
Unplug and check polarity.|Débranchez et vérifiez la polarité.|Ausstecken und Polung prüfen.
Image area before slicing. The first two layers are white. Layers 3–9 may contain colour. Compare with Bambu Studio’s Filament preview. Small details can change when sliced.|Zone d’image avant tranchage. Les deux premières couches sont blanches. Les couches 3–9 peuvent contenir de la couleur. Comparez avec l’aperçu filament de Bambu Studio. Les petits détails peuvent changer au tranchage.|Bildbereich vor dem Slicen. Die ersten zwei Schichten sind weiß. Die Schichten 3–9 können Farbe enthalten. Vergleiche mit der Filamentvorschau in Bambu Studio. Kleine Details können sich beim Slicen ändern.
White foundation.|Base blanche.|Weißer Grund.
Compare this layer with the Filament view in your slicer.|Comparez cette couche avec la vue Filament du slicer.|Vergleiche diese Schicht mit der Filamentansicht im Slicer.
The upper white relief controls transmitted light.|Le relief blanc supérieur règle la lumière transmise.|Das obere weiße Relief steuert den Lichtdurchlass.
Preview failed. Try a wider sample spacing.|L’aperçu a échoué. Essayez un espacement plus grand.|Vorschau fehlgeschlagen. Versuchen Sie einen größeren Punktabstand.
Please use PNG, JPG or WebP.|Utilisez PNG, JPG ou WebP.|Bitte PNG, JPG oder WebP verwenden.
Could not decode the picture.|Impossible de lire l’image.|Das Bild konnte nicht gelesen werden.
Choose a Luma design JSON file.|Choisissez un fichier JSON de modèle Luma.|Wählen Sie eine Luma-Entwurfsdatei (JSON).
This older design has an embedded print file. Upload the original photo to make a new picture.|Cet ancien modèle contient un fichier d’impression intégré. Importez la photo originale pour créer une nouvelle image.|Dieser ältere Entwurf enthält eine eingebettete Druckdatei. Laden Sie das Originalfoto hoch, um ein neues Bild zu erzeugen.
Choose a Luma settings JSON and the original photo, or open a saved project on its own.|Choisissez un JSON de réglages Luma et la photo originale, ou ouvrez un projet enregistré seul.|Wählen Sie eine Luma-Einstellungsdatei und das Originalfoto, oder öffnen Sie ein gespeichertes Projekt allein.
Select one design JSON and optionally its original photo.|Sélectionnez un JSON de modèle et, si vous le souhaitez, sa photo originale.|Wählen Sie eine Entwurfsdatei und optional das Originalfoto.
Enter a cut interval from 0.01 to 350 mm.|Saisissez un intervalle de coupe entre 0,01 et 350 mm.|Geben Sie einen Schnittabstand von 0,01 bis 350 mm ein.
The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.|La boutique s’ouvre à part. Copiez les détails ci-dessous pour partager votre modèle. Aucune photo ni réglage n’est transmis.|Der Shop öffnet separat. Kopieren Sie die Angaben unten, um Ihren Entwurf zu teilen. Fotos und Einstellungen werden nicht übertragen.
Email requests are paused. Keep a copy of the details for later. Your photo stays on this device.|Les demandes par e-mail sont suspendues. Gardez une copie des détails. Votre photo reste sur cet appareil.|E-Mail-Anfragen sind pausiert. Speichern Sie die Angaben für später. Ihr Foto bleibt auf diesem Gerät.
Request copied.|Demande copiée.|Anfrage kopiert.
Text selected. Use Copy on your device or save the text file.|Texte sélectionné. Utilisez Copier ou enregistrez le fichier texte.|Text markiert. Nutzen Sie „Kopieren“ oder speichern Sie die Textdatei.
Made-to-order estimates are off or unavailable. DIY files remain available.|Les estimations sur commande sont désactivées ou indisponibles. Les fichiers DIY restent disponibles.|Schätzungen zur Auftragsfertigung sind aus oder nicht verfügbar. Die DIY-Dateien bleiben nutzbar.
This size needs an individual quote.|Cette taille demande un devis individuel.|Für diese Größe ist ein individuelles Angebot nötig.
The fit or LED layout needs a check before pricing.|L’ajustement ou la disposition des LED doit être vérifié avant de chiffrer.|Passung oder LED-Anordnung müssen vor der Preisangabe geprüft werden.
Individual quote requested.|Devis individuel demandé.|Individuelles Angebot angefragt.
Use a flat plate for CMY + white.|Utilisez une plaque plate pour CMY + blanc.|Für CMY + Weiß eine flache Platte verwenden.
This mesh exceeds the ZIP entry size. Choose a wider sample spacing.|Ce maillage dépasse la taille d’une entrée ZIP. Choisissez un espacement plus grand.|Dieses Netz ist zu groß für einen ZIP-Eintrag. Wählen Sie einen größeren Punktabstand.
Empty or invalid surface. Adjust the dimensions.|Surface vide ou non valide. Ajustez les dimensions.|Leere oder ungültige Fläche. Passen Sie die Maße an.
Increase diameter for the puck and its cable.|Augmentez le diamètre pour la pastille et son câble.|Vergrößern Sie den Durchmesser für Puck und Kabel.
Colour is available for flat prints only.|La couleur n’est disponible que pour les impressions à plat.|Farbe gibt es nur für flache Drucke.
Try a taller shade or a gentler profile to reduce overhang.|Essayez un abat-jour plus haut ou un profil plus doux pour réduire le porte-à-faux.|Versuchen Sie einen höheren Schirm oder ein sanfteres Profil gegen Überhänge.
Inspect the wall and overhangs in your slicer.|Vérifiez la paroi et les porte-à-faux dans le slicer.|Wand und Überhänge im Slicer prüfen.
Restored the last valid measurement.|Dernière mesure valide rétablie.|Letztes gültiges Maß wiederhergestellt.
Check the light fit first.|Vérifiez d’abord l’ajustement de la lumière.|Zuerst die Passung des Lichts prüfen.
Stand only. Check fit and mounting before use.|Support seul. Vérifiez ajustement et fixation avant usage.|Nur der Ständer. Passung und Befestigung vor Gebrauch prüfen.
Monochrome relief only. Check the orientation, bed size and supports in the slicer.|Relief monochrome uniquement. Vérifiez orientation, plateau et supports dans le slicer.|Nur einfarbiges Relief. Ausrichtung, Bettgröße und Stützen im Slicer prüfen.
For unpowered fit checks only.|Pour les essais d’ajustement hors tension uniquement.|Nur für Passproben ohne Strom.
First restore the original photo or select a sample.|Rétablissez d’abord la photo originale ou choisissez un exemple.|Stellen Sie zuerst das Originalfoto wieder her oder wählen Sie ein Beispiel.
Please wait for the image to load.|Attendez le chargement de l’image.|Bitte warte, bis das Bild geladen ist.
Steep or narrow profile. Inspect supports and wall thickness.|Profil raide ou étroit. Contrôlez supports et épaisseur de paroi.|Steiles oder enges Profil. Stützen und Wandstärke prüfen.
Preview resolution. Fine photo details may be lost.|Résolution d’aperçu. Les détails fins peuvent être perdus.|Vorschauauflösung. Feine Fotodetails können fehlen.
Preparing STL…|Préparation du STL…|STL wird vorbereitet…
Check the test STL in your slicer.|Vérifiez le STL de test dans le slicer.|Prüfen Sie das Test-STL im Slicer.
Use JPG, PNG or WebP.|Utilisez JPG, PNG ou WebP.|Verwenden Sie JPG, PNG oder WebP.
Could not read the image. Choose a larger JPG, PNG or WebP.|Impossible de lire l’image. Choisissez un JPG, PNG ou WebP plus grand.|Das Bild konnte nicht gelesen werden. Wählen Sie ein größeres JPG, PNG oder WebP.
Choose one Luma design JSON and optionally its original photo.|Choisissez un JSON de modèle Luma et éventuellement sa photo originale.|Wählen Sie eine Luma-Entwurfsdatei und optional das Originalfoto.
Bloom excludes strips. Restored with the USB puck.|Bloom exclut les rubans. Restauré avec la pastille USB.|Bloom ist nicht für Streifen geeignet. Mit USB-Puck wiederhergestellt.
Choose the original photo to restore the saved crop.|Choisissez la photo originale pour rétablir le cadrage.|Wählen Sie das Originalfoto, um den Ausschnitt wiederherzustellen.
Older design restored. Review the updated light and photos.|Ancien modèle restauré. Vérifiez la lumière et les photos mises à jour.|Älterer Entwurf wiederhergestellt. Prüfen Sie das aktualisierte Licht und die Fotos.
Design restored.|Modèle restauré.|Entwurf wiederhergestellt.
Choose a design JSON saved in this gallery.|Choisissez un JSON de modèle enregistré dans cette galerie.|Wählen Sie eine in dieser Galerie gespeicherte Entwurfsdatei.
Preparing parts…|Préparation des pièces…|Teile werden vorbereitet…
Parts saved. Verify fit before use.|Pièces enregistrées. Vérifiez l’ajustement avant usage.|Teile gespeichert. Passung vor Gebrauch prüfen.
Unable to build these parts. Check your profile and try again.|Impossible de créer ces pièces. Vérifiez le profil et réessayez.|Diese Teile konnten nicht erzeugt werden. Profil prüfen und erneut versuchen.
No light fits. Use a smaller LED or widen the window.|Aucune lumière ne convient. Utilisez une LED plus petite ou élargissez la fenêtre.|Kein Licht passt. Kleinere LED verwenden oder das Fenster verbreitern.
Fit my frame uses a rectangular Tile. Your original shape is still in the gallery.|Adapter mon cadre utilise une plaque rectangulaire. Votre forme d’origine reste dans la galerie.|„Meinen Rahmen anpassen“ nutzt eine rechteckige Fliese. Ihre ursprüngliche Form bleibt in der Galerie.
This photo needs cropping to stay within 80–350 mm.|Cette photo doit être recadrée pour rester entre 80 et 350 mm.|Dieses Foto muss beschnitten werden, um in 80–350 mm zu bleiben.
Insert proportions matched to the picture. The outline may crop its edges.|Proportions de la plaque adaptées à l’image. Le contour peut en rogner les bords.|Einsatz an das Bildformat angepasst. Die Kontur kann Ränder abschneiden.
Resolve the fit warning first.|Résolvez d’abord l’alerte d’ajustement.|Lösen Sie zuerst die Passungswarnung.
Check the cradle, tipping resistance and strength before use.|Vérifiez le berceau, la résistance au basculement et la solidité avant usage.|Vor Gebrauch Auflage, Kippsicherheit und Festigkeit prüfen.
Open rear with a front ledge. The insert needs separate rear retention. Back plate and clips are separate.|Arrière ouvert avec rebord avant. La plaque demande un maintien arrière séparé. Plaque arrière et clips sont à part.|Offene Rückseite mit vorderer Auflage. Der Einsatz braucht hinten eine eigene Sicherung. Rückplatte und Clips sind separat.
The open cable notch is 7.2 mm wide and 6.5 mm deep. Check your cord before printing.|L’encoche ouverte fait 7,2 mm de large et 6,5 mm de profondeur. Vérifiez votre câble avant d’imprimer.|Die offene Kabelkerbe ist 7,2 mm breit und 6,5 mm tief. Prüfen Sie Ihr Kabel vor dem Druck.
For unpowered fit tests. Check supports and bed size before printing.|Pour des essais hors tension. Vérifiez supports et taille du plateau avant d’imprimer.|Für Passtests ohne Strom. Vor dem Drucken Stützen und Bettgröße prüfen.
This shape has a rounded or pointed base, so test that it stands firmly.|Cette forme a une base arrondie ou pointue : vérifiez sa stabilité.|Diese Form hat eine runde oder spitze Unterseite, prüfen Sie also den festen Stand.
A slender lantern with gently turning edges. Fine botanical patterns follow the spiral.|Une lanterne élancée aux arêtes en douce torsion. Les motifs végétaux fins suivent la spirale.|Eine schlanke Laterne mit sanft gedrehten Kanten. Feine Pflanzenmuster folgen der Spirale.
A bowed panorama with a wave along the upper and lower edges. Try a wide photo.|Un panorama cintré avec une vague en haut et en bas. Essayez une photo large.|Ein gewölbtes Panorama mit Welle an Ober- und Unterkante. Probieren Sie ein breites Foto.
Four flat faces sit in a slim frame. The model repeats your picture on each side.|Quatre faces planes dans un cadre fin. Le modèle répète votre image sur chaque côté.|Vier flache Seiten in einem schlanken Rahmen. Das Bild wiederholt sich auf jeder Seite.
A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface.|Un bord festonné et des côtés cannelés s’ouvrent comme des pétales. Un gros plan rend bien sur la surface courbe.|Gewellter Rand und geriffelte Seiten öffnen sich wie Blütenblätter. Eine Nahaufnahme wirkt auf der Rundung gut.
A flat arched frame with room for a portrait. Try the colour setting with your own picture.|Un cadre plat en arche avec place pour un portrait. Essayez la couleur avec votre image.|Ein flacher Bogenrahmen mit Platz für ein Porträt. Probieren Sie die Farbeinstellung mit eigenem Bild.
A flat rectangular lithophane for a window or an existing frame.|Une lithophanie rectangulaire plate pour une fenêtre ou un cadre existant.|Eine flache rechteckige Lithophanie für ein Fenster oder einen vorhandenen Rahmen.
A soft arch for portraits and tall subjects.|Une arche douce pour les portraits et les sujets hauts.|Ein sanfter Bogen für Porträts und hohe Motive.
Centre two faces under the lobes or frame a favourite detail.|Centrez deux visages sous les lobes ou encadrez un détail favori.|Setzen Sie zwei Gesichter unter die Rundungen oder rahmen Sie ein Lieblingsdetail.
A six-sided photo tile. Use the same dimensions for a matching collection.|Une plaque photo à six côtés. Gardez les mêmes dimensions pour une collection assortie.|Eine sechseckige Fotofliese. Gleiche Maße ergeben eine passende Serie.
Make an oval portrait or set equal dimensions for a circle.|Faites un portrait ovale ou des dimensions égales pour un cercle.|Gestalten Sie ein ovales Porträt oder mit gleichen Maßen einen Kreis.
Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges.|Déplacez les points pour dessiner un contour symétrique. La photo garde ses proportions quand vous rognez les bords.|Ziehen Sie die Griffe für eine gespiegelte Kontur. Das Foto behält beim Beschneiden seine Proportionen.
The edges may look dark.|Les bords peuvent paraître sombres.|Die Ränder können dunkel wirken.
LED tea lights.|Bougies LED.|LED-Teelichter.
The top may look dark even with more lights along the base.|Le haut peut paraître sombre même avec plus de lumières à la base.|Oben kann es trotz mehr Lichtern am Boden dunkel wirken.
The image may look dark at this distance.|L’image peut paraître sombre à cette distance.|Bei diesem Abstand kann das Bild dunkel wirken.
Consider a strip backlight in a suitably deep frame or use a smaller lithophane.|Envisagez un ruban en rétroéclairage dans un cadre assez profond, ou une lithophanie plus petite.|Erwägen Sie einen LED-Streifen in einem ausreichend tiefen Rahmen oder eine kleinere Lithophanie.
Consider an LED strip backlight or reduce the lithophane size.|Envisagez un rétroéclairage à ruban LED ou réduisez la lithophanie.|Erwägen Sie eine Hinterleuchtung mit LED-Streifen oder verkleinern Sie die Lithophanie.
Allow for a soft glow. Test brightness with your actual LED and print.|Prévoyez une lueur douce. Testez la luminosité avec votre LED et votre impression.|Rechnen Sie mit sanftem Leuchten. Testen Sie die Helligkeit mit Ihrer LED und Ihrem Druck.
A measured rectangular frame needs a flat Tile insert.|Un cadre rectangulaire mesuré demande une plaque plate.|Ein ausgemessener rechteckiger Rahmen braucht einen flachen Einsatz.
The resulting insert must be 80–350 mm on each side.|La plaque obtenue doit mesurer entre 80 et 350 mm par côté.|Der Einsatz muss je Seite 80–350 mm groß sein.
Check the outside dimensions. Each must exceed the matching recess measurement.|Vérifiez les cotes extérieures. Chacune doit dépasser la feuillure correspondante.|Prüfen Sie die Außenmaße. Jedes muss größer als das Falzmaß sein.
Leave at least 1 mm of overlap per edge beyond the visible window.|Laissez au moins 1 mm de recouvrement par bord au-delà de la fenêtre visible.|Je Kante mindestens 1 mm Überdeckung über das sichtbare Fenster hinaus lassen.
The relief needs more recess depth. Reduce the shadows or use a deeper frame.|Le relief demande une feuillure plus profonde. Réduisez les ombres ou prenez un cadre plus profond.|Das Relief braucht einen tieferen Falz. Schatten reduzieren oder einen tieferen Rahmen nehmen.
Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.|Bloom a un col étroit et évasé. Une tour à ruban et son câblage ne peuvent pas s’y installer. Choisissez la pastille USB.|Bloom hat einen engen, ausgestellten Hals. Ein Streifenturm samt Verkabelung passt nicht hinein. Wählen Sie den USB-Puck.
This light is incompatible with the selected shape.|Cette lumière n’est pas compatible avec la forme choisie.|Dieses Licht passt nicht zur gewählten Form.
Choose a compatible stand and light.|Choisissez un support et une lumière compatibles.|Wählen Sie passenden Ständer und passendes Licht.
The visible width is too small for this LED recess. Use a smaller LED or a wider frame.|La largeur visible est trop faible pour ce logement LED. Prenez une LED plus petite ou un cadre plus large.|Die sichtbare Breite ist zu klein für diesen LED-Sitz. Kleinere LED oder breiteren Rahmen wählen.
The LED sits below the window. Choose a taller LED or a narrower bottom border.|La LED est sous la fenêtre. Choisissez une LED plus haute ou une bordure basse plus étroite.|Die LED sitzt unterhalb des Fensters. Höhere LED oder schmaleren unteren Rand wählen.
A backlight needs a supporting frame.|Un rétroéclairage demande un cadre porteur.|Eine Hinterleuchtung braucht einen tragenden Rahmen.
A Ø60 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.|Une lumière Ø60 mm et son logement demandent une image plus large. Agrandissez-la ou choisissez la lumière du jour.|Ein Ø60-mm-Licht mit Sitz braucht einen breiteren Bildbereich. Vergrößern oder Tageslicht wählen.
Widen the profile or use another light.|Élargissez le profil ou utilisez une autre lumière.|Profil verbreitern oder anderes Licht verwenden.
Unavailable for this shape.|Indisponible pour cette forme.|Für diese Form nicht verfügbar.
Use Create shape to make a test shell.|Utilisez Créer un abat-jour pour faire une coque de test.|Nutzen Sie „Schirm erstellen“ für eine Testhülle.
Review the lighting fit.|Vérifiez l’ajustement de l’éclairage.|Passung der Beleuchtung prüfen.
Degenerate face. Change the outline.|Face dégénérée. Modifiez le contour.|Ungültige Fläche. Ändern Sie die Kontur.
Incomplete file.|Fichier incomplet.|Unvollständige Datei.
Increase the neck diameter.|Augmentez le diamètre du col.|Halsdurchmesser vergrößern.
Check the frame and light first.|Vérifiez d’abord le cadre et la lumière.|Zuerst Rahmen und Licht prüfen.
The measured frame is for reference only.|Le cadre mesuré sert uniquement de référence.|Der ausgemessene Rahmen dient nur als Referenz.
Choose a stand.|Choisissez un support.|Wählen Sie einen Ständer.
Please review the profile.|Veuillez vérifier le profil.|Bitte das Profil prüfen.
Choose a USB light and a designed frame first.|Choisissez d’abord une lumière USB et un cadre créé.|Wählen Sie zuerst ein USB-Licht und einen eigenen Rahmen.
Unpowered prototype only. Have a qualified professional check the suspension, socket, bulb clearance, heat and electrical safety before use. The printed shell must never support the fixture.|Prototype hors tension uniquement. Faites vérifier la suspension, la douille, le dégagement de l’ampoule, la chaleur et la sécurité électrique par un professionnel. La coque imprimée ne doit jamais porter le luminaire.|Nur Prototyp ohne Strom. Lassen Sie Aufhängung, Fassung, Abstand zum Leuchtmittel, Wärme und elektrische Sicherheit vor Gebrauch von einer Fachkraft prüfen. Die gedruckte Hülle darf niemals die Leuchte tragen.
Wind upwards from the USB end at the foot.|Enroulez vers le haut depuis le côté USB, en bas.|Vom USB-Ende am Fuß nach oben wickeln.
Check for dim areas.|Vérifiez les zones sombres.|Auf dunkle Bereiche prüfen.
Increase size or check the marked interval.|Augmentez la taille ou vérifiez l’intervalle marqué.|Größe erhöhen oder den markierten Abstand prüfen.
Insufficient space for the selected bend radius. Enlarge the design or choose a different light.|Espace insuffisant pour ce rayon de pliage. Agrandissez le modèle ou choisissez une autre lumière.|Zu wenig Platz für den gewählten Biegeradius. Entwurf vergrößern oder anderes Licht wählen.
Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.|Longueur insuffisante pour une spirale utile. Augmentez le cadre ou le ruban, ou choisissez la pastille USB.|Zu kurz für eine sinnvolle Spirale. Rahmen oder Streifen vergrößern oder den USB-Puck wählen.
No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.|Pas de place pour deux sections et les connexions choisies. Vérifiez hauteur du connecteur, intervalle, sens et marges.|Kein Platz für zwei Abschnitte mit den gewählten Verbindungen. Steckerhöhe, Schnittabstand, Richtung und Ränder prüfen.
No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection.|Aucun parcours continu ne convient. Vérifiez rayon et longueur, agrandissez le cadre ou choisissez Couper et raccorder si votre ruban le permet.|Kein durchgehender Weg passt. Biegeradius und Länge prüfen, Rahmen vergrößern oder „Schneiden und verbinden“ wählen, falls Ihr Streifen das erlaubt.
Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.|Vérifiez le sens et le rayon de pliage. Placez le côté alimenté près de la sortie du câble. Testez avec le vrai ruban avant de fermer.|Biegerichtung und Radius prüfen. Das Einspeiseende nahe am Kabelausgang unten platzieren. Vor dem Schließen mit dem echten Streifen testen.
USB lights need a frame.|Les lumières USB nécessitent un cadre.|USB-Lichter brauchen einen Rahmen.
A frameless picture uses daylight or an LED tea light.|Une image sans cadre utilise la lumière du jour ou une bougie LED.|Ein rahmenloses Bild nutzt Tageslicht oder ein LED-Teelicht.
No frame.|Sans cadre.|Kein Rahmen.
The picture can sit directly in a stand, in daylight or in front of LED tea lights.|L’image peut se poser directement dans un support, à la lumière du jour ou devant des bougies LED.|Das Bild kann direkt in einem Ständer stehen, im Tageslicht oder vor LED-Teelichtern.
Choose light ↗|Choisir la lumière ↗|Licht wählen ↗
No frame · the picture sits directly in a 9 mm deep slot. Test that it stands firmly before use.|Sans cadre · l’image se pose directement dans une fente de 9 mm de profondeur. Vérifiez qu’elle tient fermement avant utilisation.|Kein Rahmen · das Bild steht direkt in einem 9 mm tiefen Schlitz. Prüfen Sie vor dem Gebrauch, ob es sicher steht.
Height below picture|Hauteur sous l’image|Höhe unter dem Bild
Insert {} × {} mm · {} mm stand slot.|Plaque {} × {} mm · fente du support {} mm.|Einsatz {} × {} mm · Ständerschlitz {} mm.
Insert {} × {} mm · no stand.|Plaque {} × {} mm · sans support.|Einsatz {} × {} mm · kein Ständer.
LED tea lights are the only artificial light for a frameless picture.|Les bougies LED sont la seule lumière artificielle pour une image sans cadre.|LED-Teelichter sind das einzige künstliche Licht für ein rahmenloses Bild.
Frameless picture · choose daylight or LED tea lights.|Image sans cadre · choisissez la lumière du jour ou des bougies LED.|Rahmenloses Bild · wählen Sie Tageslicht oder LED-Teelichter.
Add a frame for USB lights ↗|Ajouter un cadre pour les lumières USB ↗|Rahmen für USB-Lichter hinzufügen ↗
The frameless picture sits in the stand slot.|L’image sans cadre se pose dans la fente du support.|Das rahmenlose Bild steht im Ständerschlitz.
Use daylight behind the bare picture.|Utilisez la lumière du jour derrière l’image seule.|Nutzen Sie Tageslicht hinter dem Bild ohne Rahmen.
frameless|sans cadre|rahmenlos
Frameless picture|Image sans cadre|Rahmenloses Bild
None · frameless|Aucun · sans cadre|Keiner · rahmenlos
Increase the size or reduce the LED diameter for an LED tea light.|Augmentez la taille ou réduisez le diamètre de la LED pour une bougie LED.|Vergrößern Sie das Bild oder verringern Sie den LED-Durchmesser für ein LED-Teelicht.
No frame, cover or cable.|Sans cadre, capot ni câble.|Kein Rahmen, keine Abdeckung, kein Kabel.
The picture stands directly in a ring seat in front of the lights.|L’image se pose directement dans un siège annulaire devant les lumières.|Das Bild steht direkt in einem Ringsitz vor den Lichtern.
The picture stands directly in a 9 mm slot in front of the lights.|L’image se pose directement dans une fente de 9 mm devant les lumières.|Das Bild steht direkt in einem 9-mm-Schlitz vor den Lichtern.
Choose a USB light to get the framed lamp back.|Choisissez une lumière USB pour retrouver la lampe avec cadre.|Wählen Sie ein USB-Licht, um die gerahmte Lampe zurückzubekommen.
{} LED tea light · {} fits by width.|{} bougie LED · {} tient en largeur.|{} LED-Teelicht · {} passt in die Breite.
{} LED tea light · {} fit by width.|{} bougie LED · {} tiennent en largeur.|{} LED-Teelicht · {} passen in die Breite.
{} LED tea lights · {} fit by width.|{} bougies LED · {} tiennent en largeur.|{} LED-Teelichter · {} passen in die Breite.
{} LED tea lights · {} fits by width.|{} bougies LED · {} tient en largeur.|{} LED-Teelichter · {} passt in die Breite.
Reduced to fit this width.|Réduit pour tenir dans cette largeur.|Reduziert, damit es in diese Breite passt.
Auto plans one light per 100 mm, up to four.|Auto prévoit une lumière par 100 mm, jusqu’à quatre.|Auto plant ein Licht pro 100 mm, bis zu vier.
Measure the body of your light.|Mesurez le corps de votre lumière.|Messen Sie den Körper Ihres Lichts.
Expect a soft glow that is brighter near the base.|Attendez-vous à une lueur douce, plus vive près de la base.|Rechnen Sie mit einem sanften Schein, der nahe der Basis heller ist.
Expect a soft glow that is brighter near the base and dim at the far edges of a picture this large.|Attendez-vous à une lueur douce, plus vive près de la base et faible aux bords éloignés d’une image de cette taille.|Rechnen Sie mit einem sanften Schein, der nahe der Basis heller und an den fernen Rändern eines so großen Bildes schwach ist.
Test that the picture stands firmly.|Vérifiez que l’image tient fermement.|Prüfen Sie, ob das Bild sicher steht.
LED tea-light base|Base pour bougie LED|LED-Teelicht-Basis
LED tea-light|Bougie LED|LED-Teelicht
The sleeve sits in a ring seat around the lights.|Le manchon repose dans un siège annulaire autour des lumières.|Die Hülse sitzt in einem Ringsitz um die Lichter.
The picture stands in a 9 mm slot in front of the lights.|L’image se tient dans une fente de 9 mm devant les lumières.|Das Bild steht in einem 9-mm-Schlitz vor den Lichtern.
Stand 3MF|Support 3MF|Ständer 3MF
Stand + picture 3MF|Support + image 3MF|Ständer + Bild 3MF
Print the stand and try the picture in its slot.|Imprimez le support et essayez l’image dans sa fente.|Drucken Sie den Ständer und probieren Sie das Bild im Schlitz.
Lower the picture into the stand and seat each light in its recess.|Posez l’image dans le support et placez chaque lumière dans son logement.|Setzen Sie das Bild in den Ständer und jedes Licht in seine Mulde.
Includes the stand, lights and picture envelope.|Comprend le support, les lumières et l’enveloppe de l’image.|Umfasst Ständer, Lichter und Bildhülle.
Test the slot and stability on a print.|Testez la fente et la stabilité sur une impression.|Testen Sie Schlitz und Standfestigkeit an einem Druck.
Measure the body diameter of your flameless LED tea light and enter it under Light.|Mesurez le diamètre du corps de votre bougie LED sans flamme et saisissez-le sous Lumière.|Messen Sie den Körperdurchmesser Ihres flammenlosen LED-Teelichts und tragen Sie ihn unter Licht ein.
Print the picture|Imprimer l’image|Bild drucken
Keep the edges clean.|Gardez les bords propres.|Halten Sie die Kanten sauber.
Print the stand|Imprimer le support|Ständer drucken
Print the base flat with the ring seat facing up.|Imprimez la base à plat, le siège annulaire vers le haut.|Drucken Sie die Basis flach mit dem Ringsitz nach oben.
Print the stand flat with the slot facing up.|Imprimez le support à plat, la fente vers le haut.|Drucken Sie den Ständer flach mit dem Schlitz nach oben.
Check the slot|Vérifier la fente|Schlitz prüfen
The sleeve should slide into the ring seat without force.|Le manchon doit glisser dans le siège annulaire sans forcer.|Die Hülse sollte ohne Kraft in den Ringsitz gleiten.
The picture should slide into the 9 mm slot without force and stand upright.|L’image doit glisser dans la fente de 9 mm sans forcer et tenir droite.|Das Bild sollte ohne Kraft in den 9-mm-Schlitz gleiten und aufrecht stehen.
Place the lights|Placer les lumières|Lichter einsetzen
Seat each light in its 4 mm recess.|Placez chaque lumière dans son logement de 4 mm.|Setzen Sie jedes Licht in seine 4-mm-Mulde.
Lower the sleeve into the ring seat with the relief outside.|Posez le manchon dans le siège annulaire, le relief vers l’extérieur.|Setzen Sie die Hülse mit dem Relief nach außen in den Ringsitz.
Lower the picture into the slot with the relief facing the display side.|Posez l’image dans la fente, le relief côté visible.|Setzen Sie das Bild mit dem Relief zur Sichtseite in den Schlitz.
Check stability|Vérifier la stabilité|Standfestigkeit prüfen
Keep it away from edges and out of reach of children and pets.|Tenez-la loin des bords et hors de portée des enfants et des animaux.|Halten Sie es von Kanten fern und außer Reichweite von Kindern und Haustieren.
Flameless only|Sans flamme uniquement|Nur flammenlos
Check the glow|Vérifier la lueur|Schein prüfen
Test with your actual lights in a dim room.|Testez avec vos vraies lumières dans une pièce sombre.|Testen Sie mit Ihren echten Lichtern in einem abgedunkelten Raum.
Recheck stability whenever you change the lights or the picture.|Revérifiez la stabilité chaque fois que vous changez les lumières ou l’image.|Prüfen Sie die Standfestigkeit erneut, wenn Sie Lichter oder Bild wechseln.
Flameless LED tea light|Bougie LED sans flamme|Flammenloses LED-Teelicht
LED diameter|Diamètre de la LED|LED-Durchmesser
Rear spacing|Espace arrière|Abstand hinten
Preview brightness|Luminosité de l’aperçu|Vorschauhelligkeit
Add a frame ↗|Ajouter un cadre ↗|Rahmen hinzufügen ↗
Use the LED tea-light stand ↗|Utiliser le support pour bougie LED ↗|LED-Teelicht-Ständer verwenden ↗
Use the Minimal stand ↗|Utiliser le support Minimal ↗|Ständer Minimal verwenden ↗
Deepen the frame to {} mm ↗|Approfondir le cadre à {} mm ↗|Rahmen auf {} mm vertiefen ↗
Use a taller LED ↗|Utiliser une LED plus haute ↗|Höhere LED verwenden ↗
Switch to daylight ↗|Passer à la lumière du jour ↗|Auf Tageslicht wechseln ↗
Soft capsule|Capsule douce|Sanfte Kapsel
Sculpted pebble|Galet sculpté|Skulptierter Kiesel
Fluted lantern|Lanterne cannelée|Geriffelte Laterne
Bedside · Soft capsule|Chevet · Capsule douce|Nachttisch · Sanfte Kapsel
Bedside · Sculpted pebble|Chevet · Galet sculpté|Nachttisch · Skulptierter Kiesel
Bedside · Fluted lantern|Chevet · Lanterne cannelée|Nachttisch · Geriffelte Laterne
Free bedside design|Création libre de chevet|Freier Nachttischentwurf
Edit as a free bedside design|Créer librement une lampe de chevet|Als freien Nachttischentwurf bearbeiten
Export shade test STL|Exporter le test STL de l’abat-jour|Schirm-Test-STL exportieren
A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape.|Une capsule doucement arrondie enveloppe votre photo dans une lumière calme de chevet. Commencez par un portrait ou un paysage paisible.|Eine sanft gerundete Kapsel hüllt Ihr Foto in ruhiges Nachttischlicht. Beginnen Sie mit einem Porträt oder einer stillen Landschaft.
A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface.|Une silhouette basse et sculptée, au ventre généreux et au sommet doucement effilé. Une photo large suit la surface courbe.|Eine niedrige, skulptierte Silhouette mit vollem Bauch und sanft zulaufender Krone. Ein breites Foto folgt der gewölbten Oberfläche.
A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image.|Une lanterne élancée aux fines cannelures tournantes. Essayez une photo botanique ou une image simple très contrastée.|Eine schlanke Laterne mit feinen gedrehten Rillen. Probieren Sie ein botanisches Foto oder ein einfaches kontrastreiches Bild.
Shade and stand are separate test prints. The light holder, retention, stability and heat must be checked before use.|L’abat-jour et le support sont des impressions de test séparées. Vérifiez le porte-lampe, la fixation, la stabilité et la chaleur avant utilisation.|Schirm und Ständer sind separate Testdrucke. Leuchtenhalter, Befestigung, Standfestigkeit und Wärme müssen vor Gebrauch geprüft werden.
Hide designs|Masquer les modèles|Entwürfe ausblenden
Show designs|Afficher les modèles|Entwürfe anzeigen
Design library|Bibliothèque de modèles|Entwurfsbibliothek
Tour|Visite guidée|Rundgang
Close tour|Fermer la visite|Rundgang schließen
Skip tour|Passer la visite|Rundgang überspringen
Next|Suivant|Weiter
Start designing|Commencer à créer|Gestaltung starten
Step {} of {}|Étape {} sur {}|Schritt {} von {}
Welcome to Luma Studio|Bienvenue dans Luma Studio|Willkommen bei Luma Studio
Make a lamp, a photo lithophane or a Simple DIY project.|Créez une lampe, une lithophanie photo ou un projet DIY simple.|Gestalten Sie eine Lampe, eine Foto-Lithophanie oder ein einfaches DIY-Projekt.
This short tour shows where to start.|Cette courte visite vous montre par où commencer.|Dieser kurze Rundgang zeigt Ihnen den Einstieg.
You can skip at any time and reopen this tour from the Tour button.|Vous pouvez passer la visite à tout moment et la relancer avec le bouton Visite guidée.|Sie können jederzeit überspringen und den Rundgang über die Schaltfläche Rundgang erneut öffnen.
Choose your workspace|Choisissez votre espace|Wählen Sie Ihren Arbeitsbereich
Lamps has ready-made shapes, bedside lithophanes and free design.|Lampes propose des formes prédéfinies, des lithophanies de chevet et une création libre.|Lampen bietet fertige Formen, Nachttisch-Lithophanien und freie Gestaltung.
Photo art has pictures, frames and stands.|Art photo propose des images, des cadres et des supports.|Fotokunst bietet Bilder, Rahmen und Ständer.
Simple DIY has Halo, Orbit and Luna with print files.|DIY simple propose Halo, Orbit et Luna avec des fichiers d’impression.|Einfach selbermachen bietet Halo, Orbit und Luna mit Druckdateien.
Switch collections whenever you need.|Changez de collection quand vous le souhaitez.|Wechseln Sie bei Bedarf die Sammlung.
Your edits stay until you close or reload the page.|Vos modifications restent jusqu’à la fermeture ou au rechargement de la page.|Ihre Änderungen bleiben erhalten, bis Sie die Seite schließen oder neu laden.
Pick a design, then make room|Choisissez un modèle, puis libérez de l’espace|Wählen Sie einen Entwurf und schaffen Sie Platz
Choose a design from the list.|Choisissez un modèle dans la liste.|Wählen Sie einen Entwurf aus der Liste.
Use Hide designs to give the preview more space, and Show designs to bring the list back.|Utilisez Masquer les modèles pour agrandir l’aperçu et Afficher les modèles pour retrouver la liste.|Mit Entwürfe ausblenden vergrößern Sie die Vorschau; Entwürfe anzeigen bringt die Liste zurück.
Hiding the list keeps your selected design and edits.|Masquer la liste conserve le modèle sélectionné et vos modifications.|Beim Ausblenden bleiben der gewählte Entwurf und Ihre Änderungen erhalten.
Explore the preview|Explorez l’aperçu|Entdecken Sie die Vorschau
In Live 3D, drag to rotate and pinch or scroll to zoom.|Dans la vue 3D, faites glisser pour tourner et pincez ou utilisez la molette pour zoomer.|In Live 3D ziehen Sie zum Drehen und zoomen mit zwei Fingern oder dem Mausrad.
Use Light on or Light off to compare the appearance.|Utilisez Lumière allumée ou Lumière éteinte pour comparer l’apparence.|Vergleichen Sie das Aussehen mit Licht an oder Licht aus.
The glow is only a simulation, not a guarantee of real brightness or heat safety.|La lueur est une simulation, sans garantie de luminosité réelle ni de sécurité thermique.|Das Leuchten ist nur eine Simulation und keine Garantie für reale Helligkeit oder thermische Sicherheit.
Make it yours|Personnalisez votre création|Gestalten Sie nach Ihren Wünschen
Use the controls to adjust the shape, picture and lighting.|Utilisez les commandes pour ajuster la forme, l’image et l’éclairage.|Passen Sie Form, Bild und Beleuchtung mit den Bedienelementen an.
Photo art also offers frame and stand choices.|Art photo propose aussi des cadres et des supports.|Fotokunst bietet außerdem Rahmen und Ständer.
In Simple DIY, follow the controls for your selected family.|Dans DIY simple, suivez les commandes de la famille sélectionnée.|Nutzen Sie in Einfach selbermachen die Bedienelemente der ausgewählten Familie.
For a frameless picture, choose daylight or a flameless LED tea light.|Pour une image sans cadre, choisissez la lumière du jour ou une bougie LED sans flamme.|Wählen Sie für ein rahmenloses Bild Tageslicht oder ein flammenloses LED-Teelicht.
Never use a real candle.|N’utilisez jamais de vraie bougie.|Verwenden Sie niemals eine echte Kerze.
Save and check before printing|Enregistrez et vérifiez avant d’imprimer|Vor dem Drucken speichern und prüfen
Save design downloads your settings.|Enregistrer télécharge vos réglages.|Entwurf speichern lädt Ihre Einstellungen herunter.
Open restores a saved design; keep the original picture separately.|Ouvrir restaure un modèle enregistré ; gardez l’image originale séparément.|Öffnen stellt einen gespeicherten Entwurf wieder her; bewahren Sie das Originalbild separat auf.
Use the print or test-file controls available for your design.|Utilisez les commandes d’impression ou de test disponibles pour votre modèle.|Nutzen Sie die verfügbaren Druck- oder Testdatei-Schaltflächen Ihres Entwurfs.
Print a fit test first.|Imprimez d’abord un test d’ajustement.|Drucken Sie zuerst einen Passformtest.
Check stability, mounting and heat before powering a lamp.|Vérifiez la stabilité, la fixation et la chaleur avant d’alimenter une lampe.|Prüfen Sie Stabilität, Befestigung und Wärme, bevor Sie eine Lampe einschalten.
The Guide button has more detail.|Le bouton Guide donne plus de détails.|Die Schaltfläche Anleitung bietet weitere Details.
148×174 mm rounded capsule, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm|148×174 mm capsule arrondie, paroi 1–2,8 mm, pastille USB, ouverture Ø60,6 mm|148×174 mm gerundete Kapsel, Wand 1–2,8 mm, USB-Puck, Öffnung Ø60,6 mm
174×138 mm bulging, tapered top, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm|174×138 mm bombé, sommet rétréci, paroi 1–2,8 mm, pastille USB, ouverture Ø60,6 mm|174×138 mm bauchig, oben verjüngt, Wand 1–2,8 mm, USB-Puck, Öffnung Ø60,6 mm
128×192 mm 12 flutes, 18° twist, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm|128×192 mm 12 cannelures, torsion 18°, paroi 1–2,8 mm, pastille USB, ouverture Ø60,6 mm|128×192 mm 12 Rillen, 18° verdreht, Wand 1–2,8 mm, USB-Puck, Öffnung Ø60,6 mm
218×140 mm 6-face diamond, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm|218×140 mm losange à 6 faces, paroi 1–2,8 mm, suspension E14/E27 Ø42 mm|218×140 mm Diamantform mit 6 Flächen, Wand 1–2,8 mm, Pendelleuchte E14/E27 Ø42 mm
124×224 mm 4 sides, 62° twist, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm|124×224 mm 4 faces, torsion 62°, paroi 1–2,8 mm, suspension E14/E27 Ø42 mm|124×224 mm 4 Seiten, 62° verdreht, Wand 1–2,8 mm, Pendelleuchte E14/E27 Ø42 mm
244×132 mm 16 flutes, top taper, relief wall 1–2.8 mm, hanging lamp cord E14/E27 Ø42 mm|244×132 mm 16 cannelures, haut rétréci, paroi 1–2,8 mm, suspension E14/E27 Ø42 mm|244×132 mm 16 Rillen, oben verjüngt, Wand 1–2,8 mm, Pendelleuchte E14/E27 Ø42 mm
240×125 mm bowed panel, wavy top/base, relief wall 1–2.8 mm, USB LED strip 500 mm|240×125 mm panneau courbe, haut/bas ondulés, paroi 1–2,8 mm, ruban LED USB 500 mm|240×125 mm gewölbte Platte, oben/unten wellig, Wand 1–2,8 mm, LED-Streifen USB 500 mm
144×164 mm 4 flat sides, relief wall 1–2.8 mm, USB LED strip 1550 mm|144×164 mm 4 faces planes, paroi 1–2,8 mm, ruban LED USB 1550 mm|144×164 mm 4 flache Seiten, Wand 1–2,8 mm, LED-Streifen USB 1550 mm
194×126 mm flared 8-petal scalloped rim, relief wall 1–2.8 mm, USB puck opening Ø60.6 mm|194×126 mm évasé, feston à 8 pétales, paroi 1–2,8 mm, pastille USB, ouverture Ø60,6 mm|194×126 mm ausladend, 8-blättriger Wellenrand, Wand 1–2,8 mm, USB-Puck, Öffnung Ø60,6 mm
142×186 mm flat panel, arched top, relief wall 1–2.8 mm, USB LED strip 425 mm|142×186 mm panneau plat, sommet arqué, paroi 1–2,8 mm, ruban LED USB 425 mm|142×186 mm flache Platte, oben gewölbt, Wand 1–2,8 mm, LED-Streifen USB 425 mm
M3 screw connection · frame and LED back plate|Connexion par vis M3 · cadre et plaque LED arrière|M3-Schraubverbindung · Rahmen und LED-Rückplatte
Download screw frame + LED back ZIP|Télécharger cadre à vis + dos LED ZIP|Schraubrahmen + LED-Rückplatte als ZIP laden
Use the matching screw frame and LED back plate together. The picture and stand are separate downloads.|Utilisez ensemble le cadre à vis et la plaque LED correspondante. L’image et le support se téléchargent séparément.|Passenden Schraubrahmen und LED-Rückplatte zusammen verwenden. Bild und Standfuß separat laden.
Screw frame + LED back ↗|Cadre à vis + dos LED ↗|Schraubrahmen + LED-Rückplatte ↗
Four M3 screws connect the matching frame and LED back plate. Download both together in Frame.|Quatre vis M3 relient le cadre et la plaque LED correspondante. Téléchargez les deux dans Cadre.|Vier M3-Schrauben verbinden den passenden Rahmen mit der LED-Rückplatte. Beide unter Rahmen laden.
M3 screws · required for LED-lit frames|Vis M3 · obligatoires pour les cadres éclairés par LED|M3-Schrauben · erforderlich für LED-beleuchtete Rahmen
The stand follows this shape: the slot curves with the picture.|Le support suit cette forme : la fente épouse la courbe de l’image.|Der Ständer folgt dieser Form: Der Schlitz verläuft entlang der Bildkrümmung.
The stand follows this shape: the cradle rises under its lower outline.|Le support suit cette forme : le berceau remonte sous son contour inférieur.|Der Ständer folgt dieser Form: Die Auflage steigt unter der unteren Kontur an.
Loading the studio…|Chargement du studio…|Studio wird geladen…
Reading your photo…|Lecture de votre photo…|Ihr Foto wird gelesen…
Building preview…|Création de l’aperçu…|Vorschau wird erstellt…
Preparing colour 3MF…|Préparation du 3MF couleur…|Farb-3MF wird vorbereitet…
Progress|Progression|Fortschritt
Open Simple DIY for Halo, Orbit and Luna, with monochrome and colour lithophanes, printable stands, assembly instructions and STL or 3MF downloads.|Ouvrez Simple DIY pour Halo, Orbit et Luna, avec des lithophanies monochromes et en couleurs, des supports imprimables, des instructions de montage et des téléchargements STL ou 3MF.|Öffnen Sie Simple DIY für Halo, Orbit und Luna – mit einfarbigen und farbigen Lithophanien, druckbaren Ständern, Montageanleitung und STL- oder 3MF-Downloads.
New Simple DIY frames start with five M3 rear screws.|Les nouveaux cadres Simple DIY commencent avec cinq vis M3 à l’arrière.|Neue Simple-DIY-Rahmen beginnen mit fünf M3-Schrauben an der Rückseite.
LED-lit frames always use screws; snap-in features remain for other parts.|Les cadres éclairés par LED utilisent toujours des vis ; les clips restent pour les autres pièces.|LED-beleuchtete Rahmen werden immer verschraubt; Rastverbindungen bleiben für andere Teile.
Change the back and the light housing together.|Modifiez le dos et le boîtier d’éclairage ensemble.|Ändern Sie Rückwand und Lichtgehäuse gemeinsam.
Switch collections at any time.|Changez de collection à tout moment.|Wechseln Sie jederzeit die Kollektion.
Your edits stay in this tab.|Vos modifications restent dans cet onglet.|Ihre Änderungen bleiben in diesem Tab erhalten.
Choose Estimate for an itemised price.|Choisissez Estimation pour un prix détaillé.|Wählen Sie Kostenschätzung für einen aufgeschlüsselten Preis.
The original lamp presets are visual concepts.|Les modèles de lampes d’origine sont des concepts visuels.|Die ursprünglichen Lampenvorlagen sind visuelle Konzepte.
Aura, Pebble and Reed add bedside lithophane shade test STLs and a Free bedside design starting point.|Aura, Pebble et Reed ajoutent des STL de test d’abat-jour lithophane de chevet et un point de départ pour une création libre de chevet.|Aura, Pebble und Reed bieten Test-STLs für Nachttisch-Lithophanschirme und einen Ausgangspunkt für einen freien Nachttischentwurf.
Their stands are separate fit tests; light holders and retention are not supplied.|Leurs supports sont des tests d’ajustement séparés ; les porte-lampes et les fixations ne sont pas fournis.|Ihre Ständer sind separate Passtests; Lichthalter und Befestigung werden nicht mitgeliefert.
Desk lights offer separate stand fit tests in Lighting.|Les lampes de bureau proposent des tests d’ajustement du support séparés dans Éclairage.|Schreibtischleuchten bieten unter Beleuchtung separate Ständer-Passtests.
Use Create shade or Photo art for monochrome test STLs.|Utilisez Créer un abat-jour ou Art photo pour des STL de test monochromes.|Nutzen Sie Schirm erstellen oder Fotokunst für einfarbige Test-STLs.
Separate frame and stand test STLs are available in their respective tabs.|Des STL de test séparés pour le cadre et le support sont disponibles dans leurs onglets respectifs.|Separate Test-STLs für Rahmen und Ständer finden Sie in den jeweiligen Tabs.
Lighting offers a clip sample and a separate plate test for flat layouts.|Éclairage propose un échantillon de clip et un test de plaque séparé pour les dispositions à plat.|Beleuchtung bietet ein Clip-Muster und einen separaten Plattentest für flache Layouts.
In Photo art, choose Design and a USB light, then open Frame for the matching M3 screw-frame and LED-back ZIP.|Dans Art photo, choisissez Design et une lumière USB, puis ouvrez Cadre pour le ZIP du cadre à vis M3 et du dos LED assortis.|Wählen Sie in Fotokunst Design und ein USB-Licht und öffnen Sie dann Rahmen für das passende ZIP mit M3-Schraubrahmen und LED-Rückplatte.
Four M3 screws connect the parts.|Quatre vis M3 relient les pièces.|Vier M3-Schrauben verbinden die Teile.
USB-lit frames download only as matching pairs; the standalone open frame is for daylight and LED tea lights.|Les cadres éclairés par USB se téléchargent uniquement par paires assorties ; le cadre ouvert seul est destiné à la lumière du jour et aux bougies LED.|USB-beleuchtete Rahmen werden nur als passendes Paar geladen; der einzelne offene Rahmen ist für Tageslicht und LED-Teelichter gedacht.
Keep the rear open for daylight and LED tea lights.|Laissez l’arrière ouvert pour la lumière du jour et les bougies LED.|Lassen Sie die Rückseite für Tageslicht und LED-Teelichter offen.
Test each mount before use.|Testez chaque fixation avant usage.|Prüfen Sie jede Halterung vor Gebrauch.
The USB lead exits at the bottom and follows the stand groove to the rear.|Le câble USB sort par le bas et suit la rainure du support vers l’arrière.|Das USB-Kabel tritt unten aus und folgt der Ständernut nach hinten.
Keep any inline dimmer outside.|Gardez tout variateur en ligne à l’extérieur.|Lassen Sie einen Kabeldimmer außerhalb.
Lighting layouts are illustrative.|Les dispositions d’éclairage sont indicatives.|Beleuchtungslayouts dienen der Veranschaulichung.
No powered assemblies are supplied.|Aucun ensemble sous tension n’est fourni.|Es werden keine stromführenden Baugruppen geliefert.
Check its dimensions, thickness, slopes, bed fit and supports in the slicer.|Vérifiez ses dimensions, son épaisseur, ses pentes, sa place sur le plateau et les supports dans le slicer.|Prüfen Sie Maße, Wandstärke, Neigungen, Druckbettgröße und Stützen im Slicer.
Keep prototypes unpowered until mounting, electrical and thermal checks are complete.|Laissez les prototypes hors tension tant que les vérifications de fixation, électriques et thermiques ne sont pas terminées.|Lassen Sie Prototypen stromlos, bis Befestigung, Elektrik und Wärme geprüft sind.
Frame, lithophane, diffuser and stand|Cadre, lithophanie, diffuseur et support|Rahmen, Lithophanie, Diffusor und Ständer
white|blanc|weiß
black|noir|schwarz
Hardware concept|Concept de montage|Befestigungskonzept
Ø42 mm shade|Abat-jour Ø42 mm|Schirm Ø42 mm
Ø28 mm with reducer|Ø28 mm avec réducteur|Ø28 mm mit Reduzierring
One shade opening|Une seule ouverture d’abat-jour|Eine Schirmöffnung
Kite, Twist, Dune and hanging custom shades share a fixed 42 mm top opening.|Kite, Twist, Dune et les abat-jour suspendus personnalisés partagent une ouverture supérieure fixe de 42 mm.|Kite, Twist, Dune und eigene Hängeschirme haben dieselbe feste obere Öffnung von 42 mm.
The switched ChiliTec cord takes a 28 mm opening.|Le cordon ChiliTec à interrupteur demande une ouverture de 28 mm.|Das ChiliTec-Kabel mit Schalter benötigt eine 28-mm-Öffnung.
A separate compatible 42 to 28 mm reducer is required.|Un réducteur compatible 42 vers 28 mm, vendu séparément, est nécessaire.|Ein separater, passender Reduzierring von 42 auf 28 mm ist erforderlich.
Check that the reducer seats securely with this holder.|Vérifiez que le réducteur tient solidement avec cette douille.|Prüfen Sie, dass der Reduzierring mit dieser Fassung sicher sitzt.
Fit unverified.|Ajustement non vérifié.|Passung nicht geprüft.
Unpowered prototype only.|Prototype hors tension uniquement.|Nur stromloser Prototyp.
Have a qualified professional check the suspension, socket, bulb clearance, heat and electrical safety before use.|Faites vérifier la suspension, la douille, le dégagement de l’ampoule, la chaleur et la sécurité électrique par un professionnel qualifié avant usage.|Lassen Sie Aufhängung, Fassung, Abstand zum Leuchtmittel, Wärme und elektrische Sicherheit vor Gebrauch von einer Fachkraft prüfen.
The printed shell must never support the fixture.|La coque imprimée ne doit jamais porter le luminaire.|Die gedruckte Schale darf die Leuchte niemals tragen.
All parts & links|Toutes les pièces et liens|Alle Teile und Links
verify ring fit|vérifiez l’ajustement de la bague|Ringpassung prüfen
The Behogan ring must be measured before purchase or printing.|La bague Behogan doit être mesurée avant l’achat ou l’impression.|Der Behogan-Ring muss vor Kauf oder Druck vermessen werden.
The listing’s 100 mm dimension does not confirm the shade opening.|La cote de 100 mm de l’annonce ne confirme pas l’ouverture de l’abat-jour.|Das im Angebot genannte Maß von 100 mm bestätigt die Schirmöffnung nicht.
dimmable|à variateur|dimmbar
trim at marks|coupez aux repères|an den Marken kürzen
Table light|Lampe de table|Tischleuchte
fixed Ø60 × 8 mm|fixe Ø60 × 8 mm|fest Ø60 × 8 mm
Low|Bas|Niedrig
Step|Marche|Stufe
Flare|Évasé|Ausgestellt
Arc|Arc|Bogen
Trim colour|Couleur de la finition|Akzentfarbe
Juniper|Genévrier|Wacholder
Bronze|Bronze|Bronze
Walnut|Noyer|Walnuss
Slate|Ardoise|Schiefer
Jade|Jade|Jade
A 7.2 mm channel carries the lead from the bottom to the rear.|Un canal de 7,2 mm guide le câble du bas vers l’arrière.|Ein 7,2-mm-Kanal führt das Kabel von unten nach hinten.
Check balance and light attachment separately.|Vérifiez séparément l’équilibre et la fixation de la lumière.|Prüfen Sie Standfestigkeit und Lichtbefestigung getrennt.
Stand fit test|Test d’ajustement du support|Ständer-Passtest
Fixed USB light|Lumière USB fixe|Festes USB-Licht
001-compatible LED puck, Ø60 × 8 mm.|Pastille LED compatible 001, Ø60 × 8 mm.|001-kompatibler LED-Puck, Ø60 × 8 mm.
Check the actual light and cable exit against the listing before making a base.|Comparez la lumière réelle et la sortie du câble avec l’annonce avant de fabriquer un socle.|Vergleichen Sie das tatsächliche Licht und den Kabelausgang mit dem Angebot, bevor Sie einen Sockel herstellen.
The shade starts with a Ø60.6 mm opening.|L’abat-jour commence par une ouverture de Ø60,6 mm.|Der Schirm beginnt mit einer Öffnung von Ø60,6 mm.
That leaves a proposed 0.3 mm gap on each side.|Cela laisse un jeu proposé de 0,3 mm de chaque côté.|Das ergibt einen vorgesehenen Spalt von 0,3 mm pro Seite.
The retaining base and cable exit are separate parts.|Le socle de maintien et la sortie du câble sont des pièces séparées.|Haltesockel und Kabelausgang sind separate Teile.
Base height|Hauteur du socle|Sockelhöhe
Stem thickness|Épaisseur de la tige|Stieldicke
Lean|Inclinaison|Neigung
Crown spread|Envergure de la couronne|Kronenbreite
wired USB|USB câblé|kabelgebundenes USB
USB 5 V|USB 5 V|USB 5 V
Dimmer|Variateur|Dimmer
LED strip|Ruban LED|LED-Streifen
Keep the lead and inline dimmer outside the lamp.|Gardez le câble et le variateur en ligne hors de la lampe.|Lassen Sie Kabel und Kabeldimmer außerhalb der Lampe.
Full brightness|Pleine luminosité|Volle Helligkeit
The view simulates ten levels.|La vue simule dix niveaux.|Die Ansicht simuliert zehn Stufen.
Use the inline dimmer on the strip to set the actual brightness.|Réglez la luminosité réelle avec le variateur en ligne du ruban.|Stellen Sie die tatsächliche Helligkeit mit dem Kabeldimmer am Streifen ein.
Strip references|Références de rubans|Streifen-Referenzen
Strip dimensions|Dimensions du ruban|Streifenmaße
Set these to the markings on your strip.|Réglez ces valeurs selon les repères de votre ruban.|Stellen Sie diese Werte nach den Markierungen Ihres Streifens ein.
Marked interval|Intervalle marqué|Markierter Abstand
Marked cut interval|Intervalle de coupe marqué|Markierter Schnittabstand
Clips + adhesive|Clips + adhésif|Clips + Klebstoff
Clip spacing|Espacement des clips|Clipabstand
Height above strip|Hauteur au-dessus du ruban|Höhe über dem Streifen
Edge grip|Prise sur le bord|Randgriff
Reduce spacing for more clips.|Réduisez l’espacement pour avoir plus de clips.|Verringern Sie den Abstand für mehr Clips.
Height adds clearance above the measured strip.|La hauteur ajoute du jeu au-dessus du ruban mesuré.|Die Höhe gibt zusätzlichen Freiraum über dem gemessenen Streifen.
Grip is the overlap on each edge.|La prise est le recouvrement sur chaque bord.|Der Griff ist die Überlappung an jeder Kante.
{} intervals|{} intervalles|{} Abschnitte
{} mm left.|{} mm restants.|{} mm übrig.
Measure your reel before printing.|Mesurez votre bobine avant d’imprimer.|Messen Sie Ihre Rolle vor dem Druck.
Verify bend radius and cut interval.|Vérifiez le rayon de pliage et l’intervalle de coupe.|Prüfen Sie Biegeradius und Schnittabstand.
Unplug before fitting and trim the tail at an approved mark.|Débranchez avant le montage et coupez l’excédent sur un repère autorisé.|Vor dem Einbau ausstecken und das Ende an einer zugelassenen Marke kürzen.
Never kink the strip or overlap turns.|Ne pliez jamais le ruban à angle vif et ne superposez pas les tours.|Den Streifen niemals knicken und Windungen nicht überlappen.
Check light spread and heat.|Vérifiez la répartition de la lumière et la chaleur.|Prüfen Sie Lichtverteilung und Wärme.
USB wrap|Ruban USB enroulé|USB-Wickelband
8 mm strip|ruban de 8 mm|8-mm-Streifen
6 mm strip|ruban de 6 mm|6-mm-Streifen
Petals|Pétales|Blütenblätter
USB side bend|USB à pliage latéral|USB, seitlich biegbar
Side-bending strip|Ruban à pliage latéral|Seitlich biegbarer Streifen
Auto tries continuous routes first.|Auto essaie d’abord les tracés continus.|Auto versucht zuerst durchgehende Verläufe.
Cut & Join is optional and requires a reconnectable strip.|Couper et raccorder est facultatif et nécessite un ruban reconnectable.|Schneiden und Verbinden ist optional und erfordert einen wiederverbindbaren Streifen.
Auto direction|Sens automatique|Richtung automatisch
Small clip test|Petit test de clip|Kleiner Clip-Test
ZIP ↓|ZIP ↓|ZIP ↓
LED plate test|Test de plaque LED|LED-Platten-Test
Print the sample before the full plate.|Imprimez l’échantillon avant la plaque complète.|Drucken Sie das Muster vor der ganzen Platte.
Caps are supplied flat side down.|Les capuchons sont fournis face plane vers le bas.|Kappen werden mit der flachen Seite nach unten geliefert.
Powered Photo art designs include the mounting features in the frame + back ZIP.|Les designs Art photo éclairés incluent les fixations dans le ZIP cadre + dos.|Beleuchtete Fotokunst-Designs enthalten die Befestigungen im ZIP mit Rahmen und Rückplatte.
Photo lantern|Lanterne photo|Fotolaterne
Portrait light|Lampe portrait|Porträtleuchte
Custom shade|Abat-jour personnalisé|Eigener Schirm
Your own shade|Votre propre abat-jour|Ihr eigener Schirm
Fixed opening|Ouverture fixe|Feste Öffnung
Change lighting|Changer l’éclairage|Beleuchtung ändern
Drag the handles to shape both sides.|Déplacez les points pour façonner les deux côtés.|Ziehen Sie die Punkte, um beide Seiten zu formen.
The live view adds the fixed rim.|La vue en direct ajoute le rebord fixe.|Die Live-Ansicht ergänzt den festen Rand.
Profile editor|Éditeur de profil|Profil-Editor
Width from base, point {}|Largeur depuis la base, point {}|Breite ab Boden, Punkt {}
Bottom to top|De bas en haut|Von unten nach oben
Straighten|Redresser|Begradigen
Round|Rond|Rund
Square|Carré|Quadrat
Octagon|Octogone|Achteck
Diameter limit|Limite de diamètre|Durchmessergrenze
Steepest side ≈ {}° from vertical.|Côté le plus incliné ≈ {}° par rapport à la verticale.|Steilste Seite ≈ {}° zur Senkrechten.
Export test 3MF|Exporter le 3MF de test|Test-3MF exportieren
Export test STL|Exporter le STL de test|Test-STL exportieren
Monochrome shell only.|Coque monochrome uniquement.|Nur einfarbige Schale.
The base and light holder are separate design work.|Le socle et le porte-lampe restent à concevoir séparément.|Sockel und Lichthalter müssen separat entworfen werden.
Choose a light|Choisissez une lumière|Licht wählen
common shade opening|ouverture d’abat-jour courante|gängige Schirmöffnung
Back to 3D|Retour à la 3D|Zurück zu 3D
Centre section|Coupe centrale|Mittelschnitt
nominal wall|paroi nominale|Nennwandstärke
Centre section with TOP|Coupe centrale avec HAUT|Mittelschnitt mit OBEN
Ø42 mm and reference dimensions|Ø42 mm et cotes de référence|Ø42 mm und Referenzmaße
TOP|HAUT|OBEN
E27 / ring fit unverified|E27 / ajustement de la bague non vérifié|E27 / Ringpassung nicht geprüft
E14 / reducer to Ø28 mm|E14 / réducteur vers Ø28 mm|E14 / Reduzierring auf Ø28 mm
Collapse design|Réduire le design|Design einklappen
Light off|Lumière éteinte|Licht aus
Photo frame|Cadre photo|Bilderrahmen
Bare|Sans cadre|Ohne Rahmen
Design|Design|Design
Fit my frame|Adapter mon cadre|Meinen Rahmen anpassen
Draw the rim|Dessinez le rebord|Rand zeichnen
Shape the raised edge from the picture out to the frame.|Façonnez le bord en relief, de l’image vers le cadre.|Formen Sie die erhöhte Kante vom Bild nach außen zum Rahmen.
Crown|Bombé|Gewölbt
Slope|Pente|Schräge
Ripple|Ondulation|Welle
Rim section editor|Éditeur de coupe du rebord|Editor für den Randquerschnitt
Rim height point {}|Hauteur du rebord, point {}|Randhöhe, Punkt {}
Inside → outside|Intérieur → extérieur|Innen → außen
Drag the dots|Déplacez les points|Punkte ziehen
daylight|lumière du jour|Tageslicht
open back for LED|dos ouvert pour LED|offene Rückseite für LED
Border width|Largeur de la bordure|Randbreite
Depth behind insert|Profondeur derrière la plaque|Tiefe hinter dem Einsatz
Picture overlap|Recouvrement de l’image|Bildüberdeckung
Gap per edge|Jeu par bord|Spalt pro Kante
Export open frame 3MF|Exporter le 3MF du cadre ouvert|3MF des offenen Rahmens exportieren
Export open frame STL|Exporter le STL du cadre ouvert|STL des offenen Rahmens exportieren
Standalone bezel and insert ledge without a rear plate or fastener sockets.|Lunette seule avec rebord d’appui pour la plaque, sans plaque arrière ni logements de fixation.|Einzelne Blende mit Auflage für den Einsatz, ohne Rückplatte und ohne Befestigungsaufnahmen.
For a rectangular frame you own, measure the back recess where the photo sits.|Pour un cadre rectangulaire que vous possédez, mesurez le logement arrière où repose la photo.|Messen Sie bei einem eigenen rechteckigen Rahmen die hintere Vertiefung, in der das Foto sitzt.
Use millimetres.|Utilisez des millimètres.|Verwenden Sie Millimeter.
Insert {} × {} mm|Plaque {} × {} mm|Einsatz {} × {} mm
{} mm behind relief.|{} mm derrière le relief.|{} mm hinter dem Relief.
Back recess|Logement arrière|Hintere Vertiefung
Recess width|Largeur du logement|Breite der Vertiefung
Recess height|Hauteur du logement|Höhe der Vertiefung
Usable depth|Profondeur utile|Nutzbare Tiefe
Gap per side|Jeu par côté|Spalt pro Seite
Visible window|Fenêtre visible|Sichtfenster
Window width|Largeur de la fenêtre|Fensterbreite
Window height|Hauteur de la fenêtre|Fensterhöhe
Outside measurements|Dimensions extérieures|Außenmaße
Outer width|Largeur extérieure|Außenbreite
Outer height|Hauteur extérieure|Außenhöhe
Thickness|Épaisseur|Dicke
The insert is centred with a gap on each side.|La plaque est centrée avec un jeu de chaque côté.|Der Einsatz ist mit einem Spalt pro Seite zentriert.
The existing frame is a visual reference.|Le cadre existant sert de repère visuel.|Der vorhandene Rahmen dient als optische Referenz.
The stand uses the outside measurements.|Le support utilise les dimensions extérieures.|Der Ständer verwendet die Außenmaße.
Position picture|Positionner l’image|Bild positionieren
My frame|Mon cadre|Mein Rahmen
Custom frame|Cadre personnalisé|Eigener Rahmen
Tile dimensions follow your measured recess.|Les dimensions de la plaque suivent le logement mesuré.|Die Maße der Platte folgen Ihrer gemessenen Vertiefung.
Edit frame measurements|Modifier les dimensions du cadre|Rahmenmaße bearbeiten
Edit frame|Modifier le cadre|Rahmen bearbeiten
Create a frame|Créer un cadre|Rahmen erstellen
Add a frame|Ajouter un cadre|Rahmen hinzufügen
bare insert|image seule|Einsatz ohne Rahmen
framed|encadré|gerahmt
Four designs · draw your own base|Quatre designs · dessinez votre propre socle|Vier Designs · eigenen Sockel zeichnen
Start with a stand|Commencez par un support|Mit einem Ständer beginnen
Wave|Vague|Welle
Easel|Chevalet|Staffelei
Taper|Effilé|Verjüngt
automatic fit|ajustement automatique|automatische Anpassung
A low rounded plinth follows the frame.|Un socle bas et arrondi suit le cadre.|Ein flacher, gerundeter Sockel folgt dem Rahmen.
Taller frames get more depth.|Les cadres plus hauts reçoivent plus de profondeur.|Höhere Rahmen erhalten mehr Tiefe.
Test balance with the actual light and cable.|Testez l’équilibre avec la lumière et le câble réels.|Prüfen Sie die Standfestigkeit mit dem echten Licht und Kabel.
{} mm wide|{} mm de large|{} mm breit
{} mm deep|{} mm de profondeur|{} mm tief
{} mm slot.|{} mm de fente.|{} mm Schlitz.
Export stand 3MF ↓|Exporter le 3MF du support ↓|Ständer-3MF exportieren ↓
Export stand 3MF|Exporter le 3MF du support|Ständer-3MF exportieren
Export stand STL ↓|Exporter le STL du support ↓|Ständer-STL exportieren ↓
Export stand STL|Exporter le STL du support|Ständer-STL exportieren
Choose a pedestal or an arched base.|Choisissez un piédestal ou un socle en arche.|Wählen Sie einen Sockel oder einen Bogenfuß.
Then draw the side profile, set its proportions and pick a finish.|Dessinez ensuite le profil latéral, réglez ses proportions et choisissez une finition.|Zeichnen Sie dann das Seitenprofil, legen Sie die Proportionen fest und wählen Sie eine Oberfläche.
Drag the dots to change the width at each height.|Déplacez les points pour modifier la largeur à chaque hauteur.|Ziehen Sie die Punkte, um die Breite in jeder Höhe zu ändern.
The cradle follows the frame thickness.|Le berceau suit l’épaisseur du cadre.|Die Auflage folgt der Rahmendicke.
Stand outline editor|Éditeur du contour du support|Editor für den Ständerumriss
Stand width point {}|Largeur du support, point {}|Ständerbreite, Punkt {}
Base → cradle|Socle → berceau|Sockel → Auflage
Height below frame|Hauteur sous le cadre|Höhe unter dem Rahmen
Width limit|Limite de largeur|Breitengrenze
Combined width limit|Limite de largeur totale|Gesamtbreitengrenze
Extra foot depth|Profondeur de pied supplémentaire|Zusätzliche Fußtiefe
The cradle leaves 0.4 mm per side.|Le berceau laisse 0,4 mm par côté.|Die Auflage lässt 0,4 mm pro Seite.
USB designs include a bottom-to-back groove.|Les designs USB comportent une rainure du bas vers l’arrière.|USB-Designs haben eine Nut von unten nach hinten.
Check balance, strength and fit with a physical test.|Vérifiez l’équilibre, la solidité et l’ajustement par un essai réel.|Prüfen Sie Standfestigkeit, Stabilität und Passung mit einem echten Test.
Auto plans one light per 100 mm of image width, up to four.|Auto prévoit une lumière par 100 mm de largeur d’image, jusqu’à quatre.|Auto plant ein Licht pro 100 mm Bildbreite, höchstens vier.
Above 105 mm of visible height, expect a dimmer top.|Au-delà de 105 mm de hauteur visible, attendez-vous à un haut plus sombre.|Über 105 mm sichtbarer Höhe ist mit einem dunkleren oberen Bereich zu rechnen.
These are estimates.|Ce sont des estimations.|Dies sind Schätzwerte.
Lagoon|Lagon|Lagune
Prism|Prisme|Prisma
Manta|Manta|Manta
Petal|Pétale|Blütenblatt
Draw the base|Dessinez le socle|Sockel zeichnen
See LED|Voir la LED|LED ansehen
See relief|Voir le relief|Relief ansehen
Drag any dot sideways.|Déplacez un point latéralement.|Ziehen Sie einen Punkt seitlich.
The recess stays fixed.|Le logement reste fixe.|Die Vertiefung bleibt fest.
The front slot follows the frame thickness.|La fente avant suit l’épaisseur du cadre.|Der vordere Schlitz folgt der Rahmendicke.
Custom LED base outline|Contour personnalisé du socle LED|Eigener Umriss des LED-Sockels
Base width point {}|Largeur du socle, point {}|Sockelbreite, Punkt {}
Top view|Vue de dessus|Draufsicht
front at bottom|avant en bas|Vorderseite unten
Reset outline|Réinitialiser le contour|Umriss zurücksetzen
Base finish|Finition du socle|Sockeloberfläche
Base {} × {} mm|Socle {} × {} mm|Sockel {} × {} mm
Ø{} mm × {} recesses|Ø{} mm × {} logements|Ø{} mm × {} Vertiefungen
Ø{} mm × {} recess|Ø{} mm × {} logement|Ø{} mm × {} Vertiefung
{} mm centre spacing|{} mm d’entraxe|{} mm Mittenabstand
{} mm frame slot.|{} mm de fente pour le cadre.|{} mm Rahmenschlitz.
Measure your LED|Mesurez votre LED|Messen Sie Ihre LED
The default is an example.|La valeur par défaut est un exemple.|Der Standardwert ist ein Beispiel.
Check the diameter of the body and total height including the LED tip.|Vérifiez le diamètre du corps et la hauteur totale, pointe LED comprise.|Prüfen Sie den Durchmesser des Körpers und die Gesamthöhe einschließlich der LED-Spitze.
Total LED height|Hauteur totale de la LED|Gesamthöhe der LED
Base thickness|Épaisseur du socle|Sockeldicke
Base spread|Largeur du socle|Sockelbreite
Export LED stand 3MF|Exporter le 3MF du support LED|LED-Ständer-3MF exportieren
Export LED stand STL|Exporter le STL du support LED|LED-Ständer-STL exportieren
4 mm recess|logement de 4 mm|4 mm Vertiefung
0.4 mm clearance per side.|0,4 mm de jeu par côté.|0,4 mm Spiel pro Seite.
The dim glow is illustrative.|La lueur douce est indicative.|Das schwache Leuchten dient der Veranschaulichung.
Use an open back.|Utilisez un dos ouvert.|Verwenden Sie eine offene Rückseite.
Use an open frame.|Utilisez un cadre ouvert.|Verwenden Sie einen offenen Rahmen.
Check stability with an unpowered test.|Vérifiez la stabilité par un essai hors tension.|Prüfen Sie die Standfestigkeit mit einem stromlosen Test.
Try {} LED tea lights.|Essayez {} bougies LED.|Probieren Sie {} LED-Teelichter.
No powered backlight|Sans rétroéclairage électrique|Keine elektrische Hintergrundbeleuchtung
Flameless only · includes matching stand|Sans flamme uniquement · support assorti inclus|Nur flammenlos · mit passendem Ständer
Each proposed seat is Ø{} mm, 4 mm deep.|Chaque logement proposé mesure Ø{} mm et 4 mm de profondeur.|Jeder vorgesehene Sitz hat Ø{} mm und ist 4 mm tief.
Design LED stand|Créer le support LED|LED-Ständer gestalten
Adds {} mm rear space|Ajoute {} mm d’espace à l’arrière|Benötigt {} mm zusätzlichen Platz hinten
Arched portrait|Portrait en arche|Bogenporträt
Heart keepsake|Souvenir en cœur|Herz-Andenken
Hexagon tile|Plaque hexagonale|Sechseck-Platte
Oval medallion|Médaillon ovale|Ovales Medaillon
Custom photo art|Art photo personnalisé|Eigene Fotokunst
Housing, no stand|Boîtier, sans support|Gehäuse, ohne Ständer
Housing without stand|Boîtier sans support|Gehäuse ohne Ständer
Diffuser and M3 hardware|Diffuseur et visserie M3|Diffusor und M3-Befestigungsteile
5 × M3 × 10 mm round head screws|5 × vis M3 × 10 mm à tête ronde|5 × M3 × 10 mm Rundkopfschrauben
5 × M3 heat-set inserts|5 × inserts M3 à chaud|5 × M3-Einschmelzgewinde
× XSTRON N5V-02|× XSTRON N5V-02|× XSTRON N5V-02
× KISUFU Neon Flex|× KISUFU Neon Flex|× KISUFU Neon Flex
× USB inline dimmer|× variateur USB en ligne|× USB-Kabeldimmer
× 5 V dimmable wrap tape|× ruban enroulable 5 V à variateur|× dimmbares 5-V-Wickelband
{} × Snap-in clips|{} × clips|{} × Rastclips
{} × Light tower|{} × tour lumineuse|{} × Lichtturm
{} × Opal sleeve|{} × manchon opale|{} × Opalhülse
{} × Top cap|{} × capuchon supérieur|{} × Deckkappe
{} × 5 V USB wrap tape|{} × ruban USB 5 V enroulable|{} × 5-V-USB-Wickelband
Slow slicing likely|Tranchage probablement lent|Slicen dauert voraussichtlich lange
Large meshes can take minutes to export and slice.|L’export et le tranchage de gros maillages peuvent prendre plusieurs minutes.|Export und Slicen großer Netze können Minuten dauern.
A finer grid does not guarantee more printable detail.|Une grille plus fine ne garantit pas davantage de détails imprimables.|Ein feineres Raster garantiert nicht mehr druckbare Details.
Five recessed M3 screws|Cinq vis M3 noyées|Fünf versenkte M3-Schrauben
Start with the USB end at the foot and wrap upwards.|Commencez par l’extrémité USB au pied et enroulez vers le haut.|Beginnen Sie mit dem USB-Ende am Fuß und wickeln Sie nach oben.
Use a panorama.|Utilisez un panorama.|Verwenden Sie ein Panorama.
Both sides meet at the back.|Les deux côtés se rejoignent à l’arrière.|Beide Seiten treffen sich hinten.
The sleeve limits outward slopes to reduce overhangs.|Le manchon limite les pentes vers l’extérieur pour réduire les surplombs.|Die Hülse begrenzt nach außen geneigte Flächen, um Überhänge zu verringern.
Thickness and border|Épaisseur et bordure|Dicke und Rand
Fit needs attention|Ajustement à vérifier|Passung prüfen
Fit blocked|Ajustement impossible|Passung nicht möglich
dim areas|zones sombres|dunkle Bereiche
LED only|LED uniquement|Nur LED
Light layout|Disposition de l’éclairage|Lichtlayout
Edit the profile|Modifier le profil|Profil bearbeiten
Restore original photo|Restaurer la photo d’origine|Originalfoto wiederherstellen
Choose another photo|Choisir une autre photo|Anderes Foto wählen
Reopen the original image to restore this crop.|Rouvrez l’image d’origine pour restaurer ce cadrage.|Öffnen Sie das Originalbild erneut, um diesen Ausschnitt wiederherzustellen.
Use my photo|Utiliser ma photo|Mein Foto verwenden
STL ↓|STL ↓|STL ↓
Point {}|Point {}|Punkt {}
3MF project saved.|Projet 3MF enregistré.|3MF-Projekt gespeichert.
Open it in {} with File → Open Project.|Ouvrez-le dans {} avec Fichier → Ouvrir un projet.|Öffnen Sie es in {} über Datei → Projekt öffnen.
Enter {}–{} mm.|Saisissez {}–{} mm.|{}–{} mm eingeben.
Custom frame set to {} mm behind the insert.|Cadre personnalisé réglé à {} mm derrière la plaque.|Eigener Rahmen auf {} mm hinter dem Einsatz eingestellt.
{} mm across × {} mm high|{} mm de large × {} mm de haut|{} mm breit × {} mm hoch
{} × {} samples|{} × {} échantillons|{} × {} Abtastpunkte
Open shell only|Coque ouverte uniquement|Nur offene Schale
Ø{} mm base opening|Ouverture de base Ø{} mm|Bodenöffnung Ø{} mm
Ø{} mm top opening|Ouverture supérieure Ø{} mm|Obere Öffnung Ø{} mm
top opening Ø42 mm|ouverture supérieure Ø42 mm|obere Öffnung Ø42 mm
base Ø{} mm|base Ø{} mm|Boden Ø{} mm
4 mm rim.|Rebord de 4 mm.|4 mm Rand.
No holder or hardware.|Sans support ni quincaillerie.|Ohne Halter und Befestigungsteile.
Insert|Plaque|Einsatz
Colour needs a flat print.|La couleur nécessite une impression à plat.|Farbe erfordert einen flachen Druck.
Choose a flat Photo art shape or Portal.|Choisissez une forme Art photo plate ou Portal.|Wählen Sie eine flache Fotokunst-Form oder Portal.
Unable to prepare colour print.|Impossible de préparer l’impression couleur.|Der Farbdruck konnte nicht vorbereitet werden.
Review the picture and try again.|Vérifiez l’image et réessayez.|Prüfen Sie das Bild und versuchen Sie es erneut.
Four insert seats|Quatre logements d’inserts|Vier Einsatzsitze
M3 × {} mm screws|Vis M3 × {} mm|M3 × {} mm Schrauben
Matching test parts for the selected light.|Pièces de test assorties à la lumière choisie.|Passende Testteile für das gewählte Licht.
Print the picture and stand separately.|Imprimez l’image et le support séparément.|Drucken Sie Bild und Ständer getrennt.
Check clearances before installation.|Vérifiez les jeux avant l’installation.|Prüfen Sie die Abstände vor dem Einbau.
The stand follows this shape:|Le support suit cette forme :|Der Ständer folgt dieser Form:
{} × Ø{} mm, 4 mm deep.|{} × Ø{} mm, 4 mm de profondeur.|{} × Ø{} mm, 4 mm tief.
no stand.|sans support.|kein Ständer.
test print|impression de test|Testdruck
one piece.|d’une seule pièce.|einteilig.
frame only.|cadre seul.|nur Rahmen.
Needs adjustment|À ajuster|Anpassung nötig
see Light|voir Lumière|siehe Licht
Open rear|Arrière ouvert|Offene Rückseite
Flameless LED only|LED sans flamme uniquement|Nur flammenlose LED
no flame|sans flamme|keine Flamme
Select for the correct bending direction|À choisir selon le bon sens de pliage|Passend zur Biegerichtung wählen
Electrical connection|Raccordement électrique|Elektrischer Anschluss
Solder wires|Fils soudés|Drähte löten
Solderless|Sans soudure|Lötfrei
Use only a strip approved for reconnection.|Utilisez uniquement un ruban prévu pour être reconnecté.|Verwenden Sie nur einen Streifen, der zum Wiederverbinden zugelassen ist.
Cut on marks and match polarity.|Coupez sur les repères et respectez la polarité.|An den Marken schneiden und die Polarität beachten.
Connector width|Largeur du connecteur|Verbinderbreite
Connector length|Longueur du connecteur|Verbinderlänge
Connector height|Hauteur du connecteur|Verbinderhöhe
Wire retention|Maintien des fils|Drahthalterung
One insulated wire Ø|Un fil isolé Ø|Ein isolierter Draht Ø
Use daylight through an open back.|Utilisez la lumière du jour à travers un dos ouvert.|Nutzen Sie Tageslicht durch eine offene Rückseite.
Select an available light to see its layout.|Choisissez une lumière disponible pour voir sa disposition.|Wählen Sie ein verfügbares Licht, um sein Layout zu sehen.
A new printed frame can deepen automatically.|Un nouveau cadre imprimé peut s’approfondir automatiquement.|Ein neuer gedruckter Rahmen kann automatisch tiefer werden.
A measured frame stays fixed.|Un cadre mesuré reste fixe.|Ein vermessener Rahmen bleibt unverändert.
Allow for a rear holder and a centred light.|Prévoyez un support arrière et une lumière centrée.|Planen Sie einen hinteren Halter und ein mittiges Licht ein.
One puck can leave dark edges on a wide image.|Une seule pastille peut laisser des bords sombres sur une image large.|Ein einzelner Puck kann bei einem breiten Bild dunkle Ränder lassen.
Rear space|Espace arrière|Platz hinten
The puck and proposed optical gap require {} mm.|La pastille et l’écart optique proposé nécessitent {} mm.|Der Puck und der vorgesehene optische Abstand benötigen {} mm.
Leaves the mounting surface clear.|Laisse la surface de montage libre.|Lässt die Montagefläche frei.
Test adhesion before use.|Testez l’adhérence avant usage.|Prüfen Sie die Haftung vor Gebrauch.
Use the LED tea-light stand|Utiliser le support pour bougie LED|LED-Teelicht-Ständer verwenden
Use the Minimal stand|Utiliser le support Minimal|Minimal-Ständer verwenden
Deepen the frame to {} mm|Approfondir le cadre à {} mm|Rahmen auf {} mm vertiefen
Use a taller LED|Utiliser une LED plus haute|Höhere LED verwenden
Switch to daylight|Passer à la lumière du jour|Auf Tageslicht wechseln
No light fits.|Aucune lumière ne rentre.|Kein Licht passt.
Use a smaller LED or widen the window.|Utilisez une LED plus petite ou élargissez la fenêtre.|Verwenden Sie eine kleinere LED oder verbreitern Sie das Fenster.
NO FIT / revise profile|NE RENTRE PAS / revoir le profil|PASST NICHT / Profil anpassen
LED / {} mm strip|LED / ruban de {} mm|LED / {}-mm-Streifen
Invalid colour settings.|Réglages de couleur non valides.|Ungültige Farbeinstellungen.
Previous|Précédent|Zurück
Unknown link|Lien inconnu|Unbekannter Link
Choose a whole turn count from 1 to 30.|Choisissez un nombre entier de tours entre 1 et 30.|Wählen Sie eine ganze Windungszahl von 1 bis 30.
Choose a whole turn count from 0 (Auto) to 30.|Choisissez un nombre entier de tours entre 0 (Auto) et 30.|Wählen Sie eine ganze Windungszahl von 0 (Auto) bis 30.
Selected turns do not fit the size and minimum bend radius.|Les tours choisis ne rentrent pas dans la taille et le rayon de pliage minimal.|Die gewählten Windungen passen nicht zu Größe und Mindestbiegeradius.
Selected turns do not fit the size, available strip, cut interval and bend radius.|Les tours choisis ne rentrent pas dans la taille, le ruban disponible, l’intervalle de coupe et le rayon de pliage.|Die gewählten Windungen passen nicht zu Größe, verfügbarem Streifen, Schnittabstand und Biegeradius.
Enlarge the design or reduce the turn count.|Agrandissez le design ou réduisez le nombre de tours.|Vergrößern Sie das Design oder verringern Sie die Windungszahl.
Selected turns need at least {} mm at the marked cut interval.|Les tours choisis demandent au moins {} mm à l’intervalle de coupe marqué.|Die gewählten Windungen benötigen beim markierten Schnittabstand mindestens {} mm.
Increase available strip or reduce the turn count.|Augmentez la longueur de ruban disponible ou réduisez le nombre de tours.|Erhöhen Sie die verfügbare Streifenlänge oder verringern Sie die Windungszahl.
Space for {} mm.|Place pour {} mm.|Platz für {} mm.
A {} mm strip will not fit.|Un ruban de {} mm ne rentre pas.|Ein {}-mm-Streifen passt nicht.
Core radius {} mm is below the selected {} mm minimum.|Le rayon du noyau de {} mm est inférieur au minimum choisi de {} mm.|Der Kernradius von {} mm liegt unter dem gewählten Minimum von {} mm.
Increase the diameter or change the light.|Augmentez le diamètre ou changez de lumière.|Vergrößern Sie den Durchmesser oder wechseln Sie das Licht.
Too short for one wrap.|Trop court pour un tour.|Zu kurz für eine Windung.
Choose at least {} mm.|Choisissez au moins {} mm.|Wählen Sie mindestens {} mm.
No wire clips|Sans clips de fil|Keine Drahtclips
Press-in clips|Clips à enfoncer|Einpress-Clips
Locking covers|Capots verrouillables|Verriegelbare Abdeckungen
Reduced to {} to fit this width.|Réduit à {} pour tenir dans cette largeur.|Auf {} reduziert, damit es in diese Breite passt.
5 V USB with inline dimmer|USB 5 V avec variateur en ligne|5-V-USB mit Kabeldimmer
This light needs {} mm behind the insert.|Cette lumière demande {} mm derrière la plaque.|Dieses Licht benötigt {} mm hinter dem Einsatz.
Only {} mm is available.|Seuls {} mm sont disponibles.|Es sind nur {} mm verfügbar.
At {} mm from the base, the profile allows Ø{} mm.|À {} mm de la base, le profil permet Ø{} mm.|In {} mm Höhe über dem Boden lässt das Profil Ø{} mm zu.
The wired tower needs Ø{} mm.|La tour câblée demande Ø{} mm.|Der kabelgebundene Turm benötigt Ø{} mm.
The USB seat needs Ø{} mm.|Le logement USB demande Ø{} mm.|Der USB-Sitz benötigt Ø{} mm.
Increase width to at least {} mm or widen the profile.|Augmentez la largeur à au moins {} mm ou élargissez le profil.|Erhöhen Sie die Breite auf mindestens {} mm oder verbreitern Sie das Profil.
Widen the profile.|Élargissez le profil.|Verbreitern Sie das Profil.
Settings unavailable|Réglages indisponibles|Einstellungen nicht verfügbar
On request|Sur demande|Auf Anfrage
Two files for your custom lamp|Deux fichiers pour votre lampe personnalisée|Zwei Dateien für Ihre individuelle Lampe
Visit external shop|Visiter la boutique externe|Externen Shop besuchen
Opens an email draft to {}.|Ouvre un brouillon d’e-mail adressé à {}.|Öffnet einen E-Mail-Entwurf an {}.
Add both files yourself.|Ajoutez vous-même les deux fichiers.|Fügen Sie beide Dateien selbst hinzu.
Nothing is attached or sent automatically.|Rien n’est joint ni envoyé automatiquement.|Nichts wird automatisch angehängt oder gesendet.
Quote|Devis|Angebot
Downloaded {}.|{} téléchargé.|{} heruntergeladen.
The photo is separate.|La photo est séparée.|Das Foto ist separat.
Review colour thickness and dimensions.|Vérifiez l’épaisseur de la couleur et les dimensions.|Prüfen Sie Farbdicke und Maße.
Invalid picture outline.|Contour d’image non valide.|Ungültiger Bildumriss.
Unable to trim the white relief.|Impossible de découper le relief blanc.|Das weiße Relief konnte nicht zugeschnitten werden.
Review the outline.|Vérifiez le contour.|Prüfen Sie den Umriss.
Empty picture outline.|Contour d’image vide.|Leerer Bildumriss.
Gallery lithophane|Lithophanie de la galerie|Galerie-Lithophanie
Use {} mm|Utiliser {} mm|{} mm verwenden
Preparing download|Préparation du téléchargement|Download wird vorbereitet
Preparing|Préparation|Vorbereitung
Check the layout before printing|Vérifiez la disposition avant d’imprimer|Layout vor dem Druck prüfen
Review the light fit|Vérifiez l’ajustement de la lumière|Lichtpassung prüfen
No overlaps found|Aucun chevauchement trouvé|Keine Überschneidungen gefunden
Collecting settings|Collecte des réglages|Einstellungen werden gesammelt
Preparing export|Préparation de l’export|Export wird vorbereitet
Sampling image|Échantillonnage de l’image|Bild wird abgetastet
Sampling picture|Échantillonnage de l’image|Bild wird abgetastet
Large build volume required|Grand volume d’impression requis|Großer Bauraum erforderlich
Some parts may exceed 256 mm.|Certaines pièces peuvent dépasser 256 mm.|Einige Teile können 256 mm überschreiten.
Check width, depth and height on your printer.|Vérifiez la largeur, la profondeur et la hauteur sur votre imprimante.|Prüfen Sie Breite, Tiefe und Höhe an Ihrem Drucker.
The kit keeps full size and supplies one 3MF per part in a ZIP.|Le kit conserve la taille réelle et fournit un 3MF par pièce dans un ZIP.|Das Kit behält die volle Größe und liefert je Teil ein 3MF in einem ZIP.
No tiling or scaling.|Ni découpage ni mise à l’échelle.|Kein Aufteilen und kein Skalieren.
Very fine photo grids can use several GB of memory.|Les grilles photo très fines peuvent utiliser plusieurs Go de mémoire.|Sehr feine Fotoraster können mehrere GB Speicher belegen.
Check the space for brims, supports and the purge tower in your slicer.|Vérifiez la place pour les bordures, les supports et la tour de purge dans votre slicer.|Prüfen Sie im Slicer den Platz für Brims, Stützen und den Reinigungsturm.
Colour test strip|Bandelette de test couleur|Farbteststreifen
0.10 mm colour layers.|Couches de couleur de 0,10 mm.|0,10 mm Farbschichten.
The 0.2 mm profile requests 0.04 mm layers in the upper white region.|Le profil 0,2 mm demande des couches de 0,04 mm dans la zone blanche supérieure.|Das 0,2-mm-Profil fordert 0,04-mm-Schichten im oberen weißen Bereich.
Confirm the override in the slicer.|Confirmez ce réglage dans le slicer.|Bestätigen Sie die Abweichung im Slicer.
Group colour dots for smaller files|Regrouper les points de couleur pour des fichiers plus petits|Farbpunkte für kleinere Dateien gruppieren
Monochrome picture 3MF|3MF image monochrome|Einfarbiges Bild-3MF
Lamp shape|Forme de la lampe|Lampenform
Unlock ratio|Déverrouiller le rapport|Seitenverhältnis entsperren
Edit light ↘|Modifier la lumière ↘|Licht bearbeiten ↘
80–350 mm per picture dimension.|80–350 mm par dimension d’image.|80–350 mm je Bildmaß.
The bottom cable exit stays the same size.|La sortie de câble inférieure garde la même taille.|Der untere Kabelausgang bleibt gleich groß.
Replace photo|Remplacer la photo|Foto ersetzen
Use sample|Utiliser l’exemple|Beispiel verwenden
Choose original photo|Choisir la photo d’origine|Originalfoto wählen
Change photo|Changer de photo|Foto ändern
Frame colours|Couleurs du cadre|Rahmenfarben
Cut depth|Profondeur de coupe|Schnitttiefe
Fine|Fin|Fein
Standard|Standard|Standard
Bold|Marqué|Kräftig
Smooth rear face|Face arrière lisse|Glatte Rückseite
faster slicing|tranchage plus rapide|schnelleres Slicen
Smooth cap face|Face du capuchon lisse|Glatte Kappenfläche
Use a single custom filament colour|Utiliser une seule couleur de filament personnalisée|Eine einzelne eigene Filamentfarbe verwenden
Accent|Accent|Akzent
Outer band|Bande extérieure|Äußeres Band
Light + stripe|Lumière + bande|Licht + Streifen
Stand filament|Filament du support|Ständer-Filament
Slot {}|Emplacement {}|Slot {}
flat|à plat|flach
Individual 3MFs|3MF individuels|Einzelne 3MFs
Frame, stand and diffuser 3MF|3MF cadre, support et diffuseur|3MF mit Rahmen, Ständer und Diffusor
Lamp + picture 3MF|3MF lampe + image|3MF Lampe + Bild
Frame only|Cadre seul|Nur Rahmen
3MFs in ZIP|3MF dans un ZIP|3MFs im ZIP
Complete STL kit + guide|Kit STL complet + guide|Komplettes STL-Kit + Anleitung
The Simple stand uses automatic tree supports in 3MF.|Le support Simple utilise des supports arborescents automatiques dans le 3MF.|Der Simple-Ständer nutzt im 3MF automatische Baumstützen.
The Simple stand uses automatic normal supports in 3MF.|Le support Simple utilise des supports normaux automatiques dans le 3MF.|Der Simple-Ständer nutzt im 3MF automatische normale Stützen.
Enable supports on the stand when using STL.|Activez les supports sur le support d’image si vous utilisez le STL.|Aktivieren Sie bei STL die Stützen für den Ständer.
Selected colour profile|Profil de couleur choisi|Gewähltes Farbprofil
The STL contains only the relief.|Le STL ne contient que le relief.|Die STL enthält nur das Relief.
For colour, open the picture 3MF as a project and keep all parts together.|Pour la couleur, ouvrez le 3MF de l’image comme projet et gardez toutes les pièces ensemble.|Für Farbe öffnen Sie das Bild-3MF als Projekt und halten alle Teile zusammen.
Check that the purge tower and its brim fit on the bed and clear the picture before printing.|Avant d’imprimer, vérifiez que la tour de purge et sa bordure tiennent sur le plateau sans toucher l’image.|Prüfen Sie vor dem Druck, dass Reinigungsturm und Brim auf das Druckbett passen und das Bild nicht berühren.
Slice plate → Preview → Filament.|Trancher le plateau → Aperçu → Filament.|Platte slicen → Vorschau → Filament.
Check white at 0.10–0.20 mm, then colour where needed at 0.30–0.90 mm, then white relief.|Vérifiez le blanc à 0,10–0,20 mm, puis la couleur là où il faut à 0,30–0,90 mm, puis le relief blanc.|Prüfen Sie Weiß bei 0,10–0,20 mm, dann Farbe wo nötig bei 0,30–0,90 mm, dann das weiße Relief.
The frame downloads separately.|Le cadre se télécharge séparément.|Der Rahmen wird separat geladen.
Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand.|Placez l’image dans le cadre ouvert, posez les inserts et les vis M3, puis descendez le cadre dans le support.|Setzen Sie das Bild in den offenen Rahmen, montieren Sie M3-Gewindeeinsätze und Schrauben und stellen Sie den Rahmen dann in den Ständer.
Seat each light in its recess.|Placez chaque lumière dans son logement.|Setzen Sie jedes Licht in seine Vertiefung.
Design settings loaded|Réglages du design chargés|Designeinstellungen geladen
The preview uses a sample.|L’aperçu utilise un exemple.|Die Vorschau verwendet ein Beispielbild.
Choose the original photo to restore the saved crop and tones.|Choisissez la photo d’origine pour restaurer le cadrage et les tons enregistrés.|Wählen Sie das Originalfoto, um den gespeicherten Ausschnitt und die Tonwerte wiederherzustellen.
Photo after crop|Photo après cadrage|Foto nach dem Zuschnitt
Add a frame under Shape to use USB lighting.|Ajoutez un cadre sous Forme pour utiliser un éclairage USB.|Fügen Sie unter Form einen Rahmen hinzu, um USB-Beleuchtung zu nutzen.
Distance between cut marks|Distance entre les repères de coupe|Abstand zwischen den Schnittmarken
Measure from one cut mark to the next.|Mesurez d’un repère de coupe au suivant.|Messen Sie von einer Schnittmarke zur nächsten.
You can enter decimals, such as 16.67 mm.|Vous pouvez saisir des décimales, par exemple 16.67 mm.|Sie können Dezimalwerte eingeben, zum Beispiel 16.67 mm.
The path capacity is {} mm.|La capacité du tracé est de {} mm.|Der Verlauf fasst {} mm.
Foot spread|Largeur des pieds|Fußbreite
Foot depth|Profondeur des pieds|Fußtiefe
Stand height|Hauteur du support|Ständerhöhe
Branch spread|Envergure des branches|Astbreite
Leaves a smooth surface for the adhesive.|Laisse une surface lisse pour l’adhésif.|Lässt eine glatte Fläche für den Klebstoff.
USB LED|LED USB|USB-LED
Fixed 60.7 mm locating seat.|Logement de centrage fixe de 60,7 mm.|Fester Zentriersitz mit 60,7 mm.
Check the actual light, cord attachment and temperature.|Vérifiez la lumière réelle, la fixation du cordon et la température.|Prüfen Sie das tatsächliche Licht, die Kabelbefestigung und die Temperatur.
A single puck may give uneven light on a large picture.|Une seule pastille peut donner une lumière inégale sur une grande image.|Ein einzelner Puck kann bei einem großen Bild ungleichmäßiges Licht ergeben.
LED 001 style on Amazon.de|Style LED 001 sur Amazon.de|LED im 001-Stil auf Amazon.de
Light gap|Écart de lumière|Lichtabstand
Print a small fit test|Imprimez un petit test d’ajustement|Kleinen Passtest drucken
Total cut length|Longueur de coupe totale|Gesamte Schnittlänge
Check fit|Vérifier l’ajustement|Passung prüfen
Material map|Carte des matériaux|Materialkarte
White|Blanc|Weiß
Cut interval rounded to {} mm.|Intervalle de coupe arrondi à {} mm.|Schnittabstand auf {} mm gerundet.
Allowed range is {}–{} mm.|La plage autorisée est de {}–{} mm.|Zulässig sind {}–{} mm.
Cancelled|Annulé|Abgebrochen
We print orders up to {} cm in any direction.|Nous imprimons des commandes jusqu’à {} cm dans chaque direction.|Wir drucken Bestellungen bis {} cm in jeder Richtung.
This design is {} cm (width × height × depth).|Ce design mesure {} cm (largeur × hauteur × profondeur).|Dieses Design misst {} cm (Breite × Höhe × Tiefe).
Make it smaller to order it.|Réduisez-le pour pouvoir le commander.|Verkleinern Sie es, um es zu bestellen.
Your own DIY files have no size limit.|Vos propres fichiers DIY n’ont pas de limite de taille.|Für Ihre eigenen DIY-Dateien gibt es keine Größenbegrenzung.
Check compatibility|Vérifiez la compatibilité|Kompatibilität prüfen
USB LED puck|Pastille LED USB|USB-LED-Puck
each|pièce|je Stück
No light kit needed|Aucun kit d’éclairage nécessaire|Kein Lichtset nötig
Unknown light option|Option d’éclairage inconnue|Unbekannte Lichtoption
Open M3 frame|Cadre ouvert M3|Offener M3-Rahmen
Open M3 frame in an LED tea-light stand|Cadre ouvert M3 dans un support pour bougie LED|Offener M3-Rahmen in einem LED-Teelicht-Ständer
Frameless picture in an LED tea-light stand|Image sans cadre dans un support pour bougie LED|Rahmenloses Bild in einem LED-Teelicht-Ständer
spread {}%|largeur {} %|Breite {} %
depth {} mm|profondeur {} mm|Tiefe {} mm
rise {} mm|élévation {} mm|Höhe {} mm
lean {}%|inclinaison {} %|Neigung {} %
stem {} mm|tige {} mm|Stiel {} mm
spread of branches {}%|envergure des branches {} %|Astbreite {} %
Strip|Ruban|Streifen
USB puck Ø60 × 8 mm|Pastille USB Ø60 × 8 mm|USB-Puck Ø60 × 8 mm
5 V USB|USB 5 V|5-V-USB
lights inside the ring|lumières à l’intérieur de l’anneau|Lichter im Ring
Price on request|Prix sur demande|Preis auf Anfrage
Luma quote request|Demande de devis Luma|Luma-Angebotsanfrage
Measure the body diameter of your flameless LED tea light and enter it under Lighting.|Mesurez le diamètre du corps de votre bougie LED sans flamme et saisissez-le sous Éclairage.|Messen Sie den Körperdurchmesser Ihres flammenlosen LED-Teelichts und tragen Sie ihn unter Beleuchtung ein.
The open frame should slide into the matching stand without force.|Le cadre ouvert doit glisser dans le support assorti sans forcer.|Der offene Rahmen sollte sich ohne Kraft in den passenden Ständer schieben lassen.
Fit the M3 inserts, seat the picture and screw on the retaining part.|Posez les inserts M3, placez l’image et vissez la pièce de maintien.|Setzen Sie die M3-Gewindeeinsätze ein, legen Sie das Bild ein und schrauben Sie das Halteteil an.
Check screw length and engagement.|Vérifiez la longueur et la prise des vis.|Prüfen Sie Schraubenlänge und Einschraubtiefe.
Place the open frame in its matching stand.|Placez le cadre ouvert dans son support assorti.|Stellen Sie den offenen Rahmen in den passenden Ständer.
Very large export|Export très volumineux|Sehr großer Export
Open M3 frame seat|Logement du cadre ouvert M3|Sitz für offenen M3-Rahmen
9 mm slot|fente de 9 mm|9-mm-Schlitz
Open back; no cable cover|Dos ouvert ; sans cache-câble|Offene Rückseite; keine Kabelabdeckung
Remove to change the picture|À retirer pour changer l’image|Zum Bildwechsel abnehmen
Choose length to suit the retaining part and insert; test before assembly|Choisissez la longueur selon la pièce de maintien et l’insert ; testez avant le montage|Länge passend zu Halteteil und Gewindeeinsatz wählen; vor der Montage testen
Ø{} mm body|corps Ø{} mm|Körper Ø{} mm
measure before printing|mesurez avant d’imprimer|vor dem Druck messen
never an open flame|jamais de flamme nue|niemals offene Flamme
Too narrow|Trop étroit|Zu schmal
Serializing settings and photo|Enregistrement des réglages et de la photo|Einstellungen und Foto werden gespeichert
Preparing design file|Préparation du fichier de design|Designdatei wird vorbereitet
Comparing three colour separations|Comparaison de trois séparations de couleurs|Drei Farbseparationen werden verglichen
Packing the comparison strip|Assemblage de la bandelette de comparaison|Vergleichsstreifen wird gepackt
Starting geometry engine|Démarrage du moteur de géométrie|Geometrie-Engine wird gestartet
Separating gallery colour layers|Séparation des couches de couleur|Farbschichten werden getrennt
Separating pigments|Séparation des pigments|Pigmente werden getrennt
LED plate|Plaque LED|LED-Platte
Checking frame and rear plate|Vérification du cadre et de la plaque arrière|Rahmen und Rückplatte werden geprüft
Photo art frame|Cadre Art photo|Fotokunst-Rahmen
Building parts and checking fit|Création des pièces et vérification de l’ajustement|Teile werden erstellt und Passung geprüft
Separating colour and building relief|Séparation des couleurs et création du relief|Farben werden getrennt und Relief erstellt
Building full resolution relief|Création du relief en pleine résolution|Relief in voller Auflösung wird erstellt
Preparing print files|Préparation des fichiers d’impression|Druckdateien werden vorbereitet
Writing picture STL|Écriture du STL de l’image|Bild-STL wird geschrieben
Finalizing download|Finalisation du téléchargement|Download wird abgeschlossen
Packing|Assemblage|Wird gepackt
Collapsed triangle on {}.|Triangle dégénéré sur {}.|Entartetes Dreieck bei {}.
Try changing the fit by 0.02 mm.|Essayez de modifier l’ajustement de 0,02 mm.|Ändern Sie die Passung versuchsweise um 0,02 mm.
1 Print|1 Imprimer|1 Drucken
Inspect sliced layers and bed size before printing.|Vérifiez les couches tranchées et la taille du plateau avant d’imprimer.|Prüfen Sie die geslicten Schichten und die Druckbettgröße vor dem Druck.
2 Assemble|2 Assembler|2 Zusammenbauen
3 Safety|3 Sécurité|3 Sicherheit
1 Print and dry-fit|1 Imprimer et essayer à blanc|1 Drucken und trocken anpassen
2 Install the lighting|2 Installer l’éclairage|2 Beleuchtung einbauen
3 Route the USB cable|3 Guider le câble USB|3 USB-Kabel verlegen
4 Fit the picture|4 Poser l’image|4 Bild einsetzen
Empty part.|Pièce vide.|Leeres Teil.
LUMA / colour picture set|LUMA / kit d’image en couleurs|LUMA / Farbbild-Set
STL files hold no colour.|Les fichiers STL ne contiennent pas de couleur.|STL-Dateien enthalten keine Farbe.
This set gives two ways to print the picture in colour in any multi-material slicer.|Ce kit offre deux façons d’imprimer l’image en couleurs dans tout slicer multi-matériaux.|Dieses Set bietet zwei Wege, das Bild in jedem Mehrmaterial-Slicer farbig zu drucken.
A standard 3MF with four named colours: White, Cyan, Magenta, Yellow.|Un 3MF standard avec quatre couleurs nommées : blanc, cyan, magenta, jaune.|Ein Standard-3MF mit vier benannten Farben: Weiß, Cyan, Magenta, Gelb.
Open or import it, keep all parts together as one object and assign one filament to each colour.|Ouvrez-le ou importez-le, gardez toutes les pièces ensemble comme un seul objet et attribuez un filament à chaque couleur.|Öffnen oder importieren Sie es, halten Sie alle Teile als ein Objekt zusammen und weisen Sie jeder Farbe ein Filament zu.
One STL per colour part|Un STL par pièce de couleur|Eine STL je Farbteil
Every STL uses the same position.|Chaque STL utilise la même position.|Jede STL verwendet dieselbe Position.
Import all of them together as ONE object with several parts (PrusaSlicer: "multi-part object"; Cura: select all, then Merge models).|Importez-les tous ensemble comme UN seul objet en plusieurs parties (PrusaSlicer : « objet en plusieurs parties » ; Cura : tout sélectionner, puis Fusionner les modèles).|Importieren Sie alle zusammen als EIN Objekt mit mehreren Teilen (PrusaSlicer: „mehrteiliges Objekt“; Cura: alle auswählen, dann Modelle zusammenführen).
Assign the filament named in each file name.|Attribuez le filament indiqué dans chaque nom de fichier.|Weisen Sie das im jeweiligen Dateinamen genannte Filament zu.
Do not move a single part.|Ne déplacez aucune pièce seule.|Verschieben Sie kein einzelnes Teil.
Print flat with the smooth side on the bed at 100% scale, in millimetres.|Imprimez à plat, face lisse sur le plateau, à l’échelle 100 %, en millimètres.|Drucken Sie flach mit der glatten Seite auf dem Druckbett, im Maßstab 100 %, in Millimetern.
0.10 mm layers, 100% infill.|Couches de 0,10 mm, remplissage 100 %.|0,10 mm Schichten, 100 % Füllung.
Slot 1 white, 2 cyan, 3 magenta, 4 yellow.|Emplacement 1 blanc, 2 cyan, 3 magenta, 4 jaune.|Slot 1 Weiß, 2 Cyan, 3 Magenta, 4 Gelb.
The first two layers are white, colour sits in layers 3 to 9, the white relief is above.|Les deux premières couches sont blanches, la couleur se trouve dans les couches 3 à 9, le relief blanc est au-dessus.|Die ersten zwei Schichten sind weiß, die Farbe liegt in den Schichten 3 bis 9, darüber das weiße Relief.
Check the sliced layers and the purge tower before printing.|Vérifiez les couches tranchées et la tour de purge avant d’imprimer.|Prüfen Sie die geslicten Schichten und den Reinigungsturm vor dem Druck.
No print settings or G-code are included.|Aucun réglage d’impression ni G-code n’est inclus.|Druckeinstellungen und G-Code sind nicht enthalten.
LED tape|Ruban LED|LED-Band
Cable|Câble|Kabel
Cathedral|Cathédrale|Kathedrale
Straight grain|Fil droit|Gerade Maserung
Burls|Loupes|Maserknollen
Brushed|Brossé|Gebürstet
Rust pits|Piqûres de rouille|Rostnarben
Matte|Mat|Matt
Veined|Veiné|Geädert
Rough stone|Pierre brute|Rauer Stein
Honey oak|Chêne miel|Honigeiche
Dark ash|Frêne foncé|Dunkle Esche
Steel|Acier|Stahl
Brass|Laiton|Messing
Copper|Cuivre|Kupfer
Building the lamp…|Création de la lampe…|Lampe wird erstellt…
Housing|Boîtier|Gehäuse
{} without stand|{} sans support|{} ohne Ständer
5 V USB side-bending strip|Ruban USB 5 V à pliage latéral|5-V-USB-Streifen, seitlich biegbar
{} × 5 V USB side-bending strip|{} × ruban USB 5 V à pliage latéral|{} × 5-V-USB-Streifen, seitlich biegbar
{} × Stand pieces|{} × pièces du support|{} × Ständerteile
dose {}|dose {}|Dosis {}
patch fine|motif fin|Feld fein
Ø{} body|corps Ø{}|Körper Ø{}
{} behind the picture|{} derrière l’image|{} hinter dem Bild
frameless, Ø{} mm, {} mm|sans cadre, Ø{} mm, {} mm|rahmenlos, Ø{} mm, {} mm
framed, Ø{} mm, {} mm|encadré, Ø{} mm, {} mm|gerahmt, Ø{} mm, {} mm
frameless, Ø{} mm, lights inside the ring|sans cadre, Ø{} mm, lumières à l’intérieur de l’anneau|rahmenlos, Ø{} mm, Lichter im Ring
framed, Ø{} mm, lights inside the ring|encadré, Ø{} mm, lumières à l’intérieur de l’anneau|gerahmt, Ø{} mm, Lichter im Ring
Frameless design with two printed parts, the picture and the stand.|Design sans cadre en deux pièces imprimées : l’image et le support.|Rahmenloses Design mit zwei gedruckten Teilen: Bild und Ständer.
Frameless design with two printed parts, the picture and the base.|Design sans cadre en deux pièces imprimées : l’image et le socle.|Rahmenloses Design mit zwei gedruckten Teilen: Bild und Sockel.
Print the stand flat with the seat facing up.|Imprimez le support à plat, logement vers le haut.|Drucken Sie den Ständer flach mit dem Sitz nach oben.
Print the base flat with the seat facing up.|Imprimez le socle à plat, logement vers le haut.|Drucken Sie den Sockel flach mit dem Sitz nach oben.
Assemble|Assembler|Zusammenbauen
Safety|Sécurité|Sicherheit
Lower the picture into the 9 mm slot with the relief facing the display side.|Descendez l’image dans la fente de 9 mm, relief tourné vers le côté visible.|Setzen Sie das Bild in den 9-mm-Schlitz, das Relief zur Sichtseite.
Flameless LED tea lights only.|Uniquement des bougies LED sans flamme.|Nur flammenlose LED-Teelichter.
Never put a burning candle, wax tea light or open flame in this printed holder.|Ne placez jamais de bougie allumée, de chauffe-plat en cire ni de flamme nue dans ce support imprimé.|Stellen Sie niemals eine brennende Kerze, ein Wachsteelicht oder eine offene Flamme in diesen gedruckten Halter.
frameless.|sans cadre.|rahmenlos.
framed.|encadré.|gerahmt.
{} × LED tea-light stand|{} × support pour bougie LED|{} × LED-Teelicht-Ständer
{} × Flameless LED tea light|{} × bougie LED sans flamme|{} × flammenloses LED-Teelicht
{} × USB puck|{} × pastille USB|{} × USB-Puck
{} × Open M3 frame|{} × cadre ouvert M3|{} × offener M3-Rahmen
{} × M3 retaining frame|{} × cadre de maintien M3|{} × M3-Halterahmen
{} × M3 retaining ring|{} × anneau de maintien M3|{} × M3-Haltering
{} × M3 screws|{} × vis M3|{} × M3-Schrauben
{} × M3 heat-set inserts|{} × inserts M3 à chaud|{} × M3-Einschmelzgewinde
{} × Locking bridges|{} × ponts verrouillables|{} × verriegelbare Brücken
{} × Lock caps|{} × capuchons de verrouillage|{} × Verriegelungskappen
{} × Side retainers|{} × retenues latérales|{} × seitliche Halter
{} × Rear snap tabs|{} × languettes arrière clipsables|{} × hintere Rastlaschen
Open-frame design with four printed parts: picture, open M3 frame, retaining frame, and tea-light stand.|Design à cadre ouvert en quatre pièces imprimées : image, cadre ouvert M3, cadre de maintien et support pour bougie LED.|Design mit offenem Rahmen aus vier gedruckten Teilen: Bild, offener M3-Rahmen, Halterahmen und Teelicht-Ständer.
Open-frame design with four printed parts: picture, open M3 frame, retaining ring, and tea-light base.|Design à cadre ouvert en quatre pièces imprimées : image, cadre ouvert M3, anneau de maintien et socle pour bougie LED.|Design mit offenem Rahmen aus vier gedruckten Teilen: Bild, offener M3-Rahmen, Haltering und Teelicht-Sockel.
Fit {} M3 heat-set inserts in the 4 mm bores (5.6 mm deep).|Posez {} inserts M3 à chaud dans les perçages de 4 mm (profondeur 5,6 mm).|Setzen Sie {} M3-Einschmelzgewinde in die 4-mm-Bohrungen (5,6 mm tief).
Check your actual inserts.|Vérifiez vos inserts réels.|Prüfen Sie Ihre tatsächlichen Gewindeeinsätze.
Seat the picture in the open frame and secure the retaining frame with matching M3 screws.|Placez l’image dans le cadre ouvert et fixez le cadre de maintien avec des vis M3 adaptées.|Setzen Sie das Bild in den offenen Rahmen und befestigen Sie den Halterahmen mit passenden M3-Schrauben.
Seat the picture in the open frame and secure the retaining ring with matching M3 screws.|Placez l’image dans le cadre ouvert et fixez l’anneau de maintien avec des vis M3 adaptées.|Setzen Sie das Bild in den offenen Rahmen und befestigen Sie den Haltering mit passenden M3-Schrauben.
Check length and engagement; do not clamp or distort the picture.|Vérifiez la longueur et la prise ; ne serrez pas et ne déformez pas l’image.|Prüfen Sie Länge und Einschraubtiefe; das Bild nicht einklemmen oder verformen.
Lower the frame into its stand.|Descendez le cadre dans son support.|Stellen Sie den Rahmen in seinen Ständer.
M3 retaining frame|Cadre de maintien M3|M3-Halterahmen
M3 retaining ring|Anneau de maintien M3|M3-Haltering
4 mm bore, 5.6 mm deep; check actual insert fit|Perçage de 4 mm, profondeur 5,6 mm ; vérifiez l’ajustement réel de l’insert|4-mm-Bohrung, 5,6 mm tief; tatsächliche Passung des Einsatzes prüfen
ring seat|logement annulaire|Ringsitz
{}, Monochrome|{}, monochrome|{}, einfarbig
{}, Full colour|{}, en couleurs|{}, Vollfarbe
{} mounts, {} mm spacing, {} mm clearance, {} mm grip|{} fixations, espacement {} mm, jeu {} mm, prise {} mm|{} Halter, {} mm Abstand, {} mm Luft, {} mm Griff
5 V USB side-bending strip with inline dimmer, {} × {} mm, {} mm cut interval, {} mm total|Ruban USB 5 V à pliage latéral avec variateur en ligne, {} × {} mm, intervalle de coupe {} mm, {} mm au total|5-V-USB-Streifen, seitlich biegbar, mit Kabeldimmer, {} × {} mm, Schnittabstand {} mm, {} mm gesamt
5 V USB wrap strip with inline dimmer, {} × {} mm, {} mm cut interval, {} mm total|Ruban USB 5 V enroulable avec variateur en ligne, {} × {} mm, intervalle de coupe {} mm, {} mm au total|5-V-USB-Wickelband mit Kabeldimmer, {} × {} mm, Schnittabstand {} mm, {} mm gesamt
{}–{} mm, {} mm sampling, {} mm nozzle|{}–{} mm, échantillonnage {} mm, buse {} mm|{}–{} mm, Abtastung {} mm, Düse {} mm
{} × LED tea-light base|{} × socle pour bougie LED|{} × LED-Teelicht-Sockel
`;(()=>{let e=["en","fr","de"],t=["English","Fran\xE7ais","Deutsch"],n=new Map,a=[];for(let b of globalThis.LUMA_LANG.trim().split(`
`)){let[w,z,E]=b.split("|");w.includes("{}")?a.push([new RegExp("^"+w.split("{}").map(I=>I.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("(.+?)")+"$"),[z,E]]):n.set(w,[z,E])}a.sort((b,w)=>w[0].source.length-b[0].source.length);let s="en";try{s=localStorage.getItem("lumaLang")||navigator.language.slice(0,2)}catch{}e.includes(s)||(s="en");function u(b){let w=b.replace(/\s+/g," ").trim(),z=e.indexOf(s)-1;if(z<0||!w)return b;let E=n.get(w)?.[z];if(E===void 0)for(let[I,N]of a){let R=I.exec(w);if(R){let $=1;E=N[z].replace(/\{\}/g,()=>u(R[$++]));break}}if(E===void 0){let I=w.split(/( · | – )/);I.length>1&&(E=I.map((N,R)=>R%2?N:u(N)).join(""))}if(E===void 0){let I=w.split(/(?<=[.!?…])(?<!approx\.) +/);I.length>1&&(E=I.map(u).join(" "))}return E===void 0?b:b.replace(b.trim(),()=>E)}let p=new WeakMap,o=["title","aria-label","placeholder","alt"],l=new Set;function g(b,w,z,E){let I=p.get(b);I||p.set(b,I={});let N=z(),R=I[w],$=R&&R.shown===N?R.source:N,O=u($);I[w]={source:$,shown:O},O!==N&&E(O)}function f(b){if(!(b.nodeType===3?b.parentElement:b)?.closest?.("#quoteText,#language,script,style,textarea")){if(b.nodeType===3){g(b,"text",()=>b.data,w=>b.data=w);return}if(b.nodeType===1){if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(b.tagName))return;for(let w of o)b.hasAttribute(w)&&g(b,w,()=>b.getAttribute(w),z=>b.setAttribute(w,z));b.shadowRoot&&d(b.shadowRoot)}for(let w of b.childNodes)f(w)}}function d(b){l.has(b)||(l.add(b),new MutationObserver(w=>{for(let z of w)z.type==="childList"?z.addedNodes.forEach(f):f(z.target)}).observe(b,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:o})),f(b)}let v=b=>b.split(`
`).map(w=>w.split(/( {3,}| \| | · | – |(?<=[.!?])(?<!approx\.) +)/).map((z,E)=>E%2?z:u(z)).join("")).join(`
`),T=b=>b.replace(/"((?:[^"]|"")*)"/g,(w,z)=>'"'+v(z.replaceAll('""','"')).replaceAll('"','""')+'"');function M(b){let w=new DOMParser().parseFromString(b,"text/html"),z=w.createTreeWalker(w.body,NodeFilter.SHOW_TEXT);for(let E;E=z.nextNode();){let[,I="",N]=/^(\s*·\s*)?([\s\S]*)$/.exec(E.data);E.data=I+v(N)}return w.documentElement.lang=s,w.title=u(w.title),"<!doctype html>"+w.documentElement.outerHTML}let k=b=>s==="en"?b:b.split(`
`).map(w=>u(w)).join(`
`)+`

--- English ---

`+b;if(globalThis.I18n={t:u,mail:k,doc:v,table:T,page:M,get lang(){return s},set lang(b){s=b}},!globalThis.document)return;let F=document.createElement("select");F.id="language",F.setAttribute("aria-label","Language"),e.forEach((b,w)=>F.add(new Option(t[w],b))),F.value=s,F.onchange=()=>{s=F.value;try{localStorage.setItem("lumaLang",s)}catch{}document.documentElement.lang=s;for(let b of l)f(b)},(document.querySelector("header")||document.body).append(F);let C=document.createElement("style");C.textContent="@media(max-width:700px){header{flex-wrap:wrap;height:auto!important;min-height:64px;row-gap:6px;padding-block:8px}header nav{flex-wrap:wrap;justify-content:flex-end;margin-left:auto}#language{margin-left:auto}}",document.head.append(C),document.documentElement.lang=s,d(document.body),new MutationObserver(()=>{for(let b of document.querySelectorAll("*"))b.shadowRoot&&!l.has(b.shadowRoot)&&d(b.shadowRoot)}).observe(document.body,{subtree:!0,childList:!0,attributes:!0})})();function fn(e,t,n){let a=e.Manifold,s=[],u=[],p=[],o=[],l=(b,w,z,E)=>b.rotate([0,0,E*180/Math.PI]).translate([w,z,0]),g=(b,w,z,E,I,N)=>a.cube([E,I,N],!0).translate([b,w,z]),f=b=>b.rotate([0,0,180]),d=b=>b.add(f(b)),v=(b,w=3.2)=>a.extrude([b],w).translate([0,0,-w/2]).rotate([90,0,0]).translate([0,0,2]);function T(b,w,z,E,I){let N=b/2+t.slack,R=w+E+.12;if(z===2){let H=N+1.25,G=Math.max(3.25,R),A=Math.min(I,.35),L=d(v([[N,-.16],[H,-.16],[H,G-1.6],[H+.45,G-1.15],[H+.45,G-.75],[H,G],[N,G]])),h=H+.45+t.slack,S=H+.45-A,P=[[h,G+.2],[h,G-1.32],[S,G-2.28],[S,G-2.49],[h,G-3.1],[h+1.15,G-2.7],[h+1.15,G+1.45]],V=v([...P,...P.slice().reverse().map(([U,X])=>[-U,X])],3.4);return{post:L,cap:V,span:2*(h+1.15)}}let $=t.slack+I,O=v([[N,-.16],[N+1.35,-.16],[N+1.35,R+$+1.16],[N+.28,R+$+1.16],[N-$,R+$+.22],[N-$,R+$],[N,R]]);return{post:d(O),side:O}}function M(b,w,z=0){let[E,I,N]=w;s.push(l(z?b.side:b.post,E,I,N+(z<0?Math.PI:0))),b.cap&&(u.push(b),p.push(l(b.cap,E,I,N)))}if(t.mounts){let b=T(t.tape,t.tapeH,t.mounts,t.clipLift,t.grip);n.clips.forEach((w,z)=>M(b,w,t.mounts===3?z%2?-1:1:0))}let k=()=>d(g(t.plugW/2+t.slack+.65,0,1.9+Math.min(5,t.plugH)*.5,1.3,t.plugL,Math.min(5,t.plugH)+.2)),F=T(2*t.wireD,t.wireD,t.wireHold,.25,.3);for(let b of n.joins||[]){t.wireHold&&M(F,b.mid);for(let w of b.sockets)s.push(l(k(),...w)),o.push(l(g(0,0,2.1+t.plugH/2,t.plugW,t.plugL,t.plugH),...w))}function C(){if(!u.length)return;let b=0,w=0,z=u.map(({cap:E,span:I})=>{b+I>155&&(b=0,w+=7);let N=E.rotate([180,0,0]).translate([b+I/2,w,E.boundingBox().max[2]]);return b+=I+3,N});return a.union(z)}return{feet:s,shown:p,hardware:o,rack:C}}function Hn(e,t,n){let a={clips:t.mounts===3?[[-14,-5,0],[-14,5,0]]:[[-14,0,0]],joins:n?[{mid:[3,0,0],sockets:t.join?[[24,0,0]]:[]}]:[]},s=fn(e,t,a),u=n&&t.join?Math.max(24,t.plugL+5):24,p=n?t.join?39:11:0,o=e.Manifold.cube([p+27,u,2]).translate([-27,-u/2,0]);return[e.Manifold.union([o,...s.feet]),s.rack()]}function Xs(e,t){function n(u,p){let o=-1/0;for(let l=0;l<u.length;l++){let g=u[l][0],f=u[l][1],d=u[(l+1)%u.length],v=d[0],T=d[1];(f<=p&&p<T||T<=p&&p<f)&&(o=Math.max(o,g+(v-g)*(p-f)/(T-f)))}return o}let a=Math.max(...e.map(u=>u[1]))-Math.min(...e.map(u=>u[1])),s=[];for(let u of[-1,1]){let p=-1/0,o;for(let l=0;l<=70;l++){let g=u*(8+a*.004*l),f=1/0,d=-1/0,v=1/0;for(let k=-22;k<=22;k++){let F=n(e,g+k*.25);f=Math.min(f,F),d=Math.max(d,F),v=Math.min(v,n(t,g+k*.25))}let T=d+.35,M=-(d-f)-Math.abs(u*g-.18*a)*.18;f>12&&v-T>8.85&&M>p&&(p=M,o={x:T,y:g,reach:T-f+1.6})}if(!o)throw Error("Increase the border width to leave room for the four fasteners. Try 22 mm or more.");s.push(o)}return s}function Qs(e,{s:t,tris:n,inner:a,outer:s,cy:u,route:p}){let o=e.Manifold,l=e.CrossSection,g=(L,h,S,P,V,U)=>o.cube([L,h,S]).translate([P,V,U]),f=(L,h,S,P,V)=>g(h-L,S,V-P,L,-S/2,P),d=(L,h,S,P,V)=>o.cylinder(S-h,L,L,64).translate([P,V,h]),v=(L,h)=>o.extrude([L],h).translate([0,0,-h/2]).rotate([90,0,0]),T=[],M=[],k=new Map;for(let L of n)for(let h of L.slice(0,3)){let S=[h[0],h[1],h[2]+t.depth].map(Math.fround),P=S.join(",");k.has(P)||(k.set(P,T.length/3),T.push(...S)),M.push(k.get(P))}let F=()=>new o(new e.Mesh({numProp:3,vertProperties:Float32Array.from(T),triVerts:Uint32Array.from(M)})),C=F();C.volume()<0&&(M.reverse(),C=F());let b=new l([a],"EvenOdd").offset(-.32,"Miter",2),w=b.extrude(2),z=b.subtract(b.offset(-1.22,"Miter",2)).extrude(t.depth-2.08).translate([0,0,1.88]).subtract(g(9,390,t.depth+1,-4.5,-390,0)),E=[w,z],I=[],N=[],R=v([[0,1.8],[1.22,1.8],[1.22,10.36],[1.94,10.53],[1.94,11.02],[1.22,12.37],[0,12.37]],6.4).translate([3,0,0]),$=f(1.84,4.52,7,1.95,12.85).add(f(2.8,400,7,10.09,12.85));for(let{x:L,y:h,reach:S}of Xs(a,s))for(let P of[-1,1]){let V=U=>U.rotate([0,0,P===1?0:180]).translate([P*L,h,0]);E.push(V(f(-S,8,9,0,2))),I.push(V(f(-S-.3,8.35,9.7,-.5,2.24))),t.fastener?(N.push(V(d(1.7,-.4,2.5,4,0))),I.push(V(d(2,2,7.84,4,0)))):(E.push(V(R)),I.push(V($)))}let O;t.power===1?E.push(d(31.55,1.84,5.4,0,u).subtract(d(30.35,1.6,5.6,0,u)).subtract(g(9,6,6,-4.5,u-34,1))):(O=fn(e,t,p),E.push(...O.feet)),C=o.difference([C,...I]);let H=o.difference([o.union(E),...N]);if(C.intersect(H).volume()>1e-4)throw Error("Rear plate interference. Increase the border or adjust the profile.");function G(L,h){if(L.status()!=="NoError"||L.volume()<1||L.decompose().length!==1)throw Error("Check the "+h+" fit. Try a wider border.");let S=L.getMesh();return{name:h,orient:"z",mono:{v:S.vertProperties,t:S.triVerts}}}let A=[G(C,"Frame"),G(H,"Rear plate")];if(O){for(let L of[...O.shown,...O.hardware])if(L.intersect(H).volume()>.001||L.intersect(C).volume()>.001)throw Error("Connector or locking cap interference. Increase spacing or edge clearance.");A.push(O.rack())}return A}function Li(e,t){let[n,a,s]=Qs(e,t),u=t.s,p=["Luma Studio \xB7 Photo art \xB7 test fit in millimetres","Use these two parts together. The separate open frame has no fastener sockets.","Export your picture insert and optional stand separately with the same measurements.","Print flat backs down. Review bridges, overhangs and the release windows in your slicer. Keep supports clear of the snap fingers.","Try the fit unpowered. Check insert clearance, tab flexibility and cable space before installation.",u.fastener?"Use four M3 heat-set inserts for 4 mm bores (5.6 mm deep). Confirm the insert maker\u2019s dimensions first. Fit M3 \xD7 7 mm pan heads from behind. Check the screw length before tightening.":"Press the four tabs into their windows. To open, gently depress the tabs through the side windows, one side at a time.",u.power?"Seat the USB puck on its adhesive in the locating ring with the wire facing down.":globalThis.Wind.label(t.route)+" \xB7 "+globalThis.Wind.note+" "+globalThis.Wind.fitting(u,t.route),"Place the picture against the front ledge. Run the wire out through the bottom notch and the stand groove. Keep the dimmer outside. Never pinch the cable."].join(`
`),o={...Di(s,t),"Frame.stl":hn(n),"Rear_plate.stl":hn(a),"Assembly.txt":Wt(p)},l=globalThis.I18n;return l&&l.lang!=="en"&&(o["Assembly_"+l.lang+".txt"]=Wt(l.doc(p))),Sr(o)}function Mi(e){if(e.status()!=="NoError"||e.isEmpty())throw Error("Invalid mount geometry. Check dimensions.");let t=e.getMesh();return hn({orient:"z",mono:{v:t.vertProperties,t:t.triVerts}})}function Di(e,{s:t,route:n}){let a={};if(e&&(a["Lock_caps.stl"]=Mi(e)),n?.runs){let s=Math.max(t.w,t.h)*.55;a["Installation.svg"]=Wt('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="'+[-s,-s,2*s,2*s].join(" ")+'">'+globalThis.Wind.diagram(n,t.tape)+"</svg>")}return a}function Pi(e,t){let{s:n,route:a,outline:s,small:u}=t,p,o;if(u)[p,o]=Hn(e,n,n.routing===4);else{let l=fn(e,n,a),g=new e.CrossSection([s],"EvenOdd").offset(-.8,"Round").extrude(2);p=e.Manifold.union([g,...l.feet]),o=l.rack()}if(p.decompose().length!==1)throw Error("A holder is outside the carrier. Increase the margin.");return Sr({...Di(o,u?{}:t),[u?"Clip_test.stl":"LED_plate.stl"]:Mi(p),"Readme.txt":Wt((u?"Try this small sample with your actual strip, wire and clips. ":globalThis.Wind.label(a)+" \xB7 ")+globalThis.Wind.fitting(n,u?null:a)+" Check the clearances before installation.")})}function Ei(e,t){if(!e.colour||e.shape===2||e.vertical)throw Error("Use a flat colour picture for the comparison strip.");let n=cn(e),[a,s]=Vn(e,n),u=n.u/n.m,p=n.v/n.n,o=a*Math.max(1,Math.floor(26/(a*u))),l=s*Math.max(1,Math.floor(30/(s*p))),g=a*Math.floor((n.m-o)/(2*a)),f=s*Math.floor((n.n-l)/(2*s)),d=a*Math.max(2,Math.ceil(1.3/(u*a))),v=3*o+2*d,T=l,M=new Float32Array((v+1)*(T+1)).fill(e.edge),k=new Uint8Array(3*v*T),F={m:v,n:T,u:v*u,v:T*p,z:M,doses:k},C={...e,shape:0,band:1.2,w:F.u+2.4,h:F.v+2.4,lazy:!1,separations:!0};for(let z=0;z<3;z++){let E=dn({...e,shape:0,look:z},t,!1,{m:o,n:l,u:o*u,v:l*p,ox:g,oy:f,full:n}),I=z*(o+d);for(let N=0;N<=l;N++)M.set(E.z.subarray(N*(o+1),(N+1)*(o+1)),N*(v+1)+I),N<l&&k.set(E.doses.subarray(N*o*3,(N+1)*o*3),3*(N*v+I))}let b=pn(C,F,0,!1);return{q:{name:"Classic - Balanced - Rich",idx:0,zone:"picture",orient:"z",mono:b,pieces:Wn(C,F,b,0)},c:C,g:F,W:o,H:l,gap:d,ox:g,oy:f}}function Fi(e,t){let s=new Float32Array(2401),u=e.gap+1+(t.tube?e.tape*.44:e.kit?0:Math.max(0,8-t.thick)),p=u*u,o=0;for(let g=0;g<=48;g++)for(let f=0;f<=48;f++){let d=(g/48-.5)*t.h,v=(f/48-.5)*t.w,T=e.kit===2?1/(1+(.25*v*v+(d+t.h/2)**2)/2500):e.kit?1/(1+(t.tube?(d+t.h/2)**2:v*v+d*d)/1600):0;if(t.route.runs)T=globalThis.Wind.flux(t.route,v,d,p);else for(let M=1;M<t.route.points.length;M++){let[k,F,C,b]=t.route.points[M],w=t.route.points[M-1],z=Math.hypot(k-w[0],F-w[1],C-w[2]),E=2*t.rt*Math.sin((Math.PI*2*f/48-1.5*Math.PI-b)*.5),I=9+e.tape*.5+C-g/48*t.h,N=p+E*E+I*I;T+=z/(N*Math.sqrt(N))}o=Math.max(o,T),s[f+49*g]=T}let l=.61/Math.max(1e-5,o);return(g,f,d)=>{let v=t.tube?Math.atan2(g,-f)/(2*Math.PI)+.5:g/t.w+.5,T=t.tube?(d-t.zi)/t.h:f/t.h+.5,M=Math.min(48-1e-5,Math.max(0,v*48)),k=Math.min(48-1e-5,Math.max(0,T*48)),F=M|0,C=k|0,b=49*C+F;return M-=F,k-=C,(.39+l*((1-k)*((1-M)*s[b]+M*s[b+1])+k*((1-M)*s[b+49]+M*s[b+49+1])))*e.exposure}}function xi(e,t){let n=gt(e),a=Fi(e,n),{m:s,n:u,u:p,v:o,z:l,doses:g}=dn(e,t),f=new Uint8ClampedArray(s*u*4),d=new Uint8Array(4096);for(let w=0;w<4096;w++){let z=w/4095;d[w]=Math.round(255*(z<=.0031308?12.92*z:1.055*z**(1/2.4)-.055))}let v=e.scatter===0?0:Math.max(1,Math.min(5,Math.round(.13*s/p))),T=2*v+1,M=3*s,k=Array.from({length:T},()=>new Float32Array(M)),F=new Float32Array(M),C=new Float32Array(M),b=new Float32Array(M);for(let w=-v;w<u+v;w++){let z=Math.min(u-1,Math.max(0,w)),E=o*((z+.5)/u-.5),I=k[(w+v)%T];for(let O=0;O<s;O++){let H=O+z*(s+1),G=(l[H]+l[H+1]+l[H+s+1]+l[H+s+2])*.25,A=3*(O+z*s),L=g[A],h=g[A+1],S=g[A+2],P=p*((O+.5)/s-.5),V=a(P,E,n.D)*Math.exp(-2.16*(G-.1*(L+h+S)-1)-.132*(L+h+S));F[3*O]=.005+V*1.17*Math.exp(-.3*L-.052*h-.028*S),F[3*O+1]=.004+V*1.027*Math.exp(-.045*L-.55*h-.045*S),F[3*O+2]=.003+V*.858*Math.exp(-.035*L-.053*h-1.045*S)}for(let O=0;O<3;O++){let H=0;for(let G=-v;G<=v;G++)H+=F[3*Math.max(0,G)+O];for(let G=0;G<s;G++){let A=3*G+O;b[A]=H/T,H+=F[3*Math.min(s-1,G+v+1)+O]-F[3*Math.max(0,G-v)+O]}}for(let O=0;O<M;O++)C[O]+=b[O]-I[O],I[O]=b[O];if(w<v)continue;let N=w-v,R=4*s*(u-1-N),$=k[(N+v)%T];for(let O=0;O<s;O++)if(!(n.circle&&((O+.5)*2/s-1)**2+((N+.5)*2/u-1)**2>1)){for(let H=0;H<3;H++){let G=3*O+H,A=$[G]*(1-e.scatter)+C[G]*e.scatter/T;f[R+4*O+H]=d[Math.min(4095,Math.max(0,Math.round(4095*A)))]}f[R+4*O+3]=255}}return{m:s,n:u,rgba:f,doses:g}}var Dr={};async function eo(e={}){var t,n=e,a=!!globalThis.window,s=!!globalThis.WorkerGlobalScope,u=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(u){let{createRequire:r}=await import("node:module");var p=r(Dr.url)}var o=!1;n.setup=function(){if(o)return;o=!0,n.initTBB();function r(y,x,Y=(oe=>oe)){if(x)for(let oe of x)y.push_back(Y(oe));return y}function i(y=0){return typeof y!="object"&&(y={segments:y}),{...n._DefaultCircularQuality(),...y}}n.segmentsFor=function(y,x){return n._SegmentsFor(i(x),y)},n.forDivisions=function(y,x){return n._ForDivisions(y,x)};function c(y,x=(Y=>Y)){let Y=[],oe=y.size();for(let he=0;he<oe;he++)Y.push(x(y.get(he)));return Y}function m(y,x,Y){let oe={failed:!1,failure:void 0},he=Or(y(oe),x),De;try{De=Y(he)}finally{Nr(he)}if(oe.failed)throw De.delete(),oe.failure;return De}function D(y){return y._IsEmpty()?y.status():"NoError"}function W(y){let x=D(y);if(x!=="NoError")throw new n.ManifoldError(x)}function K(y){for(let x of y){let Y=D(x);if(Y!=="NoError"){for(let oe of y)oe.delete();throw new n.ManifoldError(Y)}}return y}function _(y){return K([y])[0]}function J(y){return typeof y?.[0]=="number"||typeof y?.x=="number"}function ne(y){let x=Array.isArray(y)?y:[...y];if(x.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};J(x[0])&&(x=[x]);let Y=x.length,oe=0,he=x!==y;for(let Mt=0;Mt<Y;Mt++){let Ut=x[Mt];Array.isArray(Ut)||(he||(x=x.slice(),he=!0),Ut=[...Ut],x[Mt]=Ut),oe+=Ut.length}let De=new Float64Array(oe*2),st=new Uint32Array(Y+1),Ge=0,ft=0;for(let Mt=0;Mt<Y;Mt++){let Ut=x[Mt],St=Ut.length;for(let Sn=0;Sn<St;Sn++){let wn=Ut[Sn];Array.isArray(wn)?(De[Ge++]=wn[0],De[Ge++]=wn[1]):(De[Ge++]=wn.x,De[Ge++]=wn.y)}ft+=St,st[Mt+1]=ft}return{points:De,offsets:st}}function se(y){return y[0]instanceof Array?{x:y[0][0],y:y[0][1]}:typeof y[0]=="number"?{x:y[0],y:y[1]??0}:y[0]}function de(y){return y[0]instanceof Array?{x:y[0][0],y:y[0][1],z:y[0][2]}:typeof y[0]=="number"?{x:y[0],y:y[1]??0,z:y[2]??0}:y[0]}function fe(y){if(y==="Square")return 0;if(y==="Round")return 1;if(y==="Miter")return 2;if(y==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function ve(y,x){if(y.length!==x)throw new TypeError(`Expected matrix with ${x} elements`)}let ye=n.CrossSection;function Fe(y,x){if(y instanceof ye)return x(y);let Y=new n.CrossSection(y);try{return x(Y)}finally{Y.delete()}}n.CrossSection.prototype.translate=function(...y){return this._Translate(se(y))},n.CrossSection.prototype.scale=function(y){return typeof y=="number"?this._Scale({x:y,y}):this._Scale(se([y]))},n.CrossSection.prototype.transform=function(y){return ve(y,9),this._Transform(y)},n.CrossSection.prototype.mirror=function(y){return this._Mirror(se([y]))},n.CrossSection.prototype.warp=function(y){return m(x=>function(Y){if(!x.failed)try{let oe=Ye(Y,"double"),he=Ye(Y+8,"double"),De=[oe,he];y(De),rt(Y,De[0],"double"),rt(Y+8,De[1],"double")}catch(oe){x.failed=!0,x.failure=oe}},"vi",x=>this._Warp(x))},n.CrossSection.prototype.warpBatch=function(y){return m(x=>function(Y,oe){if(!x.failed)try{let he=n.HEAPF64??h;if(!he)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let De=new Float64Array(he.buffer,Y,oe*2).slice();y(De,oe);let st=n.HEAPF64??h;new Float64Array(st.buffer,Y,oe*2).set(De)}catch(he){x.failed=!0,x.failure=he}},"vii",x=>this._WarpBatch(x))},n.CrossSection.prototype.decompose=function(){let y=this._Decompose(),x=c(y);return y.delete(),x},n.CrossSection.prototype.bounds=function(){let y=this._Bounds();return{min:["x","y"].map(x=>y.min[x]),max:["x","y"].map(x=>y.max[x])}},n.CrossSection.prototype.windingNumber=function(y){let x=new n.Vector_vec2;for(let he of y)x.push_back(se([he]));let Y=this._WindingNumber(x);x.delete();let oe=c(Y);return Y.delete(),oe},n.CrossSection.prototype.offset=function(y,x="Round",Y=2,oe=0){return this._Offset(y,fe(x),Y,i(oe))},n.CrossSection.prototype.simplify=function(y=0){return this._Simplify(y)},n.CrossSection.prototype.extrude=function(y,x=0,Y=0,oe=[1,1],he=!1){typeof oe=="number"&&(oe=[oe,oe]),oe=se([oe]);let De=this._ToPolygons(),st=n._Extrude(De,y,x,Y,oe);De.delete();let Ge=_(st);if(!he)return Ge;let ft=Ge._Translate({x:0,y:0,z:-y/2});return Ge.delete(),ft},n.CrossSection.prototype.revolve=function(y=0,x=360){let Y=this._ToPolygons(),oe=n._Revolve(Y,i(y),x);return Y.delete(),_(oe)},n.CrossSection.prototype.add=function(y){return Fe(y,x=>this._add(x))},n.CrossSection.prototype.subtract=function(y){return Fe(y,x=>this._subtract(x))},n.CrossSection.prototype.intersect=function(y){return Fe(y,x=>this._intersect(x))},n.CrossSection.prototype.toPolygons=function(){let{points:y,offsets:x}=this._ToPolygonsPacked(),Y=x.length-1,oe=new Array(Y);for(let he=0;he<Y;he++){let De=x[he],st=x[he+1],Ge=new Array(st-De);for(let ft=De,Mt=0;ft<st;ft++,Mt++)Ge[Mt]=[y[ft*2],y[ft*2+1]];oe[he]=Ge}return oe},n.Manifold.prototype.warp=function(y){let x=m(Y=>function(oe){if(!Y.failed)try{let he=Ye(oe,"double"),De=Ye(oe+8,"double"),st=Ye(oe+16,"double"),Ge=[he,De,st];y(Ge),rt(oe,Ge[0],"double"),rt(oe+8,Ge[1],"double"),rt(oe+16,Ge[2],"double")}catch(he){Y.failed=!0,Y.failure=he}},"vi",Y=>this._Warp(Y));return _(x)},n.Manifold.prototype.warpBatch=function(y){let x=m(Y=>function(oe,he){if(!Y.failed)try{let De=n.HEAPF64??h;if(!De)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let st=new Float64Array(De.buffer,oe,he*3).slice();y(st,he);let Ge=n.HEAPF64??h;new Float64Array(Ge.buffer,oe,he*3).set(st)}catch(De){Y.failed=!0,Y.failure=De}},"vii",Y=>this._WarpBatch(Y));return _(x)};for(let y of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let x=n.Manifold.prototype["_"+y[0].toUpperCase()+y.slice(1)];n.Manifold.prototype[y]=function(...Y){return _(x.apply(this,Y))}}n.Manifold.prototype.asOriginal=function(y=-1){return _(this._AsOriginal(y))};for(let y of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let x=n.Manifold.prototype["_"+y[0].toUpperCase()+y.slice(1)];n.Manifold.prototype[y]=function(...Y){return W(this),x.apply(this,Y)}}n.Manifold.prototype.getPrecision=function(){let y=this._GetPrecision();return W(this),y},n.Manifold.prototype.minGap=function(y,x){return W(this),W(y),this._MinGap(y,x)},n.Manifold.prototype.calculateNormals=function(y=52.5){return _(this._CalculateNormals(y))},n.Manifold.prototype.smoothByNormals=function(){return _(this._SmoothByNormals())},n.Manifold.prototype.setProperties=function(y,x){let Y=this._NumProp(),oe=m(he=>function(De,st,Ge){if(!he.failed)try{let ft=[];for(let St=0;St<y;++St)ft[St]=Ye(De+8*St,"double");let Mt=[];for(let St=0;St<3;++St)Mt[St]=Ye(st+8*St,"double");let Ut=[];for(let St=0;St<Y;++St)Ut[St]=Ye(Ge+8*St,"double");x(ft,Mt,Ut);for(let St=0;St<y;++St)rt(De+8*St,ft[St],"double")}catch(ft){he.failed=!0,he.failure=ft}},"viii",he=>this._SetProperties(y,he));return _(oe)},n.Manifold.prototype.translate=function(...y){return this._Translate(de(y))},n.Manifold.prototype.rotate=function(y,x,Y){return Array.isArray(y)?this._Rotate(...y):this._Rotate(y,x??0,Y??0)},n.Manifold.prototype.scale=function(y){return typeof y=="number"?this._Scale({x:y,y,z:y}):this._Scale(de([y]))},n.Manifold.prototype.transform=function(y){return ve(y,16),this._Transform(y)},n.Manifold.prototype.mirror=function(y){return this._Mirror(de([y]))},n.Manifold.prototype.trimByPlane=function(y,x=0){return this._TrimByPlane(de([y]),x)},n.Manifold.prototype.slice=function(y=0){W(this);let x=this._Slice(y),Y=new ye(x);return x.delete(),Y},n.Manifold.prototype.project=function(){W(this);let y=this._Project(),x=new ye(y);return y.delete(),x},n.Manifold.prototype.windingNumber=function(y){W(this);let x=new n.Vector_vec3;for(let he of y)x.push_back(de([he]));let Y=this._WindingNumber(x);x.delete();let oe=c(Y);return Y.delete(),oe},n.Manifold.prototype.rayCast=function(y,x){W(this);let Y=this._RayCast(de([y]),de([x])),oe=c(Y,he=>({originalID:he.originalID,faceID:he.faceID,distance:he.distance,position:["x","y","z"].map(De=>he.position[De]),normal:["x","y","z"].map(De=>he.normal[De]),crossing:he.crossing}));return Y.delete(),oe},n.Manifold.prototype.split=function(y){let x=this._Split(y),Y=c(x);return x.delete(),K(Y)},n.Manifold.prototype.splitByPlane=function(y,x=0){let Y=this._SplitByPlane(de([y]),x),oe=c(Y);return Y.delete(),K(oe)},n.Manifold.prototype.decompose=function(){let y=this._Decompose(),x=c(y);return y.delete(),K(x)},n.Manifold.prototype.boundingBox=function(){W(this);let y=this._boundingBox();return{min:["x","y","z"].map(x=>y.min[x]),max:["x","y","z"].map(x=>y.max[x])}},n.Manifold.prototype.simplify=function(y=0){return _(this._Simplify(y))};class je{constructor(x,{numProp:Y=3,triVerts:oe=new Uint32Array,vertProperties:he=new x,mergeFromVert:De=new Uint32Array,mergeToVert:st=new Uint32Array,runIndex:Ge=new Uint32Array,runOriginalID:ft=new Uint32Array,faceID:Mt=new Uint32Array,halfedgeTangent:Ut=new x,runTransform:St=new x,runFlags:Sn=new Uint8Array}={}){this.numProp=Y,this.triVerts=oe,this.vertProperties=he,this.mergeFromVert=De,this.mergeToVert=st,this.runIndex=Ge,this.runOriginalID=ft,this.faceID=Mt,this.halfedgeTangent=Ut,this.runTransform=St,this.runFlags=Sn}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(x){return this.triVerts.subarray(3*x,3*(x+1))}position(x){return this.vertProperties.subarray(this.numProp*x,this.numProp*x+3)}extras(x){return this.vertProperties.subarray(this.numProp*x+3,this.numProp*(x+1))}tangent(x){return this.halfedgeTangent.subarray(4*x,4*(x+1))}transform(x){let Y=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(x>=0&&12*(x+1)<=(this.runTransform?.length??0)))return Y;for(let oe of[0,1,2,3])for(let he of[0,1,2])Y[4*oe+he]=this.runTransform[12*x+3*oe+he];return Y}backside(x){return this.runFlags!=null&&x<this.runFlags.length&&(this.runFlags[x]&1)!==0}hasNormals(x){return this.runFlags!=null&&x<this.runFlags.length&&(this.runFlags[x]&2)!==0}}class Ke extends je{constructor(x){super(Float32Array,x)}merge(x=0){return new Ke(n._Merge(this,x))}}class ut extends je{constructor(x){super(Float64Array,x)}merge(x=0){return new ut(n._Merge64(this,x))}}let ct=Symbol.for("manifold-3d.Mesh64");ut.prototype[ct]=!0,n.Mesh=Ke,n.Mesh64=ut,n.Manifold.prototype.getMesh=function(){return W(this),new Ke(this._GetMeshJS())},n.Manifold.prototype.getMesh64=function(){return W(this),new ut(this._GetMesh64JS())},n.ManifoldError=function(x,...Y){let oe=n._ErrorMessage(n.status[x]?.value??-1),he=Error.apply(this,[oe,...Y]);he.name=this.name="ManifoldError",this.message=he.message,this.stack=he.stack,this.code=x},n.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:n.ManifoldError,writable:!0,configurable:!0}}),n.CrossSection=function(y){let{points:x,offsets:Y}=ne(y);return n._OfPolygonsPacked(x,Y)},n.CrossSection.evenOdd=function(y){let{points:x,offsets:Y}=ne(y);return n._EvenOdd(x,Y)},n.CrossSection.nonZero=function(y){let{points:x,offsets:Y}=ne(y);return n._NonZero(x,Y)},n.CrossSection.square=function(...y){let x;y.length==0?x={x:1,y:1}:typeof y[0]=="number"?x={x:y[0],y:y[0]}:x=se(y);let Y=y[1]||!1;return n._Square(x,Y)},n.CrossSection.circle=function(y,x=0){return n._Circle(y,i(x))};function xt(y){return function(...x){x.length==1&&(x=x[0]);let Y=new n.Vector_crossSection;for(let he of x)Fe(he,De=>Y.push_back(De));let oe=n["_crossSection"+y](Y);return Y.delete(),oe}}n.CrossSection.union=xt("UnionN"),n.CrossSection.difference=xt("DifferenceN"),n.CrossSection.intersection=xt("IntersectionN");function Et(y,x){r(y,x,Y=>Y instanceof Array?{x:Y[0],y:Y[1]}:Y)}n.CrossSection.hull=function(...y){y.length==1&&(y=y[0]);let x=new n.Vector_vec2;for(let oe of y)if(oe instanceof ye)n._crossSectionCollectVertices(x,oe);else if(J(oe))Et(x,[oe]);else{let he=J(oe[0])?[oe]:oe;for(let De of he)Et(x,De)}let Y=n._crossSectionHullPoints(x);return x.delete(),Y},n.CrossSection.prototype=Object.create(ye.prototype),Object.defineProperty(n.CrossSection,Symbol.hasInstance,{get:()=>y=>y instanceof ye});let Bt=n.Manifold;n.Manifold=function(y){return _(y?.[ct]?n._FromMesh64(y):n._FromMesh(y))},n.Manifold.tetrahedron=function(){return _(n._Tetrahedron())},n.Manifold.cube=function(...y){let x;y.length==0?x={x:1,y:1,z:1}:typeof y[0]=="number"?x={x:y[0],y:y[0],z:y[0]}:x=de(y);let Y=y[1]||!1;return _(n._Cube(x,Y))},n.Manifold.cylinder=function(y,x,Y=-1,oe=0,he=!1){return _(n._Cylinder(y,x,Y,i(oe),he))},n.Manifold.sphere=function(y,x=0){return _(n._Sphere(y,i(x)))},n.Manifold.extrude=function(y,x,Y=0,oe=0,he=[1,1],De=!1){return Fe(y,st=>st.extrude(x,Y,oe,he,De))},n.Manifold.revolve=function(y,x=0,Y=360){return Fe(y,oe=>oe.revolve(x,Y))},n.Manifold.reserveIDs=function(y){return n._ReserveIDs(y)};function Tt(y){return function(...x){x.length==1&&(x=x[0]);let Y=new n.Vector_manifold;for(let he of x)Y.push_back(he);let oe=n["_manifold"+y+"N"](Y);return Y.delete(),oe}}n.Manifold.union=Tt("Union"),n.Manifold.difference=Tt("Difference"),n.Manifold.intersection=Tt("Intersection");function Rt(y,x,Y){return m(oe=>function(he){if(oe.failed)return x-1;try{let De=Ye(he,"double"),st=Ye(he+8,"double"),Ge=Ye(he+16,"double");return y([De,st,Ge])}catch(De){return oe.failed=!0,oe.failure=De,x-1}},"di",Y)}n.Manifold.levelSet=function(y,x,Y,oe=0,he=-1){let De={min:{x:x.min[0],y:x.min[1],z:x.min[2]},max:{x:x.max[0],y:x.max[1],z:x.max[2]}};return _(Rt(y,oe,st=>n._LevelSet(st,De,Y,oe,he)))},n.ExecutionContext.prototype.fromMesh=function(y){return _(y?.[ct]?this._FromMesh64(y):this._FromMesh(y))},n.ExecutionContext.prototype.levelSet=function(y,x,Y,oe=0,he=-1){let De={min:{x:x.min[0],y:x.min[1],z:x.min[2]},max:{x:x.max[0],y:x.max[1],z:x.max[2]}};return _(Rt(y,oe,st=>this._LevelSet(st,De,Y,oe,he)))};function Nt(y,x){r(y,x,Y=>Y instanceof Array?{x:Y[0],y:Y[1],z:Y[2]}:Y)}n.Manifold.hull=function(...y){y.length==1&&(y=y[0]);let x=[],Y=new n.Vector_vec3;for(let Ge of y)Ge instanceof Bt?x.push(Ge):J(Ge)?Nt(Y,[Ge]):Nt(Y,Ge);if(Y.size()==0){let Ge=new n.Vector_manifold;r(Ge,x),Y.delete();let ft=n._manifoldHull(Ge);return Ge.delete(),_(ft)}let oe=1/0;for(let Ge of x){let ft=D(Ge);if(ft!=="NoError")throw Y.delete(),new n.ManifoldError(ft);n._manifoldCollectVertices(Y,Ge),Ge._IsEmpty()||(oe=Math.min(oe,Ge._GetPrecision()))}let he=n._manifoldHullPoints(Y);if(Y.delete(),!isFinite(oe)||oe==he._GetPrecision())return _(he);let De=he._WithPrecision(oe);he.delete();let st=De._Hull();return De.delete(),_(st)},n.Manifold.prototype=Object.create(Bt.prototype),Object.defineProperty(n.Manifold,Symbol.hasInstance,{get:()=>y=>y instanceof Bt}),n.triangulate=function(y,x=-1,Y=!0){let{points:oe,offsets:he}=ne(y),De=n._Triangulate(oe,he,x,Y),st=De.length/3,Ge=new Array(st);for(let ft=0,Mt=0;ft<st;ft++,Mt+=3)Ge[ft]=[De[Mt],De[Mt+1],De[Mt+2]];return Ge},n.version=function(){let y=n._Version();return[y[0],y[1],y[2]]}};var l=[],g="./this.program",f=(r,i)=>{throw i},d=Dr.url,v="";function T(r){return n.locateFile?n.locateFile(r,v):v+r}var M,k;if(u){var F=p("node:fs");d.startsWith("file:")&&(v=p("node:path").dirname(p("node:url").fileURLToPath(d))+"/"),k=r=>{r=E(r)?new URL(r):r;var i=F.readFileSync(r);return i},M=async(r,i=!0)=>{r=E(r)?new URL(r):r;var c=F.readFileSync(r,i?void 0:"utf8");return c},process.argv.length>1&&(g=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),f=(r,i)=>{throw process.exitCode=r,i}}else if(a||s){try{v=new URL(".",d).href}catch{}s&&(k=r=>{var i=new XMLHttpRequest;return i.open("GET",r,!1),i.responseType="arraybuffer",i.send(null),new Uint8Array(i.response)}),M=async r=>{if(E(r))return new Promise((c,m)=>{var D=new XMLHttpRequest;D.open("GET",r,!0),D.responseType="arraybuffer",D.onload=()=>{if(D.status==200||D.status==0&&D.response){c(D.response);return}m(D.status)},D.onerror=m,D.send(null)});var i=await fetch(r,{credentials:"same-origin"});if(i.ok)return i.arrayBuffer();throw new Error(i.status+" : "+i.url)}}var C=console.log.bind(console),b=console.error.bind(console),w,z=!1,E=r=>r.startsWith("file://"),I,N,R,$,O,H,G,A,L,h,S,P,V=!1;function U(){var r=Cn.buffer;R=new Int8Array(r),O=new Int16Array(r),$=new Uint8Array(r),H=new Uint16Array(r),G=new Int32Array(r),A=new Uint32Array(r),L=new Float32Array(r),h=new Float64Array(r),S=new BigInt64Array(r),P=new BigUint64Array(r)}function X(){if(n.preRun)for(typeof n.preRun=="function"&&(n.preRun=[n.preRun]);n.preRun.length;)pt(n.preRun.shift());Ue(Ae)}function ee(){V=!0,un.K()}function te(){if(n.postRun)for(typeof n.postRun=="function"&&(n.postRun=[n.postRun]);n.postRun.length;)Ne(n.postRun.shift());Ue(Te)}function ae(r){n.onAbort?.(r),r="Aborted("+r+")",b(r),z=!0,r+=". Build with -sASSERTIONS for more info.";var i=new WebAssembly.RuntimeError(r);throw N?.(i),i}var re;function ze(){return n.locateFile?T("manifold.wasm"):new URL("manifold.wasm",Dr.url).href}function xe(r){if(r==re&&w)return new Uint8Array(w);if(k)return k(r);throw"both async and sync fetching of the wasm failed"}async function nt(r){if(!w)try{var i=await M(r);return new Uint8Array(i)}catch{}return xe(r)}async function Re(r,i){try{var c=await nt(r),m=await WebAssembly.instantiate(c,i);return m}catch(D){b(`failed to asynchronously prepare wasm: ${D}`),ae(D)}}async function Ie(r,i,c){if(!r&&!E(i)&&!u)try{var m=fetch(i,{credentials:"same-origin"}),D=await WebAssembly.instantiateStreaming(m,c);return D}catch(W){b(`wasm streaming compile failed: ${W}`),b("falling back to ArrayBuffer instantiation")}return Re(i,c)}function He(){var r={a:is};return r}async function Pe(){function r(W,K){return un=W.exports,un=as(un),rs(un),U(),un}function i(W){return r(W.instance)}var c=He();if(n.instantiateWasm)return new Promise((W,K)=>{n.instantiateWasm(c,(_,J)=>{W(r(_,J))})});re??=ze();var m=await Ie(w,re,c),D=i(m);return D}class $e{name="ExitStatus";constructor(i){this.message=`Program terminated with exit(${i})`,this.status=i}}var Ue=r=>{for(;r.length>0;)r.shift()(n)},Te=[],Ne=r=>Te.push(r),Ae=[],pt=r=>Ae.push(r);function Ye(r,i="i8"){switch(i.endsWith("*")&&(i="*"),i){case"i1":return R[r>>>0];case"i8":return R[r>>>0];case"i16":return O[r>>>1>>>0];case"i32":return G[r>>>2>>>0];case"i64":return S[r>>>3>>>0];case"float":return L[r>>>2>>>0];case"double":return h[r>>>3>>>0];case"*":return A[r>>>2>>>0];default:ae(`invalid type for getValue: ${i}`)}}var Ct=!0;function rt(r,i,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":R[r>>>0]=i;break;case"i8":R[r>>>0]=i;break;case"i16":O[r>>>1>>>0]=i;break;case"i32":G[r>>>2>>>0]=i;break;case"i64":S[r>>>3>>>0]=BigInt(i);break;case"float":L[r>>>2>>>0]=i;break;case"double":h[r>>>3>>>0]=i;break;case"*":A[r>>>2>>>0]=i;break;default:ae(`invalid type for setValue: ${c}`)}}class it{constructor(i){this.excPtr=i,this.ptr=i-24}set_type(i){A[this.ptr+4>>>2>>>0]=i}get_type(){return A[this.ptr+4>>>2>>>0]}set_destructor(i){A[this.ptr+8>>>2>>>0]=i}get_destructor(){return A[this.ptr+8>>>2>>>0]}set_caught(i){i=i?1:0,R[this.ptr+12>>>0]=i}get_caught(){return R[this.ptr+12>>>0]!=0}set_rethrown(i){i=i?1:0,R[this.ptr+13>>>0]=i}get_rethrown(){return R[this.ptr+13>>>0]!=0}init(i,c){this.set_adjusted_ptr(0),this.set_type(i),this.set_destructor(c)}set_adjusted_ptr(i){A[this.ptr+16>>>2>>>0]=i}get_adjusted_ptr(){return A[this.ptr+16>>>2>>>0]}}var vt=0,Dt=0;function Be(r,i,c){r>>>=0,i>>>=0,c>>>=0;var m=new it(r);throw m.init(i,c),vt=r,Dt++,vt}var et=()=>ae(""),tt={},Qe=r=>{for(;r.length;){var i=r.pop(),c=r.pop();c(i)}};function Ee(r){return this.fromWireType(A[r>>>2>>>0])}var Se={},Ve={},Je={},mt=class extends Error{constructor(i){super(i),this.name="InternalError"}},be=r=>{throw new mt(r)},ht=(r,i,c)=>{r.forEach(_=>Je[_]=i);function m(_){var J=c(_);J.length!==r.length&&be("Mismatched type converter count");for(var ne=0;ne<r.length;++ne)B(r[ne],J[ne])}var D=new Array(i.length),W=[],K=0;for(let[_,J]of i.entries())Ve.hasOwnProperty(J)?D[_]=Ve[J]:(W.push(J),Se.hasOwnProperty(J)||(Se[J]=[]),Se[J].push(()=>{D[_]=Ve[J],++K,K===W.length&&m(D)}));W.length===0&&m(D)},At=function(r){r>>>=0;var i=tt[r];delete tt[r];var c=i.rawConstructor,m=i.rawDestructor,D=i.fields,W=D.map(K=>K.getterReturnType).concat(D.map(K=>K.setterArgumentType));ht([r],W,K=>{var _={};for(var[J,ne]of D.entries()){let se=K[J],de=ne.getter,fe=ne.getterContext,ve=K[J+D.length],ye=ne.setter,Fe=ne.setterContext;_[ne.fieldName]={read:je=>se.fromWireType(de(fe,je)),write:(je,Ke)=>{var ut=[];ye(Fe,je,ve.toWireType(ut,Ke)),Qe(ut)},optional:se.optional}}return[{name:i.name,fromWireType:se=>{var de={};for(var fe in _)de[fe]=_[fe].read(se);return m(se),de},toWireType:(se,de)=>{for(var fe in _)if(!(fe in de)&&!_[fe].optional)throw new TypeError(`Missing field: "${fe}"`);var ve=c();for(fe in _)_[fe].write(ve,de[fe]);return se!==null&&se.push(m,ve),ve},readValueFromPointer:Ee,destructorFunction:m}]})},Xe=r=>{r>>>=0;for(var i="";;){var c=$[r++>>>0];if(!c)return i;i+=String.fromCharCode(c)}},_e=class extends Error{constructor(i){super(i),this.name="BindingError"}},Le=r=>{throw new _e(r)};function j(r,i,c={}){var m=i.name;if(r||Le(`type "${m}" must have a positive integer typeid pointer`),Ve.hasOwnProperty(r)){if(c.ignoreDuplicateRegistrations)return;Le(`Cannot register type '${m}' twice`)}if(Ve[r]=i,delete Je[r],Se.hasOwnProperty(r)){var D=Se[r];delete Se[r],D.forEach(W=>W())}}function B(r,i,c={}){return j(r,i,c)}var q=(r,i,c)=>{switch(i){case 1:return c?m=>R[m>>>0]:m=>$[m>>>0];case 2:return c?m=>O[m>>>1>>>0]:m=>H[m>>>1>>>0];case 4:return c?m=>G[m>>>2>>>0]:m=>A[m>>>2>>>0];case 8:return c?m=>S[m>>>3>>>0]:m=>P[m>>>3>>>0];default:throw new TypeError(`invalid integer width (${i}): ${r}`)}},ie=function(r,i,c,m,D){r>>>=0,i>>>=0,c>>>=0,i=Xe(i);let W=m===0n,K=_=>_;if(W){let _=c*8;K=J=>BigInt.asUintN(_,J),D=K(D)}B(r,{name:i,fromWireType:K,toWireType:(_,J)=>(typeof J=="number"&&(J=BigInt(J)),J),readValueFromPointer:q(i,c,!W),destructorFunction:null})};function Z(r,i,c,m){r>>>=0,i>>>=0,i=Xe(i),B(r,{name:i,fromWireType:function(D){return!!D},toWireType:function(D,W){return W?c:m},readValueFromPointer:function(D){return this.fromWireType($[D>>>0])},destructorFunction:null})}var Q=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),ce=r=>{function i(c){return c.$$.ptrType.registeredClass.name}Le(i(r)+" instance already deleted")},ue=!1,ge=r=>{},we=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},Oe=r=>{r.count.value-=1;var i=r.count.value===0;i&&we(r)},pe=r=>globalThis.FinalizationRegistry?(ue=new FinalizationRegistry(i=>{Oe(i.$$)}),pe=i=>{var c=i.$$,m=!!c.smartPtr;if(m){var D={$$:c};ue.register(i,D,i)}return i},ge=i=>ue.unregister(i),pe(r)):(pe=i=>i,r),We=[],Ze=()=>{for(;We.length;){var r=We.pop();r.$$.deleteScheduled=!1,r.delete()}},Lt,lt=()=>{let r=le.prototype;Object.assign(r,{isAliasOf(c){if(!(this instanceof le)||!(c instanceof le))return!1;var m=this.$$.ptrType.registeredClass,D=this.$$.ptr;c.$$=c.$$;for(var W=c.$$.ptrType.registeredClass,K=c.$$.ptr;m.baseClass;)D=m.upcast(D),m=m.baseClass;for(;W.baseClass;)K=W.upcast(K),W=W.baseClass;return m===W&&D===K},clone(){if(this.$$.ptr||ce(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=pe(Object.create(Object.getPrototypeOf(this),{$$:{value:Q(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||ce(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Le("Object already scheduled for deletion"),ge(this),Oe(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ce(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Le("Object already scheduled for deletion"),We.push(this),We.length===1&&Lt&&Lt(Ze),this.$$.deleteScheduled=!0,this}});let i=Symbol.dispose;i&&(r[i]=r.delete)};function le(){}var me=(r,i)=>Object.defineProperty(i,"name",{value:r}),ke={},Me=(r,i,c)=>{if(r[i].overloadTable===void 0){var m=r[i];r[i]=function(...D){return r[i].overloadTable.hasOwnProperty(D.length)||Le(`Function '${c}' called with an invalid number of arguments (${D.length}) - expects one of (${r[i].overloadTable})!`),r[i].overloadTable[D.length].apply(this,D)},r[i].overloadTable=[],r[i].overloadTable[m.argCount]=m}},Ce=(r,i,c)=>{n.hasOwnProperty(r)?((c===void 0||n[r].overloadTable!==void 0&&n[r].overloadTable[c]!==void 0)&&Le(`Cannot register public name '${r}' twice`),Me(n,r,r),n[r].overloadTable.hasOwnProperty(c)&&Le(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),n[r].overloadTable[c]=i):(n[r]=i,n[r].argCount=c)},qe=48,at=57,wt=r=>{r=r.replace(/[^a-zA-Z0-9_]/g,"$");var i=r.charCodeAt(0);return i>=qe&&i<=at?`_${r}`:r};function en(r,i,c,m,D,W,K,_){this.name=r,this.constructor=i,this.instancePrototype=c,this.rawDestructor=m,this.baseClass=D,this.getActualType=W,this.upcast=K,this.downcast=_,this.pureVirtualFunctions=[]}var gn=(r,i,c)=>{for(;i!==c;)i.upcast||Le(`Expected null or instance of ${c.name}, got an instance of ${i.name}`),r=i.upcast(r),i=i.baseClass;return r},bn=r=>{if(r===null)return"null";var i=typeof r;return i==="object"||i==="array"||i==="function"?r.toString():""+r};function Vi(r,i){if(i===null)return this.isReference&&Le(`null is not a valid ${this.name}`),0;i.$$||Le(`Cannot pass "${bn(i)}" as a ${this.name}`),i.$$.ptr||Le(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=i.$$.ptrType.registeredClass,m=gn(i.$$.ptr,c,this.registeredClass);return m}function Wi(r,i){var c;if(i===null)return this.isReference&&Le(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,c),c):0;(!i||!i.$$)&&Le(`Cannot pass "${bn(i)}" as a ${this.name}`),i.$$.ptr||Le(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&i.$$.ptrType.isConst&&Le(`Cannot convert argument of type ${i.$$.smartPtrType?i.$$.smartPtrType.name:i.$$.ptrType.name} to parameter type ${this.name}`);var m=i.$$.ptrType.registeredClass;if(c=gn(i.$$.ptr,m,this.registeredClass),this.isSmartPointer)switch(i.$$.smartPtr===void 0&&Le("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:i.$$.smartPtrType===this?c=i.$$.smartPtr:Le(`Cannot convert argument of type ${i.$$.smartPtrType?i.$$.smartPtrType.name:i.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=i.$$.smartPtr;break;case 2:if(i.$$.smartPtrType===this)c=i.$$.smartPtr;else{var D=i.clone();c=this.rawShare(c,Pt.toHandle(()=>D.delete())),r!==null&&r.push(this.rawDestructor,c)}break;default:Le("Unsupported sharing policy")}return c}function _i(r,i){if(i===null)return this.isReference&&Le(`null is not a valid ${this.name}`),0;i.$$||Le(`Cannot pass "${bn(i)}" as a ${this.name}`),i.$$.ptr||Le(`Cannot pass deleted object as a pointer of type ${this.name}`),i.$$.ptrType.isConst&&Le(`Cannot convert argument of type ${i.$$.ptrType.name} to parameter type ${this.name}`);var c=i.$$.ptrType.registeredClass,m=gn(i.$$.ptr,c,this.registeredClass);return m}var Fr=(r,i,c)=>{if(i===c)return r;if(c.baseClass===void 0)return null;var m=Fr(r,i,c.baseClass);return m===null?null:c.downcast(m)},Oi={},Ni=(r,i)=>{for(i===void 0&&Le("ptr should not be undefined");r.baseClass;)i=r.upcast(i),r=r.baseClass;return i},Ki=(r,i)=>(i=Ni(r,i),Oi[i]),Fn=(r,i)=>{(!i.ptrType||!i.ptr)&&be("makeClassHandle requires ptr and ptrType");var c=!!i.smartPtrType,m=!!i.smartPtr;return c!==m&&be("Both smartPtrType and smartPtr must be specified"),i.count={value:1},pe(Object.create(r,{$$:{value:i,writable:!0}}))};function qi(r){var i=this.getPointee(r);if(!i)return this.destructor(r),null;var c=Ki(this.registeredClass,i);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=i,c.$$.smartPtr=r,c.clone();var m=c.clone();return this.destructor(r),m}function D(){return this.isSmartPointer?Fn(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:i,smartPtrType:this,smartPtr:r}):Fn(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var W=this.registeredClass.getActualType(i),K=ke[W];if(!K)return D.call(this);var _;this.isConst?_=K.constPointerType:_=K.pointerType;var J=Fr(i,this.registeredClass,_.registeredClass);return J===null?D.call(this):this.isSmartPointer?Fn(_.registeredClass.instancePrototype,{ptrType:_,ptr:J,smartPtrType:this,smartPtr:r}):Fn(_.registeredClass.instancePrototype,{ptrType:_,ptr:J})}var Gi=()=>{Object.assign(xn.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},readValueFromPointer:Ee,fromWireType:qi})};function xn(r,i,c,m,D,W,K,_,J,ne,se){this.name=r,this.registeredClass=i,this.isReference=c,this.isConst=m,this.isSmartPointer=D,this.pointeeType=W,this.sharingPolicy=K,this.rawGetPointee=_,this.rawConstructor=J,this.rawShare=ne,this.rawDestructor=se,!D&&i.baseClass===void 0?m?(this.toWireType=Vi,this.destructorFunction=null):(this.toWireType=_i,this.destructorFunction=null):this.toWireType=Wi}var xr=(r,i,c)=>{n.hasOwnProperty(r)||be("Replacing nonexistent public symbol"),n[r].overloadTable!==void 0&&c!==void 0?n[r].overloadTable[c]=i:(n[r]=i,n[r].argCount=c)},Tn=r=>vn.get(r),Hi=(r,i,c=[],m=!1)=>{var D=Tn(i),W=D(...c);function K(_){return r[0]=="p"?_>>>0:_}return K(W)},$i=(r,i,c=!1)=>(...m)=>Hi(r,i,m,c),_t=(r,i,c=!1)=>{r=Xe(r);function m(){if(r.includes("p"))return $i(r,i,c);var W=Tn(i);return W}var D=m();return typeof D!="function"&&Le(`unknown function pointer with signature ${r}: ${i}`),D};class Zi extends Error{}var Tr=r=>{var i=Kr(r),c=Xe(i);return Zt(i),c},Bn=(r,i)=>{var c=[],m={};function D(W){if(!m[W]&&!Ve[W]){if(Je[W]){Je[W].forEach(D);return}c.push(W),m[W]=!0}}throw i.forEach(D),new Zi(`${r}: `+c.map(Tr).join([", "]))};function Yi(r,i,c,m,D,W,K,_,J,ne,se,de,fe){r>>>=0,i>>>=0,c>>>=0,m>>>=0,D>>>=0,W>>>=0,K>>>=0,_>>>=0,J>>>=0,ne>>>=0,se>>>=0,de>>>=0,fe>>>=0,se=Xe(se),W=_t(D,W),_&&=_t(K,_),ne&&=_t(J,ne),fe=_t(de,fe);var ve=wt(se);Ce(ve,function(){Bn(`Cannot construct ${se} due to unbound types`,[m])}),ht([r,i,c],m?[m]:[],ye=>{ye=ye[0];var Fe,je;m?(Fe=ye.registeredClass,je=Fe.instancePrototype):je=le.prototype;var Ke=me(se,function(...Tt){if(Object.getPrototypeOf(this)!==ut)throw new _e(`Use 'new' to construct ${se}`);if(ct.constructor_body===void 0)throw new _e(`${se} has no accessible constructor`);var Rt=ct.constructor_body[Tt.length];if(Rt===void 0)throw new _e(`Tried to invoke ctor of ${se} with invalid number of parameters (${Tt.length}) - expected (${Object.keys(ct.constructor_body).toString()}) parameters instead!`);return Rt.apply(this,Tt)}),ut=Object.create(je,{constructor:{value:Ke}});Ke.prototype=ut;var ct=new en(se,Ke,ut,fe,Fe,W,_,ne);ct.baseClass&&(ct.baseClass.__derivedClasses??=[],ct.baseClass.__derivedClasses.push(ct));var xt=new xn(se,ct,!0,!1,!1),Et=new xn(se+"*",ct,!1,!1,!1),Bt=new xn(se+" const*",ct,!1,!0,!1);return ke[r]={pointerType:Et,constPointerType:Bt},xr(ve,Ke),[xt,Et,Bt]})}var $n=(r,i)=>{for(var c=[],m=0;m<r;m++)c.push(A[i+m*4>>>2>>>0]);return c};function Ji(r){for(var i=1;i<r.length;++i)if(r[i]!==null&&r[i].destructorFunction===void 0)return!0;return!1}var Xi={ftfn:function(i,c,m,D,W,K,_,J){return function(ne){var se=J(null,ne),de=m(D,se),fe=K(de);return fe}},ftf:function(i,c,m,D,W,K,_){return function(){var J=m(D),ne=K(J);return ne}},tffn:function(i,c,m,D,W,K,_){return function(){var J=_(null,this);m(D,J)}},ttfn:function(i,c,m,D,W,K,_){return function(){var J=_(null,this),ne=m(D,J),se=K(ne);return se}},ttfnn:function(i,c,m,D,W,K,_,J){return function(ne){var se=_(null,this),de=J(null,ne),fe=m(D,se,de),ve=K(fe);return ve}},ttfnntnnn:function(i,c,m,D,W,K,_,J,ne,se,de,fe,ve){return function(ye,Fe,je,Ke,ut){var ct=_(null,this),xt=J(null,ye),Et=ne(null,Fe),Bt=se(null,je),Tt=de(null,Ke),Rt=fe(null,ut),Nt=m(D,ct,xt,Et,Bt,Tt,Rt);ve(Et);var y=K(Nt);return y}},tffnt:function(i,c,m,D,W,K,_,J,ne){return function(se){var de=_(null,this),fe=J(null,se);m(D,de,fe),ne(fe)}},tffnnt:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe){var ve=_(null,this),ye=J(null,de),Fe=ne(null,fe);m(D,ve,ye,Fe),se(Fe)}},ttfnnt:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe){var ve=_(null,this),ye=J(null,de),Fe=ne(null,fe),je=m(D,ve,ye,Fe);se(Fe);var Ke=K(je);return Ke}},tffnn:function(i,c,m,D,W,K,_,J){return function(ne){var se=_(null,this),de=J(null,ne);m(D,se,de)}},tffnnn:function(i,c,m,D,W,K,_,J,ne){return function(se,de){var fe=_(null,this),ve=J(null,se),ye=ne(null,de);m(D,fe,ve,ye)}},ttfnnn:function(i,c,m,D,W,K,_,J,ne){return function(se,de){var fe=_(null,this),ve=J(null,se),ye=ne(null,de),Fe=m(D,fe,ve,ye),je=K(Fe);return je}},ttfnt:function(i,c,m,D,W,K,_,J,ne){return function(se){var de=_(null,this),fe=J(null,se),ve=m(D,de,fe);ne(fe);var ye=K(ve);return ye}},ttfnnnnt:function(i,c,m,D,W,K,_,J,ne,se,de,fe){return function(ve,ye,Fe,je){var Ke=_(null,this),ut=J(null,ve),ct=ne(null,ye),xt=se(null,Fe),Et=de(null,je),Bt=m(D,Ke,ut,ct,xt,Et);fe(Et);var Tt=K(Bt);return Tt}},ftfnn:function(i,c,m,D,W,K,_,J,ne){return function(se,de){var fe=J(null,se),ve=ne(null,de),ye=m(D,fe,ve),Fe=K(ye);return Fe}},ftftn:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe){var ve=J(null,de),ye=ne(null,fe),Fe=m(D,ve,ye);se(ve);var je=K(Fe);return je}},ftfnt:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe){var ve=J(null,de),ye=ne(null,fe),Fe=m(D,ve,ye);se(ye);var je=K(Fe);return je}},fffnn:function(i,c,m,D,W,K,_,J,ne){return function(se,de){var fe=J(null,se),ve=ne(null,de);m(D,fe,ve)}},ttfntn:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe){var ve=_(null,this),ye=J(null,de),Fe=ne(null,fe),je=m(D,ve,ye,Fe);se(ye);var Ke=K(je);return Ke}},ttfnnnn:function(i,c,m,D,W,K,_,J,ne,se){return function(de,fe,ve){var ye=_(null,this),Fe=J(null,de),je=ne(null,fe),Ke=se(null,ve),ut=m(D,ye,Fe,je,Ke),ct=K(ut);return ct}},ttfntt:function(i,c,m,D,W,K,_,J,ne,se,de){return function(fe,ve){var ye=_(null,this),Fe=J(null,fe),je=ne(null,ve),Ke=m(D,ye,Fe,je);se(Fe),de(je);var ut=K(Ke);return ut}},ftfnnntn:function(i,c,m,D,W,K,_,J,ne,se,de,fe,ve){return function(ye,Fe,je,Ke,ut){var ct=J(null,ye),xt=ne(null,Fe),Et=se(null,je),Bt=de(null,Ke),Tt=fe(null,ut),Rt=m(D,ct,xt,Et,Bt,Tt);ve(Bt);var Nt=K(Rt);return Nt}},ftfnnnnt:function(i,c,m,D,W,K,_,J,ne,se,de,fe,ve){return function(ye,Fe,je,Ke,ut){var ct=J(null,ye),xt=ne(null,Fe),Et=se(null,je),Bt=de(null,Ke),Tt=fe(null,ut),Rt=m(D,ct,xt,Et,Bt,Tt);ve(Tt);var Nt=K(Rt);return Nt}},ftfnnnn:function(i,c,m,D,W,K,_,J,ne,se,de){return function(fe,ve,ye,Fe){var je=J(null,fe),Ke=ne(null,ve),ut=se(null,ye),ct=de(null,Fe),xt=m(D,je,Ke,ut,ct),Et=K(xt);return Et}},ftfntn:function(i,c,m,D,W,K,_,J,ne,se,de){return function(fe,ve,ye){var Fe=J(null,fe),je=ne(null,ve),Ke=se(null,ye),ut=m(D,Fe,je,Ke);de(je);var ct=K(ut);return ct}},ftfntnnn:function(i,c,m,D,W,K,_,J,ne,se,de,fe,ve){return function(ye,Fe,je,Ke,ut){var ct=J(null,ye),xt=ne(null,Fe),Et=se(null,je),Bt=de(null,Ke),Tt=fe(null,ut),Rt=m(D,ct,xt,Et,Bt,Tt);ve(xt);var Nt=K(Rt);return Nt}},fff:function(i,c,m,D,W,K,_){return function(){m(D)}}};function Qi(r,i,c,m){let D=[i?"t":"f",c?"t":"f",m?"t":"f"];for(let W=i?1:2;W<r.length;++W){let K=r[W],_="";K.destructorFunction===void 0?_="u":K.destructorFunction===null?_="n":_="t",D.push(_)}return D.join("")}function Zn(r,i,c,m,D,W){var K=i.length;K<2&&Le("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var _=i[1]!==null&&c!==null,J=Ji(i),ne=!i[0].isVoid,se=i[0],de=i[1],fe=[r,Le,m,D,Qe,se.fromWireType.bind(se),de?.toWireType.bind(de)],ve=2;ve<K;++ve){var ye=i[ve];fe.push(ye.toWireType.bind(ye))}if(!J)for(var ve=_?1:2;ve<i.length;++ve)i[ve].destructorFunction!==null&&fe.push(i[ve].destructorFunction);var Fe=Qi(i,_,ne,W),je=Xi[Fe](...fe);return me(r,je)}var ea=function(r,i,c,m,D,W){r>>>=0,c>>>=0,m>>>=0,D>>>=0,W>>>=0;var K=$n(i,c);D=_t(m,D),ht([],[r],_=>{_=_[0];var J=`constructor ${_.name}`;if(_.registeredClass.constructor_body===void 0&&(_.registeredClass.constructor_body=[]),_.registeredClass.constructor_body[i-1]!==void 0)throw new _e(`Cannot register multiple constructors with identical number of parameters (${i-1}) for class '${_.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return _.registeredClass.constructor_body[i-1]=()=>{Bn(`Cannot construct ${_.name} due to unbound types`,K)},ht([],K,ne=>(ne.splice(1,0,null),_.registeredClass.constructor_body[i-1]=Zn(J,ne,null,D,W),[])),[]})},Br=r=>{r=r.trim();let i=r.indexOf("(");return i===-1?r:r.slice(0,i)},ta=function(r,i,c,m,D,W,K,_,J,ne){r>>>=0,i>>>=0,m>>>=0,D>>>=0,W>>>=0,K>>>=0;var se=$n(c,m);i=Xe(i),i=Br(i),W=_t(D,W,J),ht([],[r],de=>{de=de[0];var fe=`${de.name}.${i}`;i.startsWith("@@")&&(i=Symbol[i.substring(2)]),_&&de.registeredClass.pureVirtualFunctions.push(i);function ve(){Bn(`Cannot call ${fe} due to unbound types`,se)}var ye=de.registeredClass.instancePrototype,Fe=ye[i];return Fe===void 0||Fe.overloadTable===void 0&&Fe.className!==de.name&&Fe.argCount===c-2?(ve.argCount=c-2,ve.className=de.name,ye[i]=ve):(Me(ye,i,fe),ye[i].overloadTable[c-2]=ve),ht([],se,je=>{var Ke=Zn(fe,je,de,W,K,J);return ye[i].overloadTable===void 0?(Ke.argCount=c-2,ye[i]=Ke):ye[i].overloadTable[c-2]=Ke,[]}),[]})},na=function(r,i,c){r>>>=0,i>>>=0,r=Xe(r),ht([],[i],m=>(m=m[0],n[r]=m.fromWireType(c),[]))},Cr=[],on=[0,1,,1,null,1,!0,1,!1,1];function Yn(r){r>>>=0,r>9&&--on[r+1]===0&&(on[r]=void 0,Cr.push(r))}var Pt={toValue:r=>(r||Le(`Cannot use deleted val. handle = ${r}`),on[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let i=Cr.pop()||on.length;return on[i]=r,on[i+1]=1,i}}}},Ar={name:"emscripten::val",fromWireType:r=>{var i=Pt.toValue(r);return Yn(r),i},toWireType:(r,i)=>Pt.toHandle(i),readValueFromPointer:Ee,destructorFunction:null};function ra(r){return r>>>=0,B(r,Ar)}var Jn=(r,i,c)=>{switch(i){case 1:return c?function(m){return this.fromWireType(R[m>>>0])}:function(m){return this.fromWireType($[m>>>0])};case 2:return c?function(m){return this.fromWireType(O[m>>>1>>>0])}:function(m){return this.fromWireType(H[m>>>1>>>0])};case 4:return c?function(m){return this.fromWireType(G[m>>>2>>>0])}:function(m){return this.fromWireType(A[m>>>2>>>0])};default:throw new TypeError(`invalid integer width (${i}): ${r}`)}};function ia(r){return r===0?"object":r===1?"number":"string"}function aa(r,i,c,m,D){r>>>=0,i>>>=0,c>>>=0,i=Xe(i);let W=ia(D);switch(W){case"object":{let ne=function(){};ne.values={},B(r,{name:i,constructor:ne,valueType:W,fromWireType:function(se){return this.constructor.values[se]},toWireType:(se,de)=>de.value,readValueFromPointer:Jn(i,c,m),destructorFunction:null}),Ce(i,ne);break}case"number":{var K={};B(r,{name:i,keysMap:K,valueType:W,fromWireType:ne=>ne,toWireType:(ne,se)=>se,readValueFromPointer:Jn(i,c,m),destructorFunction:null}),Ce(i,K),delete n[i].argCount;break}case"string":{var _={},J={},K={};B(r,{name:i,valuesMap:_,reverseMap:J,keysMap:K,valueType:W,fromWireType:function(se){return this.reverseMap[se]},toWireType:function(se,de){return this.valuesMap[de]},readValueFromPointer:Jn(i,c,m),destructorFunction:null}),Ce(i,K),delete n[i].argCount;break}}}var Rr=(r,i)=>{var c=Ve[r];return c===void 0&&Le(`${i} has unknown type ${Tr(r)}`),c};function sa(r,i,c){r>>>=0,i>>>=0;var m=Rr(r,"enum");switch(i=Xe(i),m.valueType){case"object":{var D=m.constructor,W=Object.create(m.constructor.prototype,{value:{value:c},constructor:{value:me(`${m.name}_${i}`,function(){})}});D.values[c]=W,D[i]=W;break}case"number":{m.keysMap[i]=c;break}case"string":{m.valuesMap[i]=c,m.reverseMap[c]=i,m.keysMap[i]=i;break}}}var oa=(r,i)=>{switch(i){case 4:return function(c){return this.fromWireType(L[c>>>2>>>0])};case 8:return function(c){return this.fromWireType(h[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${i}): ${r}`)}},la=function(r,i,c){r>>>=0,i>>>=0,c>>>=0,i=Xe(i),B(r,{name:i,fromWireType:m=>m,toWireType:(m,D)=>D,readValueFromPointer:oa(i,c),destructorFunction:null})};function ua(r,i,c,m,D,W,K,_){r>>>=0,c>>>=0,m>>>=0,D>>>=0,W>>>=0;var J=$n(i,c);r=Xe(r),r=Br(r),D=_t(m,D,K),Ce(r,function(){Bn(`Cannot call ${r} due to unbound types`,J)},i-1),ht([],J,ne=>{var se=[ne[0],null].concat(ne.slice(1));return xr(r,Zn(r,se,null,D,W,K),i-1),[]})}var ca=function(r,i,c,m,D){r>>>=0,i>>>=0,c>>>=0,i=Xe(i);let W=m===0,K=J=>J;if(W){var _=32-8*c;K=J=>J<<_>>>_,D=K(D)}B(r,{name:i,fromWireType:K,toWireType:(J,ne)=>ne,readValueFromPointer:q(i,c,m!==0),destructorFunction:null})},da=(r,i,c)=>{let m=(D,W)=>{let K=0;return{next(){if(K>=D)return{done:!0};let _=K;return K++,{value:W(_),done:!1}},[Symbol.iterator](){return this}}};r[Symbol.iterator]||(r[Symbol.iterator]=function(){let D=this[i]();return m(D,W=>this[c](W))})},ha=function(r,i,c,m){r>>>=0,i>>>=0,c>>>=0,m>>>=0,c=Xe(c),m=Xe(m),ht([],[r,i],D=>{let W=D[0];return da(W.registeredClass.instancePrototype,c,m),[]})};function ma(r,i,c){r>>>=0,c>>>=0;var m=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],D=m[i];function W(K){var _=A[K>>>2>>>0],J=A[K+4>>>2>>>0];return new D(R.buffer,J,_)}c=Xe(c),B(r,{name:c,fromWireType:W,readValueFromPointer:W},{ignoreDuplicateRegistrations:!0})}var pa=Object.assign({optional:!0},Ar);function fa(r,i){r>>>=0,i>>>=0,B(r,pa)}var ga=(r,i,c,m)=>{if(c>>>=0,!(m>0))return 0;for(var D=c,W=c+m-1,K=0;K<r.length;++K){var _=r.codePointAt(K);if(_<=127){if(c>=W)break;i[c++>>>0]=_}else if(_<=2047){if(c+1>=W)break;i[c++>>>0]=192|_>>6,i[c++>>>0]=128|_&63}else if(_<=65535){if(c+2>=W)break;i[c++>>>0]=224|_>>12,i[c++>>>0]=128|_>>6&63,i[c++>>>0]=128|_&63}else{if(c+3>=W)break;i[c++>>>0]=240|_>>18,i[c++>>>0]=128|_>>12&63,i[c++>>>0]=128|_>>6&63,i[c++>>>0]=128|_&63,K++}}return i[c>>>0]=0,c-D},ba=(r,i,c)=>ga(r,$,i,c),va=r=>{for(var i=0,c=0;c<r.length;++c){var m=r.charCodeAt(c);m<=127?i++:m<=2047?i+=2:m>=55296&&m<=57343?(i+=4,++c):i+=3}return i},Ur=globalThis.TextDecoder&&new TextDecoder,jr=(r,i,c,m)=>{var D=i+c;if(m)return D;for(;r[i]&&!(i>=D);)++i;return i},Sa=(r,i=0,c,m)=>{i>>>=0;var D=jr(r,i,c,m);if(D-i>16&&r.buffer&&Ur)return Ur.decode(r.subarray(i,D));for(var W="";i<D;){var K=r[i++];if(!(K&128)){W+=String.fromCharCode(K);continue}var _=r[i++]&63;if((K&224)==192){W+=String.fromCharCode((K&31)<<6|_);continue}var J=r[i++]&63;if((K&240)==224?K=(K&15)<<12|_<<6|J:K=(K&7)<<18|_<<12|J<<6|r[i++]&63,K<65536)W+=String.fromCharCode(K);else{var ne=K-65536;W+=String.fromCharCode(55296|ne>>10,56320|ne&1023)}}return W},wa=(r,i,c)=>(r>>>=0,r?Sa($,r,i,c):"");function za(r,i){r>>>=0,i>>>=0,i=Xe(i);var c=!0;B(r,{name:i,fromWireType(m){var D=A[m>>>2>>>0],W=m+4,K;if(c)K=wa(W,D,!0);else{K="";for(var _=0;_<D;++_)K+=String.fromCharCode($[W+_>>>0])}return Zt(m),K},toWireType(m,D){D instanceof ArrayBuffer&&(D=new Uint8Array(D));var W,K=typeof D=="string";K||ArrayBuffer.isView(D)&&D.BYTES_PER_ELEMENT==1||Le("Cannot pass non-string to std::string"),c&&K?W=va(D):W=D.length;var _=tr(4+W+1),J=_+4;if(A[_>>>2>>>0]=W,K)if(c)ba(D,J,W+1);else for(var ne=0;ne<W;++ne){var se=D.charCodeAt(ne);se>255&&(Zt(_),Le("String has UTF-16 code units that do not fit in 8 bits")),$[J+ne>>>0]=se}else $.set(D,J>>>0);return m!==null&&m.push(Zt,_),_},readValueFromPointer:Ee,destructorFunction(m){Zt(m)}})}var Ir=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ya=(r,i,c)=>{var m=r>>>1,D=jr(H,m,i/2,c);if(D-m>16&&Ir)return Ir.decode(H.subarray(m>>>0,D>>>0));for(var W="",K=m;K<D;++K){var _=H[K>>>0];W+=String.fromCharCode(_)}return W},ka=(r,i,c)=>{if(c??=2147483647,c<2)return 0;c-=2;for(var m=i,D=c<r.length*2?c/2:r.length,W=0;W<D;++W){var K=r.charCodeAt(W);O[i>>>1>>>0]=K,i+=2}return O[i>>>1>>>0]=0,i-m},La=r=>r.length*2,Ma=(r,i,c)=>{for(var m="",D=r>>>2,W=0;!(W>=i/4);W++){var K=A[D+W>>>0];if(!K&&!c)break;m+=String.fromCodePoint(K)}return m},Da=(r,i,c)=>{if(i>>>=0,c??=2147483647,c<4)return 0;for(var m=i,D=m+c-4,W=0;W<r.length;++W){var K=r.codePointAt(W);if(K>65535&&W++,G[i>>>2>>>0]=K,i+=4,i+4>D)break}return G[i>>>2>>>0]=0,i-m},Pa=r=>{for(var i=0,c=0;c<r.length;++c){var m=r.codePointAt(c);m>65535&&c++,i+=4}return i};function Ea(r,i,c){r>>>=0,i>>>=0,c>>>=0,c=Xe(c);var m,D,W;i===2?(m=ya,D=ka,W=La):(m=Ma,D=Da,W=Pa),B(r,{name:c,fromWireType:K=>{var _=A[K>>>2>>>0],J=m(K+4,_*i,!0);return Zt(K),J},toWireType:(K,_)=>{typeof _!="string"&&Le(`Cannot pass non-string to C++ string type ${c}`);var J=W(_),ne=tr(4+J+i);return A[ne>>>2>>>0]=J/i,D(_,ne+4,J+i),K!==null&&K.push(Zt,ne),ne},readValueFromPointer:Ee,destructorFunction(K){Zt(K)}})}function Fa(r,i,c,m,D,W){r>>>=0,i>>>=0,c>>>=0,m>>>=0,D>>>=0,W>>>=0,tt[r]={name:Xe(i),rawConstructor:_t(c,m),rawDestructor:_t(D,W),fields:[]}}function xa(r,i,c,m,D,W,K,_,J,ne){r>>>=0,i>>>=0,c>>>=0,m>>>=0,D>>>=0,W>>>=0,K>>>=0,_>>>=0,J>>>=0,ne>>>=0,tt[r].fields.push({fieldName:Xe(i),getterReturnType:c,getter:_t(m,D),getterContext:W,setterArgumentType:K,setter:_t(_,J),setterContext:ne})}var Ta=function(r,i){r>>>=0,i>>>=0,i=Xe(i),B(r,{isVoid:!0,name:i,fromWireType:()=>{},toWireType:(c,m)=>{}})};function Ba(r,i){r>>>=0,i>>>=0,r=Pt.toValue(r),i=Pt.toValue(i),r.set(i)}var Xn=[],Ca=r=>{var i=Xn.length;return Xn.push(r),i},Aa=(r,i)=>{for(var c=new Array(r),m=0;m<r;++m)c[m]=Rr(A[i+m*4>>>2>>>0],`parameter ${m}`);return c},Ra=(r,i,c)=>{var m=[],D=r(m,c);return m.length&&(A[i>>>2>>>0]=Pt.toHandle(m)),D},Ua={},Vr=r=>{var i=Ua[r];return i===void 0?Xe(r):i},ja=function(r,i,c){i>>>=0;var m=8,[D,...W]=Aa(r,i),K=D.toWireType.bind(D),_=W.map(de=>de.readValueFromPointer.bind(de));r--;var J=new Array(r),ne=(de,fe,ve,ye)=>{for(var Fe=0,je=0;je<r;++je)J[je]=_[je](ye+Fe),Fe+=m;var Ke;switch(c){case 0:Ke=Pt.toValue(de).apply(null,J);break;case 2:Ke=Reflect.construct(Pt.toValue(de),J);break;case 3:Ke=J[0];break;case 1:Ke=Pt.toValue(de)[Vr(fe)](...J);break}return Ra(K,ve,Ke)},se=`methodCaller<(${W.map(de=>de.name)}) => ${D.name}>`;return Ca(me(se,ne))};function Ia(r,i){return r>>>=0,i>>>=0,r=Pt.toValue(r),i=Pt.toValue(i),r==i}function Va(r,i){return r>>>=0,i>>>=0,r=Pt.toValue(r),i=Pt.toValue(i),Pt.toHandle(r[i])}function Wa(r){r>>>=0,r>9&&(on[r+1]+=1)}function _a(r,i,c,m,D){return r>>>=0,i>>>=0,c>>>=0,m>>>=0,D>>>=0,Xn[r](i,c,m,D)}function Oa(r){return r>>>=0,Pt.toHandle(Vr(r))}function Na(){return Pt.toHandle({})}function Ka(r){r>>>=0;var i=Pt.toValue(r);Qe(i),Yn(r)}function qa(r,i,c){r>>>=0,i>>>=0,c>>>=0,r=Pt.toValue(r),i=Pt.toValue(i),c=Pt.toValue(c),r[i]=c}var Ga=()=>4294901760,Ha=(r,i)=>Math.ceil(r/i)*i,$a=r=>{var i=Cn.buffer.byteLength,c=(r-i+65535)/65536|0;try{return Cn.grow(c),U(),1}catch{}};function Za(r){r>>>=0;var i=$.length,c=Ga();if(r>c)return!1;for(var m=1;m<=4;m*=2){var D=i*(1+.2/m);D=Math.min(D,r+100663296);var W=Math.min(c,Ha(Math.max(r,D),65536)),K=$a(W);if(K)return!0}return!1}var Ya=(r,i)=>{if(ln)for(var c=r;c<r+i;c++){var m=Tn(c);m&&ln.set(m,c)}},ln,Ja=r=>(ln||(ln=new WeakMap,Ya(0,vn.length)),ln.get(r)||0),Qn=[],Xa=()=>Qn.length?Qn.pop():vn.grow(1),er=(r,i)=>vn.set(r,i),Wr=r=>{let i=r.length;return[i%128|128,i>>7,...r]},Qa={i:127,p:127,j:126,f:125,d:124,e:111},_r=r=>Wr(Array.from(r,i=>{var c=Qa[i];return c})),es=(r,i)=>{var c=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Wr([1,96,..._r(i.slice(1)),..._r(i[0]==="v"?"":i[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),m=new WebAssembly.Module(c),D=new WebAssembly.Instance(m,{e:{f:r}}),W=D.exports.f;return W},Or=(r,i)=>{var c=Ja(r);if(c)return c;var m=Xa();try{er(m,r)}catch(W){if(!(W instanceof TypeError))throw W;var D=es(r,i);er(m,D)}return ln.set(r,m),m},Nr=r=>{ln.delete(Tn(r)),er(r,null),Qn.push(r)};if(lt(),Gi(),n.noExitRuntime&&(Ct=n.noExitRuntime),n.print&&(C=n.print),n.printErr&&(b=n.printErr),n.wasmBinary&&(w=n.wasmBinary),n.arguments&&(l=n.arguments),n.thisProgram&&(g=n.thisProgram),n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.shift()();n.addFunction=Or,n.removeFunction=Nr;var Kr,tr,Zt,ts,ns,Cn,vn;function rs(r){Kr=r.L,tr=r.N,Zt=r.O,ts=Cn=r.J,ns=vn=r.M}var is={q:Be,C:et,l:At,x:ie,F:Z,i:Yi,k:ea,a:ta,I:na,D:ra,A:aa,z:sa,w:la,c:ua,j:ca,n:ha,d:ma,o:fa,E:za,s:Ea,m:Fa,h:xa,G:Ta,r:Ba,g:ja,b:Yn,p:Ia,H:Va,y:Wa,f:_a,t:Oa,u:Na,e:Ka,v:qa,B:Za};function as(r){r=Object.assign({},r);var i=m=>D=>m(D)>>>0,c=m=>()=>m()>>>0;return r.L=i(r.L),r.N=i(r.N),r._emscripten_stack_alloc=i(r._emscripten_stack_alloc),r.emscripten_stack_get_current=c(r.emscripten_stack_get_current),r}function ss(){X();function r(){n.calledRun=!0,!z&&(ee(),I?.(n),n.onRuntimeInitialized?.(),te())}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),r()},1)):r()}var un;return un=await Pe(),ss(),V?t=n:t=new Promise((r,i)=>{I=r,N=i}),t}var Ti=eo;var{sin:al,cos:sl,abs:ol}=Math;var Pn=new Float32Array(65536),Pr=1124;for(let e=0;e<65536;e++)Pr=Math.imul(Pr,1664525)+1013904223>>>0,Pn[e]=Pr/2147483648-1;function kt(e,t){let n=Math.floor(e),a=Math.floor(t),s=n+257*a;return e-=n,t-=a,e*=e*(3-2*e),t*=t*(3-2*t),(Pn[s&65535]*(1-e)+Pn[s+1&65535]*e)*(1-t)+(Pn[s+257&65535]*(1-e)+Pn[s+258&65535]*e)*t}function Bi(e,t){return kt(e*.065,t*.065)+.47*kt(.16*e,.16*t)+.21*kt(e*.36,t*.36)+.1*kt(e*.86,t*.86)+.05*kt(e*1.65,t*1.65)+.03*kt(e*4.9,t*4.9)}var{sin:Ht,cos:hl,hypot:En,abs:It,exp:to,min:Ci,max:mn,floor:ml}=Math,$t=e=>Ci(1,mn(0,e));function no(e,t,n,a,s){let u=e.grain;if(e.style===3){let g=(t+11)%63-31.5,f=n-6.4-1.6*Ht(t*.042),d=En(g*.33,f),v=1.6*kt(t/29,n/6)+.45*kt(t/9,n/3),T=n+v+1.15*Ht(t*.075+n*.49)+2.4*to(-d*d/13)*f;u===1&&(T=n+.52*Ht(.08*t)+.43*v+.08*Ht(.28*t+n)),u===2&&(T=(d+1.9*v)*.86+Ht(.22*t)*.43);let M=Ht(T*3.3+kt(t/8,n/3)*1.1);return mn($t((M-.18)*1.34)*(.69+.26*kt(t/10,n)),u===1?0:$t((1.24-d)*1.8))}if(e.style===4)return u===0?$t((kt(t/12,n/1.1)+.56*Ht(n*4.2+.65*kt(t/11,n/4))-.12)*1.42)*.76:u===1?$t((.85*kt(a/4,s/4)+.48*kt(a/1.6,s/1.6)+.29*kt(a*.92,s*.92)-.07)*1.65):$t((kt(a*1.35,s*1.35)+.4*kt(a*2,s*2)-.03)*2.1)*.52;let p=Bi(a*.65,s*.65);if(u===1)return $t((p+.42*kt(a/2,s/2)+.32*kt(a*1.25,s*1.25)+.12)*1.13);if(u===2)return $t((.64*Ht(.44*t+2.35*n+1.7*kt(t/8,n/4))+.46*kt(t/5,n/.97)-.035)*1.27);let o=It(Ht((a+.73*s)*.155+p*.91)),l=It(Ht((a-.51*s)*.26+p*.95));return mn($t((.268-o)*5.45),$t((.17-l)*5)*$t(.55+kt(a/8,s/11)))}function Ai(e,t,n,a,s=!1){let u=gt(n),{A:p,B:o,tube:l,round:g,X:f,zt:d,F:v}=u,T=l&&t==="rim"?u.capA:p,M=t==="foot",k=t==="rear",F=t==="rim",C=t==="light",b=Math.max(s?.83:F?.465:M?.665:.69,Math.max(T,o,l?d/2:0)/(s?116:245)),w=e.refineToLength(b).getMesh(),z=w.vertProperties,E=w.triVerts,I=new Float32Array(z.length),N=new Uint8Array(z.length/3);function R(A,L,h,S){if(N[A]===2)return;let P=A*3;if(N[A]&&I[P]*L+I[P+1]*h+I[P+2]*S<.961){N[A]=2;return}N[A]||(I[P]=L,I[P+1]=h,I[P+2]=S,N[A]=1)}for(let A=0;A<E.length;A+=3){let L=E[A]*3,h=E[A+1]*3,S=E[A+2]*3,P=z[h]-z[L],V=z[h+1]-z[L+1],U=z[h+2]-z[L+2],X=z[S]-z[L],ee=z[S+1]-z[L+1],te=z[S+2]-z[L+2],ae=V*te-U*ee,re=U*X-P*te,ze=P*ee-V*X,xe=Math.sqrt(ae*ae+re*re+ze*ze);xe&&(ae/=xe,re/=xe,ze/=xe,R(E[A],ae,re,ze),R(E[A+1],ae,re,ze),R(E[A+2],ae,re,ze))}let $=e.boundingBox().min[l?2:1],O=l?d+3.75:v,H=0;for(let A=0;A<z.length;A+=3){if(N[A/3]!==1)continue;let L=z[A],h=z[A+1],S=z[A+2],P=I[A],V=I[A+1],U=I[A+2],X=It(L),ee=It(h),te=En(L,h),ae=Math.atan2(h,L),re=L,ze=h,xe=0,nt=P,Re=V,Ie=U;if(M&&h<-o+16&&It(L)<7)continue;if(M){if(l){if(S<$+.6||S>-.5&&te<T+1.25||It(S)<.18&&te<T+1)continue;It(U)<.74&&(re=ae*(T-2),ze=S+15)}else{if(h<$+.6||S>-.9&&S<v+.9&&(g?te<T+1.45:h>-o-1.5))continue;It(U)<.6&&(re=S,ze=It(P)>.58?h-$:L)}xe=.34}else if(k&&U<-.99&&S<.01){if(n.smoothBack||u.posts.some(([Ue,Te])=>En(Ue-L,Te-h)<5.35))continue;xe=.265,re=L,ze=h,nt=Re=0,Ie=-1}else if(F&&U>.99&&It(S-O)<.02){if(l&&n.smoothCap)continue;let Ue=g?T-te:Ci(T-X,o-ee);if(Ue<.58||!l&&Ue>13.2)continue;re=g?ae*(T-6):T-X<o-ee?h:L,ze=Ue,xe=.61,nt=Re=0,Ie=1,l&&n.style===4&&n.grain===2&&(re=L*.4,ze=h*.4)}else if(It(U)<.075){if((k||M)&&h<-o+16&&It(L)<7||l&&C&&S>29.54+u.lift)continue;let Ue=g?T-te:14-En(mn(0,X-T+14),mn(0,ee-o+14));if(It(Ue)>.115||L*P+h*V<.52*T&&g)continue;if(g)re=ae*T,nt=L/te,Re=h/te,Ie=0;else{let Te=mn(0,X-T+14),Ne=mn(0,ee-o+14),Ae=En(Te,Ne);if(Ae<.1)continue;nt=Math.sign(L)*Te/Ae,Re=Math.sign(h)*Ne/Ae,Ie=0,re=Te>Ne?h:L}if(P*nt+V*Re<.965)continue;ze=S,xe=k?.29:.385}else continue;let He=n.style===3||n.style===4&&n.grain===0?re*.7:re,Pe=ze*.69,$e=no(n,He,Pe,re,ze)*xe*n.texture;$e<.028||(z[A]-=nt*$e,z[A+1]-=Re*$e,z[A+2]-=Ie*$e,H++)}if(H<20)throw Error("Insufficient surface for the selected texture");let G=new a.Manifold(new a.Mesh({numProp:3,vertProperties:z,triVerts:E})).simplify(.004);if(G.status()!=="NoError"||G.isEmpty())throw Error("Texture processing failed");return G}var Ri=["LED tea-light stand","LED tea-light base"];function Ui(e,t){let n=e.Manifold,{latches:a,tape:s,thick:u,lift:p,A:o,B:l,w:g,h:f,R:d,round:v,tube:T,circle:M,posts:k,dz:F,D:C,C:b,F:w,zi:z,zt:E,ri:I,rd:N,rt:R,route:$,capA:O}=gt(t),H=(j,B,q,ie)=>j.translate([B,q,ie]),G=(j,B)=>j.rotate([0,0,B]),A=(...j)=>n.union(j.flat()),L=(j,...B)=>n.difference([j,...B.flat()]),h=(j,B)=>j.intersect(B),S=(j,B,q,ie,Z,Q)=>H(n.cube([ie,Z,Q],!0),j,B,q),P=(j,B,q,ie,Z,Q)=>S((j+B)/2,(q+ie)/2,(Z+Q)/2,B-j,ie-q,Q-Z),V=(j,B,q,ie=0,Z=0,Q=128)=>H(n.cylinder(q-B,j,j,Q),ie,Z,B),U=(j,B,q,ie)=>L(V(B,q,ie,0,0,192),V(j,q-.4,ie+.4,0,0,192));function X(j,B,q,ie=10){let Z=[];for(let Q=0;Q<4;Q++){let ce=(Q===0||Q===3?1:-1)*(j-q),ue=(Q<2?1:-1)*(B-q);for(let ge=0;ge<=ie;ge++){let we=(Q+ge/ie)*dt/2;Z.push([ce+q*Math.cos(we),ue+q*Math.sin(we)])}}return Z}function ee(j,B,q){return H(n.extrude([j],q-B),0,0,B)}let te=(j,B,q,ie,Z)=>ee(X(j,B,Math.min(q,j-.01,B-.01)),ie,Z),ae=(j,B,q)=>v?V(o+j,B,q,0,0,192):te(o+j,l+j,Math.max(1,14+j),B,q),re=(j,B,q,ie=.42)=>M?V(d+j,B,q,0,0,192):te(d+j,f/2+j,ie,B,q),ze=(j,B,q,ie,Z,Q,ce)=>H(te(ie/2,q/2,Z,Q,ce).rotate([0,90,0]),0,j,B),xe=(j,B)=>ee(j,-B/2,B/2).rotate([90,0,0]),nt=(j,B,q)=>ee(j,B,q).rotate([90,0,90]),Re=(j,B,q,ie)=>H(G(j,ie),B,q,0),Ie=[],He=[],Pe=[],$e=[],Ue=[-1,1],Te=t.fit,Ne=(j,B,q,ie=!0)=>{He.push({name:j,b:B,c:q,check:ie})},Ae=(j,B,q,ie=0,Z=[],Q="z")=>{Ie.push({name:j,m:B,zone:q,idx:ie,paint:Z,orient:Q})},pt=t.style===1?t.pin:t.style===2?t.tide:1,Ye=2;function Ct(){return xe([[0,1.8],[1.22,1.8],[1.22,10.36],[1.94,10.53],[1.94,11.02],[1.22,12.37],[0,12.37]],6.4)}function rt(){return A(P(-1.16,1.22+Te,-3.2-Te,3.2+Te,8.27,12.85),P(-.2,7.3,-3.2-Te,3.2+Te,10.09,12.85))}let it=L(ae(0,0,21+p),ae(-2,2,23+p)),vt=[],Dt=[];t.fastener||vt.push(...a.map(j=>Re(Ct(),...j)));for(let[j,B]of k)vt.push(V(4.6,1.8,20.98+p,j,B,48)),Dt.push(V(1.7,-.3,22+p,j,B,40),V(3.25,-.2,15+p,j,B,48));let Be=T?-o+9:-l-3.55;Dt.push(T?P(-3.6,3.6,-o-2,-o+12,-1,6.65):P(-3.6,3.6,-l-2,-l+5,2,10));let et=(j,B,q)=>H(V(1.5,j,B,0,0,20).rotate([-90,0,0]),0,0,q),tt=t.kit?-31.8:T?-R-4:$.lead?.at(-1)[1]??-$.outer-s/2-.4;if(!$.error){let j=T?A(et(-o-17,Be+.2,-2.36),V(1.5,-2.45,4.7,0,Be),et(Be-.1,tt+.1,4.7),V(1.5,4.6,z+8,0,tt)):A(V(1.5,-Math.max(33,.25*f),5.35,0,Be),et(Be-.1,tt,5.25));Ne("Cable rear",j,3393218,!0)}if(!T)for(let j of[-4.6,4.6])vt.push(S(j,-l+7,4.5,1.8,11,5.3));it=L(A(it,vt),Dt),T&&Ae("USB cable cover",it,"rear");let Qe=t.fastener?k.map(([j,B])=>V(2,20.83+p,26.6+p,j,B,40)):a.map(j=>Re(rt(),...j));function Ee(j,B,q,ie,Z=7.6){let Q=ie,ce=xe([[0,Q+.35],[0,Q-9.3],[1.16,Q-9.3],[2.18,Q-7.75],[2.18,Q-6.64],[1.35,Q-6.12],[1.35,Q+.35]],Z);return Re(ce,j,B,q)}function Se(j,B,q,ie,Z=7.6){let Q=A(P(-1.3,1.35+Te,-Z/2-Te,Z/2+Te,ie-9.67,ie+1),P(-.45,T||t.calibration?8:Math.max(8,v?o-d-6:q%180?l-f/2-6:o-d-6),-Z/2-.45,Z/2+.45,ie-9.56,ie-5.94));return Re(Q,j,B,q)}function Ve(j,B,q,ie,Z){let Q=[];if(v)for(let ce=0;ce<360;ce++){let ue=2*dt*ce/360,ge=(T?O:o)-j+B*Math.sin(q*ue);Q.push([ge*Math.cos(ue),ge*Math.sin(ue)])}else{let ce=o-14,ue=l-14,ge=4*(ce+ue)+2*dt*(14-6.9),we=0;for(let Oe=0;Oe<4;Oe++){let pe=Oe%2?ce:ue,We=Oe*dt/2,Ze=Oe===0||Oe===3?ce:-ce,Lt=Oe<2?ue:-ue,lt=Math.ceil(pe*2/1.6);for(let me=0;me<lt;me++){let ke=2*pe*me/lt,Me=14-j+B*Math.sin(2*dt*q*(we+ke)/ge);Q.push([[ce+Me,-ue+ke],[ce-ke,ue+Me],[-ce-Me,ue-ke],[-ce+ke,-ue-Me]][Oe])}we+=2*pe;let le=[[ce,ue],[-ce,ue],[-ce,-ue],[ce,-ue]][Oe];for(let me=0;me<12;me++){let ke=me*dt/24,Me=We+ke,Ce=14-j+B*Math.sin(2*dt*q*(we+ke*7.1)/ge);Q.push([le[0]+Ce*Math.cos(Me),le[1]+Ce*Math.sin(Me)])}we+=dt*7.1/2}}return ee(Q,Z-ie,Z+.15)}function Je(j,B){let q=[];if(pt>1)for(let[ie,Z,Q]of(t.style===1?[[1,10.55,1.66],[2,3.33,2.44],[3,6.7,1.17]]:[[1,7.3,3.55],[2,4,1.89],[3,10.4,1.3]]).slice(0,pt-1)){let ce=t.style===2?1.67:0,ue=ge=>Ve(ge,ce,v?8:10,.63,B);q.push([ie,L(ue(Z-Q/2),ue(Z+Q/2))])}else t.style>=3;return{frame:j,paint:q}}let mt=null;if(t.mounts&&!t.kit&&T){let j=globalThis.Wind.tab(s,u+(T?.13:0),t.clipLift,t.grip);j[0][2]=T?-.48:-.17;let B=xe([...j.map(([q,,ie])=>[q,Ye+ie]),...j.reverse().map(([,q,ie])=>[q,Ye+ie])].reverse(),3.2);mt=A(B,G(B,180))}if(T){let j=N-1,B=E+.3,q=z+4,ie=o>O+.01?A(ae(0,21+p,28.28+p),V(O,28+p,q,0,0,192)):ae(0,21+p,q);ie=L(ie,U(I-Te,d+Te,z,q+.2),U(j-Te,N+Te,z,q+.2),...t.kit?[]:[V(R-2.25,23.05+p,q+.3,0,0,192)],Qe),ie=L(ie,P(-6.3,6.3,tt-3.1,tt+2.8,20.6+p,q+.2));let Z=R,Q=L(V(Z,23.9+p,B-.28,0,0,192),V(R-2.22,23.6+p,B+.05,0,0,192)),ce=[0,90,180,270].map(we=>[...Kt(R-3.94,we),we]),ue=A(V(O,B,B+3.45,0,0,192),U(d+Te,O,B-4.1,B+.15),U(N+Te,I-Te,B-3.2,B+.2),U(Z+.46,j-Te,B-3.55,B+.15),ce.map(we=>Ee(...we,B)));if(Q=L(Q,ce.map(we=>Se(...we,B))),t.kit){ue=A(V(O,B,B+3.45,0,0,192),U(d+Te,O,B-4.1,B+.15),U(N+Te,I-Te,B-3.2,B+.2));let we=L(U(30.35,32,q-.15,q+3),P(-7,7,-34,-28,q-1,q+4));ie=A(ie,we),Ne("LED tape",V(30,q+.1,q+8.1),16760149)}else{let we=$.points,Oe=[];if(we.length){let pe=[],We=[];for(let[Lt,lt,le,me]of we){let ke=pe.length/3,Me=z+9+le;for(let[Ce,qe]of[[R+.23,Me],[R+.23+t.ledH,Me],[R+.23+t.ledH,Me+t.tape],[R+.23,Me+t.tape]])pe.push(Ce*Math.cos(me),Ce*Math.sin(me),qe);if(ke)for(let Ce=0;Ce<4;Ce++){let qe=ke-4+Ce,at=ke-4+(Ce+1)%4;We.push(qe,qe+4,at+4,qe,at+4,at)}}let Ze=pe.length/3;if(We.push(0,1,2,0,2,3,Ze-1,Ze-2,Ze-3,Ze-1,Ze-3,Ze-4),Ne("LED tape",new n(new e.Mesh({numProp:3,vertProperties:new Float32Array(pe),triVerts:new Uint32Array(We)})),16760149),mt){let Lt=Math.atan2($.pitch,2*dt*$.inner)*180/dt,lt=H(mt,0,0,-Ye).rotate([0,90,0]).rotate([Lt,0,0]);for(let[,,le,me]of $.clips)Oe.push(G(H(lt,R,0,z+9+me+s/2),le*180/dt))}}ie=A(ie,Q,Oe)}let ge=Je(ue,B+3.45);Ae("Light tower",ie,"light"),Ae("Opal sleeve",U(j,N,z,E),"diffuser",3),Ae(t.kit?"Lift-off cap":"Snap cap",ge.frame,"rim",0,ge.paint,"flip")}else{let j=ae(0,21+p,b),B=L(j,re(-.89,20.8+p,b+1,2.4),re(2.54+Te,F,b+1,2.15),re(Te,C,b+1,.63),Qe),q=M?[6,86,151,213,286,337].map(pe=>[...Kt(d+8,pe),pe]):[[d+8,15,0],[-d-8,15,180],[0,f/2+8,90],[13,-f/2-8,270]],ie=q.map(pe=>Ee(...pe,b));B=L(B,q.map(pe=>Se(...pe,b)));let Z=M?[31,137,201,294].map(pe=>[...Kt(d,pe),pe]):[[d,-20,0],[-d,-20,180],[23,f/2,90],[-23,-f/2,270]],Q=[];for(let[pe,We,Ze]of Z){let Lt=lt=>Re(lt,pe,We,Ze);B=L(B,Lt(P(-1.3,5.8,-3.65,3.65,F-6.55,b+.35))),Q.push(Lt(xe([[2.89,F-6.8],[4.02,F-6.8],[4.02,C+1.22],[2.98,C+1.22],[2.01,C+.59],[2.01,C+.17],[2.89,C+.17]],5.55)))}if(B=A(B,Q),t.kit){let pe=L(U(30.35,32,Ye-.17,Ye+3.4),P(-4.5,4.5,-34,-29,Ye-.4,Ye+4));it=A(it,pe),Ne("LED tape",V(30,Ye+.1,Ye+8.1),16760149)}else if($.points.length){let pe=fn(e,{...t,tape:s,tapeH:u},$);pe.feet.length&&(it=A(it,pe.feet)),pe.shown.length&&(Ne("Lock covers",n.union(pe.shown),9610941),Ae("Lock caps",pe.rack(),"locks")),pe.hardware.length&&Ne("Connectors",n.union(pe.hardware),9938100);for(let Ze of $.runs)Ne("LED tape",ee(globalThis.Wind.stripPoly(Ze.points,-s/2,s/2),Ye+.1,Ye+.1+u),16760149);let We=(Ze,Lt,lt)=>Ze.slice(1).map(([le,me],ke)=>{let[Me,Ce]=Ze[ke],qe=Math.hypot(le-Me,me-Ce);qe>.01&&Ne("Cable link",Re(S(0,0,Ye+.1+lt/2,qe,Lt,lt),(le+Me)/2,(me+Ce)/2,Math.atan2(me-Ce,le-Me)*180/dt),3393218,!1)});We($.lead,3,3);for(let Ze of $.joins)We(Ze.path,t.wireD*2,t.wireD)}Ae("USB cable cover",it,"rear"),Ae("LED housing",B,"light");let ce=re(2.48,F,F+1,2.05);Ae("Opal diffuser",ce,"diffuser",3);let ue=Math.min(t.band-.85,3.1),ge=L(re(2.42,C+.06,b+.2,2.08),re(Te,C-.15,b+.45,.62),Z.map(([pe,We,Ze])=>Re(P(-1.3,5.9,-4,4,C-.25,b+.5),pe,We,Ze))),we=A(L(ae(0,b,w),re(-ue,b-.2,w+.4,2.4)),ie,ge),Oe=Je(we,w);Ae("Snap bezel",Oe.frame,"rim",0,Oe.paint,"flip")}let be=t.stand;if(T){let j=o+4,q=A(U(o-14,j,-7,0),U(o+Te,j,-.15,3.8));if(be===1){let Z=[];for(let Q of[60,180,300])Z.push(G(xe([[o-12,-6],[o+2,-6],[o+8,-35],[o-25,-35]].reverse(),12),Q));q=A(q,Z)}else if(be===2){let Z=U(o-5,j,-42,-6),Q=A(P(o-12,o+16,-22,22,-46,-32),H(V(22,o-12,o+16,0,0,64).rotate([0,90,0]),0,0,-32));Z=L(Z,Array.from({length:8},(ce,ue)=>G(Q,ue*45))),q=A(q,Z)}else if(be===3){let Z=[[o-8,-6],[o-8,-9],[o-13,-13],[o-20,-20],[o-24,-26],[o-24,-31],[o-18,-37],[o-9,-41],[o-2,-44],[o-2,-49],[o-12,-49],[o-26,-40],[o-31,-32],[o-31,-25],[o-24,-16],[o-14,-6]];q=A(q,n.revolve([Z.reverse()],160))}else if(be===4){let Z=[];for(let Q=0;Q<10;Q++)for(let ce of Ue){let ue=G(H(V(4.35,-43,-40,0,0,18),o-4,0,0),Q*36),ge=G(H(V(4.35,-8,-6,0,0,18),o-4,0,0),Q*36+ce*18);Z.push(n.hull([ue,ge]))}q=A(q,U(o-10,j,-46,-41.5),Z)}if(be===5){let Z=[];for(let Q=0;Q<12;Q++){let ce=30*Q,ue=[];for(let ge=0;ge<=5;ge++){let we=ge/5,Oe=-52+45.6*we,pe=o-4-9*Math.sin(dt*we),We=ce+(we-.5)*Math.min(19,1740/o);ue.push(G(H(te(8.7,3.5,3,Oe-.6,Oe+.6),pe,0,0),We))}for(let ge=0;ge<5;ge++)Z.push(n.hull([ue[ge],ue[ge+1]]))}q=A(q,U(o-14,j,-57,-51),Z)}else if(be===6){let Z=[],Q=Math.ceil(2*dt*(o-7)/9);for(let ce=0;ce<Q;ce++){let ue=360*ce/Q,ge=o+1.8+3.8*Math.sin(3*An(ue)),we=[[o-12,-6.4],[o+2,-6.4],[o-3,-12],[o-7,-23],[o-5,-34],[ge,-45],[o-14,-45],[o-21,-28],[o-20,-18]];Z.push(G(xe(we.reverse(),3.4),ue))}q=A(q,U(o-16,j+2,-50,-44),Z)}else if(be===7){let Z=U(o-19,o-14,-52,-5.7),Q=U(o-16,o+10,-2.35,2.35),ce=180/dt*Math.asin(22/(o+10));q=A(q,Z,U(o-19,j,-57,-50),U(o-19,o-9,-10,-6.2),H(Q.rotate([ce,0,17]),0,0,-29),H(Q.rotate([-ce,0,17]),0,0,-29))}if(be===11&&(q=A(q,U(o-14,j,-9,-6.8),L(H(n.cylinder(1.3,j-1.2,j,128),0,0,-10.15),V(o-14,-11,-8)))),be>=8&&be!==11){let Z=j+(t.baseWidth-72)*.32,Q=be===8?12:t.baseRise;if(be===8)q=A(q,U(o-14,Z,-10,-6.5),U(o-13,Z-2,-12,-9.6));else{let ce=t.stem*.42,ue=Z-10;q=A(q,U(ue-8,Z,-Q,-Q+5.5));let ge=[],we=(pe,We,Ze,Lt)=>H(V(Lt,Ze-.55,Ze+.55,0,0,24),...Kt(pe,We),0),Oe=be===9?5:10;for(let pe=0;pe<Oe;pe++){let We=360*pe/Oe+9,Ze=t.lean*.35,Lt=we(ue,We,-Q+4,ce+1),lt=we(o-9,We+Ze,-Q*.57,ce);if(ge.push(n.hull([Lt,lt])),be===9)for(let le of Ue){let me=we(o-6,We+Ze+le*t.branch*.12,-Q*.36,ce*.76);ge.push(n.hull([lt,me]),n.hull([me,we(o-5,We+le*t.branch*.25,-6.2,ce*.69)]))}else ge.push(n.hull([lt,we(o-5,We+Ze*1.65,-6.2,ce+.8)]))}q=A(q,ge)}}q=L(q,P(-3.6,3.6,-o-10,-o+15,-4.95,6));let ie=[];for(let Z=1;Z<pt;Z++)ie.push([Z,U(j-1.08,j+.35,-6.8+Z*1.34,-5.9+Z*1.34)]);Ae(nn[be]+" base",q,"foot",0,ie)}else{let j=be===11?o*(M?.65:.985):be>=8?Math.max(35,(o-2)*t.baseWidth/100):Math.min(o-4,Math.max(51,.83*o)),B=be===11?Math.max(w/2+5,(f+26)*.136):be>=8?Math.max(t.baseDepth/2,w/2+7):Math.max(32,.225*f),q=w/2,ie=be===11?11:be===8?12:be>=9?t.baseRise:[12,25,43,47,45,54,49,39][be],Z=-l-ie,Q=.61*j,ce=ae(Te,-Te,w+Te),ue=(le,me,ke,Me,Ce)=>H(te(le,me,Ce,-Me,-ke).rotate([90,0,0]),0,0,q),ge=(le,me=q+3.7)=>ee(le.reduce((ke,[Me,Ce],qe)=>ke+Me*le[(qe+1)%le.length][1]-Ce*le[(qe+1)%le.length][0],0)<0?le.reverse():le,-me+q,me+q),we=[],Oe=[],pe=le=>M?-Math.sqrt(l*l-le*le):-l,We=(le,me,ke,Me=-1.85,Ce=1.85)=>{let qe=P(-le,le,-l-me,pe(le)+ke+.5,Me,w+Ce);return M?qe=L(qe,ae(-ke,Me-1,w+Ce+1)):qe=L(qe,P(-le-1,le+1,-l+ke,-l+ke+1,Me-1,w+Ce+1)),qe};if(be===1)for(let le of Ue){let me=le*Q,ke=pe(me);Oe.push(H(ue(10,q+4.1,-l-6,ke+(M?10:7),3),me,0,0))}if(be===0)we.push(ue(j,B,Z,-l-4,10),We(j*.73,6,5.2,-2.6,2.6));else if(be===1)for(let le of Ue){let me=le*Q;we.push(H(ue(10.3,B+7,Z,Z+5.8,6),me+le*10,0,0)),we.push(ge([[me+le*1,Z+4],[me+le*19,Z+4],[me+le*7,-l-3],[me-le*7,-l-3]],q+2))}else if(be===2){let le=[];for(let me=0;me<=72;me++){let ke=Math.PI*me/72;le.push([(Q+17)*Math.cos(ke),Z+4+(ie-7)*Math.sin(ke)])}for(let me=72;me>=0;me--){let ke=Math.PI*me/72;le.push([(Q+7)*Math.cos(ke),Z+4+(ie-17)*Math.sin(ke)])}we.push(ge(le),We(Q+5,8,4.6,-2.6,2.6));for(let me of Ue)we.push(H(ue(12,B,Z,Z+6.6,7),me*(Q+12),0,0)),we.push(P(me*Q-7,me*Q+7,Z+11,-l-4,.3,w-.3))}else if(be===3){let le=[[0,0],[1,0],[1,5],[.91,7],[.78,8],[.63,10],[.45,14],[.33,19],[.26,25],[.265,29],[.33,32],[.43,35],[.62,38],[.81,41],[.81,43],[0,43]],me=n.revolve([le],96);we.push(H(me.scale([j*.89,B+5,1]).rotate([-90,0,0]),0,Z,q));let ke=H(n.cylinder(pe(.57*j)+l+17,1,1,112).scale([j*.74,q+6,1]).rotate([-90,0,0]),0,-l-9,q);we.push(h(ke,We(j*.73,9,6.6,-6.5,6.5)))}else if(be===4)for(let le of Ue){let me=le*Q;we.push(H(ue(15,B,Z,Z+6.5,6),me,0,0));let ke=pe(me)+6.4;we.push(ge([[me-8,Z+4],[me+8,Z+4],[-me+7,ke],[-me-7,ke]],q+2.7))}if(be===5){let le=(ke,Me,Ce)=>ge(Array.from({length:160},(qe,at)=>{let wt=2*dt*at/160;return[j*(ke*Math.cos(wt)+.135*Math.sin(wt)),Z+31+Me*Math.sin(wt)]}),Ce),me=L(le(.87,32.6,q+3.1),le(.693,15.2,q+5));we.push(ue(j,B+3,Z,Z+6.6,12),M?L(me,ae(-6.3,-10,w+10)):L(me,P(-o,o,-l+6.3,-l+15,-10,w+10)))}else if(be===6){we.push(ue(j,B+1,Z,Z+6,9));let le=Math.max(6,Math.round((j-5)/7.6)),me=(j-5)/le;for(let ke=-le;ke<=le;ke++){let Me=ke/le,Ce=Me*(j-5),qe=Math.abs(Me),at=qe<=.55,wt=pe(Ce)+5.5+1.4*Math.cos(5.1*Me),en=Math.max(0,(qe-.55)/.45),gn=at?wt:Math.min(pe(Ce)-2.4,-l-2-(24+9*Math.sin(Me*5.7))*en),bn=at?q+3.1+1.15*Math.sin(5.2*Me):Math.min(B-3,q+1+6*Math.sin(3.2*Me));we.push(H(ue(Math.min(2.4,.33*me),bn,Z+4,gn,1.8),Ce,0,0))}}else if(be===7){let le=[[.88*o,Z+5],[.86*o,Z+12],[.78*o,-l-2],[.54*o,-l+4]];if(M)for(let Me=0;Me<60;Me++){let Ce=(1.68-.35*Me/60)*dt;le.push([(o-5.8)*Math.cos(Ce),(o-5.8)*Math.sin(Ce)])}else le.push([-.5*o,-l+5]);if(M){for(let Me=0;Me<=52;Me++){let Ce=dt*(1.33-.31*Me/52);le.push([(o-2.3)*Math.cos(Ce),(o-2.3)*Math.sin(Ce)])}for(let Me=0;Me<=72;Me++){let Ce=Me/72,qe=dt*(1.02+.48*Ce),at=o+2+13*Math.sin(Ce*dt)+29*Ce;le.push([at*Math.cos(qe),at*Math.sin(qe)])}}else{let Me=-l+Math.min(96,l*.89);le.push([-o+5,-l+2],[-o+5,Me],[-o-3,Me]);for(let Ce=1;Ce<=60;Ce++){let qe=Ce*dt/120;le.push([-o-3-15*Math.sin(2*qe)+(o+3)*(1-Math.cos(qe))**2.5,Me+(Z+8-Me)*Math.sin(qe)])}}let me=ge(le,q+2.7),ke=[0,1,2].map(Me=>V([5.8,3.8,2.4][Me],-3,w+3,-.24*o+Me*14,Z+16,42));we.push(ue(o+3,B+4,Z,Z+10,9),L(me,ke))}if(be===11){let le=M?Math.min(pe(j)+l+4,18):4.4;we.push(ue(j,B,Z,-l+le,Math.min(8,B-2)))}else if(be===8)we.push(ue(j-3,B-3,Z,Z+2.7,5),ue(j,B,Z+2.4,-l-2.4,6),We(Math.min(j-4,o-15),4,4.2,-2.15,2.15));else if(be>=9){let le=t.lean/100*j,me=j*(.29+.005*t.branch),ke=t.stem*.5,Me=(qe,at,wt,en)=>H(n.cylinder(1.16,1,1,36).scale([wt,en,1]).rotate([-90,0,0]),qe,at-.58,q),Ce=qe=>{let at=qe.map(wt=>Me(...wt));for(let wt=1;wt<at.length;wt++)we.push(n.hull([at[wt-1],at[wt]]))};if(we.push(ue(j,B,Z,Z+5.2,Math.min(14,B-3))),be===9){let qe=[le,Z+ie*.44,ke,q+1];Ce([[-le*.38,Z+4,ke*1.65,q+6],[-le*.44,Z+ie*.25,ke*1.18,q+3],qe,[0,-l-5,ke*.72,q+1]]);for(let at of Ue){Ce([[at*j*.72,Z+4,ke*.85,q],[at*j*.35,Z+ie*.17,ke*.7,q-.8],[-le*.44,Z+ie*.26,ke,q+1]]);let wt=[le*.55+at*me*.48,Z+ie*(at===1?.59:.68),ke*.72,q+.9];Ce([qe,wt,[at*me,-l-4,ke*.63,q+1.2]]),Ce([wt,[at*me*.42,-l-5,ke*.53,q+.7]])}}else{let qe=[];for(let at=0;at<=16;at++){let wt=at/16,en=2*wt-1;qe.push([le*Math.sin(wt*dt*1.4),Z+4+wt*(ie-9),ke+(j*.44-ke)*en**4,q+.8+(B-q-3)*en**4])}Ce(qe)}we.push(We(Math.min(o-15,Math.max(24,me+2)),8,5.2,-2.5,2.5))}let Ze=be===1||be===4?Q+4:12;be!==11&&we.push(P(-Ze,Ze,-l-9.6,-l-.65,-5,13));let Lt=L(A(we,Oe),ce,P(-3.6,3.6,-l-6.5,-l+130,-110,10.75)),lt=[];for(let le=1;le<pt;le++)lt.push([le,P(-o-38,o+38,Z+.1+le*1.35,Z+1.05+le*1.35,q-B-15,q+B+15)]);be===1?Ue.forEach((le,me)=>Ae("Blade "+(me+1),h(Lt,P(le<0?-o-20:.1,le<0?-.1:o+20,Z-5,0,-200,200)),"foot",0,lt,"base")):Ae(tn[be]+" stand",Lt,"foot",0,lt,"base")}if(t.calibration){if(Ie.length=0,He.length=0,Ae("USB lead test",L(A(P(42,72,-6,6,0,2),P(42,72,-1,1,1.8,10)),P(53.4,60.6,-7,7,3.5,11)),"rear"),Ae("Stand groove test",L(P(13,33,-12,12,0,9),P(19.4,26.6,-13,13,2.5,10)),"light"),!T&&!t.kit&&(t.mounts||t.routing===4)){let[j,B]=Hn(e,{...t,tape:s,tapeH:u},t.routing===4);Ae("Strip clip test",j.translate([0,44,0]),"rear"),B&&Ae("Lock caps",B,"locks")}mt&&Ae("Strip clip test",A(P(-s/2-5,s/2+5,-10,10,0,Ye),mt).translate([-24,0,0]),"rear"),Ae("Snap test",A(P(-6,5,-10,10,12,15),Ee(0,0,0,12)),"rim",0,[],"flip"),t.fastener?Ae("Receiver and insert test",L(P(-6,5,-10,21,0,12),Se(0,0,0,12),V(2,6.4,12.2,0,15,40),V(1.7,-.1,7,0,15,40)),"light"):(Ae("Front receiver test",L(P(-6,5,-10,10,0,12),Se(0,0,0,12)),"light"),Ae("Rear latch test",H(A(P(-6,5.8,-8,8,0,2),Ct()),-47,0,0),"rear"),Ae("Rear release window test",H(L(P(-5.3,5.8,-8,8,8.5,15),rt()),-47,0,0),"light"))}if(t.kit===2&&!t.calibration){Ie.length=0,He.length=0;let{r:j,centres:B}=gt(t).tea,q=[],ie=t.frame===!0,Z=Math.max(t.edge,t.hi);if(ie)if(T){let Q=d+13,ce=Q-3.8,ue=[0,120,240].map(Oe=>Kt(ce,Oe)),ge=U(Math.max(d+.35,I+t.hi+.4),Q,z,z+4);for(let[Oe,pe]of ue)ge=A(ge,V(3.2,z+3.9,E+.1,Oe,pe,48));ge=L(ge,ue.map(([Oe,pe])=>V(2,E-5.6,E+.3,Oe,pe,40)));let we=L(U(I+1.2,Q,E+.25,E+3.45),ue.map(([Oe,pe])=>V(1.7,E,E+4,Oe,pe,40)));Ae("Open M3 frame",ge,"light"),Ae("M3 retaining ring",we,"rim",0,[],"flip")}else{let Q=C-2.8,ce=C+Z+2.8,ue=C+Z/2,ge=M?[45,135,225,315].map(pe=>Kt(o-6,pe)):[[-o+6,-l+6],[o-6,-l+6],[-o+6,l-6],[o-6,l-6]],we=L(ae(0,ue+.15,ce),re(.4,ue-.5,C+Z+.25),re(-1.2,C+Z+.25,ce+.5),ge.map(([pe,We])=>V(1.7,ue,ce+.5,pe,We,40))),Oe=L(A(ae(0,Q,ue-.15),ge.map(([pe,We])=>V(3.2,Q-3.2,Q+.1,pe,We,48))),re(-1.2,Q-.5,C-.25),re(.4,C-.25,ue+.5),ge.map(([pe,We])=>V(2,ue-5.75,ue+.5,pe,We,40)));Ae("Open M3 frame",Oe,"light"),Ae("M3 retaining frame",we,"rim",0,[],"flip")}if(T){let Q=A(V((ie?d+13:d)+5,z-10,z,0,0,192),U(d+.25,d+5,z-.1,z+7),U(I-3.25,I-.25,z-.1,z+7));t.hi>t.edge&&t.band<7.2&&(Q=L(Q,U(d,I+t.hi+.25,z+t.band-.4,z+8))),ie&&(Q=L(Q,U(d+.1,d+13.3,z-.1,z+8))),Q=L(Q,B.map(ce=>V(j,z-4,z+8,ce,0,96)));for(let ce of B)q.push(V(j-.4,z-3.95,z+16,ce,0,48));Ae(Ri[1],Q,"foot")}else{let Q=ie?C-6.2:C-.2,ce=ie?C+Z+3:C+Z+.2,ue=ie?-l:M?-d:-f/2,ge=ue-10,we=ue+(M?16:9),Oe=Q-5-t.teaGap-j,pe=Oe-j-6,We=ce+16,Ze=Math.max(B.at(-1)+j+6,M?.62*d:.9*d),Lt=(me,ke,Me,Ce,qe,at)=>H(te(me,ke,qe,-Ce,-Me).rotate([90,0,0]),0,0,at),lt=M?Math.min(Ze-6,Math.sqrt((ie?l:d)**2-((ie?l:d)-16)**2)+4):Ze-6,le=A(Lt(Ze,(We-pe)/2,ge,ue,8,(We+pe)/2),P(-lt,lt,ge+1,we,Q-5,ce+5));le=L(le,ie?ae(.2,Q,ce):re(.2,Q,ce,.42),B.map(me=>H(V(j,-ue-1,-ue+4,0,0,96).rotate([90,0,0]),me,0,Oe)));for(let me of B)q.push(H(V(j-.4,-ue-12,-ue+3.95,0,0,48).rotate([90,0,0]),me,0,Oe));Ae(Ri[0],le,"foot",0,[],"base")}Ne("LED tea light",A(q),16760149)}let ht=[];function At(j){if(j.status()!=="NoError"||j.isEmpty())throw Error("Empty or invalid surface. Adjust the dimensions.");let B=j.getMesh();return{v:B.vertProperties,t:B.triVerts}}let Xe=[];for(let j of Ie){let B=j.m.simplify(18e-5);j.zone!=="locks"&&B.decompose().length!==1&&Xe.push(j.name+" has disconnected sections"),j.zone==="foot"&&!t.matchBase&&(j.idx=t.standInk,j.paint=j.paint.map(([ce,ue])=>[ce===t.standInk?0:ce,ue]));let q=j.paint.map(([ce,ue])=>({idx:ce,m:h(B,ue)})).filter(ce=>ce.m.volume()>.001),ie=t.style>=3&&!t.calibration&&t.kit!==2&&j.zone!=="diffuser"&&j.zone!=="locks"?Ai(B,j.zone,t,e,t.lite):B,Z=At(ie),Q=q.length?[{idx:j.idx,...At(L(B,q.map(ce=>ce.m)).simplify(8e-5))},...q.map(ce=>({idx:ce.idx,...At(ce.m.simplify(8e-5))}))]:[{idx:j.idx,...Z}];Pe.push({name:j.name,zone:j.zone,orient:j.orient,idx:j.idx,mono:Z,pieces:Q,volume:ie.volume()}),j.zone!=="locks"&&ht.push({name:j.name,b:B})}if(!t.calibration){let j=T?U(I,d,z,E):re(0,C,C+t.edge,.001),B=T?U(I,I+t.hi,z+t.band,E-t.band):re(-t.band,C,C+t.hi,.01);ht.push({name:"Picture envelope",b:A(j,B)})}let _e=[...ht,...He.filter(j=>j.check)],Le=0;for(let j=0;j<_e.length;j++)for(let B=j+1;B<_e.length;B++){let q=_e[j],ie=_e[B];if(q.name==="LED tape"&&ie.name==="LED tape")continue;let Z=q.b.boundingBox(),Q=ie.b.boundingBox();if(Le++,Z.max.some((ue,ge)=>ue<Q.min[ge]+1e-5||Q.max[ge]<Z.min[ge]+1e-5))continue;let ce=h(q.b,ie.b).volume();ce>.001&&Xe.push(q.name+" / "+ie.name+" overlap "+Jt(ce)+" mm\xB3")}return{parts:Pe,refs:He.map(j=>({name:j.name,c:j.c,...At(j.b)})),issues:[...new Set(Xe)],checks:Le}}var ji=e=>e.shape!==2&&!e.colour&&e.vertical;function Er(e,t){let{w:n,h:a,D:s,R:u,circle:p}=gt(t),o=a/2,l=e.Manifold,g=[];if(!ji(t)||!t.brace)return[];let f=-o-(p?3:0),d=t.nozzle===.2?.14:.18,v=(M,k,F,C,b,w)=>l.cube([C,b,w],!0).translate([M,k,F]);function T(M,k){if(M.isEmpty()||M.decompose().length!==1)throw Error("Disconnected print support");let F=M.getMesh();g.push({name:k,v:F.vertProperties,t:F.triVerts,idx:3})}for(let M of[-1,1])for(let k of[-1,1]){let F=p?.68*u:u-.55,C=M*F,b=p?.59:.46,w=p?Math.sqrt(u*u-(F+b)**2)-.82:o,z=s+(k===1?t.edge:0),E=z+k*d,I=p||k===-1?Math.max(0,k*(t.hi-t.edge)):0,N=[[f+.15,I+.42],[f+.15,28.5],[f+8,28.5],[w,6.7+I],[w,I+.42]],$=(A=>l.extrude([A.map(([L,h])=>[L,E+k*h])],b*2).rotate([90,0,90]).translate([C-b,0,0]))(k===1?N.reverse():N),O=Math.min(45,F-5),H=[$,v(C-M*(O/2-b),f+.2,E+k*21.3,O,.4,40.4),v(C,f+(w-f)/2,E+k*(I+.36),b*2,w-f,.72),v(C-M*1.12,f+(w-f)/2,E+k*(I+5.23),2.95,w-f,.85)],G=p?[-w+.65,w-.65]:Array.from({length:Math.ceil(a/17)+1},(A,L)=>-o+1+L*(a-2)/Math.ceil(a/17));for(let A of G)H.push(v(C,A,z+k*(d+I+.62)/2,b*1.9,1.08,d+I+.62));T(l.union(H),"Tear-away rib "+(k===1?"front ":"back ")+(M>0?"R":"L"))}if(p){let M=[[-u*.745,f],[u*.745,f]];for(let F=160;F>=0;F--){let C=u*.745*(2*F/160-1);M.push([C,-Math.sqrt(u*u-C*C)-(F%5===0?.025:.175)])}let k=l.extrude([M],Math.max(.7,t.edge-.48)).translate([0,0,s+.24]);T(k,"Breakaway arc cradle")}return g}function Ii(e,t,n){if(!ji(t))return e;e.orient="up";let a=Er(n,t);if(!a.length)return e;e.pieces.push(...a);let s=new Float32Array(e.pieces.reduce((l,g)=>l+g.v.length,0)),u=new Uint32Array(e.pieces.reduce((l,g)=>l+g.t.length,0)),p=0,o=0;for(let l of e.pieces){s.set(l.v,p);for(let g=0;g<l.t.length;g++)u[o++]=p/3+l.t[g];p+=l.v.length}return e.mono={v:s,t:u},e}onmessage=async({data:{p:e,img:t,kind:n,photo:a,checks:s,waitingForPhoto:u,lang:p,slicer:o}})=>{globalThis.I18n.lang=p||"en",globalThis.LumaTarget=o;let l=f=>o==="orca"&&f.endsWith(".3mf")?f.slice(0,-4)+"_OrcaSlicer.3mf":f;try{let v=function(L,h=f){let S=Math.max(f,Math.round(h));S===f&&d===L||(f=S,d=L,postMessage({status:L,progress:S}))};var g=v;let f=0,d="",T=o==="bambu"||o==="orca",M=(L,h)=>Mr(Object.entries(gi(L)).filter(([S])=>S.toLowerCase().endsWith(".stl")).map(([S,P])=>({name:S.slice(0,-4).replaceAll("_"," "),zone:"part",data:P})),h,(S,P)=>v(S,P==null?f:48+49*P));if(n==="galleryProject"){v("Preparing 3MF project",20);let L=Mr(e.parts,e.name,(h,S)=>v(h,S==null?f:30+68*S));postMessage({file:L,name:l("Luma_"+e.file+".3mf")});return}if(n==="save"){v("Serializing settings and photo",28);let L=JSON.stringify({luma:1,version:14,settings:e,photo:a,checks:s,...u?{purpose:"quote"}:{}});v("Preparing design file",83),postMessage({file:new Blob([L],{type:"application/json"}),name:Yt[e.shape]+"_Design.json"});return}if(n!=="galleryColour"&&e.colour&&(e.shape===2||e.vertical))throw Error("Use a flat plate for CMY + white.");if(n==="inspect"){let L=xi(e,t);postMessage(L,[L.rgba.buffer,L.doses.buffer]);return}let k=n==="photo3mf"&&!!e.colour&&o==="stl",F=(L,h)=>v(L,h==null?f:48+49*h),C=n==="standmf",b=n==="stand"||C,w=n==="frame",z=(w||n==="3mf")&&jn(e).large,E=n==="picture",I=n==="test",N=n==="photo3mf",R=E||N;if(n==="proof"){v("Comparing three colour separations",24);let{q:L,c:h}=Ei(e,t);v("Packing the comparison strip",48);let S=sn([L],h,F);postMessage({file:S,name:l("Luma_Colour_Proof.3mf")});return}n!=="show"&&v("Starting geometry engine",13);let $=await Ti({locateFile:()=>"inline.wasm",wasmBinary:Uint8Array.from(atob("WASMSTRING"),L=>L.charCodeAt(0))});if($.setup(),n==="galleryColour"){v("Separating gallery colour layers",31);let L=await ki($,e.s,e.outline,t,F);postMessage({file:L,name:o==="stl"?"Luma_"+e.name+"_Colour_Set.zip":l("Luma_"+e.name+"_CMYW.3mf")});return}if(["3mf","frame","stl"].includes(n)&&gt(e).cutError)throw Error(gt(e).cutError);if(n==="mountSample"){let L=Pi($,e),h=e.small?"Luma_Clip_Sample":"Luma_LED_Plate";postMessage(T?{file:M(L,e.small?"clip sample":"LED plate"),name:l(h+".3mf")}:{file:new Blob([L],{type:"application/zip"}),name:h+".zip"});return}if(n==="pairedArt"){v("Checking frame and rear plate",40);let L=Li($,e),h="Luma_Photo_Art_"+(e.s.fastener?"M3":"Snap");postMessage(T?{file:M(L,"Photo art frame"),name:l(h+".3mf")}:{file:new Blob([L],{type:"application/zip"}),name:h+".zip"});return}let O;if(!R){if(n!=="show"&&v("Building parts and checking fit",18),O=Ui($,{...e,calibration:I,lite:n==="show"}),n==="show"){O.ribs=Er($,e),postMessage({data:O});return}if(O.issues.length)throw Error(O.issues.join(" \xB7 "))}let H=b?O.parts.filter(L=>L.zone==="foot"):O?.parts||[];if(!w&&!b&&!I&&!(n==="3mf"&&e.colour)){v(e.colour?"Separating colour and building relief":"Building full resolution relief",31);let L=On({...e,lazy:N&&!!e.colour},t,!1,N&&e.colour);H.push(Ii(L,e,$))}v("Preparing print files",48);let G=k?await Gn(H,e,F):z?await yi(H,e,F):E?new Blob([hn(H[0],L=>F("Writing picture STL",L))]):C||w||n==="3mf"||N?sn(H,{...e,separations:N&&e.colour},F):zi(H,{...e,standOnly:b,calibration:I,lite:n==="show"},F),A=Yt[e.shape]+(b?"_"+(e.kit===2?"LED_Tea_Light":(e.shape===2?nn:tn)[e.stand]):I?"":w?"_Frame":e.compact?e.cluster&&e.colour?"_Fast":"_Compact":"")+(z?"_Full_Size_3MFs.zip":w||C?".3mf":b?"_Stand_STLs.zip":E?"_Lithophane.stl":I?"_Fit_Test.zip":N?k?"_Colour_Set.zip":e.colour?"_CMYW.3mf":"_Mono.3mf":n==="3mf"?e.colour?"_Frame.3mf":"_Lamp.3mf":"_STLs.zip");v("Finalizing download",99),postMessage({file:G,name:l(A)})}catch(f){postMessage({error:f.message||String(f)})}};})();
